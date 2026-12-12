import os
import sys
import io
import logging

# Ensure backend directory is in Python path for direct script execution
_BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
if _BACKEND_DIR not in sys.path:
    sys.path.insert(0, _BACKEND_DIR)

from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from pydantic import ValidationError

import config
from schemas import LabReportResponse, TTSRequest
from services.pdf_parser import extract_text_and_tables_from_pdf
from services.ai_pipeline import process_lab_report, NonLabReportException
from services.tts_service import generate_speech

# Configure structured logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s [%(levelname)s] [%(name)s] %(message)s',
    datefmt='%Y-%m-%d %H:%M:%S'
)
logger = logging.getLogger('medlens.app')

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = config.MAX_CONTENT_LENGTH

# Enable CORS for frontend clients (local, Render, Cloudflare Workers)
CORS(
    app,
    resources={
        r"/*": {
            "origins": "*",
            "methods": ["GET", "POST", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"]
        }
    }
)

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint for Render, uptime monitors, and frontend verification."""
    return jsonify({
        "status": "ok",
        "service": "medlens-api",
        "groq_model": config.GROQ_MODEL,
        "gemini_model": config.GEMINI_MODEL,
        "supported_languages": ["en", "hi", "te", "gu", "ta", "mr", "bn", "kn", "ml", "or", "pa"]
    }), 200

@app.route('/api/analyze', methods=['POST'])
def analyze_report():
    """
    Accepts multipart/form-data with:
    - file: Lab report document (.pdf, .jpg, .jpeg, .png, .webp) up to 10MB
    - language: 'en' | 'hi' | 'te' | 'gu'
    """
    if 'file' not in request.files:
        logger.warning("Upload request missing 'file' field.")
        return jsonify({"error": "No file uploaded. Please attach a medical lab report."}), 400

    file = request.files['file']
    if not file or file.filename == '':
        logger.warning("Uploaded file has empty filename.")
        return jsonify({"error": "Selected file is empty."}), 400

    filename = file.filename or 'upload'
    mime_type = file.mimetype or 'application/octet-stream'
    language = request.form.get('language', 'en').lower().strip()

    supported_languages = ['en', 'hi', 'te', 'gu', 'ta', 'mr', 'bn', 'kn', 'ml', 'or', 'pa']
    if language not in supported_languages:
        language = 'en'

    logger.info("Received analyze request: file='%s', mime='%s', language='%s'", filename, mime_type, language)

    # Read file bytes in memory
    try:
        file_bytes = file.read()
    except Exception as e:
        logger.error("Failed to read uploaded file bytes: %s", str(e))
        return jsonify({"error": "Failed to read uploaded file."}), 400

    if len(file_bytes) == 0:
        return jsonify({"error": "The uploaded file is 0 bytes."}), 400

    # If PDF, attempt local text and table extraction first
    extracted_text = ""
    is_pdf = filename.lower().endswith('.pdf') or 'pdf' in mime_type.lower()
    if is_pdf:
        try:
            extracted_text = extract_text_and_tables_from_pdf(file_bytes)
        except Exception as e:
            logger.warning("Local PDF parsing encountered an issue: %s", str(e))
            extracted_text = ""

    # Execute AI Pipeline
    try:
        response_model = process_lab_report(
            file_bytes=file_bytes,
            filename=filename,
            mime_type=mime_type,
            language=language, # type: ignore
            extracted_text=extracted_text
        )
        return jsonify(response_model.model_dump()), 200

    except NonLabReportException as e:
        logger.warning("Rejected non-lab report: %s", str(e))
        return jsonify({"error": str(e)}), 400

    except ValidationError as e:
        # Log detailed validation errors for debugging regional language issues
        logger.error("Response schema validation failed: %s", str(e))
        logger.error("Validation error details: %s", e.errors())
        return jsonify({
            "error": "Decoded report failed validation standards. Please try again.",
            "details": "Validation error occurred during report processing."
        }), 502

    except Exception as e:
        logger.error("Unhandled error processing lab report: %s", str(e), exc_info=True)
        return jsonify({"error": f"Failed to analyze report: {str(e)}"}), 500

@app.route('/api/tts', methods=['POST'])
def text_to_speech():
    """
    Accepts JSON:
    {
      "text": "...",
      "language": "en | hi | te | gu | ta | mr | bn | kn | ml | or | pa"
    }
    Returns: audio/mpeg binary stream, or 204 No Content if voice unavailable (frontend falls back to browser speech synthesis)
    """
    data = request.get_json(silent=True)
    if not data or not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON body. Expected { 'text': '...', 'language': '...' }"}), 400

    try:
        req = TTSRequest(**data)
    except ValidationError as e:
        return jsonify({"error": "Invalid request fields", "details": e.errors()}), 400

    try:
        audio_buffer = generate_speech(req.text, req.language)
        if audio_buffer is None:
            # Voice unavailable - signal frontend to use browser speech synthesis
            logger.info("TTS voice unavailable for language '%s', returning 204 for browser fallback.", req.language)
            return '', 204
        return send_file(
            audio_buffer,
            mimetype="audio/mpeg",
            as_attachment=False,
            download_name=f"medlens_summary_{req.language}.mp3"
        )
    except Exception as e:
        logger.error("TTS generation failed: %s", str(e), exc_info=True)
        return jsonify({"error": "Speech synthesis service temporarily unavailable."}), 500

# Error Handlers
@app.errorhandler(413)
def file_too_large(e):
    return jsonify({"error": "File size exceeds the 10MB limit."}), 413

@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Endpoint not found."}), 404

@app.errorhandler(500)
def internal_error(e):
    return jsonify({"error": "Internal server error."}), 500

if __name__ == '__main__':
    logger.info("Starting MedLens Flask API on port %d...", config.PORT)
    app.run(host='0.0.0.0', port=config.PORT, debug=True)
