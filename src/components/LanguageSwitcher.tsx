'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Globe, Check, Search, X, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  popular?: boolean;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', popular: true },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', popular: true },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', popular: true },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', popular: true },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', popular: true },
  { code: 'zh-CN', name: 'Chinese (Simplified)', nativeName: '简体中文', flag: '🇨🇳', popular: true },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', popular: true },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷', popular: true },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', popular: true },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', flag: '🇺🇦' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', flag: '🇸🇪' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština', flag: '🇨🇿' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', flag: '🇷🇴' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', flag: '🇭🇺' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk', flag: '🇩🇰' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi', flag: '🇫🇮' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰' },
];

function getActiveLanguageCode(): string {
  if (typeof document === 'undefined') return 'en';

  // 1. Check googtrans cookie
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
  if (match) {
    const raw = decodeURIComponent(match[1]);
    const parts = raw.split('/');
    const code = parts[parts.length - 1];
    if (code && code !== 'undefined') {
      return code;
    }
  }

  // 2. Check localStorage
  try {
    const saved = localStorage.getItem('toolkit_user_lang');
    if (saved) return saved;
  } catch {
    // Ignore storage errors
  }

  return 'en';
}

function setLanguageCookieAndReload(code: string) {
  try {
    localStorage.setItem('toolkit_user_lang', code);
    localStorage.removeItem('toolkit_auto_translated');
  } catch {
    // Ignore storage errors
  }

  if (code === 'en') {
    // Reset by deleting googtrans cookie across common domains & paths
    const domains = ['', `domain=${window.location.hostname};`, `domain=.${window.location.hostname};`];
    domains.forEach((d) => {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; ${d}`;
      document.cookie = `googtrans=/en/en; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; ${d}`;
    });
  } else {
    // Set cookie for both /auto/code and /en/code
    document.cookie = `googtrans=/auto/${code}; path=/;`;
    document.cookie = `googtrans=/en/${code}; path=/;`;
    if (window.location.hostname && window.location.hostname !== 'localhost') {
      document.cookie = `googtrans=/auto/${code}; path=/; domain=.${window.location.hostname};`;
      document.cookie = `googtrans=/en/${code}; path=/; domain=.${window.location.hostname};`;
    }
  }

  window.location.reload();
}

interface LanguageSwitcherProps {
  isMobile?: boolean;
}

export function LanguageSwitcher({ isMobile = false }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentCode, setCurrentCode] = useState('en');
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const active = getActiveLanguageCode();
    requestAnimationFrame(() => {
      setCurrentCode(active);
    });

    // Check if auto-translation just occurred on first visit
    try {
      const autoTranslated = localStorage.getItem('toolkit_auto_translated');
      if (autoTranslated && active !== 'en') {
        localStorage.removeItem('toolkit_auto_translated');
        const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === active);
        toast.info(
          `Translated to ${langObj?.nativeName || active} based on your browser language`,
          {
            duration: 6000,
            action: {
              label: 'Revert to English',
              onClick: () => setLanguageCookieAndReload('en'),
            },
          }
        );
      }
    } catch {
      // Ignore
    }
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const currentLang =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentCode) ||
    SUPPORTED_LANGUAGES[0];

  const filteredLanguages = SUPPORTED_LANGUAGES.filter((lang) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      lang.name.toLowerCase().includes(query) ||
      lang.nativeName.toLowerCase().includes(query) ||
      lang.code.toLowerCase().includes(query)
    );
  });

  const popularLanguages = SUPPORTED_LANGUAGES.filter((l) => l.popular);

  const handleSelect = (code: string) => {
    if (code === currentCode) {
      setIsOpen(false);
      return;
    }
    setIsOpen(false);
    setLanguageCookieAndReload(code);
  };

  return (
    <div
      ref={dropdownRef}
      className={`relative notranslate ${isMobile ? 'w-full' : 'inline-block'}`}
      translate="no"
    >
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Select website language"
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
          isMobile
            ? 'w-full justify-between bg-gray-50 border border-gray-200 text-gray-800 py-2.5 px-3.5'
            : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100 border border-transparent hover:border-gray-200'
        } ${currentCode !== 'en' ? 'text-blue-600 font-semibold' : ''}`}
      >
        <span className="flex items-center gap-1.5">
          <Globe size={15} className="text-gray-500 flex-shrink-0" />
          <span className="text-base leading-none">{currentLang.flag}</span>
          <span className="truncate">{currentLang.nativeName}</span>
        </span>
        <ChevronDown
          size={14}
          className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Popover / Dropdown Menu */}
      {isOpen && (
        <div
          className={`absolute z-50 mt-1.5 bg-white border border-gray-200 rounded-2xl shadow-2xl p-2.5 overflow-hidden animate-in fade-in-50 zoom-in-95 duration-150 ${
            isMobile
              ? 'left-0 right-0 w-full'
              : 'right-0 w-80'
          }`}
        >
          {/* Header & Search */}
          <div className="relative mb-2">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search language or code..."
              aria-label="Search language or code"
              className="w-full pl-8 pr-7 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Popular Quick Chips (only when not searching) */}
          {!searchQuery && (
            <div className="mb-2 pb-2 border-b border-gray-100">
              <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-1 mb-1.5">
                Popular
              </div>
              <div className="flex flex-wrap gap-1">
                {popularLanguages.map((lang) => {
                  const isSelected = currentCode === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleSelect(lang.code)}
                      className={`text-xs px-2 py-1 rounded-md transition-colors flex items-center gap-1 ${
                        isSelected
                          ? 'bg-blue-600 text-white font-medium'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.nativeName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Languages List */}
          <div className="max-h-56 overflow-y-auto space-y-0.5 pr-0.5 scrollbar-thin">
            {filteredLanguages.length === 0 ? (
              <div className="py-4 text-center text-xs text-gray-400">
                No languages found
              </div>
            ) : (
              filteredLanguages.map((lang) => {
                const isSelected = currentCode === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleSelect(lang.code)}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left ${
                      isSelected
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span className="text-sm leading-none">{lang.flag}</span>
                      <span className="font-medium text-gray-900">
                        {lang.nativeName}
                      </span>
                      {lang.nativeName !== lang.name && (
                        <span className="text-[11px] text-gray-400 truncate">
                          ({lang.name})
                        </span>
                      )}
                    </span>
                    {isSelected && (
                      <Check size={14} className="text-blue-600 flex-shrink-0 ml-1" />
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Reset button if not English */}
          {currentCode !== 'en' && (
            <div className="pt-2 mt-1.5 border-t border-gray-100 flex justify-between items-center">
              <span className="text-[11px] text-gray-400">Google Translate</span>
              <button
                type="button"
                onClick={() => handleSelect('en')}
                className="text-[11px] font-semibold text-blue-600 hover:text-blue-700"
              >
                Reset to English
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
