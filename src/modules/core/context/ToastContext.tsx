'use client';

import React, { createContext, useContext, useState, useCallback, useMemo, useEffect, ReactNode } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaExclamationTriangle, FaTimes } from 'react-icons/fa';

export type ToastType = 'success' | 'error' | 'warning';

export interface ToastItem {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
}

export interface ToastOptions {
  type?: ToastType;
  title?: string;
  message: string;
  duration?: number;
}

interface ToastContextType {
  toasts: ToastItem[];
  showToast: (options: ToastOptions | string, type?: ToastType) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

// State eksternal untuk sinkronisasi dengan Axios Interceptors (panggilan API di luar React lifecycle)
let globalShowToast: ((options: ToastOptions | string, type?: ToastType) => void) | null = null;

export const triggerGlobalToast = (options: ToastOptions | string, type?: ToastType) => {
  if (globalShowToast) {
    globalShowToast(options, type);
  }
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (options: ToastOptions | string, type: ToastType = 'success') => {
      const id = 'toast_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
      const isString = typeof options === 'string';
      const toastType = isString ? type : options.type || 'success';
      const message = isString ? options : options.message;
      const title = !isString ? options.title : undefined;
      const duration = !isString && options.duration !== undefined
        ? options.duration
        : toastType === 'error' || toastType === 'warning'
        ? 6000
        : 4000;

      const newToast: ToastItem = {
        id,
        type: toastType,
        title,
        message,
        duration,
      };

      setToasts((prev) => [...prev, newToast]);

      if (duration > 0) {
        setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
    },
    [dismissToast]
  );

  // Daftarkan fungsi ke bridge global di dalam effect
  useEffect(() => {
    globalShowToast = showToast;
    return () => {
      globalShowToast = null;
    };
  }, [showToast]);

  const value = useMemo(
    () => ({
      toasts,
      showToast,
      dismissToast,
    }),
    [toasts, showToast, dismissToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

/**
 * Toast Container & Visual Card
 * Posisi: fixed bottom-6 right-6 z-[100] (di atas seluruh modal z-50 dan loading lock z-[9999])
 */
function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none p-4 sm:p-0"
    >
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} onDismiss={() => onDismiss(toast.id)} />
      ))}
    </div>
  );
}

function ToastCard({
  toast,
  onDismiss,
}: {
  toast: ToastItem;
  onDismiss: () => void;
}) {
  const { type, title, message } = toast;

  let bgClasses = 'bg-[#0F2922]/95 border-emerald-500/40 text-emerald-200';
  let icon = <FaCheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />;
  let defaultTitle = 'Berhasil';

  if (type === 'error') {
    bgClasses = 'bg-[#2A1219]/95 border-rose-500/50 text-rose-200 shadow-rose-950/40';
    icon = <FaExclamationCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />;
    defaultTitle = 'Terjadi Kesalahan';
  } else if (type === 'warning') {
    bgClasses = 'bg-[#291F11]/95 border-amber-500/40 text-amber-200 shadow-amber-950/40';
    icon = <FaExclamationTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />;
    defaultTitle = 'Peringatan Sistem';
  }

  return (
    <div
      role="alert"
      className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md shadow-2xl transition-all duration-300 animate-in slide-in-from-bottom-5 fade-in ${bgClasses}`}
    >
      {icon}
      <div className="flex-1 text-xs space-y-0.5">
        <p className="font-semibold text-white tracking-tight">{title || defaultTitle}</p>
        <p className="leading-relaxed opacity-90">{message}</p>
      </div>
      <button
        onClick={onDismiss}
        aria-label="Tutup notifikasi"
        className="p-1 rounded-md opacity-60 hover:opacity-100 hover:bg-white/10 transition-colors text-white"
      >
        <FaTimes className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
