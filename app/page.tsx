import { MainLayout } from '@/modules/core/layouts/MainLayout';
import Link from 'next/link';
import { FaArrowRight, FaLeaf, FaChartLine, FaShieldAlt } from 'react-icons/fa';

export default function Home() {
  return (
    <MainLayout>
      <div className="relative overflow-hidden bg-[#0B1121]">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-left animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <FaLeaf className="w-3.5 h-3.5" />
                <span>Smart Agriculture Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F8FAFC] tracking-tight leading-tight">
                Pertanian Presisi untuk <span className="text-emerald-400">Masa Depan Berkelanjutan</span>
              </h1>

              <p className="text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed">
                Pantau kesehatan tanaman, otomatisasi alokasi air dan nutrisi, serta kelola seluruh sesi tanam lahan dalam satu dasbor terpadu bertenaga analitik real-time.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-all transform hover:scale-[1.02] shadow-lg shadow-emerald-600/30 text-base cursor-pointer"
                >
                  <span>Buka Dashboard</span>
                  <FaArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="#features"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 transition-colors text-base"
                >
                  Pelajari Fitur
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-emerald-950/20 group">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1121] via-transparent to-transparent z-10 opacity-70" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-80 sm:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  src="/images/hero-bg.jpg"
                  alt="Modern smart greenhouse"
                />
                <div className="absolute bottom-6 left-6 right-6 z-20 p-4 rounded-xl bg-[#141A28]/90 backdrop-blur-md border border-slate-700/50">
                  <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Status Operasional</p>
                  <p className="text-sm font-medium text-white mt-0.5">8 Zona Lahan Aktif • 99.4% Efisiensi Sensor</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights Section */}
        <div id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/60">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Pilar Solusi AgriTech Terpadu
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Dirancang untuk efisiensi kebun skala industri maupun greenhouse modern.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#141A28] border border-slate-800/60 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FaLeaf className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Manajemen Tanaman & Lahan</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Strukturisasi data varietas, alokasi blok lahan, dan kalender fase tanam dengan sistem penelusuran lengkap.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#141A28] border border-slate-800/60 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FaChartLine className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Analitik Hasil & HPP</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Kalkulasi otomatis biaya sarana produksi, efisiensi pakan/pupuk, hingga kalkulasi harga pokok per panen.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#141A28] border border-slate-800/60 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FaShieldAlt className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Keamanan & Kontrol Akses</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Manajemen hak akses role bertingkat untuk operator lapangan, agronomist, hingga pengambil keputusan eksekutif.
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
