'use client';

import React from 'react';
import { RHPPRealizedSaleItem } from '../types';

interface RHPPSalesBreakdownProps {
  sales: RHPPRealizedSaleItem[];
}

export const RHPPSalesBreakdown: React.FC<RHPPSalesBreakdownProps> = ({ sales }) => {
  const totalGross = sales.reduce((sum, s) => sum + s.gross_revenue, 0);
  const totalSubsidy = sales.reduce((sum, s) => sum + s.seller_shipping_subsidy, 0);
  const totalNet = sales.reduce((sum, s) => sum + s.net_proceeds, 0);

  return (
    <div className="bg-[#141A28] border border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-slate-100">
            💰 Rincian Penjualan Hasil Panen Terealisasi (Realized)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Daftar transaksi penjualan panen yang telah terealisasi dan berkontribusi terhadap pendapatan sesi
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-slate-400">Total Bersih:</span>
          <span translate="no" className="notranslate font-bold text-emerald-400">
            Rp {totalNet.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {sales.length === 0 ? (
        <div className="p-8 text-center text-xs text-slate-500">
          Belum ada transaksi penjualan yang terealisasi untuk sesi tanam ini.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono">
                <th className="py-2.5 px-3">Tanggal</th>
                <th className="py-2.5 px-3">No. Faktur</th>
                <th className="py-2.5 px-3">Pelanggan</th>
                <th className="py-2.5 px-3 text-right">Volume</th>
                <th className="py-2.5 px-3 text-right">Harga Satuan</th>
                <th className="py-2.5 px-3 text-right">Omzet Kotor</th>
                <th className="py-2.5 px-3 text-right">Subsidi Ongkir</th>
                <th className="py-2.5 px-3 text-right">Penerimaan Kas Bersih</th>
                <th className="py-2.5 px-3 text-center">Status Bayar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {sales.map((sale) => (
                <tr key={sale.sale_id} className="hover:bg-slate-800/30">
                  <td className="py-2.5 px-3 text-slate-400">{sale.sale_date}</td>
                  <td translate="no" className="notranslate py-2.5 px-3 font-semibold text-slate-200">
                    {sale.sale_number}
                  </td>
                  <td className="py-2.5 px-3 font-sans text-slate-100">
                    {sale.customer_name?.trim() ? sale.customer_name : <span className="text-slate-500 font-mono">-</span>}
                  </td>
                  <td translate="no" className="notranslate py-2.5 px-3 text-right text-slate-300">
                    {sale.quantity} {sale.unit}
                  </td>
                  <td translate="no" className="notranslate py-2.5 px-3 text-right text-slate-400">
                    Rp {sale.price_per_unit.toLocaleString('id-ID')}
                  </td>
                  <td translate="no" className="notranslate py-2.5 px-3 text-right text-slate-300">
                    Rp {sale.gross_revenue.toLocaleString('id-ID')}
                  </td>
                  <td translate="no" className="notranslate py-2.5 px-3 text-right text-rose-400">
                    {sale.seller_shipping_subsidy > 0 ? `-Rp ${sale.seller_shipping_subsidy.toLocaleString('id-ID')}` : 'Rp 0'}
                  </td>
                  <td translate="no" className="notranslate py-2.5 px-3 text-right font-bold text-emerald-400">
                    Rp {sale.net_proceeds.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-2.5 px-3 text-center font-sans">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        sale.payment_status === 'Lunas'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {sale.payment_status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-slate-700 bg-slate-900/40 font-mono font-bold text-slate-200">
                <td colSpan={5} className="py-2.5 px-3 text-right">
                  Total Akumulasi:
                </td>
                <td translate="no" className="notranslate py-2.5 px-3 text-right text-slate-300">
                  Rp {totalGross.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </td>
                <td translate="no" className="notranslate py-2.5 px-3 text-right text-rose-400">
                  -Rp {totalSubsidy.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </td>
                <td translate="no" className="notranslate py-2.5 px-3 text-right text-emerald-400">
                  Rp {totalNet.toLocaleString('id-ID', { minimumFractionDigits: 2 })}
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
};
