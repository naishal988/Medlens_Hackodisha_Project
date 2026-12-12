import React, { useEffect, useState } from 'react';
import { MarkerStatus, SupportedLanguage } from '../types/medlens';
import { useTranslation } from '../i18n/translations';

interface RangeBarProps {
  value: number;
  unit: string;
  referenceMin: number;
  referenceMax: number;
  status: MarkerStatus;
  language?: SupportedLanguage;
}

export const RangeBar: React.FC<RangeBarProps> = ({
  value,
  unit,
  referenceMin,
  referenceMax,
  status,
  language = 'en',
}) => {
  const t = useTranslation(language);
  const [animatedPercent, setAnimatedPercent] = useState<number>(50);

  useEffect(() => {
    let targetPercent = 50;
    const normalSpan = referenceMax - referenceMin;

    if (status === 'NORMAL') {
      if (normalSpan > 0) {
        const ratioInNormal = (value - referenceMin) / normalSpan;
        const clampedRatio = Math.max(0.08, Math.min(0.92, ratioInNormal));
        targetPercent = 33.3 + clampedRatio * 33.3;
      } else {
        targetPercent = 50;
      }
    } else if (status === 'LOW') {
      if (referenceMin > 0) {
        const ratioBelow = value / referenceMin;
        targetPercent = Math.max(6, Math.min(30, ratioBelow * 30));
      } else {
        targetPercent = 16;
      }
    } else if (status === 'HIGH') {
      const excess = value - referenceMax;
      const buffer = Math.max(Math.abs(referenceMax) * 0.4, 10);
      const ratioAbove = excess / buffer;
      targetPercent = Math.max(70, Math.min(94, 66.6 + ratioAbove * 24));
    }

    const timer = setTimeout(() => {
      setAnimatedPercent(targetPercent);
    }, 80);

    return () => clearTimeout(timer);
  }, [value, referenceMin, referenceMax, status]);

  // Spatial calibrated marker dot: bright white-ringed glowing circle
  const pinDetails =
    status === 'NORMAL'
      ? {
          dotBg: 'bg-emerald-400',
          glow: 'shadow-[0_0_14px_rgba(52,211,153,0.9)] ring-2 ring-white/90',
          textColor: 'text-emerald-300',
        }
      : status === 'LOW'
      ? {
          dotBg: 'bg-amber-400',
          glow: 'shadow-[0_0_14px_rgba(251,191,36,0.9)] ring-2 ring-white/90',
          textColor: 'text-amber-300',
        }
      : {
          dotBg: 'bg-rose-400',
          glow: 'shadow-[0_0_14px_rgba(251,113,133,0.9)] ring-2 ring-white/90',
          textColor: 'text-rose-300',
        };

  return (
    <div className="w-full mt-3.5 mb-1">
      {/* Visual Track Container */}
      <div className="relative pt-6 pb-2">
        {/* Animated Elevated Patient Marker Pin */}
        <div
          className="absolute top-0 -translate-x-1/2 flex flex-col items-center transition-all duration-700 ease-out z-20"
          style={{ left: `${animatedPercent}%` }}
        >
          {/* Floating Spatial Pill Badge */}
          <div className="spatial-pill px-2.5 py-0.5 rounded-full text-[11px] font-bold text-slate-100 border border-white/25 shadow-lg whitespace-nowrap bg-black/75 backdrop-blur-md">
            {value} <span className="font-normal text-[10px] text-slate-300">{unit}</span>
          </div>
          {/* Pointer Triangle */}
          <div className="w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-black/75 -mt-0.5"></div>
          {/* Crisp White-Ringed Glowing Dot */}
          <div
            className={`w-3.5 h-3.5 rounded-full ${pinDetails.dotBg} ${pinDetails.glow} -mt-0.5`}
          ></div>
        </div>

        {/* Spatial Well 3-Zone Horizontal Track */}
        <div className="h-2.5 w-full rounded-full spatial-well p-0.5 flex items-center gap-0.5 overflow-hidden">
          {/* LOW zone: 33.3% */}
          <div className="w-1/3 h-full rounded-l-full bg-amber-500/25 border-r border-amber-400/20 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-amber-400/15 rounded-l-full"></div>
          </div>
          {/* NORMAL zone: 33.3% */}
          <div className="w-1/3 h-full bg-emerald-500/30 border-x border-emerald-400/25 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-emerald-400/20"></div>
          </div>
          {/* HIGH zone: 33.3% */}
          <div className="w-1/3 h-full rounded-r-full bg-rose-500/25 border-l border-rose-400/20 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-rose-400/15 rounded-r-full"></div>
          </div>
        </div>
      </div>

      {/* Range Benchmark Labels & Zones */}
      <div className="flex items-center justify-between text-[11px] font-medium text-slate-300 px-1 mt-0.5">
        <div className="flex items-center gap-1.5 text-amber-300 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)] inline-block"></span>
          <span>{t.biomarker.statusLow}</span>
        </div>

        <div className="flex items-center gap-2 text-center">
          <span className="spatial-pill rounded-full text-[10px] uppercase tracking-wider text-emerald-300 font-bold px-3 py-0.5 border border-emerald-400/30">
            {t.biomarker.normalRangePrefix} {referenceMin} – {referenceMax} {unit}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-rose-300 font-semibold">
          <span>{t.biomarker.statusHigh}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.9)] inline-block"></span>
        </div>
      </div>
    </div>
  );
};
