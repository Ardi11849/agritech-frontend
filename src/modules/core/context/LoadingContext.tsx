'use client';

import React, { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';

export interface LoadingOptions {
  message?: string;
  submessage?: string;
}

interface LoadingContextType {
  isLoading: boolean;
  message: string;
  submessage: string;
  startLoading: (options?: LoadingOptions) => void;
  stopLoading: () => void;
  withLoading: <T>(action: () => Promise<T>, options?: LoadingOptions) => Promise<T>;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

// State eksternal untuk sinkronisasi dengan Axios Interceptors (bila request API di luar React tree)
let globalStartLoading: ((options?: LoadingOptions) => void) | null = null;
let globalStopLoading: (() => void) | null = null;

export const triggerGlobalLoading = (options?: LoadingOptions) => {
  if (globalStartLoading) {
    globalStartLoading(options);
  }
};

export const dismissGlobalLoading = () => {
  if (globalStopLoading) {
    globalStopLoading();
  }
};

export function LoadingProvider({ children }: { children: ReactNode }) {
  const [activeRequests, setActiveRequests] = useState<number>(0);
  const [loadingOptions, setLoadingOptions] = useState<LoadingOptions>({
    message: 'Memproses Permintaan...',
    submessage: 'Mohon tunggu, sistem sedang memvalidasi dan menyimpan data Anda.',
  });

  const startLoading = useCallback((options?: LoadingOptions) => {
    setActiveRequests((prev) => prev + 1);
    if (options) {
      setLoadingOptions({
        message: options.message || 'Memproses Permintaan...',
        submessage: options.submessage || 'Mohon tunggu, sistem sedang memvalidasi dan menyimpan data Anda.',
      });
    }
  }, []);

  const stopLoading = useCallback(() => {
    setActiveRequests((prev) => Math.max(0, prev - 1));
  }, []);

  // Pasang ref ke handler global di dalam effect agar bebas dari side effect saat render
  React.useEffect(() => {
    globalStartLoading = startLoading;
    globalStopLoading = stopLoading;
    return () => {
      globalStartLoading = null;
      globalStopLoading = null;
    };
  }, [startLoading, stopLoading]);

  const withLoading = useCallback(
    async <T,>(action: () => Promise<T>, options?: LoadingOptions): Promise<T> => {
      startLoading(options);
      try {
        return await action();
      } finally {
        stopLoading();
      }
    },
    [startLoading, stopLoading]
  );

  const isLoading = activeRequests > 0;

  const value = useMemo(
    () => ({
      isLoading,
      message: loadingOptions.message || 'Memproses Permintaan...',
      submessage: loadingOptions.submessage || 'Mohon tunggu sebentar...',
      startLoading,
      stopLoading,
      withLoading,
    }),
    [isLoading, loadingOptions, startLoading, stopLoading, withLoading]
  );

  return (
    <LoadingContext.Provider value={value}>
      {children}
      <GlobalLoadingLockOverlay
        isVisible={isLoading}
        message={loadingOptions.message}
        submessage={loadingOptions.submessage}
      />
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
}

/**
 * Komponen Visual Loading Lock Browser
 * - Menampilkan full-screen barrier dengan z-index tertinggi (z-[9999])
 * - Mencegah interaksi klik / keyboard / double-submit selama proses mutasi berlangsung
 * - Dilengkapi animasi spinner emerald dan status teks dinamis
 */
interface GlobalLoadingLockOverlayProps {
  isVisible: boolean;
  message?: string;
  submessage?: string;
}

function GlobalLoadingLockOverlay({
  isVisible,
  message = 'Memproses Permintaan...',
  submessage = 'Mohon tunggu, sistem sedang memvalidasi dan menyimpan data Anda.',
}: GlobalLoadingLockOverlayProps) {
  if (!isVisible) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      aria-busy="true"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center p-4 bg-black/75 backdrop-blur-md select-none animate-in fade-in duration-200"
    >
      <div className="relative flex flex-col items-center max-w-sm p-8 text-center bg-[#141A28] border border-emerald-500/30 rounded-2xl shadow-2xl shadow-black/80 space-y-4">
        {/* Glow ambient emerald */}
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl blur-lg pointer-events-none" />

        {/* Pulse & Dual Spinners */}
        <div className="relative flex items-center justify-center w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-emerald-500/20 animate-ping opacity-30" />
          <div className="w-16 h-16 rounded-full border-4 border-slate-700/50 border-t-emerald-400 border-r-teal-400 animate-spin" />
          <div className="absolute w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
        </div>

        {/* Content Labels */}
        <div className="space-y-1.5 relative z-10">
          <h3 className="text-base font-bold text-white tracking-tight">
            {message}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
            {submessage}
          </p>
        </div>

        {/* Browser Security Lock Indicator */}
        <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-[11px] text-emerald-400/90 font-medium">
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <span>Sesi Browser Terkunci</span>
        </div>
      </div>
    </div>
  );
}
