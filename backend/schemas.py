from typing import List, Literal
from pydantic import BaseModel, Field

SupportedLanguage = Literal['en', 'hi', 'te', 'gu', 'ta', 'mr', 'bn', 'kn', 'ml', 'or', 'pa']
MarkerStatus = Literal['LOW', 'NORMAL', 'HIGH']

class Biomarker(BaseModel):
    name: str = Field(..., description="Biomarker name, e.g. Hemoglobin (Hb)")
    category: str = Field(..., description="Clinical category, e.g. Complete Blood Count")
    value: float = Field(..., description="Numerical lab value")
    unit: str = Field(..., description="Measurement unit, e.g. g/dL, mg/dL, %")
    reference_min: float = Field(..., description="Lower clinical benchmark")
    reference_max: float = Field(..., description="Upper clinical benchmark")
    status: MarkerStatus = Field(..., description="Clinical status: LOW, NORMAL, or HIGH")
    simple_explanation: str = Field(..., description="Plain-language explanation in requested language")
    action_tip: str = Field(..., description="Non-alarmist lifestyle/dietary tip in requested language")

class LabReportResponse(BaseModel):
    report_title: str = Field(..., description="e.g. Complete Blood Count & Metabolic Profile")
    patient_summary: str = Field(..., description="2-3 sentence calm overview in requested language")
    audio_script: str = Field(..., description="~30-second spoken summary, max 75 words, no markdown/symbols")
    language: SupportedLanguage
    engine_used: Literal['groq', 'gemini']
    pii_masked: bool = Field(True, description="Whether local PII auto-masking was applied")
    biomarkers: List[Biomarker] = Field(..., description="List of decoded biomarkers")
    doctor_questions: List[str] = Field(..., min_length=3, max_length=3, description="Exactly 3 actionable questions")
    disclaimer: str = Field(..., description="Mandatory medical disclaimer in requested language")

class TTSRequest(BaseModel):
    text: str = Field(..., min_length=1, description="Text to synthesize")
    language: SupportedLanguage = Field('en', description="Target language code: en, hi, te, gu")
