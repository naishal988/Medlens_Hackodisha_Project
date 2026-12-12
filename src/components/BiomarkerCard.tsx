import React from 'react';
import { Biomarker, MarkerStatus, SupportedLanguage } from '../types/medlens';
import { useTranslation } from '../i18n/translations';
import { RangeBar } from './RangeBar';
import { Info, Lightbulb, CheckCircle2, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';

interface BiomarkerCardProps {
  biomarker: Biomarker;
  language?: SupportedLanguage;
}

export const BiomarkerCard: React.FC<BiomarkerCardProps> = ({ biomarker, language = 'en' }) => {
  const t = useTranslation(language);
  const {
    name,
    category,
    value,
    unit,
    reference_min,
    reference_max,
    status,
    simple_explanation,
    action_tip,
  } = biomarker;

  // Luminous Translucent Status Badge
  const getStatusBadge = (s: MarkerStatus) => {
    switch (s) {
      case 'NORMAL':
        return {
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />,
          label: t.biomarker.statusNormal,
          classes: 'bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.2)]',
          dotClass: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]',
        };
      case 'LOW':
        return {
          icon: <ArrowDownCircle className="w-3.5 h-3.5 text-amber-300" />,
          label: t.biomarker.statusLow,
          classes: 'bg-amber-500/15 border border-amber-400/30 text-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.2)]',
          dotClass: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]',
        };
      case 'HIGH':
        return {
          icon: <ArrowUpCircle className="w-3.5 h-3.5 text-rose-300" />,
          label: t.biomarker.statusHigh,
          classes: 'bg-rose-500/15 border border-rose-400/30 text-rose-300 shadow-[0_0_10px_rgba(251,113,133,0.2)]',
          dotClass: 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.9)]',
        };
    }
  };

  const badge = getStatusBadge(status);

  return (
    <div className="w-full spatial-glass spatial-glass-interactive p-5 sm:p-6 transition-all">
      {/* Top Header: Test Name, Category Tag & Status Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="spatial-pill rounded-full text-[10px] font-bold text-teal-300 px-3 py-0.5 border border-teal-400/30 uppercase tracking-wider">
              {category}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-50 tracking-tight">
            {name}
          </h3>
        </div>

        {/* Status Pill Badge */}
        <div
          className={`spatial-pill rounded-full inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold shrink-0 ${badge.classes}`}
        >
          <span className={`w-2 h-2 rounded-full ${badge.dotClass}`}></span>
          <span>{badge.label}</span>
        </div>
      </div>

      {/* Large Value Display */}
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="text-2xl sm:text-3xl font-extrabold text-slate-50 tracking-tight font-sans">
          {value}
        </span>
        <span className="text-sm font-semibold text-slate-300">
          {unit}
        </span>
      </div>

      {/* Spatial Well Range Bar */}
      <RangeBar
        value={value}
        unit={unit}
        referenceMin={reference_min}
        referenceMax={reference_max}
        status={status}
        language={language}
      />

      {/* Plain Language Explanation (Spatial Well) */}
      <div className="mt-4 p-3.5 rounded-2xl spatial-well flex items-start gap-2.5">
        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed font-normal">
          {simple_explanation}
        </p>
      </div>

      {/* Doctor-Guided Actionable Lifestyle Tip */}
      <div className="mt-2.5 p-3.5 rounded-2xl spatial-well border border-teal-400/30 bg-teal-500/5 flex items-start gap-2.5">
        <Lightbulb className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
          <span className="font-bold text-teal-300">{t.biomarker.doctorTipPrefix} </span>
          {action_tip}
        </div>
      </div>
    </div>
  );
};
