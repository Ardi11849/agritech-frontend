import React from 'react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-[#0B1121] border-t border-slate-800/60 pt-16 pb-8 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg shadow-emerald-500/20">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Agri<span className="text-emerald-400">Tech</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Solusi pertanian presisi dan manajemen kebun pintar berbasis analitik data dan otomatisasi terpadu.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-slate-200 mb-4 text-sm uppercase tracking-wider">Platform</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#features" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                  Fitur Unggulan
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                  Dashboard Operasional
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                  Portal Masuk
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-200 mb-4 text-sm uppercase tracking-wider">Modul</h3>
            <ul className="space-y-3">
              <li>
                <span className="text-sm text-slate-400">
                  Manajemen Sesi Tanam
                </span>
              </li>
              <li>
                <span className="text-sm text-slate-400">
                  Inventaris & Saprotan
                </span>
              </li>
              <li>
                <span className="text-sm text-slate-400">
                  Monitoring Sensor Lahan
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-200 mb-4 text-sm uppercase tracking-wider">Tentang</h3>
            <ul className="space-y-3">
              <li>
                <span className="text-sm text-slate-400">
                  Enterprise Smart Farming
                </span>
              </li>
              <li>
                <span className="text-sm text-slate-400">
                  SLA 99.9% Uptime
                </span>
              </li>
              <li>
                <span className="text-sm text-slate-400">
                  Keamanan Data Berlapis
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/60 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>
            &copy; 2026 AgriTech. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <span>Enterprise Edition v1.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
