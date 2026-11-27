'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { AppLocale } from './dictionary';

interface HeadlessTranslatorProps {
  lang: AppLocale;
  onDomEngineReady?: (available: boolean) => void;
}

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
            layout?: unknown;
          },
          elementId: string
        ) => void;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

/**
 * Lapisan 2: Headless Auto-DOM Translation Engine
 * Mengendalikan Google Translate secara 100% headless (tanpa banner/frame/glitch visual)
 * Hanya memuat script saat user memilih 'en' (0 KB overhead pada mode default 'id').
 */
export const HeadlessTranslator = ({ lang, onDomEngineReady }: HeadlessTranslatorProps) => {
  const pathname = usePathname();
  const scriptLoadedRef = useRef(false);
  const isInitializingRef = useRef(false);

  // Helper untuk memicu select box penerjemah
  const triggerGoogleTranslateCombo = (targetLang: AppLocale) => {
    if (typeof window === 'undefined') return;

    let attempts = 0;
    const maxAttempts = 15;
    const interval = setInterval(() => {
      attempts++;
      const select = document.querySelector('select.goog-te-combo') as HTMLSelectElement | null;
      if (select) {
        if (targetLang === 'id') {
          // Ketika kembali ke bahasa asal 'id', pulihkan status asli penerjemah jika memungkinkan
          select.value = 'id';
          select.dispatchEvent(new Event('change', { bubbles: true }));
        } else if (select.value !== targetLang) {
          select.value = targetLang;
          select.dispatchEvent(new Event('change', { bubbles: true }));
        }
        clearInterval(interval);
      } else if (attempts >= maxAttempts) {
        clearInterval(interval);
      }
    }, 200);
  };

  // Muat script Google Translate saat dibutuhkan ('en')
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (lang === 'en' && !scriptLoadedRef.current && !isInitializingRef.current) {
      isInitializingRef.current = true;

      window.googleTranslateElementInit = () => {
        try {
          if (window.google?.translate?.TranslateElement) {
            new window.google.translate.TranslateElement(
              {
                pageLanguage: 'id',
                includedLanguages: 'id,en',
                autoDisplay: false,
              },
              'google_translate_element'
            );
            scriptLoadedRef.current = true;
            onDomEngineReady?.(true);
            triggerGoogleTranslateCombo('en');
          }
        } catch {
          onDomEngineReady?.(false);
        }
      };

      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      script.onerror = () => {
        // Offline / adblocker resilience (Edge Case #1)
        onDomEngineReady?.(false);
      };
      document.body.appendChild(script);
    } else if (lang === 'en' && scriptLoadedRef.current) {
      triggerGoogleTranslateCombo('en');
    } else if (lang === 'id' && scriptLoadedRef.current) {
      triggerGoogleTranslateCombo('id');
    }
  }, [lang, onDomEngineReady]);

  // SPA Route Re-Sync saat berpindah halaman via Next.js App Router (PRD §2.1)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (lang === 'en' && scriptLoadedRef.current) {
      const timer = setTimeout(() => {
        triggerGoogleTranslateCombo('en');
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [pathname, lang]);

  return (
    <div
      id="google_translate_element"
      style={{ display: 'none', position: 'absolute', opacity: 0, pointerEvents: 'none' }}
      aria-hidden="true"
    />
  );
};
