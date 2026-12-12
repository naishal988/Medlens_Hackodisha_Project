import { LabReportResponse, SupportedLanguage } from '../types/medlens';
import { SAMPLE_REPORTS } from '../data/sampleReport';

/**
 * Default production backend URL. Can be overridden via VITE_API_BASE_URL environment variable.
 * Trailing slash is stripped to ensure clean URL concatenation.
 */
const DEFAULT_API_BASE_URL = 'https://medlens-hackodisha-project.onrender.com';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL).replace(/\/+$/, '');

/**
 * Sends multipart/form-data (file, language) to POST ${VITE_API_BASE_URL}/api/analyze
 */
export async function analyzeReport(file: File, language: SupportedLanguage): Promise<LabReportResponse> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('language', language);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 35000); // 35s timeout for AI OCR/processing

    const response = await fetch(`${API_BASE_URL}/api/analyze`, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorMessage = `Server error (${response.status})`;
      try {
        const errorJson = await response.json();
        if (errorJson.error || errorJson.message) {
          errorMessage = errorJson.error || errorJson.message;
        }
      } catch {
        // use status text fallback
        if (response.statusText) errorMessage = response.statusText;
      }
      throw new Error(errorMessage);
    }

    const data: LabReportResponse = await response.json();
    return data;
  } catch (err: unknown) {
    if (err instanceof Error) {
      if (err.name === 'AbortError') {
        throw new Error('Analysis request timed out. Please check your network or try our 1-Click Demo Mode.');
      }
      // If server is not reachable, provide friendly guidance
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        throw new Error(`Unable to connect to MedLens backend at ${API_BASE_URL}. Use "Try Sample Blood Report" for instant offline evaluation!`);
      }
      throw err;
    }
    throw new Error('An unexpected error occurred while analyzing the report.');
  }
}

/**
 * Sends JSON { text, language } to POST ${VITE_API_BASE_URL}/api/tts
 * Returns an audio Blob (audio/mpeg). If the request fails, times out, or returns 204 (voice unavailable),
 * returns null so the UI seamlessly falls back to browser window.speechSynthesis.
 */
export async function fetchAudioSummary(text: string, language: SupportedLanguage): Promise<Blob | null> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s timeout

    const response = await fetch(`${API_BASE_URL}/api/tts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, language }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    // 204 No Content = voice unavailable, use browser fallback
    if (response.status === 204) {
      console.info(`MedLens TTS: Voice unavailable for ${language}, falling back to browser speech synthesis.`);
      return null;
    }

    if (!response.ok) {
      console.warn(`MedLens TTS API returned status ${response.status}. Falling back to browser speech synthesis.`);
      return null;
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('audio')) {
      console.warn(`MedLens TTS API returned non-audio content-type (${contentType}). Falling back to browser speech synthesis.`);
      return null;
    }

    const blob = await response.blob();
    if (blob.size < 100) {
      return null;
    }
    return blob;
  } catch (error) {
    console.warn('MedLens TTS API request failed. Gracefully falling back to browser SpeechSynthesis:', error);
    return null;
  }
}

/**
 * Simulates a brief 1.2s scanning animation and returns the sample report
 * with ZERO backend dependency.
 */
export async function getSampleReport(language: SupportedLanguage): Promise<LabReportResponse> {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return SAMPLE_REPORTS[language] || SAMPLE_REPORTS.en;
}

/**
 * Speech Locale map for web SpeechSynthesis fallback
 */
export const LOCALE_MAP: Record<SupportedLanguage, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  te: 'te-IN',
  gu: 'gu-IN',
  ta: 'ta-IN',
  mr: 'mr-IN',
  bn: 'bn-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  or: 'or-IN',
  pa: 'pa-IN',
};

function selectRegionalVoice(
  voices: SpeechSynthesisVoice[],
  targetLocale: string,
  language: SupportedLanguage
): SpeechSynthesisVoice | undefined {
  const normalizedTarget = targetLocale.toLowerCase();
  const langPrefix = language.toLowerCase();

  return (
    voices.find((v) => v.lang.replace('_', '-').toLowerCase() === normalizedTarget) ||
    voices.find((v) => v.lang.replace('_', '-').toLowerCase().startsWith(normalizedTarget)) ||
    voices.find((v) => v.lang.replace('_', '-').toLowerCase().startsWith(`${langPrefix}-`)) ||
    voices.find((v) => v.lang.toLowerCase() === langPrefix)
  );
}

/**
 * Speaks text using the browser's built-in SpeechSynthesis API as high-reliability fallback
 */
export function speakWithBrowser(
  text: string,
  language: SupportedLanguage,
  onEnd?: () => void,
  onError?: () => void
): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported in this browser.');
    onError?.();
    return () => {};
  }

  // Cancel any ongoing utterance
  window.speechSynthesis.cancel();

  let cancelled = false;
  let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
  const targetLocale = LOCALE_MAP[language] || 'en-IN';

  const startSpeaking = (voices: SpeechSynthesisVoice[]) => {
    if (cancelled) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = targetLocale;
    utterance.rate = 0.95; // slightly slower for clinical clarity
    utterance.pitch = 1.0;

    const matchedVoice = selectRegionalVoice(voices, targetLocale, language);
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => {
      if (!cancelled) onEnd?.();
    };

    utterance.onerror = () => {
      if (!cancelled) onError?.();
    };

    window.speechSynthesis.speak(utterance);
  };

  const initialVoices = window.speechSynthesis.getVoices();
  if (initialVoices.length > 0) {
    startSpeaking(initialVoices);
  } else {
    // Chrome/Edge load voices asynchronously; wait briefly for voiceschanged before speaking
    const handleVoicesChanged = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      startSpeaking(window.speechSynthesis.getVoices());
    };

    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
    fallbackTimer = setTimeout(() => {
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
      startSpeaking(window.speechSynthesis.getVoices());
    }, 300);
  }

  return () => {
    cancelled = true;
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
    }
    window.speechSynthesis.cancel();
  };
}
