'use client';

import React from 'react';
import { LoginForm } from '../components/LoginForm';
import Link from 'next/link';
import { useLogin } from '../hooks/useLogin';
import { LanguageSwitcher } from '@/modules/core/components/LanguageSwitcher';
import { useLanguage, NoTranslate } from '@/modules/core/i18n';

export const LoginView = () => {
  const { isLoading, error, formData, handleInputChange, handleSubmit } = useLogin();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex bg-[#0B1121] relative">
      {/* Floating Language Switcher (AC-1 & UI/UX §5.2) */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30">
        <LanguageSwitcher variant="floating" />
      </div>

      {/* Left Column - Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:flex-none lg:w-1/2 xl:w-5/12 bg-[#0B1121] border-r border-slate-800/40 transition-colors">
        <div className="w-full max-w-sm mx-auto lg:w-96 py-12">
          <div className="mb-10 text-center lg:text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Link href="/" className="inline-flex items-center gap-2 mb-8 group">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center transform group-hover:-rotate-6 transition-transform shadow-lg shadow-emerald-500/20">
                <span className="text-white font-bold text-2xl">A</span>
              </div>
              <NoTranslate className="font-bold text-2xl tracking-tight text-white">
                Agri<span className="text-emerald-400">Tech</span>
              </NoTranslate>
            </Link>

            <h2 className="text-3xl font-bold tracking-tight text-white">
              {t('welcome_back')}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              {t('sign_in_sub')}
            </p>
          </div>

          <LoginForm
            isLoading={isLoading}
            error={error}
            formData={formData}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
          />
        </div>
      </div>

      {/* Right Column - Image & Quote */}
      <div className="hidden lg:flex flex-1 relative bg-[#080D1A]">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1121] via-[#0B1121]/50 to-transparent z-10" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="absolute inset-0 h-full w-full object-cover animate-in fade-in duration-1000 opacity-80"
          src="/images/hero-bg.jpg"
          alt="Modern smart greenhouse"
        />

        {/* Decorative elements over image */}
        <div className="absolute inset-0 z-20 flex flex-col justify-end p-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          <blockquote className="space-y-4 max-w-xl bg-[#141A28]/85 backdrop-blur-md p-6 rounded-2xl border border-slate-700/60 shadow-2xl">
            <p className="text-lg font-medium text-slate-100 leading-relaxed">
              &ldquo;AgriTech sepenuhnya mentransformasi cara kami memonitor kesehatan tanaman. Wawasan data yang presisi menghemat ribuan liter air setiap siklus tanam.&rdquo;
            </p>
            <footer className="flex items-center gap-4 pt-2">
              <div className="w-11 h-11 rounded-full bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-sm flex items-center justify-center">
                <span translate="no" className="notranslate text-emerald-400 font-bold">JD</span>
              </div>
              <div>
                <p translate="no" className="notranslate text-sm font-semibold text-white">John Doe</p>
                <p className="text-xs text-slate-400">Operations Director, Horizon Farms</p>
              </div>
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
};
