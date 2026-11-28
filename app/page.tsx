import { MainLayout } from '@/modules/core/layouts/MainLayout';
import Link from 'next/link';
import { FaArrowRight, FaLeaf, FaChartLine, FaShieldAlt } from 'react-icons/fa';

export default function Home() {
  return (
    <MainLayout>
      <div className="relative overflow-hidden bg-[#0B1121]">
        {/* Glow Ambient Lights */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none" />

        {/* HERO SECTION - SPLIT FULL-HEIGHT DENGAN GAMBAR MIRING / DIAGONAL & SHADE MENYATU */}
        <div className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute -top-20 left-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[160px] pointer-events-none" />

          {/* SISI KANAN & BACKGROUND: GAMBAR BESAR MEMENUHI SETENGAH HINGGA LEBIH DENGAN DIAGONAL MASK & SHADE HALUS */}
          <div className="absolute top-0 right-0 bottom-0 w-full md:w-3/5 lg:w-7/12 pointer-events-none z-0 overflow-hidden">
            <div className="relative w-full h-full">
              {/* Gambar dengan rotasi miring dan diagonal clip-path */}
              <div
                className="absolute inset-0 w-full h-full transform md:-rotate-1 lg:-rotate-2 scale-105 origin-top-right transition-transform duration-1000 ease-out"
                style={{
                  clipPath: 'polygon(12% 0, 100% 0, 100% 100%, 0% 100%)',
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.08] saturate-[1.1]"
                  src="/images/hero-bg.jpg"
                  alt="Modern Smart Aeroponic Greenhouse"
                />

                {/* Multi-layer Gradient Shades - Menyatu mulus ke latar gelap #0B1121 */}
                <div className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-[#0B1121] via-[#0B1121]/80 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0B1121] via-[#0B1121]/80 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0B1121] via-[#0B1121]/60 to-transparent" />
                <div className="absolute inset-0 bg-emerald-950/20 mix-blend-multiply" />
              </div>

              {/* Seam fader di sisi kiri potongan diagonal */}
              <div className="hidden md:block absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#0B1121] via-[#0B1121]/90 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* KONTEN TEKS HERO (LEFTHAND SIDE) */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 xl:col-span-6 space-y-6 text-left animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-md shadow-sm bg-emerald-500/10 border border-emerald-500/20">
                  <FaLeaf className="w-3.5 h-3.5" />
                  <span>Smart Agriculture Platform</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-[#F8FAFC] tracking-tight leading-[1.12]">
                  Pertanian Presisi untuk <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
                    Masa Depan Berkelanjutan
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300/90 max-w-xl leading-relaxed font-normal">
                  Pantau kesehatan tanaman, otomatisasi alokasi air dan nutrisi, serta kelola seluruh sesi tanam lahan dalam satu dasbor terpadu bertenaga analitik real-time.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 transition-all transform hover:scale-[1.02] shadow-xl shadow-emerald-600/30 text-base cursor-pointer"
                  >
                    <span>Buka Dashboard</span>
                    <FaArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href="#features"
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-semibold text-slate-200 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/70 backdrop-blur-sm transition-colors text-base"
                  >
                    Pelajari Fitur
                  </a>
                </div>

                {/* Floating Glass Status Card */}
                <div className="pt-4 max-w-md">
                  <div className="p-4 rounded-xl bg-[#141A28]/85 backdrop-blur-md border border-slate-700/60 shadow-xl flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Status Operasional Kebun
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white mt-1">
                        8 Zona Lahan Aktif • 99.4% Efisiensi Sensor
                      </p>
                    </div>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      LIVE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FEATURE HIGHLIGHTS SECTION */}
        <div id="features" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/80">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Pilar Solusi AgriTech Terpadu
            </h2>
            <p className="text-sm text-slate-400 mt-2.5">
              Dirancang untuk efisiensi kebun skala industri maupun greenhouse aeroponik modern.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-[#141A28]/90 backdrop-blur-sm border border-slate-800/70 hover:border-emerald-500/40 transition-all hover:-translate-y-1 duration-300 space-y-4 shadow-lg shadow-black/30">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FaLeaf className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Manajemen Tanaman & Lahan</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Strukturisasi data varietas, alokasi blok lahan, dan kalender fase tanam dengan sistem penelusuran lengkap.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#141A28]/90 backdrop-blur-sm border border-slate-800/70 hover:border-emerald-500/40 transition-all hover:-translate-y-1 duration-300 space-y-4 shadow-lg shadow-black/30">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FaChartLine className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Analitik Hasil & HPP</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Kalkulasi otomatis biaya sarana produksi, efisiensi pakan/pupuk, hingga kalkulasi harga pokok per panen.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#141A28]/90 backdrop-blur-sm border border-slate-800/70 hover:border-emerald-500/40 transition-all hover:-translate-y-1 duration-300 space-y-4 shadow-lg shadow-black/30">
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
