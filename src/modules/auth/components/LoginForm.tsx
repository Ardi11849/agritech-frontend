'use client';

import React from 'react';
import { useLanguage } from '@/modules/core/i18n';

interface LoginFormProps {
  isLoading: boolean;
  error: string;
  formData: {
    username?: string;
    password?: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e?: React.FormEvent<HTMLFormElement>) => void;
}

export const LoginForm = ({ 
  isLoading = false, 
  error = '', 
  formData = { username: '', password: '' }, 
  handleInputChange = () => {}, 
  handleSubmit = (e) => e?.preventDefault() 
}: LoginFormProps) => {
  const { lang } = useLanguage();

  return (
    <form onSubmit={handleSubmit} className="space-y-5 w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-1.5">
        <label
          translate="no"
          className="notranslate text-xs font-semibold uppercase tracking-wider text-slate-300"
          htmlFor="username"
        >
          Username
        </label>
        <div className="relative">
          <input
            id="username"
            name="username"
            type="text"
            required
            autoComplete="username"
            translate="no"
            value={formData.username}
            onChange={handleInputChange}
            className="notranslate w-full px-4 py-3 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-sm"
            placeholder={lang === 'en' ? 'Enter username' : 'Masukkan username'}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300" htmlFor="password">
            {lang === 'en' ? 'Password' : 'Kata Sandi'}
          </label>
          <span className="text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer">
            {lang === 'en' ? 'Forgot password?' : 'Lupa kata sandi?'}
          </span>
        </div>
        <div className="relative">
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-800 bg-[#080D1A] text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-sm"
            placeholder="••••••••"
          />
        </div>
      </div>

      {error && (
        <div className="p-3 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl animate-in fade-in slide-in-from-top-2">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="relative w-full flex justify-center py-3.5 px-4 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all transform hover:scale-[1.02] shadow-lg shadow-emerald-600/25 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 cursor-pointer"
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          lang === 'en' ? 'Sign in to System' : 'Masuk ke Sistem'
        )}
      </button>

      <p className="text-center text-xs text-slate-400 mt-6">
        {lang === 'en' ? "Don't have an account? " : 'Belum punya akun? '}
        <span className="font-semibold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer">
          {lang === 'en' ? 'Contact Administrator' : 'Hubungi Administrator'}
        </span>
      </p>
    </form>
  );
};
