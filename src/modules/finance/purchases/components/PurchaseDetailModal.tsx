import React from 'react';
import { FaTimes, FaReceipt, FaCheckCircle, FaPrint } from 'react-icons/fa';
import { PurchaseHeaderItem } from '../types';

interface PurchaseDetailModalProps {
  purchase: PurchaseHeaderItem | null;
  onClose: () => void;
}

export const PurchaseDetailModal: React.FC<PurchaseDetailModalProps> = ({
  purchase,
  onClose,
}) => {
  if (!purchase) return null;

  const handlePrint = () => {
    window.print();
  };

  const syncedCount = purchase.items?.filter((i) => i.is_synced_to_inventory).length ?? 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#141A28] border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header Modal */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FaReceipt className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">
                  Rincian Nota Pembelian:
                </h3>
                <span translate="no" className="notranslate font-mono font-bold text-emerald-400 text-sm">
                  {purchase.invoice_number}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Audit finansial pengadaan barang, distribusi diskon/ongkir, dan alokasi HPP
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* Metadata Card */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-[#080D1A] border border-slate-800/80 text-xs">
            <div>
              <span className="text-slate-400 block mb-0.5">Tanggal Transaksi:</span>
              <span className="text-slate-200 font-medium">
                {new Date(purchase.transaction_date).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Pemasok / Vendor:</span>
              <span className="text-slate-200 font-medium">{purchase.supplier_name || '-'}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Lokasi Kebun Tujuan:</span>
              <span className="text-slate-200 font-medium">{purchase.location_name || '-'}</span>
            </div>
            <div>
              <span className="text-slate-400 block mb-0.5">Dicatat Oleh:</span>
              <span translate="no" className="notranslate text-slate-200 font-mono">
                {purchase.created_by || 'admin'}
              </span>
            </div>
          </div>

          {/* Sync Gudang Status Banner */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
            <div className="flex items-center gap-2 text-emerald-300">
              <FaCheckCircle className="w-4 h-4 flex-shrink-0" />
              <span>
                Status Gudang:{' '}
                <strong className="text-white">
                  {syncedCount} dari {purchase.items?.length || 0} Item
                </strong>{' '}
                ter-sinkronisasi otomatis ke Buku Besar Stok (STOCK_IN).
              </span>
            </div>
            <span className="text-[11px] text-emerald-400 font-mono bg-emerald-500/20 px-2 py-0.5 rounded">
              Moving Avg Cost Active
            </span>
          </div>

          {/* Financial Summary */}
          <div className="p-4 rounded-xl bg-[#080D1A] border border-slate-800 space-y-2">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Ringkasan Finansial Nota
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
              <div>
                <span className="text-slate-400 block text-[11px]">Subtotal Item:</span>
                <span translate="no" className="notranslate text-slate-200 font-medium">
                  Rp {purchase.subtotal_amount?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Diskon Global:</span>
                <span translate="no" className="notranslate text-rose-400 font-medium">
                  -Rp {purchase.global_discount?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Ongkos Kirim Global:</span>
                <span translate="no" className="notranslate text-sky-400 font-medium">
                  +Rp {purchase.global_shipping?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                <span className="text-emerald-300 block text-[11px] font-sans font-medium">
                  Total Tagihan (Grand Total):
                </span>
                <span translate="no" className="notranslate text-emerald-400 font-bold text-sm">
                  Rp {purchase.total_amount?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Table Items */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Daftar Barang & Alokasi Biaya HPP ({purchase.items?.length || 0} Baris)
            </h4>
            <div className="border border-slate-800 rounded-xl overflow-hidden overflow-x-auto bg-[#080D1A]/50">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#111827] text-slate-400 border-b border-slate-800 font-medium">
                  <tr>
                    <th className="p-3">#</th>
                    <th className="p-3">Nama Barang</th>
                    <th className="p-3">Kuantitas</th>
                    <th className="p-3">Harga Satuan</th>
                    <th className="p-3">Subtotal</th>
                    <th className="p-3">Total Net Cost</th>
                    <th className="p-3">HPP Efektif</th>
                    <th className="p-3">Tipe Alokasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-200">
                  {purchase.items?.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="p-3 text-slate-400 font-mono text-[11px]">
                        {item.line_number}
                      </td>
                      <td className="p-3">
                        <div className="font-medium text-slate-100">{item.item_name}</div>
                        <div className="text-[11px] text-slate-500">{item.category || 'Umum'}</div>
                      </td>
                      <td className="p-3 font-mono" translate="no">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="p-3 font-mono" translate="no">
                        Rp {item.price_per_unit?.toLocaleString('id-ID')}
                      </td>
                      <td className="p-3 font-mono text-slate-400" translate="no">
                        Rp {item.subtotal?.toLocaleString('id-ID')}
                      </td>
                      <td className="p-3 font-mono font-medium text-emerald-400" translate="no">
                        Rp {item.total_cost?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="p-3 font-mono text-slate-300" translate="no">
                        Rp {item.effective_unit_cost?.toLocaleString('id-ID', { minimumFractionDigits: 2 })}/{item.unit}
                      </td>
                      <td className="p-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                            item.allocation_type === 'Direct'
                              ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                              : item.allocation_type === 'Shared'
                              ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                              : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                          }`}
                        >
                          {item.allocation_type}
                        </span>
                        {item.allocation_type === 'Direct' && item.session_name && (
                          <div className="text-[10px] text-slate-400 mt-1 truncate max-w-[150px]" title={item.session_name}>
                            Sesi: {item.session_name}
                          </div>
                        )}
                        {item.allocation_type !== 'Direct' && (
                          <div className="text-[10px] text-slate-400 mt-1 font-mono">
                            Rp {item.daily_allocation_rate?.toLocaleString('id-ID')}/hr ({item.allocation_days} hr)
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Catatan */}
          {purchase.notes && (
            <div className="p-3 rounded-xl bg-[#080D1A] border border-slate-800 text-xs">
              <span className="text-slate-400 block mb-1 font-medium">Catatan / Keterangan Nota:</span>
              <p className="text-slate-300 leading-relaxed">{purchase.notes}</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 bg-[#111827] flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <FaPrint className="w-3.5 h-3.5" />
            <span>Cetak Bukti Nota</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer shadow-sm shadow-emerald-900/30"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
