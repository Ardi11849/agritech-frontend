'use client';

import React, { useState } from 'react';
import {
  RHPPDirectPurchaseItem,
  RHPPAllocatedPurchaseItem,
} from '../types';

interface RHPPCostBreakdownProps {
  directItems: RHPPDirectPurchaseItem[];
  allocatedItems: RHPPAllocatedPurchaseItem[];
}

export const RHPPCostBreakdown: React.FC<RHPPCostBreakdownProps> = ({
  directItems,
  allocatedItems,
}) => {
  const [activeTab, setActiveTab] = useState<'direct' | 'allocated'>('direct');

  const totalDirect = directItems.reduce((sum, item) => sum + item.total_cost, 0);
  const totalAllocated = allocatedItems.reduce((sum, item) => sum + item.allocated_cost, 0);

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-slate-100">
            📦 Rincian Beban Biaya Pembelian Sarana Produksi
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Daftar pengeluaran nota langsung dan porsi pembebanan harian item bersama/aset
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex rounded-xl bg-slate-900 border border-slate-800 p-1 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('direct')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              activeTab === 'direct'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Direct ({directItems.length}) — Rp {totalDirect.toLocaleString('id-ID')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('allocated')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              activeTab === 'allocated'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Prorata Alokasi ({allocatedItems.length}) — Rp {totalAllocated.toLocaleString('id-ID')}
          </button>
        </div>
      </div>

      {activeTab === 'direct' ? (
        directItems.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            Belum ada nota pembelian sarana yang dialokasikan langsung ke sesi ini.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono">
                  <th className="py-2.5 px-3">Tanggal</th>
                  <th className="py-2.5 px-3">No. Nota</th>
                  <th className="py-2.5 px-3">Nama Barang</th>
                  <th className="py-2.5 px-3">Kategori</th>
                  <th className="py-2.5 px-3 text-right">Kuantitas</th>
                  <th className="py-2.5 px-3 text-right">Total Biaya (Rp)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {directItems.map((item) => (
                  <tr key={item.purchase_item_id} className="hover:bg-slate-800/30">
                    <td className="py-2.5 px-3 text-slate-400">{item.transaction_date}</td>
                    <td translate="no" className="notranslate py-2.5 px-3 font-semibold text-slate-200">
                      {item.invoice_number}
                    </td>
                    <td className="py-2.5 px-3 font-sans text-slate-100 font-medium">
                      {item.item_name}
                    </td>
                    <td className="py-2.5 px-3 text-slate-400 font-sans">{item.category}</td>
                    <td translate="no" className="notranslate py-2.5 px-3 text-right text-slate-300">
                      {item.quantity} {item.unit}
                    </td>
                    <td translate="no" className="notranslate py-2.5 px-3 text-right font-bold text-rose-400">
                      Rp {item.total_cost.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : allocatedItems.length === 0 ? (
        <div className="p-8 text-center text-xs text-slate-500">
          Tidak ada item pembelian bersama/aset yang beririsan dengan masa aktif sesi ini.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono">
                <th className="py-2.5 px-3">Barang & Nota</th>
                <th className="py-2.5 px-3">Tipe</th>
                <th className="py-2.5 px-3 text-right">Biaya Nota</th>
                <th className="py-2.5 px-3 text-right">Laju Harian</th>
                <th className="py-2.5 px-3 text-center">Irisan Hari</th>
                <th className="py-2.5 px-3 text-right">Rerata Rasio</th>
                <th className="py-2.5 px-3 text-right">Beban Sesi (Rp)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {allocatedItems.map((item) => (
                <tr key={item.purchase_item_id} className="hover:bg-slate-800/30">
                  <td className="py-2.5 px-3">
                    <span className="font-sans font-semibold text-slate-200 block">
                      {item.item_name}
                    </span>
                    <span translate="no" className="notranslate text-[11px] text-slate-500">
                      {item.invoice_number} ({item.transaction_date})
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-sans">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        item.allocation_type === 'Shared'
                          ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
                          : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {item.allocation_type}
                    </span>
                  </td>
                  <td translate="no" className="notranslate py-2.5 px-3 text-right text-slate-400">
                    Rp {item.item_total_cost.toLocaleString('id-ID')}
                  </td>
                  <td translate="no" className="notranslate py-2.5 px-3 text-right text-slate-400">
                    Rp {item.daily_rate.toLocaleString('id-ID')}/hr
                  </td>
                  <td translate="no" className="notranslate py-2.5 px-3 text-center text-slate-300">
                    <span className="font-semibold text-slate-100">{item.overlap_days} hari</span>
                    <span className="block text-[10px] text-slate-500">
                      {item.overlap_start_date} - {item.overlap_end_date}
                    </span>
                  </td>
                  <td translate="no" className="notranslate py-2.5 px-3 text-right text-teal-400 font-semibold">
                    {item.average_ratio_percent}%
                  </td>
                  <td translate="no" className="notranslate py-2.5 px-3 text-right font-bold text-rose-400">
                    Rp {item.allocated_cost.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
