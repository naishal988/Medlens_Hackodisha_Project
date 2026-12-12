import React from 'react';
import { Info, Lock, Activity, Stethoscope } from 'lucide-react';
import { SupportedLanguage } from '../types/medlens';
import { useTranslation } from '../i18n/translations';

interface DisclaimerBannerProps {
  disclaimerText: string;
  language?: SupportedLanguage;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({
  disclaimerText,
  language = 'en',
}) => {
  const t = useTranslation(language);
  return (
    <footer className="w-full mt-6 mb-8 pt-4 border-t border-white/10">
      <div className="spatial-well p-4 sm:p-5 rounded-2xl flex items-start gap-3.5">
        <div className="spatial-pill p-2 rounded-xl text-teal-400 border border-teal-400/30 shrink-0 mt-0.5">
          <Info className="w-5 h-5 text-teal-400" />
        </div>
        <div className="space-y-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            {t.disclaimer.heading}
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed font-normal">
            {disclaimerText}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Lock className="w-3.5 h-3.5 text-teal-400" />
              {t.disclaimer.privacyLabel}
            </span>
            <span className="text-slate-600">•</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Stethoscope className="w-3.5 h-3.5 text-teal-400" />
              {t.disclaimer.notDiagnosisLabel}
            </span>
            <span className="text-slate-600">•</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Activity className="w-3.5 h-3.5 text-teal-400" />
              {t.disclaimer.versionLabel}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
