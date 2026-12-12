export type SupportedLanguage = 'en' | 'hi' | 'te' | 'gu' | 'ta' | 'mr' | 'bn' | 'kn' | 'ml' | 'or' | 'pa';

export type MarkerStatus = 'LOW' | 'NORMAL' | 'HIGH';

export interface Biomarker {
  name: string;               // e.g., "Hemoglobin (Hb)"
  category: string;           // e.g., "Complete Blood Count"
  value: number;              // e.g., 10.8
  unit: string;               // e.g., "g/dL"
  reference_min: number;      // e.g., 12.0
  reference_max: number;      // e.g., 15.5
  status: MarkerStatus;       // "LOW" | "NORMAL" | "HIGH"
  simple_explanation: string; // Plain-language explanation in selected language
  action_tip: string;         // Non-alarmist lifestyle/dietary context
}

export interface LabReportResponse {
  report_title: string;       // e.g., "Complete Blood Count & Lipid Profile"
  patient_summary: string;    // 2-3 sentence calm, plain-language overview
  audio_script: string;       // ~30-second spoken summary script in selected language
  language: SupportedLanguage;
  engine_used: 'groq' | 'gemini' | 'demo';
  pii_masked?: boolean;
  biomarkers: Biomarker[];
  doctor_questions: string[]; // Exactly 3 actionable, non-alarmist questions
  disclaimer: string;         // Mandatory medical disclaimer
}

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
  speechLocale: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', speechLocale: 'en-IN' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी', speechLocale: 'hi-IN' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు', speechLocale: 'te-IN' },
  { code: 'gu', label: 'Gujarati', nativeLabel: 'ગુજરાતી', speechLocale: 'gu-IN' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்', speechLocale: 'ta-IN' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी', speechLocale: 'mr-IN' },
  { code: 'bn', label: 'Bengali', nativeLabel: 'বাংলা', speechLocale: 'bn-IN' },
  { code: 'kn', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ', speechLocale: 'kn-IN' },
  { code: 'ml', label: 'Malayalam', nativeLabel: 'മലയാളം', speechLocale: 'ml-IN' },
  { code: 'or', label: 'Odia', nativeLabel: 'ଓଡ଼ିଆ', speechLocale: 'or-IN' },
  { code: 'pa', label: 'Punjabi', nativeLabel: 'ਪੰਜਾਬੀ', speechLocale: 'pa-IN' },
];
