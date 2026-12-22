import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Language } from '../types';
import { Globe, ChevronUp, Check } from 'lucide-react';

interface LangOption {
  code: Language;
  short: string;
  name: string;
  native: string;
  flag: string;
}

const languages: LangOption[] = [
  { code: 'en', short: 'EN', name: 'English', native: 'English', flag: '🇬🇧' },
  { code: 'es', short: 'ES', name: 'Spanish', native: 'Español', flag: '🇪🇸' },
  { code: 'pt-br', short: 'PT-BR', name: 'Brazilian Portuguese', native: 'Português (BR)', flag: '🇧🇷' },
  { code: 'pt', short: 'PT', name: 'Portuguese', native: 'Português (PT)', flag: '🇵🇹' },
  { code: 'fr', short: 'FR', name: 'French', native: 'Français', flag: '🇫🇷' }
];

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = languages.find((l) => l.code === language) || languages[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 left-6 z-40 select-none print:hidden"
    >
      {/* Vertically Arranged Language Dropup Menu */}
      {isOpen && (
        <div className="absolute bottom-full left-0 mb-3 w-64 bg-[#0a140e]/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-white/50 border-b border-white/10">
            Select Language
          </div>
          <div className="flex flex-col py-1 space-y-1">
            {languages.map((lang) => {
              const active = lang.code === language;
              return (
                <button
                  key={lang.code}
                  onClick={() => handleSelect(lang.code)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#195649] text-white shadow-sm'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base leading-none">{lang.flag}</span>
                    <span className="font-semibold">{lang.short}</span>
                    <span className="text-white/60 text-[11px] font-normal">
                      · {lang.native}
                    </span>
                  </div>
                  {active && <Check className="w-3.5 h-3.5 text-emerald-300" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button matching the exact tan/gold 'Language »' design from screenshots */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 bg-[#cca159] hover:bg-[#b88f4b] text-white px-4 py-2 rounded-t-md shadow-lg border-t border-l border-r border-[#deb66d]/40 transition-all duration-200 active:scale-95 font-medium text-xs sm:text-sm tracking-wide cursor-pointer focus:outline-none"
        aria-label="Change Language"
        title="Select Language"
      >
        <span className="font-semibold">Language</span>
        <span className="text-sm font-bold text-white/90">»</span>
        <span className="ml-1 text-[11px] bg-black/20 px-1.5 py-0.5 rounded text-white/95 font-mono">
          {current.short}
        </span>
      </button>
    </div>
  );
};
