import React, { useState, useRef } from 'react';
import { SupportedLanguage, LabReportResponse } from './types/medlens';
import { Header } from './components/Header';
import { UploadView } from './components/UploadView';
import { ScanningLoader } from './components/ScanningLoader';
import { ResultsDashboard } from './components/ResultsDashboard';
import { analyzeReport, getSampleReport } from './services/api';
import { SAMPLE_REPORTS } from './data/sampleReport';
import { AlertCircle } from 'lucide-react';

type AppView = 'upload' | 'scanning' | 'results';

export const App: React.FC = () => {
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>('en');
  const [view, setView] = useState<AppView>('upload');
  const [reportData, setReportData] = useState<LabReportResponse | null>(null);
  const [isDemo, setIsDemo] = useState<boolean>(false);
  const [activeFile, setActiveFile] = useState<File | null>(null);
  const [reportCache, setReportCache] = useState<Partial<Record<SupportedLanguage, LabReportResponse>>>({});
  const [isSwitchingLanguage, setIsSwitchingLanguage] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const requestSeqRef = useRef<number>(0);

  const handleLanguageChange = async (newLang: SupportedLanguage) => {
    if (newLang === currentLanguage && view === 'results') {
      return;
    }

    // Stop any active browser speech synthesis immediately on language switch
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setCurrentLanguage(newLang);
    setErrorMessage(null);

    if (view !== 'results') {
      return;
    }

    if (isDemo) {
      const updatedSample = SAMPLE_REPORTS[newLang] || SAMPLE_REPORTS.en;
      setReportData(updatedSample);
      return;
    }

    // 1. Check language-keyed cache first for instant zero-API switching
    const cached = reportCache[newLang];
    if (cached) {
      requestSeqRef.current += 1;
      setIsSwitchingLanguage(false);
      setReportData(cached);
      return;
    }

    // 2. If activeFile is in memory, fetch translation/analysis for the new language
    if (activeFile) {
      const reqId = ++requestSeqRef.current;
      setIsSwitchingLanguage(true);

      try {
        const result = await analyzeReport(activeFile, newLang);
        if (reqId !== requestSeqRef.current) return;

        setReportCache((prev) => ({ ...prev, [newLang]: result }));
        setReportData(result);
      } catch (err: unknown) {
        if (reqId !== requestSeqRef.current) return;
        const message =
          err instanceof Error
            ? err.message
            : 'Failed to switch report language. Please try again.';
        setErrorMessage(message);
      } finally {
        if (reqId === requestSeqRef.current) {
          setIsSwitchingLanguage(false);
        }
      }
      return;
    }

    // 3. Fallback if uploaded file is no longer in memory (e.g. after page refresh)
    setErrorMessage(
      'Original report file is no longer in memory. Please upload the report again to decode it in this language.'
    );
  };

  const handleTrySampleDemo = async () => {
    requestSeqRef.current += 1;
    setErrorMessage(null);
    setIsDemo(true);
    setActiveFile(null);
    setReportCache({});
    setIsSwitchingLanguage(false);
    setView('scanning');

    try {
      const sample = await getSampleReport(currentLanguage);
      setReportData(sample);
      setView('results');
    } catch {
      setReportData(SAMPLE_REPORTS[currentLanguage] || SAMPLE_REPORTS.en);
      setView('results');
    }
  };

  const handleAnalyzeFile = async (file: File) => {
    const reqId = ++requestSeqRef.current;
    setErrorMessage(null);
    setIsDemo(false);
    setActiveFile(file);
    setReportCache({});
    setIsSwitchingLanguage(false);
    setView('scanning');

    try {
      const result = await analyzeReport(file, currentLanguage);
      if (reqId !== requestSeqRef.current) return;

      setReportCache({ [currentLanguage]: result });
      setReportData(result);
      setView('results');
    } catch (err: unknown) {
      if (reqId !== requestSeqRef.current) return;
      console.error('Analysis error:', err);
      const message =
        err instanceof Error ? err.message : 'Failed to analyze report. Please try again or test the 1-Click Demo.';
      setErrorMessage(message);
      setView('upload');
    }
  };

  const handleNewScan = () => {
    requestSeqRef.current += 1;
    setView('upload');
    setErrorMessage(null);
    setActiveFile(null);
    setReportCache({});
    setIsSwitchingLanguage(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#060913] text-slate-50 relative selection:bg-teal-500/30 selection:text-teal-200">
      {/* Ambient Spatial Light Canvas (Non-interactive floating blurred depth orbs) */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {/* Top-left: Deep Medical Teal orb */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-teal-500/[0.16] blur-[120px]" />
        {/* Bottom-right: Soft Cyan/Indigo orb */}
        <div className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-sky-400/[0.12] blur-[140px]" />
        {/* Center-top subtle glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[34rem] h-[20rem] rounded-full bg-indigo-500/[0.08] blur-[150px]" />
      </div>

      {/* Floating Spatial Header */}
      <Header
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
        showNewScan={view === 'results'}
        onNewScan={handleNewScan}
        isDemo={isDemo}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
        {/* Global Error Banner */}
        {errorMessage && (
          <div className="mb-5 p-4 rounded-2xl spatial-glass border-rose-500/30 text-rose-200 text-xs sm:text-sm font-medium flex items-start gap-3 shadow-[0_10px_25px_rgba(244,63,94,0.15)]">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-rose-100">Notice</p>
              <p>{errorMessage}</p>
            </div>
          </div>
        )}

        {/* View Switcher */}
        {view === 'upload' && (
          <UploadView
            onAnalyzeFile={handleAnalyzeFile}
            onTrySampleDemo={handleTrySampleDemo}
            currentLanguage={currentLanguage}
            isLoading={false}
          />
        )}

        {view === 'scanning' && (
          <ScanningLoader
            fileName={activeFile?.name || (isDemo ? 'sample_blood_report.pdf' : undefined)}
            currentLanguage={currentLanguage}
            onCancel={handleNewScan}
          />
        )}

        {view === 'results' && reportData && (
          <ResultsDashboard
            report={reportData}
            onNewScan={handleNewScan}
            isSwitchingLanguage={isSwitchingLanguage}
            targetLanguage={currentLanguage}
          />
        )}
      </main>
    </div>
  );
};

export default App;
