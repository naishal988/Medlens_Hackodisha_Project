import React, { useState, useRef, useEffect } from 'react';
import { SupportedLanguage, SUPPORTED_LANGUAGES } from '../types/medlens';
import { useTranslation } from '../i18n/translations';
import { RotateCcw, FlaskConical, Globe, ChevronDown, Check } from 'lucide-react';

interface HeaderProps {
  currentLanguage: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  showNewScan: boolean;
  onNewScan: () => void;
  isDemo?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onLanguageChange,
  showNewScan,
  onNewScan,
  isDemo = false,
}) => {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const t = useTranslation(currentLanguage);

  const currentLang = SUPPORTED_LANGUAGES.find((l) => l.code === currentLanguage) ?? SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        if (triggerRef.current && !triggerRef.current.contains(event.target as Node)) {
          setIsLanguageOpen(false);
        }
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLanguageOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLanguageSelect = (langCode: SupportedLanguage) => {
    onLanguageChange(langCode);
    setIsLanguageOpen(false);
  };

  return (
    <header className="sticky top-3 z-40 w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 transition-all">
      {/* Detached Floating Glass Capsule Navbar */}
      <div className="spatial-glass rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-2 shadow-2xl">
        {/* Brand Logo & Wordmark */}
        <div
          onClick={showNewScan ? onNewScan : undefined}
          className={`flex items-center gap-2.5 ${showNewScan ? 'cursor-pointer hover:opacity-90' : ''}`}
        >
          {/* Custom SVG MedLens Icon */}
          <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-teal-500/10 border border-teal-400/30 shadow-[0_0_12px_rgba(45,212,191,0.25)]">
            <svg
              className="w-5 h-5 text-teal-300"
              viewBox="0 0 64 64"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="32" cy="32" r="20" strokeWidth="2.5" strokeOpacity="0.85" />
              <circle cx="32" cy="32" r="10" strokeWidth="1" strokeOpacity="0.3" />
              <path
                d="M19 32h5.5l3-6 4.5 12 4-8 2.5 3.5 1.5-1.5H45"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="absolute top-0 right-0 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
            </span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-50 font-sans">
                Med<span className="text-teal-400">Lens</span>
              </span>
              {isDemo && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-400/15 text-amber-300 border border-amber-400/30">
                  <FlaskConical className="w-2.5 h-2.5 text-amber-300" />
                  {t.header.demoBadge}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium text-slate-400 -mt-1 hidden xs:block">
              {t.header.subtitle}
            </span>
          </div>
        </div>

        {/* Right Section: Language Switcher & New Scan Action */}
        <div className="flex items-center gap-2">
          {showNewScan && (
            <button
              onClick={onNewScan}
              className="spatial-pill rounded-full inline-flex items-center gap-1.5 px-3 min-h-[40px] text-xs font-semibold text-slate-200 hover:text-teal-300 transition-colors active:scale-95"
              title={t.header.newScan}
            >
              <RotateCcw className="w-3.5 h-3.5 text-teal-400" />
              <span className="hidden sm:inline">{t.header.newScan}</span>
            </button>
          )}

          {/* Compact Globe Dropdown Language Selector */}
          <div className="relative" ref={dropdownRef}>
            <button
              ref={triggerRef}
              onClick={() => setIsLanguageOpen((prev) => !prev)}
              className="spatial-pill rounded-full inline-flex items-center gap-2 px-3 min-h-[40px] min-w-[120px] text-xs font-semibold text-slate-200 hover:text-teal-300 transition-colors active:scale-95 whitespace-nowrap"
              aria-label="Select language"
              aria-expanded={isLanguageOpen}
              aria-haspopup="listbox"
              title="Select language"
            >
              <Globe className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
              <span className="whitespace-nowrap truncate max-w-[120px] sm:max-w-[160px]">{currentLang.nativeLabel}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`} />
            </button>

            {isLanguageOpen && (
              <div
                className="absolute right-0 top-full mt-2 z-50 frosted-glass-dropdown rounded-xl py-1.5 min-w-[180px] max-w-[240px] shadow-2xl animate-in fade-in-0 zoom-in-95 duration-150"
                role="listbox"
                aria-label="Available languages"
              >
                {SUPPORTED_LANGUAGES.map((lang) => {
                  const isSelected = currentLanguage === lang.code;
                  return (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageSelect(lang.code)}
                      className={`w-full px-3 py-2 text-left text-sm font-medium transition-all duration-150 flex items-center gap-2.5 ${
                        isSelected
                          ? 'spatial-pill-active font-semibold'
                          : 'text-slate-300 hover:text-slate-50 hover:bg-white/5 rounded-lg mx-1.5'
                      }`}
                      role="option"
                      aria-selected={isSelected}
                      aria-label={`${lang.nativeLabel} — ${lang.label}`}
                    >
                      <span className="flex-1 truncate">{lang.nativeLabel} — {lang.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-teal-400 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
