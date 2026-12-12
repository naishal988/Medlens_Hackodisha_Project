import sys
import os
from pathlib import Path

# Add backend directory to path
backend_dir = str(Path(__file__).resolve().parent)
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

import unittest
import json
from app import app
from schemas import LabReportResponse, Biomarker

class MedLensBackendTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_health_endpoint(self):
        response = self.client.get('/health')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertEqual(data.get('status'), 'ok')
        self.assertEqual(data.get('service'), 'medlens-api')
        self.assertIn('groq_model', data)
        self.assertIn('gemini_model', data)
        print("[PASS] /health endpoint returned 200 OK with correct schema:", data)

    def test_tts_endpoint_validation(self):
        # Empty body
        response = self.client.post('/api/tts', json={})
        self.assertEqual(response.status_code, 400)
        print("[PASS] /api/tts rejected empty body with 400")

    def test_schema_conformance(self):
        # Verify sample response passes strict Pydantic validation
        sample = {
            "report_title": "Complete Blood Count & Metabolic Profile",
            "patient_summary": "Your kidneys are healthy, but hemoglobin is mildly low.",
            "audio_script": "Hello, your blood tests show strong kidney health and mildly low hemoglobin.",
            "language": "en",
            "engine_used": "groq",
            "biomarkers": [
                {
                    "name": "Hemoglobin (Hb)",
                    "category": "Complete Blood Count",
                    "value": 10.6,
                    "unit": "g/dL",
                    "reference_min": 12.0,
                    "reference_max": 15.5,
                    "status": "LOW",
                    "simple_explanation": "Carries oxygen throughout the body.",
                    "action_tip": "Include iron-rich foods in diet."
                }
            ],
            "doctor_questions": [
                "Should I take an iron supplement?",
                "When should I repeat this test?",
                "Are there dietary changes to prioritize?"
            ],
            "disclaimer": "MedLens is an educational tool, not a clinical diagnosis."
        }

        validated = LabReportResponse(**sample)
        self.assertEqual(validated.language, 'en')
        self.assertEqual(len(validated.doctor_questions), 3)
        self.assertEqual(validated.biomarkers[0].status, 'LOW')
        print("[PASS] Pydantic schema validation successful for LabReportResponse")

if __name__ == '__main__':
    unittest.main()
