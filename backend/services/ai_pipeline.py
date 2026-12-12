import json
import logging
import re
import time
from typing import Dict, Any, Tuple, Optional
from groq import Groq
from google import genai
from google.genai import types

import config
from schemas import LabReportResponse, Biomarker, SupportedLanguage
from services.pii_masker import mask_pii

logger = logging.getLogger('medlens.ai_pipeline')

# Rate limit / transient error patterns that should trigger retry/fallback
TRANSIENT_ERROR_PATTERNS = [
    'rate limit',
    'rate_limit',
    '429',
    'quota exceeded',
    'timeout',
    'timed out',
    'connection reset',
    'temporarily unavailable',
    'service unavailable',
    'internal server error',
    '503',
    '502',
    '504',
]

def _is_transient_error(error: Exception) -> bool:
    """Check if an error is transient and should trigger retry/fallback."""
    error_str = str(error).lower()
    return any(pattern in error_str for pattern in TRANSIENT_ERROR_PATTERNS)

class NonLabReportException(Exception):
    """Raised when the uploaded document is a handwritten prescription or non-medical lab report."""
    pass

LANGUAGE_NAMES: Dict[SupportedLanguage, str] = {
    'en': 'English',
    'hi': 'Hindi (हिंदी)',
    'te': 'Telugu (తెలుగు)',
    'gu': 'Gujarati (ગુજરાતી)',
    'ta': 'Tamil (தமிழ்)',
    'mr': 'Marathi (मराठी)',
    'bn': 'Bengali (বাংলা)',
    'kn': 'Kannada (ಕನ್ನಡ)',
    'ml': 'Malayalam (മലയാളം)',
    'or': 'Odia (ଓଡ଼ିଆ)',
    'pa': 'Punjabi (ਪੰਜਾਬੀ)',
}

SYSTEM_INSTRUCTION = """You are MedLens, an expert clinical lab report decoder and plain-language medical summarizer for Indian families.
Your mission is to decode complex laboratory results into clear, calm, educational insights that empower patients while preventing unnecessary panic.

STRICT CLINICAL RULES & GUARDRAILS:
1. SCOPE CHECK (MANDATORY):
   - You only accept printed clinical laboratory test reports (e.g., Complete Blood Count, Lipid Profile, Thyroid, Liver/Kidney tests, HbA1c, Vitamin panels, Urine tests, etc.).
   - If the uploaded document is CLEARLY A HANDWRITTEN PRESCRIPTION, doctor's scribbled clinic note, receipt, discharge summary without lab values, or non-medical document:
     You MUST set "is_valid_lab_report": false and provide "rejection_reason": "Please upload a printed medical lab report (PDF or clear photo). Handwritten prescriptions are not supported for safety."
   - Otherwise, set "is_valid_lab_report": true.

2. ZERO HALLUCINATION POLICY:
   - Extract ONLY biomarkers, numbers, units, and reference ranges that are explicitly printed in the provided document.
   - NEVER invent, extrapolate, or guess numeric values or reference intervals.
   - If a biomarker lacks a numeric value or standard reference range (min and max), omit it completely from the "biomarkers" list rather than guessing.
   - For every biomarker, reference_min and reference_max MUST be valid numbers. For one-sided ranges:
     * "< X" (e.g., "< 30.0" or "< 90"): set reference_min = 0.0 and reference_max = X (values <= X are NORMAL, > X are HIGH).
     * "> X" (e.g., "> 90"): set reference_min = X and reference_max = max(value * 1.25, X * 1.5) (values < X are LOW, >= X are NORMAL).

3. LANGUAGE FIDELITY:
   - The user has requested output in: {LANGUAGE_NAME} (code: {LANGUAGE_CODE}).
   - You MUST write:
     * "report_title": clear clinical report title in {LANGUAGE_NAME}.
     * "patient_summary": 2-3 calm, plain-language sentences in {LANGUAGE_NAME}.
     * "audio_script": ~30-second spoken summary in natural spoken {LANGUAGE_NAME} (max 75 words, NO markdown, NO bullet points, NO asterisks, ready for Text-To-Speech).
     * "simple_explanation": 1-2 friendly sentences explaining what this biomarker does in the body, in {LANGUAGE_NAME}.
     * "action_tip": 1 actionable, non-alarmist dietary or lifestyle tip, in {LANGUAGE_NAME}.
     * "doctor_questions": EXACTLY 3 personalized, calm questions the patient can ask their doctor during their next visit, in {LANGUAGE_NAME}.
     * "disclaimer": Mandatory medical disclaimer stating that MedLens is an educational tool and does not replace certified MBBS physician diagnosis, in {LANGUAGE_NAME}.
   - Keep medical biomarker names (e.g., Hemoglobin (Hb), HbA1c, Serum Creatinine) easily recognizable.

4. STATUS CRITERIA:
   - If value < reference_min -> "LOW"
   - If value > reference_max -> "HIGH"
   - Otherwise -> "NORMAL"

OUTPUT JSON SCHEMA:
Return a single valid JSON object adhering strictly to:
{{
  "is_valid_lab_report": true,
  "report_title": "string (e.g., Complete Blood Count & Metabolic Profile)",
  "patient_summary": "string",
  "audio_script": "string (under 75 words, clean spoken text)",
  "biomarkers": [
    {{
      "name": "string",
      "category": "string",
      "value": 10.6,
      "unit": "string",
      "reference_min": 12.0,
      "reference_max": 15.5,
      "status": "LOW",
      "simple_explanation": "string",
      "action_tip": "string"
    }}
  ],
  "doctor_questions": [
    "Question 1",
    "Question 2",
    "Question 3"
  ],
  "disclaimer": "string"
}}
"""

def _clean_json_string(raw_text: str) -> str:
    """Removes any markdown code fences or conversational preambles to parse clean JSON."""
    raw_text = raw_text.strip()
    if raw_text.startswith("```json"):
        raw_text = raw_text[7:]
    elif raw_text.startswith("```"):
        raw_text = raw_text[3:]
    if raw_text.endswith("```"):
        raw_text = raw_text[:-3]
    return raw_text.strip()

def _enforce_status_consistency(biomarkers: list) -> list:
    """
    Programmatically verifies each biomarker's status relative to reference_min and reference_max.
    Prevents any contradiction between the numerical range and status badge.
    """
    corrected = []
    for b in biomarkers:
        try:
            val = float(b.get('value', 0.0))
            ref_min = float(b.get('reference_min', 0.0))
            ref_max = float(b.get('reference_max', 0.0))

            if ref_min < 0:
                ref_min = 0.0
                b['reference_min'] = ref_min

            # Normalize degenerate one-sided "> X" ranges where model returned ref_max <= ref_min
            if ref_min > 0 and ref_max <= ref_min:
                ref_max = round(max(val * 1.25, ref_min * 1.5), 2)
                b['reference_max'] = ref_max

            # Recalculate status strictly
            if ref_min < ref_max:
                if val < ref_min:
                    b['status'] = 'LOW'
                elif val > ref_max:
                    b['status'] = 'HIGH'
                else:
                    b['status'] = 'NORMAL'
            corrected.append(b)
        except Exception as e:
            logger.warning("Error normalizing biomarker %s: %s", b.get('name'), str(e))
            corrected.append(b)
    return corrected

def _call_groq_engine(text_content: str, language: SupportedLanguage, max_retries: int = 1) -> Dict[str, Any]:
    """
    Calls Groq using GROQ_MODEL with json_object mode and 25s timeout.
    Retries once on transient errors (rate limits, timeouts).
    """
    if not config.GROQ_API_KEY:
        raise ValueError("GROQ_API_KEY is not configured.")

    lang_name = LANGUAGE_NAMES.get(language, 'English')
    system_prompt = SYSTEM_INSTRUCTION.format(LANGUAGE_NAME=lang_name, LANGUAGE_CODE=language)

    user_prompt = f"""Please decode the following medical lab report text:

--- BEGIN REPORT TEXT ---
{text_content}
--- END REPORT TEXT ---

Return the strict JSON object."""

    last_error = None
    for attempt in range(max_retries + 1):
        try:
            client = Groq(api_key=config.GROQ_API_KEY, timeout=25.0)
            response = client.chat.completions.create(
                model=config.GROQ_MODEL,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                response_format={"type": "json_object"},
                temperature=0.1,
            )

            content = response.choices[0].message.content
            if not content:
                raise ValueError("Empty response from Groq.")

            parsed = json.loads(_clean_json_string(content))
            return parsed
        except Exception as e:
            last_error = e
            if _is_transient_error(e) and attempt < max_retries:
                logger.warning("[AI PIPELINE] Groq attempt %d failed with transient error: %s. Retrying...", attempt + 1, str(e))
                time.sleep(1.5 * (attempt + 1))  # Brief backoff: 1.5s, 3s
                continue
            raise

    raise last_error

# Strict JSON schema for Gemini fallback to ensure validation-passing output
GEMINI_FALLBACK_SCHEMA = {
    "type": "object",
    "properties": {
        "is_valid_lab_report": {"type": "boolean"},
        "report_title": {"type": "string"},
        "patient_summary": {"type": "string"},
        "audio_script": {"type": "string"},
        "biomarkers": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "category": {"type": "string"},
                    "value": {"type": "number"},
                    "unit": {"type": "string"},
                    "reference_min": {"type": "number"},
                    "reference_max": {"type": "number"},
                    "status": {"type": "string", "enum": ["LOW", "NORMAL", "HIGH"]},
                    "simple_explanation": {"type": "string"},
                    "action_tip": {"type": "string"}
                },
                "required": ["name", "category", "value", "unit", "reference_min", "reference_max", "status", "simple_explanation", "action_tip"]
            }
        },
        "doctor_questions": {
            "type": "array",
            "items": {"type": "string"},
            "minItems": 3,
            "maxItems": 3
        },
        "disclaimer": {"type": "string"}
    },
    "required": ["is_valid_lab_report", "report_title", "patient_summary", "audio_script", "biomarkers", "doctor_questions", "disclaimer"]
}

def _call_gemini_engine(
    text_content: Optional[str] = None,
    file_bytes: Optional[bytes] = None,
    mime_type: Optional[str] = None,
    language: SupportedLanguage = 'en',
    use_strict_schema: bool = False
) -> Dict[str, Any]:
    """
    Calls Gemini Flash using modern google-genai SDK for native multimodal OCR or text analysis.
    Includes smart model resilience across active Flash versions.
    When use_strict_schema=True, enforces strict JSON schema for validation-resilient output.
    """
    if not config.GEMINI_API_KEY:
        raise ValueError("GEMINI_API_KEY is not configured.")

    client = genai.Client(api_key=config.GEMINI_API_KEY)
    lang_name = LANGUAGE_NAMES.get(language, 'English')
    system_prompt = SYSTEM_INSTRUCTION.format(LANGUAGE_NAME=lang_name, LANGUAGE_CODE=language)

    contents = []

    if file_bytes and mime_type:
        part = types.Part.from_bytes(data=file_bytes, mime_type=mime_type)
        contents.append(part)
        prompt_text = f"{system_prompt}\n\nPlease inspect the attached medical lab report document/image directly and return the strict JSON object in {lang_name}."
        contents.append(prompt_text)
    else:
        prompt_text = f"{system_prompt}\n\nPlease decode the following medical lab report text:\n\n{text_content}\n\nReturn the strict JSON object in {lang_name}."
        contents.append(prompt_text)

    # Candidate models for high availability (trying configured first, then fallbacks)
    candidates = [config.GEMINI_MODEL, 'gemini-3.5-flash', 'gemini-3.8-flash', 'gemini-3.5-flash-lite']
    seen = set()
    model_list = [m for m in candidates if not (m in seen or seen.add(m))]

    last_error = None
    for model_name in model_list:
        try:
            logger.info("[AI PIPELINE] Attempting Gemini model: %s (strict_schema=%s)", model_name, use_strict_schema)
            config_params = types.GenerateContentConfig(
                response_mime_type="application/json",
                temperature=0.1,
            )
            if use_strict_schema:
                config_params.response_schema = GEMINI_FALLBACK_SCHEMA

            response = client.models.generate_content(
                model=model_name,
                contents=contents,
                config=config_params
            )

            if not response.text:
                raise ValueError(f"Empty response from Gemini model {model_name}.")

            parsed = json.loads(_clean_json_string(response.text))
            return parsed
        except Exception as e:
            last_error = e
            logger.warning("[AI PIPELINE] Gemini model %s failed: %s. Trying next candidate...", model_name, str(e))

    raise last_error or ValueError("All Gemini candidate models failed.")

def process_lab_report(
    file_bytes: bytes,
    filename: str,
    mime_type: str,
    language: SupportedLanguage = 'en',
    extracted_text: Optional[str] = None
) -> LabReportResponse:
    """
    Dual-engine router implementing:
    - Text-based PDF (>= 60 chars) -> Groq with automatic fallback to Gemini Flash
    - Scanned PDF (< 60 chars) -> Gemini Flash multimodal PDF OCR
    - Image (.jpg, .png, etc.) -> Gemini Flash Vision OCR
    """
    engine_used: str = "groq"
    result_data: Dict[str, Any] = {}
    is_pdf = filename.lower().endswith('.pdf') or mime_type == 'application/pdf'

    if is_pdf:
        # Check extracted text length
        text_length = len(extracted_text.strip()) if extracted_text else 0
        logger.info("PDF file '%s' has %d extracted text characters.", filename, text_length)

        if text_length >= 60 and extracted_text:
            # Privacy-first local PII auto-masking before any external LLM call
            masked_text, redaction_count = mask_pii(extracted_text)
            logger.info(
                "[PII MASKER] Stripped %d personal identifier(s) locally before AI analysis.",
                redaction_count
            )

            # Case 1: Text-based PDF -> Groq primary (with retry), automatic Gemini Flash fallback (with strict schema)
            try:
                logger.info("[AI PIPELINE] Routing text-based PDF to Groq engine (%s)...", config.GROQ_MODEL)
                result_data = _call_groq_engine(masked_text, language, max_retries=1)
                engine_used = "groq"
                logger.info("[AI PIPELINE] Successfully decoded report using Groq engine.")
            except Exception as e:
                logger.warning(
                    "[AI PIPELINE] Groq engine failed (%s). Triggering automatic fallback to Gemini Flash (%s) with strict schema...",
                    str(e), config.GEMINI_MODEL
                )
                try:
                    result_data = _call_gemini_engine(text_content=masked_text, language=language, use_strict_schema=True)
                    engine_used = "gemini"
                    logger.info("[AI PIPELINE] Successfully decoded report via Gemini Flash fallback with strict schema.")
                except Exception as gemini_err:
                    logger.error("[AI PIPELINE] Gemini fallback also failed: %s", str(gemini_err), exc_info=True)
                    raise gemini_err
        else:
            # Case 2: Scanned / image-only PDF -> Gemini Flash native multimodal PDF
            logger.info("[AI PIPELINE] PDF has insufficient text (< 60 chars). Routing raw PDF bytes to Gemini Flash Vision...", )
            result_data = _call_gemini_engine(file_bytes=file_bytes, mime_type="application/pdf", language=language)
            engine_used = "gemini"
            logger.info("[AI PIPELINE] Successfully decoded scanned PDF using Gemini Flash.")
    else:
        # Case 3: Image (jpg, png, webp) -> Gemini Flash native Vision OCR
        logger.info("[AI PIPELINE] Image uploaded (%s, mime: %s). Routing to Gemini Flash Vision...", filename, mime_type)
        result_data = _call_gemini_engine(file_bytes=file_bytes, mime_type=mime_type, language=language)
        engine_used = "gemini"
        logger.info("[AI PIPELINE] Successfully decoded image using Gemini Flash Vision.")

    # Guardrail 1: Scope check (handwritten prescription or non-lab report)
    if not result_data.get('is_valid_lab_report', True):
        rejection_reason = result_data.get(
            'rejection_reason',
            'Please upload a printed medical lab report (PDF or clear photo). Handwritten prescriptions are not supported for safety.'
        )
        logger.warning("[AI PIPELINE] Document rejected by clinical scope guardrail: %s", rejection_reason)
        raise NonLabReportException(rejection_reason)

    # Guardrail 2: Ensure exactly 3 doctor questions
    questions = result_data.get('doctor_questions', [])
    if len(questions) < 3:
        # Pad with general doctor questions if model returned fewer
        defaults = [
            "What specific dietary adjustments or supplements do you recommend based on these findings?",
            "How frequently should I repeat these blood tests to monitor progress?",
            "Are there any secondary symptoms I should monitor at home?"
        ]
        while len(questions) < 3:
            questions.append(defaults[len(questions)])
    elif len(questions) > 3:
        questions = questions[:3]
    result_data['doctor_questions'] = questions

    # Guardrail 3: Programmatic status consistency
    raw_biomarkers = result_data.get('biomarkers', [])
    normalized_biomarkers = _enforce_status_consistency(raw_biomarkers)
    result_data['biomarkers'] = normalized_biomarkers

    # Guardrail 4: Clean audio script (no markdown symbols)
    audio_script = result_data.get('audio_script', '')
    audio_script = re.sub(r'[*#_`~]', '', audio_script).strip()
    result_data['audio_script'] = audio_script

    result_data['language'] = language
    result_data['engine_used'] = engine_used
    result_data['pii_masked'] = bool(is_pdf and extracted_text and len(extracted_text.strip()) >= 60)

    # Validate against Pydantic schema with detailed error logging
    try:
        validated_response = LabReportResponse(**result_data)
    except Exception as validation_err:
        # Log detailed validation errors for debugging
        logger.error("[AI PIPELINE] Schema validation failed for language=%s engine=%s: %s", language, engine_used, str(validation_err))
        logger.error("[AI PIPELINE] Validation error details: %s", getattr(validation_err, 'errors', lambda: str(validation_err))())
        logger.debug("[AI PIPELINE] Failed result_data keys: %s", list(result_data.keys()))
        if 'biomarkers' in result_data:
            logger.debug("[AI PIPELINE] Biomarkers count: %d", len(result_data.get('biomarkers', [])))
            for i, b in enumerate(result_data.get('biomarkers', [])):
                logger.debug("[AI PIPELINE] Biomarker %d: %s", i, b)
        if 'doctor_questions' in result_data:
            logger.debug("[AI PIPELINE] Doctor questions: %s", result_data.get('doctor_questions'))
        raise

    logger.info(
        "[AI PIPELINE] Completed pipeline: %d biomarkers decoded, engine: %s, language: %s",
        len(validated_response.biomarkers), engine_used, language
    )
    return validated_response
