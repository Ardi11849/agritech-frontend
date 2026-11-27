'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from 'react';
import {
  AppLocale,
  DICTIONARY,
  DictionaryKey,
  HybridTranslationResult,
  resolveHybridTranslation,
} from './dictionary';
import { HeadlessTranslator } from './HeadlessTranslator';

export interface LanguageContextValue {
  lang: AppLocale;
  setLang: (locale: AppLocale) => void;
  toggleLang: () => void;
  isTranslating: boolean;
  isDomEngineAvailable: boolean;
  t: (key: DictionaryKey) => string;
  translateTerm: (rawText: string) => string;
  resolveText: (rawText: string) => HybridTranslationResult;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'agritech_lang';
const LOCALE_CHANGE_EVENT = 'agritech_locale_change';

function subscribeLocale(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  const handleCustom = () => callback();
  window.addEventListener('storage', handleStorage);
  window.addEventListener(LOCALE_CHANGE_EVENT, handleCustom);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(LOCALE_CHANGE_EVENT, handleCustom);
  };
}

function getLocaleSnapshot(): AppLocale {
  if (typeof window === 'undefined') return 'id';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'id') return saved;
  } catch {
    // Ignore localStorage access issues
  }
  return 'id';
}

function getServerSnapshot(): AppLocale {
  return 'id';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // useSyncExternalStore menjamin SSR dan initial client hydration 100% konsisten (0 Hydration Mismatch)
  const lang = useSyncExternalStore(subscribeLocale, getLocaleSnapshot, getServerSnapshot);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isDomEngineAvailable, setIsDomEngineAvailable] = useState(true);

  const setLang = useCallback((nextLocale: AppLocale) => {
    setIsTranslating(true);

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, nextLocale);
      } catch {
        // Ignore
      }

      if (nextLocale === 'en') {
        document.cookie = 'googtrans=/id/en; path=/';
        document.documentElement.lang = 'en';
      } else {
        // Reset cookie penerjemah & hapus cookie googtrans untuk path dan domain saat ini
        const domain = window.location.hostname;
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${domain};`;
        if (domain.startsWith('.')) {
          document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${domain.substring(1)};`;
        }
        document.documentElement.lang = 'id';
      }

      // Beritahu subscriber untuk sync locale baru
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
    }

    // Reset status loading transisi setelah jeda singkat
    setTimeout(() => {
      setIsTranslating(false);
    }, 400);
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'id' ? 'en' : 'id');
  }, [lang, setLang]);

  // Helper t(key) untuk mengambil teks kamus statis
  const t = useCallback(
    (key: DictionaryKey): string => {
      const entry = DICTIONARY[key];
      if (!entry) return key;
      return entry[lang] || entry.id;
    },
    [lang]
  );

  // Helper translateTerm untuk string dinamis
  const translateTerm = useCallback(
    (rawText: string): string => {
      return resolveHybridTranslation(rawText, lang).text;
    },
    [lang]
  );

  // Helper resolveText untuk teks yang memerlukan status notranslate
  const resolveText = useCallback(
    (rawText: string): HybridTranslationResult => {
      return resolveHybridTranslation(rawText, lang);
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      isTranslating,
      isDomEngineAvailable,
      t,
      translateTerm,
      resolveText,
    }),
    [lang, setLang, toggleLang, isTranslating, isDomEngineAvailable, t, translateTerm, resolveText]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
      {/* Headless DOM Translator non-visual controller */}
      <HeadlessTranslator
        lang={lang}
        onDomEngineReady={(ready) => setIsDomEngineAvailable(ready)}
      />
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
