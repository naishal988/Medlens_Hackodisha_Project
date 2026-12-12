import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileText,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  FileCheck2,
  Trash2,
  Lock,
  SlidersHorizontal,
  Volume2,
  Activity,
  Camera,
} from 'lucide-react';
import { SupportedLanguage } from '../types/medlens';
import { useTranslation } from '../i18n/translations';

interface UploadViewProps {
  onAnalyzeFile: (file: File) => void;
  onTrySampleDemo: () => void;
  currentLanguage: SupportedLanguage;
  isLoading?: boolean;
}

export const UploadView: React.FC<UploadViewProps> = ({
  onAnalyzeFile,
  onTrySampleDemo,
  currentLanguage,
  isLoading = false,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const t = useTranslation(currentLanguage);

  const supportedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

  const validateAndSetFile = (file: File) => {
    setFileError(null);

    const extension = file.name.split('.').pop()?.toLowerCase();
    const isValidExtension = ['pdf', 'jpg', 'jpeg', 'png', 'webp'].includes(extension || '');
    const isValidMime = supportedTypes.includes(file.type) || isValidExtension;

    if (!isValidMime) {
      setFileError('Please upload a valid PDF document or Image (JPG, PNG, WEBP).');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setFileError('File size exceeds 15MB. Please choose a smaller file.');
      return;
    }

    setSelectedFile(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleClearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleTriggerAnalyze = () => {
    if (selectedFile) {
      onAnalyzeFile(selectedFile);
    }
  };

  return (
    <div className="w-full py-4 sm:py-8 pb-10 space-y-8 lg:space-y-10">
      {/* 2-Column Desktop Split / Stacked Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Hero, Safety Scope & Privacy Pill */}
        <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
          <div className="spatial-pill rounded-full inline-flex items-center gap-1.5 px-3.5 py-1.5 text-teal-300 text-xs font-semibold shadow-md">
            <Activity className="w-3.5 h-3.5 text-teal-400" />
            <span>{t.upload.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-50 tracking-tight leading-[1.15]">
            {t.upload.headlinePrefix}<span className="text-teal-400">{t.upload.headlineAccent}</span>.
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {t.upload.subtitle}
          </p>

          <div className="flex flex-col items-center lg:items-start gap-2.5 pt-1">
            {/* Floating Safety Scope Badge */}
            <div className="spatial-pill rounded-full inline-flex items-center gap-2 px-4 py-2 text-amber-300 text-xs font-medium border border-amber-400/30 shadow-lg">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong className="text-amber-200">{t.upload.safetyBold}</strong> {t.upload.safetyRest}
              </span>
            </div>

            {/* Privacy & Zero-Storage Trust Pill */}
            <div className="spatial-pill rounded-full inline-flex items-center gap-2 px-4 py-2 text-teal-200 text-xs font-semibold border border-teal-400/30 shadow-lg">
              <Lock className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span>{t.upload.privacyPill}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Main Upload Spatial Glass Container */}
        <div className="lg:col-span-6">
          <div className="spatial-glass p-5 sm:p-7 space-y-5">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative spatial-well rounded-2xl border-2 border-dashed transition-all duration-300 p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer ${
            isDragOver
              ? 'border-teal-400 bg-teal-500/10 shadow-[0_0_24px_rgba(45,212,191,0.35)]'
              : selectedFile
              ? 'border-teal-400/50 bg-black/40'
              : 'border-white/15 hover:border-teal-400/50 hover:bg-black/30'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp"
            className="hidden"
            onChange={handleFileInputChange}
          />

          {!selectedFile ? (
            <>
              <div className="w-14 h-14 rounded-full spatial-pill flex items-center justify-center mb-3.5 border border-teal-400/30 text-teal-300 shadow-[0_0_18px_rgba(45,212,191,0.25)] group-hover:scale-105 transition-transform">
                <UploadCloud className="w-7 h-7 text-teal-400" />
              </div>

              <h3 className="text-base font-bold text-slate-100">
                {t.upload.dropTitle}
              </h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xs">
                {t.upload.dropSubtitlePrefix}<span className="font-semibold text-slate-200">{t.upload.dropSubtitleFormats}</span>{t.upload.dropSubtitleSuffix}
              </p>

              <div className="mt-4 spatial-pill rounded-full px-3.5 py-1 flex items-center gap-1.5 text-[11px] font-medium text-slate-300 border border-white/10">
                <Camera className="w-3.5 h-3.5 text-teal-400" />
                <span>{t.upload.photoHint}</span>
              </div>
            </>
          ) : (
            <div className="w-full space-y-4">
              <div className="spatial-pill rounded-xl flex items-center justify-between p-3.5 border border-teal-400/30 text-left">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 rounded-lg spatial-well text-teal-300 shrink-0 border border-teal-400/30">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-bold text-slate-100 truncate">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • {t.upload.readyToAnalyze}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClearFile}
                  className="p-2 rounded-lg spatial-pill text-slate-400 hover:text-rose-300 hover:border-rose-400/40 transition-colors"
                  title="Remove file"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Primary CTA Button (Spatial Primary Gradient) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleTriggerAnalyze();
                }}
                disabled={isLoading}
                className="w-full spatial-btn-primary rounded-full py-3.5 px-5 font-bold text-sm sm:text-base flex items-center justify-center gap-2 active:scale-[0.99]"
              >
                <FileCheck2 className="w-5 h-5 text-slate-950" />
                <span>{t.upload.analyzeBtn} ({currentLanguage.toUpperCase()})</span>
                <ArrowRight className="w-4 h-4 ml-1 text-slate-950" />
              </button>
            </div>
          )}
        </div>

        {/* Validation Error Message */}
        {fileError && (
          <div className="spatial-pill rounded-xl p-3 border border-rose-500/30 text-rose-300 text-xs font-medium text-center">
            {fileError}
          </div>
        )}

        {/* 4. 1-Click Sample Demo CTA */}
        <div className="space-y-2.5 pt-1">
          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-white/10"></div>
            <span className="flex-shrink mx-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              {t.upload.orTestInstantly}
            </span>
            <div className="flex-grow border-t border-white/10"></div>
          </div>

          <button
            type="button"
            onClick={onTrySampleDemo}
            className="w-full spatial-pill rounded-full min-h-[44px] py-3 px-4 font-bold text-sm text-slate-200 hover:text-teal-300 border border-teal-400/30 hover:border-teal-400/50 shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.99] group"
          >
            <Activity className="w-4 h-4 text-teal-400 group-hover:scale-110 transition-transform" />
            <span>{t.upload.trySampleBtn}</span>
          </button>

          <p className="text-center text-[11px] text-slate-400 font-medium">
            {t.upload.sampleCaption}
          </p>
        </div>
      </div>
        </div>
      </div>

      {/* Full-Width "Why MedLens?" Strip */}
      <section aria-label="Why MedLens" className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
            {t.upload.whyHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="spatial-glass p-4 space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full spatial-pill flex items-center justify-center border border-teal-400/30 shrink-0">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
              </div>
              <h3 className="text-sm font-bold text-slate-100">{t.upload.why1Title}</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.upload.why1Desc}
            </p>
          </div>

          <div className="spatial-glass p-4 space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full spatial-pill flex items-center justify-center border border-emerald-400/30 shrink-0">
                <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
              </div>
              <h3 className="text-sm font-bold text-slate-100">{t.upload.why2Title}</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.upload.why2Desc}
            </p>
          </div>

          <div className="spatial-glass p-4 space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full spatial-pill flex items-center justify-center border border-sky-400/30 shrink-0">
                <Volume2 className="w-4 h-4 text-sky-400" />
              </div>
              <h3 className="text-sm font-bold text-slate-100">{t.upload.why3Title}</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.upload.why3Desc}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
