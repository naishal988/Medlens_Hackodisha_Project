import React, { useState, useEffect } from 'react';
import { ShieldCheck, CheckCircle2, FileText } from 'lucide-react';
import { SupportedLanguage } from '../types/medlens';
import { useTranslation } from '../i18n/translations';

interface ScanningLoaderProps {
  onCancel?: () => void;
  fileName?: string;
  currentLanguage?: SupportedLanguage;
}

export const ScanningLoader: React.FC<ScanningLoaderProps> = ({
  onCancel,
  fileName,
  currentLanguage = 'en',
}) => {
  const t = useTranslation(currentLanguage);
  const scanSteps = t.scanning.steps;
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [progress, setProgress] = useState<number>(15);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 94) return 94;
        return prev + 3;
      });
    }, 150);

    const stepInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < scanSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [scanSteps.length]);

  return (
    <div className="w-full max-w-lg mx-auto py-10 px-4 flex flex-col items-center text-center">
      {/* Scanner Visual Frame (Centered Spatial Glass Card with Luminous Teal Orb) */}
      <div className="relative w-52 h-60 rounded-3xl spatial-glass border border-teal-400/30 shadow-[0_0_35px_rgba(45,212,191,0.25)] overflow-hidden flex flex-col items-center justify-center p-4">
        {/* Luminous Pulsing Glow Layer Behind Document */}
        <div className="absolute inset-0 bg-teal-500/10 rounded-3xl blur-xl -z-10 animate-pulse-slow pointer-events-none" />

        {/* Animated Luminous Teal Laser Scan Line */}
        <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#2DD4BF] to-transparent shadow-[0_0_18px_rgba(45,212,191,0.95)] animate-scan-beam z-20 pointer-events-none" />

        {/* Paper Document Preview Simulation in Spatial Well */}
        <div className="w-full h-full rounded-2xl spatial-well p-3.5 flex flex-col gap-2 relative">
          <div className="w-12 h-2.5 bg-teal-400/40 rounded-full"></div>
          <div className="w-full h-2 bg-white/10 rounded-full"></div>
          <div className="w-4/5 h-2 bg-white/10 rounded-full"></div>

          <div className="my-auto py-2 flex flex-col gap-1.5 opacity-80">
            <div className="flex justify-between items-center">
              <span className="w-10 h-1.5 bg-white/10 rounded-full"></span>
              <span className="w-6 h-1.5 bg-teal-400/60 rounded-full"></span>
            </div>
            <div className="flex justify-between items-center">
              <span className="w-14 h-1.5 bg-white/10 rounded-full"></span>
              <span className="w-6 h-1.5 bg-amber-400/60 rounded-full"></span>
            </div>
            <div className="flex justify-between items-center">
              <span className="w-8 h-1.5 bg-white/10 rounded-full"></span>
              <span className="w-6 h-1.5 bg-rose-400/60 rounded-full"></span>
            </div>
          </div>

          <div className="w-2/3 h-2 bg-white/10 rounded-full self-end"></div>
        </div>

        {/* Scanning Badge */}
        <div className="absolute bottom-2.5 px-3 py-0.5 rounded-full spatial-pill text-[10px] font-bold text-teal-300 border border-teal-400/40 shadow-md z-30">
          {t.scanning.badge}
        </div>
      </div>

      {/* File Name Info Pill */}
      {fileName && (
        <div className="mt-4 px-3.5 py-1 rounded-full spatial-pill text-xs font-medium text-slate-200 truncate max-w-xs flex items-center gap-1.5 border border-white/10 shadow-sm">
          <FileText className="w-3.5 h-3.5 text-teal-400" />
          <span className="truncate">{fileName}</span>
        </div>
      )}

      {/* Main Status Headline */}
      <div className="mt-5 space-y-1">
        <h3 className="text-lg sm:text-xl font-bold text-slate-50 transition-all duration-300">
          {scanSteps[currentStepIndex].title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
          {scanSteps[currentStepIndex].subtitle}
        </p>
      </div>

      {/* Progress Bar (Spatial Well Track) */}
      <div className="w-full max-w-xs mt-6">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1.5">
          <span className="text-teal-400 font-bold">{t.scanning.verificationLabel}</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full h-2.5 rounded-full spatial-well overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-500 to-teal-300 shadow-[0_0_10px_rgba(45,212,191,0.7)] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 3 Step Timeline Checks */}
      <div className="mt-6 w-full max-w-xs space-y-2 text-left">
        {scanSteps.map((step, idx) => {
          const isDone = idx < currentStepIndex;
          const isCurrent = idx === currentStepIndex;
          return (
            <div
              key={idx}
              className={`flex items-center gap-2.5 text-xs font-medium transition-colors ${
                isDone
                  ? 'text-emerald-300'
                  : isCurrent
                  ? 'text-teal-300 font-bold'
                  : 'text-slate-500'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : isCurrent ? (
                <div className="w-4 h-4 rounded-full border-2 border-teal-400 border-t-transparent animate-spin shrink-0" />
              ) : (
                <div className="w-4 h-4 rounded-full border border-white/20 shrink-0" />
              )}
              <span className="truncate">{step.title}</span>
            </div>
          );
        })}
      </div>

      {/* Reassurance Footer & Optional Cancel */}
      <div className="mt-8 flex flex-col items-center gap-3">
        <div className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-teal-400" />
          <span>{t.scanning.privacyFooter}</span>
        </div>

        {onCancel && (
          <button
            onClick={onCancel}
            className="text-xs text-slate-400 hover:text-slate-200 underline transition-colors"
          >
            {t.scanning.cancelBtn}
          </button>
        )}
      </div>
    </div>
  );
};
