'use client';

import React, { useState } from 'react';
import {
  FaBookOpen,
  FaExternalLinkAlt,
  FaCopy,
  FaCheck,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
  FaGavel,
  FaCreditCard,
  FaLandmark,
  FaLaptop,
} from 'react-icons/fa';

interface TaxGuidePanelProps {
  variant: 'modal' | 'collapsible';
  isOpen?: boolean;
  onClose?: () => void;
}

const LEGAL_LINKS = [
  {
    id: 'uu-7-2021',
    title: 'UU No. 7 Tahun 2021 (UU HPP — Harmonisasi Peraturan Perpajakan)',
    url: 'https://peraturan.bpk.go.id/Details/185162/uu-no-7-tahun-2021',
    displayUrl: 'peraturan.bpk.go.id/Details/185162/uu-no-7-tahun-2021',
    description:
      'Dasar hukum pembebasan PPh Final UMKM 0,5% bagi Wajib Pajak Orang Pribadi dengan omzet kumulatif sampai Rp 500 Juta/tahun.',
  },
  {
    id: 'pp-55-2022',
    title: 'PP No. 55 Tahun 2022 (Penyesuaian Pengaturan di Bidang PPh)',
    url: 'https://peraturan.bpk.go.id/Details/234926/pp-55-tahun-2022',
    displayUrl: 'peraturan.bpk.go.id/Details/234926/pp-55-tahun-2022',
    description:
      'Ketentuan pelaksana tarif PPh Final 0,5% UMKM dan jangka waktu fasilitas (Orang Pribadi: 7 tahun, CV/Koperasi/Firma: 4 tahun, PT: 3 tahun).',
  },
];

const TaxGuideContent: React.FC<{
  activeTab: 'legal' | 'steps' | 'all';
}> = ({ activeTab }) => {
  const [copiedKey, setCopiedKey] = useState<'kap' | 'kjs' | null>(null);

  const handleCopyCode = async (key: 'kap' | 'kjs', value: string) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Fallback silent if clipboard blocked
    }
  };

  return (
    <div className="space-y-6">
      {/* Bagian A: Dasar Hukum & Portal Resmi */}
      {(activeTab === 'legal' || activeTab === 'all') && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
            <FaGavel className="w-3.5 h-3.5" />
            <span>Tautan Resmi Peraturan Perpajakan &amp; Portal DJP</span>
          </div>

          <div className="space-y-2.5">
            {LEGAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 hover:border-indigo-500/40 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-1">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                    <p translate="no" className="notranslate text-[11px] font-mono text-indigo-400/80">
                      {item.displayUrl}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 group-hover:bg-indigo-500/20 flex-shrink-0 self-start">
                    <span>Buka Tautan</span>
                    <FaExternalLinkAlt className="w-2.5 h-2.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Portal DJP & Layanan Pajak */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <a
              href="https://www.pajak.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 hover:border-indigo-500/40 transition-all flex items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-100 group-hover:text-indigo-300">
                  <FaLandmark className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                  <span>Portal Resmi DJP</span>
                </div>
                <p className="text-xs text-slate-400">
                  Portal resmi Direktorat Jenderal Pajak Kementerian Keuangan RI.
                </p>
                <span translate="no" className="notranslate block text-[11px] font-mono text-indigo-400/80">
                  pajak.go.id
                </span>
              </div>
              <FaExternalLinkAlt className="w-3 h-3 text-indigo-400 mt-1 flex-shrink-0" />
            </a>

            <div className="p-3.5 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-100">
                <FaLaptop className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                <span>Portal Layanan Pajak (e-Billing)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://coretaxdjp.pajak.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 border border-indigo-500/30 transition-colors"
                >
                  <span translate="no" className="notranslate">Coretax DJP</span>
                  <FaExternalLinkAlt className="w-2.5 h-2.5" />
                </a>
                <a
                  href="https://djponline.pajak.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                >
                  <span translate="no" className="notranslate">DJP Online</span>
                  <FaExternalLinkAlt className="w-2.5 h-2.5" />
                </a>
              </div>
              <p translate="no" className="notranslate text-[10px] font-mono text-slate-500">
                coretaxdjp.pajak.go.id • djponline.pajak.go.id
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Bagian B: 4 Langkah Praktis Bayar PPh Final UMKM 0,5% */}
      {(activeTab === 'steps' || activeTab === 'all') && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <FaCreditCard className="w-3.5 h-3.5" />
            <span>Panduan Praktis 4 Langkah Cara Bayar PPh Final UMKM 0,5%</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {/* Langkah 1 */}
            <div className="p-4 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                  1
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-white">
                  Cek Omzet &amp; Status Wajib Pajak
                </h4>
              </div>
              <ul className="text-xs text-slate-400 space-y-1.5 pl-1 list-disc list-inside leading-relaxed">
                <li>
                  <strong className="text-slate-200">WP Orang Pribadi:</strong> Wajib setor hanya jika akumulasi omzet sejak Januari sudah melewati{' '}
                  <span translate="no" className="notranslate font-mono text-teal-300">
                    Rp 500.000.000
                  </span>{' '}
                  (tarif <span translate="no" className="notranslate font-mono">0,5%</span> dikalikan kelebihan omzet di atas Rp 500 Juta).
                </li>
                <li>
                  <strong className="text-slate-200">WP Badan Usaha (CV/PT/Koperasi):</strong> Langsung kalikan{' '}
                  <span translate="no" className="notranslate font-mono">0,5%</span> dengan total omzet bruto bulan bersangkutan.
                </li>
              </ul>
            </div>

            {/* Langkah 2 */}
            <div className="p-4 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                  2
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-white">
                  Buat Kode Billing (e-Billing)
                </h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Login ke <strong className="text-slate-200">Coretax DJP</strong> atau{' '}
                <strong className="text-slate-200">DJP Online</strong> menggunakan{' '}
                <span translate="no" className="notranslate font-mono text-slate-200">NIK/NPWP</span> 16 digit, pilih menu{' '}
                <strong className="text-slate-200">Pembayaran → Layanan Mandiri Kode Billing</strong>, lalu masukkan:
              </p>

              <div className="space-y-2 pt-0.5">
                <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#0F1626] border border-slate-800">
                  <div className="text-xs">
                    <span className="text-slate-400">Kode Akun Pajak (</span>
                    <span translate="no" className="notranslate text-slate-300 font-semibold">KAP</span>
                    <span className="text-slate-400">): </span>
                    <span translate="no" className="notranslate font-mono font-bold text-emerald-300">
                      411128
                    </span>
                    <span className="text-[11px] text-slate-500 ml-1.5">(PPh Final)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode('kap', '411128')}
                    className={`min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer flex-shrink-0 ${
                      copiedKey === 'kap'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-800/80 hover:bg-slate-700 text-slate-200 border-slate-700'
                    }`}
                  >
                    {copiedKey === 'kap' ? (
                      <>
                        <FaCheck className="w-3 h-3" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <FaCopy className="w-3 h-3" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#0F1626] border border-slate-800">
                  <div className="text-xs">
                    <span className="text-slate-400">Kode Jenis Setoran (</span>
                    <span translate="no" className="notranslate text-slate-300 font-semibold">KJS</span>
                    <span className="text-slate-400">): </span>
                    <span translate="no" className="notranslate font-mono font-bold text-emerald-300">
                      420
                    </span>
                    <span className="text-[11px] text-slate-500 ml-1.5">(UMKM Bayar Sendiri)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode('kjs', '420')}
                    className={`min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer flex-shrink-0 ${
                      copiedKey === 'kjs'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-800/80 hover:bg-slate-700 text-slate-200 border-slate-700'
                    }`}
                  >
                    {copiedKey === 'kjs' ? (
                      <>
                        <FaCheck className="w-3 h-3" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <FaCopy className="w-3 h-3" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Langkah 3 */}
            <div className="p-4 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                  3
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-white">
                  Setor Pajak (Paling Lambat Tanggal 15 Bulan Berikutnya)
                </h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Bayar Kode Billing melalui <strong className="text-slate-200">Mobile Banking</strong> (BCA, Mandiri, BRI, BNI, BSI), ATM, Teller Bank/Kantor Pos, atau kanal persepsi digital (Tokopedia / Bukalapak / LinkAja) sesuai Masa &amp; Tahun Pajak serta nominal tagihan.
              </p>
            </div>

            {/* Langkah 4 */}
            <div className="p-4 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                  4
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-white">
                  Simpan Bukti <span translate="no" className="notranslate">NTPN</span> di AgriTech
                </h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Setelah pembayaran sukses, salin <strong className="text-slate-200">16 digit Kode <span translate="no" className="notranslate">NTPN</span></strong> (<em>Nomor Transaksi Penerimaan Negara</em>) dari Bukti Penerimaan Negara (<span translate="no" className="notranslate font-mono text-slate-300">BPN</span>), lalu catat pada tombol <strong className="text-emerald-300">&ldquo;Catat Pelunasan Pajak&rdquo;</strong> di halaman ini untuk arsip audit.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export const TaxGuidePanel: React.FC<TaxGuidePanelProps> = ({
  variant,
  isOpen = false,
  onClose,
}) => {
  const [modalTab, setModalTab] = useState<'legal' | 'steps'>('legal');
  const [isExpanded, setIsExpanded] = useState(false);

  if (variant === 'modal') {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
        <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111827] flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                <FaBookOpen className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Panduan Dasar Hukum &amp; Tata Cara Bayar PPh Final UMKM
                </h3>
                <p className="text-xs text-slate-400">
                  Referensi regulasi resmi pemerintah RI &amp; panduan setor e-Billing (
                  <span translate="no" className="notranslate font-mono text-indigo-300">
                    KAP 411128 / KJS 420
                  </span>
                  )
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panduan"
              className="p-1.5 text-slate-400 hover:text-white rounded-lg cursor-pointer"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>

          {/* Tab Switcher */}
          <div className="px-4 sm:px-5 pt-3 border-b border-slate-800 bg-[#0F1626] flex items-center gap-2 flex-shrink-0 overflow-x-auto">
            <button
              type="button"
              onClick={() => setModalTab('legal')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                modalTab === 'legal'
                  ? 'border-indigo-400 text-indigo-300'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <FaGavel className="w-3.5 h-3.5" />
              <span>Dasar Hukum &amp; Portal Resmi</span>
            </button>
            <button
              type="button"
              onClick={() => setModalTab('steps')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                modalTab === 'steps'
                  ? 'border-emerald-400 text-emerald-300'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <FaCreditCard className="w-3.5 h-3.5" />
              <span>4 Langkah Cara Bayar Pajak (e-Billing)</span>
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="p-4 sm:p-5 overflow-y-auto flex-1">
            <TaxGuideContent activeTab={modalTab} />
          </div>

          {/* Footer */}
          <div className="px-4 sm:px-5 py-3 border-t border-slate-800 bg-[#111827] flex items-center justify-between gap-3 flex-shrink-0">
            <p className="text-[11px] text-slate-400">
              Seluruh tautan peraturan &amp; portal DJP dibuka di tab baru secara aman.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors cursor-pointer"
            >
              Tutup Panduan
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Collapsible Accordion Variant
  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl overflow-hidden shadow-xs">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left hover:bg-slate-800/30 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
            <FaBookOpen className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">
              Panduan Dasar Hukum &amp; Tata Cara Bayar PPh Final UMKM
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Tautan resmi{' '}
              <span translate="no" className="notranslate text-indigo-300">UU 7/2021</span>,{' '}
              <span translate="no" className="notranslate text-indigo-300">PP 55/2022</span>, portal{' '}
              <span translate="no" className="notranslate text-indigo-300">Coretax DJP</span>, &amp; 4 langkah e-Billing (
              <span translate="no" className="notranslate font-mono text-emerald-300">KAP 411128 / KJS 420</span>)
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 flex-shrink-0">
          <span>{isExpanded ? 'Tutup' : 'Buka Panduan'}</span>
          {isExpanded ? <FaChevronUp className="w-3 h-3" /> : <FaChevronDown className="w-3 h-3" />}
        </span>
      </button>

      {isExpanded && (
        <div className="p-4 sm:p-5 pt-2 border-t border-slate-800/80">
          <TaxGuideContent activeTab="all" />
        </div>
      )}
    </div>
  );
};
