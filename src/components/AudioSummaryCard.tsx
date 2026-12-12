import React, { useState, useRef, useEffect } from 'react';
import { Biomarker, SupportedLanguage, SUPPORTED_LANGUAGES } from '../types/medlens';
import { fetchAudioSummary, speakWithBrowser } from '../services/api';
import { useTranslation } from '../i18n/translations';
import { Play, Pause, RotateCcw, Volume2, Activity, CheckCircle2, AlertTriangle, MessageCircle } from 'lucide-react';

interface AudioSummaryCardProps {
  reportTitle: string;
  patientSummary: string;
  audioScript: string;
  language: SupportedLanguage;
  engineUsed: 'groq' | 'gemini' | 'demo';
  attentionCount: number;
  normalCount: number;
  biomarkers: Biomarker[];
  doctorQuestions: string[];
}

interface WhatsAppLabelSet {
  attentionHeading: string;
  allNormal: string;
  questionsHeading: string;
  footer: string;
}

const WHATSAPP_LABELS: Partial<Record<SupportedLanguage, WhatsAppLabelSet>> & { en: WhatsAppLabelSet } = {
  en: {
    attentionHeading: 'Markers Needing Attention:',
    allNormal: 'All checked biomarkers are within normal reference ranges.',
    questionsHeading: 'Questions to Ask the Doctor:',
    footer: 'Decoded safely with MedLens (Educational summary — please consult your doctor).',
  },
  hi: {
    attentionHeading: 'ध्यान देने योग्य परिणाम:',
    allNormal: 'सभी जांचे गए बायोमार्कर सामान्य सीमा के भीतर हैं।',
    questionsHeading: 'डॉक्टर से पूछने के लिए प्रश्न:',
    footer: 'MedLens द्वारा सुरक्षित रूप से डिकोड किया गया (शैक्षिक सारांश — कृपया अपने डॉक्टर से परामर्श लें)।',
  },
  te: {
    attentionHeading: 'శ్రద్ధ వహించాల్సిన ఫలితాలు:',
    allNormal: 'పరీక్షించిన అన్ని బయోమార్కర్లు సాధారణ పరిధిలో ఉన్నాయి.',
    questionsHeading: 'డాక్టర్‌ని అడగవలసిన ప్రశ్నలు:',
    footer: 'MedLens తో సురక్షితంగా విశ్లేషించబడింది (విద్యాపరమైన సారాంశం — దయచేసి మీ డాక్టర్‌ను సంప్రదించండి).',
  },
  gu: {
    attentionHeading: 'ધ્યાન આપવા જેવા પરિણામો:',
    allNormal: 'તપાસાયેલા તમામ બાયોમાર્કર્સ સામાન્ય શ્રેણીમાં છે.',
    questionsHeading: 'ડૉક્ટરને પૂછવાના પ્રશ્નો:',
    footer: 'MedLens દ્વારા સુરક્ષિત રીતે ડિકોડ કરેલ (શૈક્ષણિક સારાંશ — કૃપા કરીને તમારા ડૉક્ટરની સલાહ લો).',
  },
  ta: {
    attentionHeading: 'கவனம் தேவைப்படும் نتைஜுகள்:',
    allNormal: 'சோதிக்கப்பட்ட எல்லா பயோமார்க்கர்களும் இயக்க நிலைகளுக்குள் உள்ளன.',
    questionsHeading: 'மருத்துவரிடம் கேட்க வேண்டிய கேள்விகள்:',
    footer: 'MedLens மூலம் பாதுகாப்பாக ஏற்று விளக்கப்பட்டுள்ளது (கல்வி சார்ந்த சுருக்கம் — தயவுசெய்து உங்கள் மருத்துவரை அணுகவும்).',
  },
  mr: {
    attentionHeading: 'लक्ष वेधणारे निकाल:',
    allNormal: 'तपासलेले सर्व बायोमार्कर्स सामान्य श्रेणीत आहेत.',
    questionsHeading: 'डॉक्टरला विचारणारे प्रश्न:',
    footer: 'MedLens द्वारे सुरक्षितपणे डीकोड केलेले (शैक्षणिक सारांश — कृपया आपले डॉक्टर सल्ला घ्या).',
  },
  bn: {
    attentionHeading: 'লক্ষ্য করা প্রয়োজনীয় ফলাফল:',
    allNormal: 'পরীক্ষিত সকল বায়োমার্কারই সাধারণ পরিসীমার মধ্যে রয়েছে।',
    questionsHeading: 'ডাক্তারকে জিজ্ঞেস করার প্রশ্ন:',
    footer: 'MedLens দিয়ে নিরাপদে ডিকোড করা হয়েছে (শিক্ষামূলক সারসংক্ষেপ — অনুগ্রহ করে আপনার ডাক্তারसे পরামর্শ নিন)।',
  },
  kn: {
    attentionHeading: 'ಗಮನಾರ್ಹ ಫಲಿತಾಂಶಗಳು:',
    allNormal: 'ಪರಿಶೀಲಿಸಿದ ಎಲ್ಲ ಬಯೋಮಾರ್ಕರ್‌ಗಳು ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಇವೆ.',
    questionsHeading: 'ವೈದ್ಯರಿಂದ ಕೇಳಬೇಕಾದ ಪ್ರಶ್ನೆಗಳು:',
    footer: 'MedLens ಮೂಲಕ ಸುರಕ್ಷಿತವಾಗಿ ಡಿಕೋಡ್ ಮಾಡಲಾಗಿದೆ (ಶೈಕ್ಷಣಿಕ ಸಾರಾಂಶ — ದಯವಿಟ್ಟು ನಿಮ್ಮ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ).',
  },
  ml: {
    attentionHeading: 'ശ്രദ്ധ ആവശ്യമായ ഫലങ്ങൾ:',
    allNormal: 'പരിശോധിച്ച എല്ലാ ബയോമാർക്കറുകളും സാധാരണ പരിധികളിലാണ്.',
    questionsHeading: 'ഡോക്ടറോട് ചോദിക്കേണ്ട ചോദ്യങ്ങൾ:',
    footer: 'MedLens വഴി സുരക്ഷിതമായി ഡീകോഡ് ചെയ്തത് (വിദ്യാഭ്യാസ സാഹചര്യത്തിൽ — ദയവായി നിങ്ങളുടെ ഡോക്ടറെ സമീപിക്കുക).',
  },
  or: {
    attentionHeading: 'ଧ୍ୟାନ ଦେବା ଯୋଗ୍ୟ ଫଳାଫଳ:',
    allNormal: 'ପରୀକ୍ଷା କରାଯାଇଥିବା ସବୁ ବାୟୋମାର୍କରଗୁଡ଼ିକ ସାଧାରଣ ସୀମାରେ ଅଛି।',
    questionsHeading: 'ଡାକ୍ଟରଙ୍କୁ ପୁଛିବା ପ୍ରଶ୍ନ:',
    footer: 'MedLens ଦ୍ୱାରା ସୁରକ୍ଷିତ ଭାବରେ ଡିକୋଡ୍ କରାଯାଇଛି (ଶୈକ୍ଷଣିକ ସାରାଂଶ — ଦୟାକରି ଆପଣଙ୍କର ଡାକ୍ଟରଙ୍କୁ ସମ୍ପର୍କ କରନ୍ତୁ)।',
  },
  pa: {
    attentionHeading: 'ਧਿਆਨ ਦੇਉਣ ਯੋਗ ਨਤੀਜੇ:',
    allNormal: 'ਪੜਤਾਲ ਕੀਤੇ ਗਏ ਸਾਰੇ ਬਾਇਓਮਾਰਕਰ ਆਮ ਸ਼੍ਰੇਣੀਆਂ ਵਿੱਚ ਹਨ।',
    questionsHeading: 'ਡਾਕਟਰ ਤੋਂ ਪੁੱਛਣ ਵਾਲੇ ਸਵਾਲ:',
    footer: 'MedLens ਰਾਹੀਂ ਸੁਰੱਖਿਅਤ ਤਰੀਕੇ ਨਾਲ ਡੀਕੋਡ ਕੀਤਾ ਗਿਆ (ਸ਼ਿਕਸ਼ਾਤਮਕ ਸਾਰ — ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਡਾਕਟਰ ਤੋਂ ਸਲਾਹ ਲਓ)।',
  },
};

export const AudioSummaryCard: React.FC<AudioSummaryCardProps> = ({
  reportTitle,
  patientSummary,
  audioScript,
  language,
  engineUsed,
  attentionCount,
  normalCount,
  biomarkers,
  doctorQuestions,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState<boolean>(false);
  const [audioMode, setAudioMode] = useState<'server' | 'browser' | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cancelSpeechRef = useRef<(() => void) | null>(null);

  const t = useTranslation(language);
  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === language);
  const langLabel = currentLangObj ? currentLangObj.nativeLabel : 'Audio';

  useEffect(() => {
    stopPlayback();
  }, [language, audioScript]);

  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, []);

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (cancelSpeechRef.current) {
      cancelSpeechRef.current();
      cancelSpeechRef.current = null;
    }
    setIsPlaying(false);
    setIsLoadingAudio(false);
  };

  const handleTogglePlay = async () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    stopPlayback();
    setIsLoadingAudio(true);

    try {
      const blob = await fetchAudioSummary(audioScript, language);

      if (blob) {
        const audioUrl = URL.createObjectURL(blob);
        const audio = new Audio(audioUrl);
        audioRef.current = audio;
        setAudioMode('server');

        audio.onended = () => {
          setIsPlaying(false);
          URL.revokeObjectURL(audioUrl);
        };

        audio.onerror = () => {
          console.warn('Audio playback error, falling back to browser speech synthesis.');
          fallbackToSpeechSynthesis();
        };

        await audio.play();
        setIsLoadingAudio(false);
        setIsPlaying(true);
      } else {
        fallbackToSpeechSynthesis();
      }
    } catch {
      fallbackToSpeechSynthesis();
    }
  };

  const fallbackToSpeechSynthesis = () => {
    setAudioMode('browser');
    setIsLoadingAudio(false);
    setIsPlaying(true);

    const cancel = speakWithBrowser(
      audioScript,
      language,
      () => {
        setIsPlaying(false);
      },
      () => {
        setIsPlaying(false);
      }
    );
    cancelSpeechRef.current = cancel;
  };

  const buildWhatsAppUrl = () => {
    const labels = WHATSAPP_LABELS[language] || WHATSAPP_LABELS.en;
    const abnormalMarkers = biomarkers.filter((b) => b.status === 'LOW' || b.status === 'HIGH');

    const abnormalSection =
      abnormalMarkers.length > 0
        ? [
            labels.attentionHeading,
            ...abnormalMarkers.map(
              (b) =>
                `- ${b.name}: ${b.value} ${b.unit} (${b.status}, Ref: ${b.reference_min}-${b.reference_max} ${b.unit})`
            ),
          ].join('\n')
        : labels.allNormal;

    const questionsSection = [
      labels.questionsHeading,
      ...doctorQuestions.map((q, idx) => `${idx + 1}. ${q}`),
    ].join('\n');

    const summaryText = [
      `*${reportTitle}*`,
      '',
      patientSummary,
      '',
      abnormalSection,
      '',
      questionsSection,
      '',
      labels.footer,
    ].join('\n');

    return `https://wa.me/?text=${encodeURIComponent(summaryText)}`;
  };

  return (
    <div className="w-full spatial-glass p-5 sm:p-7 transition-all">
      {/* Header Badges & Engine Info */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
        <div className="flex items-center gap-2">
          <span className="spatial-pill rounded-full inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-teal-300 border border-teal-400/30 shadow-sm">
            <Activity className="w-3.5 h-3.5 text-teal-400" />
            {t.audio.overviewBadge}
          </span>
          <span className="text-xs text-slate-500">•</span>
          <span className="text-xs text-slate-400 font-medium capitalize">
            {t.audio.engineLabel}: {engineUsed === 'demo' ? t.audio.sampleVerified : engineUsed}
          </span>
        </div>

        {/* Luminous Translucent Status Counters */}
        <div className="flex items-center gap-2 text-xs font-semibold">
          {attentionCount > 0 && (
            <span className="spatial-pill rounded-full inline-flex items-center gap-1.5 px-3 py-1 bg-rose-500/15 border-rose-400/30 text-rose-300 shadow-sm">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
              {attentionCount} {t.audio.needAttentionSuffix}
            </span>
          )}
          <span className="spatial-pill rounded-full inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/15 border-emerald-400/30 text-emerald-300 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            {normalCount} {t.audio.normalSuffix}
          </span>
        </div>
      </div>

      {/* Report Title */}
      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-50 tracking-tight leading-snug">
        {reportTitle}
      </h2>

      {/* Patient Friendly Calm Summary in Spatial Well */}
      <p className="mt-3.5 text-slate-200 text-sm sm:text-base leading-relaxed font-normal spatial-well p-4 sm:p-5">
        {patientSummary}
      </p>

      {/* Spoken 30-Second Audio Section (Spatial Well Audio Bar) */}
      <div className="mt-4 pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 spatial-well p-3.5 sm:p-4">
        <div className="flex items-center gap-3.5">
          {/* Circular Spatial Primary Button with Glowing Ring on Play */}
          <button
            onClick={handleTogglePlay}
            disabled={isLoadingAudio}
            className={`flex items-center justify-center w-12 h-12 rounded-full font-semibold transition-all duration-300 active:scale-95 shrink-0 ${
              isPlaying
                ? 'bg-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.6)] border border-rose-300/40'
                : 'spatial-btn-primary shadow-[0_0_18px_rgba(45,212,191,0.4)]'
            }`}
            aria-label={isPlaying ? 'Pause audio summary' : `Listen in ${langLabel}`}
          >
            {isLoadingAudio ? (
              <div className="w-5 h-5 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5 text-slate-950" />
            )}
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-teal-400" />
                {t.audio.listenIn} {langLabel}
              </span>
              <span className="spatial-pill rounded-full text-[10px] font-bold text-teal-300 px-2 py-0.5 border border-teal-400/30">
                {t.audio.durationBadge}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              {isPlaying
                ? audioMode === 'browser'
                  ? t.audio.playingBrowser
                  : t.audio.playingServer
                : t.audio.audioSubtitle}
            </p>
          </div>
        </div>

        {/* Audio Waveform Animation in #2DD4BF, Replay Button & 1-Click WhatsApp Family Share */}
        <div className="flex flex-wrap items-center gap-2.5 self-stretch sm:self-center justify-end">
          {isPlaying && (
            <div className="flex items-center gap-1.5 h-7 px-3 py-1 rounded-full spatial-pill border border-teal-400/40 bg-teal-500/15">
              <span className="w-1 bg-[#2DD4BF] rounded-full wave-bar-1 shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
              <span className="w-1 bg-[#2DD4BF] rounded-full wave-bar-2 shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
              <span className="w-1 bg-[#2DD4BF] rounded-full wave-bar-3 shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
              <span className="w-1 bg-[#2DD4BF] rounded-full wave-bar-4 shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
              <span className="w-1 bg-[#2DD4BF] rounded-full wave-bar-5 shadow-[0_0_8px_rgba(45,212,191,0.8)]"></span>
            </div>
          )}

          {isPlaying && (
            <button
              onClick={stopPlayback}
              className="spatial-pill min-w-[40px] min-h-[40px] p-2 rounded-full text-slate-300 hover:text-white transition-colors flex items-center justify-center"
              title={t.audio.stopAudio}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="spatial-pill rounded-full inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[42px] text-xs font-bold bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 hover:bg-emerald-500/25 hover:text-emerald-200 transition-all active:scale-95"
            title={t.audio.shareWhatsApp}
          >
            <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{t.audio.shareWhatsApp}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
