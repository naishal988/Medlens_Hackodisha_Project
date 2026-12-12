import React, { useState, useMemo } from 'react';
import { LabReportResponse, SupportedLanguage, SUPPORTED_LANGUAGES } from '../types/medlens';
import { AudioSummaryCard } from './AudioSummaryCard';
import { BiomarkerCard } from './BiomarkerCard';
import { DoctorQuestionsCard } from './DoctorQuestionsCard';
import { DisclaimerBanner } from './DisclaimerBanner';
import { useTranslation } from '../i18n/translations';
import { ArrowLeft, Printer, AlertCircle, CheckCircle2, Lock, Loader2 } from 'lucide-react';

interface ResultsDashboardProps {
  report: LabReportResponse;
  onNewScan: () => void;
  isSwitchingLanguage?: boolean;
  targetLanguage?: SupportedLanguage;
}

type FilterType = 'ALL' | 'ATTENTION' | 'NORMAL';

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  report,
  onNewScan,
  isSwitchingLanguage = false,
  targetLanguage,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');
  const uiLanguage = targetLanguage || report.language;
  const t = useTranslation(uiLanguage);
  const targetLangLabel =
    SUPPORTED_LANGUAGES.find((l) => l.code === targetLanguage)?.nativeLabel ||
    targetLanguage?.toUpperCase() ||
    '';

  const attentionBiomarkers = useMemo(() => {
    return report.biomarkers.filter((b) => b.status === 'LOW' || b.status === 'HIGH');
  }, [report.biomarkers]);

  const normalBiomarkers = useMemo(() => {
    return report.biomarkers.filter((b) => b.status === 'NORMAL');
  }, [report.biomarkers]);

  const displayedBiomarkers = useMemo(() => {
    if (activeFilter === 'ATTENTION') return attentionBiomarkers;
    if (activeFilter === 'NORMAL') return normalBiomarkers;
    return report.biomarkers;
  }, [activeFilter, report.biomarkers, attentionBiomarkers, normalBiomarkers]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full py-2 sm:py-4 pb-10 space-y-6">
      {/* Top Utility Bar (Floating Glass Pills) */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-1">
        <button
          onClick={onNewScan}
          className="spatial-pill rounded-full inline-flex items-center gap-1.5 px-3.5 min-h-[40px] text-xs font-semibold text-slate-200 hover:text-teal-300 transition-colors active:scale-95"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-teal-400" />
          <span>{t.results.uploadAnother}</span>
        </button>

        {/* Privacy & Zero-Storage Trust Pill */}
        <div className="spatial-pill rounded-full hidden md:inline-flex items-center gap-2 px-3.5 min-h-[40px] text-xs font-semibold text-teal-200 border border-teal-400/30">
          <Lock className="w-3.5 h-3.5 text-teal-400 shrink-0" />
          <span>{t.results.privacyPill}</span>
        </div>

        <button
          onClick={handlePrint}
          className="spatial-pill rounded-full inline-flex items-center gap-1.5 px-3.5 min-h-[40px] text-xs font-semibold text-slate-200 hover:text-teal-300 transition-colors active:scale-95"
          title={t.results.printPdf}
        >
          <Printer className="w-3.5 h-3.5 text-teal-400" />
          <span className="hidden sm:inline">{t.results.printPdf}</span>
        </button>
      </div>

      {/* Mobile Privacy Pill */}
      <div className="md:hidden flex justify-center">
        <div className="spatial-pill rounded-full inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-semibold text-teal-200 border border-teal-400/30 text-center">
          <Lock className="w-3 h-3 text-teal-400 shrink-0" />
          <span>{t.results.privacyPill}</span>
        </div>
      </div>

      {/* Non-blocking Language Switching Indicator */}
      {isSwitchingLanguage && (
        <div className="spatial-glass px-4 py-3 rounded-2xl border border-teal-400/35 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-semibold text-teal-200 shadow-[0_0_24px_rgba(45,212,191,0.18)]">
          <Loader2 className="w-4 h-4 text-teal-400 animate-spin shrink-0" />
          <span>{t.results.translatingPrefix} {targetLangLabel}...</span>
        </div>
      )}

      {/* 2-Column Spatial Dashboard on Desktop */}
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start transition-opacity duration-200 ${isSwitchingLanguage ? 'opacity-70' : 'opacity-100'}`}>
        {/* Left Sticky Column: Overview, Audio, WhatsApp Share & Doctor Questions */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <AudioSummaryCard
            reportTitle={report.report_title}
            patientSummary={report.patient_summary}
            audioScript={report.audio_script}
            language={report.language}
            engineUsed={report.engine_used}
            attentionCount={attentionBiomarkers.length}
            normalCount={normalBiomarkers.length}
            biomarkers={report.biomarkers}
            doctorQuestions={report.doctor_questions}
          />

          <DoctorQuestionsCard questions={report.doctor_questions} language={uiLanguage} />
        </div>

        {/* Right Scrollable Column: Biomarkers Breakdown & Disclaimer */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-50 tracking-tight flex items-center gap-2">
                <span>{t.results.biomarkersTitle}</span>
                <span className="spatial-pill rounded-full text-xs font-semibold px-2.5 py-0.5 text-teal-300 border border-teal-400/30">
                  {report.biomarkers.length} {t.results.testsSuffix}
                </span>
              </h3>
              <p className="text-xs text-slate-300">
                {t.results.biomarkersSubtitle}
              </p>
            </div>

            {/* Floating Spatial Filter Pills */}
            <div className="spatial-well rounded-full p-1 flex items-center gap-1 max-w-full overflow-x-auto no-scrollbar self-start sm:self-auto">
              <button
                onClick={() => setActiveFilter('ALL')}
                className={`whitespace-nowrap shrink-0 px-3 min-h-[40px] rounded-full text-xs font-semibold transition-all flex items-center ${
                  activeFilter === 'ALL'
                    ? 'spatial-pill-active font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {t.results.filterAll} ({report.biomarkers.length})
              </button>

              <button
                onClick={() => setActiveFilter('ATTENTION')}
                className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-full text-xs font-semibold transition-all ${
                  activeFilter === 'ATTENTION'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-400/40 font-bold shadow-[0_0_12px_rgba(244,63,94,0.3)]'
                    : 'text-slate-300 hover:text-rose-300 hover:bg-white/5'
                }`}
              >
                <AlertCircle className="w-3 h-3 text-rose-400 shrink-0" />
                <span>{t.results.filterAttention} ({attentionBiomarkers.length})</span>
              </button>

              <button
                onClick={() => setActiveFilter('NORMAL')}
                className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-full text-xs font-semibold transition-all ${
                  activeFilter === 'NORMAL'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-bold shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                    : 'text-slate-300 hover:text-emerald-300 hover:bg-white/5'
                }`}
              >
                <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>{t.results.filterNormal} ({normalBiomarkers.length})</span>
              </button>
            </div>
          </div>

          {/* Biomarkers Cards List */}
          <div className="space-y-4">
            {displayedBiomarkers.length > 0 ? (
              displayedBiomarkers.map((biomarker, idx) => (
                <BiomarkerCard
                  key={`${biomarker.name}-${idx}`}
                  biomarker={biomarker}
                  language={uiLanguage}
                />
              ))
            ) : (
              <div className="p-8 text-center spatial-glass text-slate-300 text-sm">
                {t.results.emptyFilter}
              </div>
            )}
          </div>

          {/* Mandatory Medical Disclaimer Footer */}
          <DisclaimerBanner disclaimerText={report.disclaimer} language={uiLanguage} />
        </div>
      </div>
    </div>
  );
};
