import React, { useState } from 'react';
import { HelpCircle, Copy, Check, MessageSquareShare } from 'lucide-react';
import { SupportedLanguage } from '../types/medlens';
import { useTranslation } from '../i18n/translations';

interface DoctorQuestionsCardProps {
  questions: string[];
  language?: SupportedLanguage;
}

export const DoctorQuestionsCard: React.FC<DoctorQuestionsCardProps> = ({
  questions,
  language = 'en',
}) => {
  const t = useTranslation(language);
  const [copied, setCopied] = useState<boolean>(false);

  const formattedQuestionsText = questions
    .map((q, idx) => `${idx + 1}. ${q}`)
    .join('\n\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `MedLens Lab Report Questions for Doctor:\n\n${formattedQuestionsText}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = formattedQuestionsText;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `*MedLens Lab Summary - Questions to Ask My Doctor:*\n\n${formattedQuestionsText}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="w-full spatial-glass p-5 sm:p-7 transition-all">
      {/* Card Header with Copy Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="spatial-pill p-2.5 rounded-full border border-teal-400/30 text-teal-300 shadow-sm">
            <HelpCircle className="w-5 h-5 text-teal-400" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-50 tracking-tight">
              {t.questions.title}
            </h3>
            <p className="text-xs text-slate-300">
              {t.questions.subtitle}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleCopy}
            className={`spatial-pill rounded-full inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
              copied
                ? 'spatial-pill-active text-emerald-300 border-emerald-400/40'
                : 'text-slate-200 hover:text-teal-300'
            }`}
            title="Copy questions to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.questions.copiedBtn}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>{t.questions.copyBtn}</span>
              </>
            )}
          </button>

          <button
            onClick={handleShareWhatsApp}
            className="spatial-pill rounded-full inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:text-emerald-300 transition-colors active:scale-95 border-emerald-400/30"
            title={t.questions.whatsappBtn}
          >
            <MessageSquareShare className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden xs:inline">{t.questions.whatsappBtn}</span>
          </button>
        </div>
      </div>

      {/* Numbered Questions List with Translucent Circular Number Badges */}
      <div className="mt-4 space-y-3">
        {questions.map((question, index) => (
          <div
            key={index}
            className="spatial-well flex items-start gap-3.5 p-4 rounded-2xl transition-colors"
          >
            {/* Translucent circular number badge */}
            <div className="w-6 h-6 rounded-full bg-teal-400/15 text-teal-300 border border-teal-400/30 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 shadow-[0_0_8px_rgba(45,212,191,0.25)]">
              {index + 1}
            </div>
            <p className="text-xs sm:text-[14px] text-slate-100 font-medium leading-relaxed">
              {question}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
