'use client';

import React from 'react';
import { SaleItem } from '../types';
import { CompanyProfile } from '@/modules/masters/company/types';

export type SalesPrintMode = 'invoice' | 'delivery_note';

interface SalesPrintDocumentProps {
  sale: SaleItem;
  company: CompanyProfile;
  mode: SalesPrintMode;
}

const formatIdr = (amount: number): string =>
  `Rp ${(Number(amount) || 0).toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDateLong = (iso?: string): string => {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const SalesPrintDocument: React.FC<SalesPrintDocumentProps> = ({
  sale,
  company,
  mode,
}) => {
  const businessName = (company.business_name || '').trim() || 'AgriTech Smart Farm';
  const ownerName = (company.owner_name || '').trim();
  const tagline = (company.tagline || '').trim();
  const address = (company.address || '').trim();
  const phone = (company.phone || '').trim();
  const email = (company.email || '').trim();
  const npwp = (company.npwp || '').trim();
  const nib = (company.nib || '').trim();
  const bankName = (company.bank_name || '').trim();
  const bankAccountNumber = (company.bank_account_number || '').trim();
  const bankAccountHolder = (company.bank_account_holder || '').trim();
  const footerNote = (company.invoice_footer_note || '').trim();

  const customerName = sale.customer_name?.trim() || 'Pelanggan Umum';
  const productDescription = `${sale.plant_name || 'Hasil Panen'} — Batch ${sale.session_name || '-'}`;

  if (mode === 'delivery_note') {
    // =========================================================================
    // MODE 2: SURAT JALAN / BUKTI PENGIRIMAN (MUTLAK TANPA HARGA / NPWP / BANK)
    // =========================================================================
    return (
      <div className="bg-white text-slate-900 p-4 font-sans text-xs leading-relaxed">
        {/* Kop Resmi & Header Surat Jalan */}
        <div className="border-b-2 border-slate-900 pb-4 flex items-start justify-between gap-6">
          <div className="space-y-1 max-w-[60%]">
            <h1
              translate="no"
              className="notranslate text-xl font-extrabold uppercase tracking-tight text-slate-900"
            >
              {businessName}
            </h1>
            {tagline && <p className="text-xs font-medium text-emerald-700">{tagline}</p>}
            {address && <p className="text-xs text-slate-700">{address}</p>}
            {(phone || email) && (
              <p className="text-xs text-slate-700">
                {phone && (
                  <span>
                    Telp/WA:{' '}
                    <strong translate="no" className="notranslate font-mono">
                      {phone}
                    </strong>
                  </span>
                )}
                {phone && email && <span className="mx-2 text-slate-400">•</span>}
                {email && (
                  <span>
                    Email:{' '}
                    <strong translate="no" className="notranslate">
                      {email}
                    </strong>
                  </span>
                )}
              </p>
            )}
          </div>

          <div className="text-right space-y-1">
            <h2 className="text-base font-extrabold uppercase tracking-wide text-slate-900">
              SURAT JALAN / BUKTI PENGIRIMAN
            </h2>
            <table className="ml-auto text-xs">
              <tbody>
                <tr>
                  <td className="pr-2 text-slate-500 text-left">No. Surat Jalan</td>
                  <td translate="no" className="notranslate font-mono font-bold text-slate-900">
                    : SJ-{sale.sale_number}
                  </td>
                </tr>
                <tr>
                  <td className="pr-2 text-slate-500 text-left">Tanggal Kirim</td>
                  <td translate="no" className="notranslate font-medium text-slate-900">
                    : {formatDateLong(sale.sale_date)}
                  </td>
                </tr>
                <tr>
                  <td className="pr-2 text-slate-500 text-left">Gudang Asal</td>
                  <td translate="no" className="notranslate font-medium text-slate-900">
                    : {sale.location_name || '-'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Penerima */}
        <div className="py-4 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Kepada Yth. Penerima Barang:
          </p>
          <p className="text-sm font-bold text-slate-900">
            <span translate="no" className="notranslate">
              {customerName}
            </span>{' '}
            <span className="text-xs font-normal text-slate-600">
              (Kanal: {sale.sales_channel || 'Direct'})
            </span>
          </p>
          <p className="text-xs text-slate-700 pt-1">
            Mohon diterima barang hasil panen segar berikut ini dalam kondisi baik:
          </p>
        </div>

        {/* Tabel Rincian Barang (TANPA HARGA / NOMINAL RUPIAH) */}
        <table className="w-full border-collapse border border-slate-400 text-xs">
          <thead>
            <tr className="bg-slate-100 text-slate-800">
              <th className="border border-slate-400 px-3 py-2 text-center w-10">NO</th>
              <th className="border border-slate-400 px-3 py-2 text-left">
                NAMA KOMODITAS &amp; BATCH TANAM
              </th>
              <th className="border border-slate-400 px-3 py-2 text-right w-28">QTY DIPESAN</th>
              <th className="border border-slate-400 px-3 py-2 text-right w-28">QTY DIKIRIM</th>
              <th className="border border-slate-400 px-3 py-2 text-center w-36">
                KONDISI BARANG
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-slate-400 px-3 py-3 text-center font-mono">1</td>
              <td translate="no" className="notranslate border border-slate-400 px-3 py-3 font-medium">
                {productDescription}
              </td>
              <td translate="no" className="notranslate border border-slate-400 px-3 py-3 text-right font-mono">
                {Number(sale.requested_quantity || sale.quantity).toLocaleString('id-ID', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}{' '}
                {sale.unit}
              </td>
              <td translate="no" className="notranslate border border-slate-400 px-3 py-3 text-right font-mono font-bold">
                {Number(sale.quantity).toLocaleString('id-ID', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}{' '}
                {sale.unit}
              </td>
              <td className="border border-slate-400 px-3 py-3 text-center text-emerald-700 font-semibold">
                [✓] Segar / Baik
              </td>
            </tr>
          </tbody>
        </table>

        {sale.notes && (
          <div className="mt-3 p-2.5 border border-slate-300 rounded text-xs text-slate-700">
            <strong>Catatan Pengiriman:</strong> {sale.notes}
          </div>
        )}

        <p className="mt-4 text-[11px] text-slate-600 italic">
          Barang yang sudah diterima dan diperiksa bersama pengirim dianggap sesuai jumlah serta dalam kondisi baik.
        </p>

        {/* 3 Kolom Tanda Tangan Serah Terima */}
        <div className="grid grid-cols-3 gap-6 pt-10 text-center text-xs">
          <div className="space-y-16">
            <p className="font-semibold text-slate-800">Disiapkan Oleh (Gudang/Kebun),</p>
            <div>
              <p className="border-t border-slate-500 pt-1 text-slate-700">Nama &amp; Paraf</p>
            </div>
          </div>
          <div className="space-y-16">
            <p className="font-semibold text-slate-800">Pengirim / Kurir,</p>
            <div>
              <p className="border-t border-slate-500 pt-1 text-slate-700">Nama &amp; Paraf</p>
            </div>
          </div>
          <div className="space-y-16">
            <p className="font-semibold text-slate-800">Diterima Oleh (Pelanggan),</p>
            <div>
              <p className="border-t border-slate-500 pt-1 text-slate-700">
                Nama, Cap, &amp; Tgl Terima
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MODE 1: INVOICE / FAKTUR PENJUALAN (A4 PORTRAIT)
  // =========================================================================
  const shippingCost = Number(sale.shipping_cost) || 0;
  const isBuyerShipping = sale.shipping_borne_by === 'Pembeli' && shippingCost > 0;
  const isSellerSubsidy = sale.shipping_borne_by === 'Penjual';
  const buyerTotal = isBuyerShipping
    ? (Number(sale.total_revenue) || 0) + shippingCost
    : Number(sale.total_revenue) || 0;
  const hasBankInfo = Boolean(bankName || bankAccountNumber);

  return (
    <div className="bg-white text-slate-900 p-4 font-sans text-xs leading-relaxed">
      {/* Kop Resmi & Header Invoice */}
      <div className="border-b-2 border-slate-900 pb-4 flex items-start justify-between gap-6">
        <div className="space-y-1 max-w-[58%]">
          <h1
            translate="no"
            className="notranslate text-xl font-extrabold uppercase tracking-tight text-slate-900"
          >
            {businessName}
          </h1>
          {tagline && <p className="text-xs font-medium text-emerald-700">{tagline}</p>}
          {address && <p className="text-xs text-slate-700">{address}</p>}
          {(phone || email) && (
            <p className="text-xs text-slate-700">
              {phone && (
                <span>
                  Telp/WA:{' '}
                  <strong translate="no" className="notranslate font-mono">
                    {phone}
                  </strong>
                </span>
              )}
              {phone && email && <span className="mx-2 text-slate-400">•</span>}
              {email && (
                <span>
                  Email:{' '}
                  <strong translate="no" className="notranslate">
                    {email}
                  </strong>
                </span>
              )}
            </p>
          )}
          {(npwp || nib) && (
            <p className="text-[11px] text-slate-600">
              {npwp && (
                <span>
                  NPWP:{' '}
                  <span translate="no" className="notranslate font-mono text-slate-800">
                    {npwp}
                  </span>
                </span>
              )}
              {npwp && nib && <span className="mx-2 text-slate-400">•</span>}
              {nib && (
                <span>
                  NIB:{' '}
                  <span translate="no" className="notranslate font-mono text-slate-800">
                    {nib}
                  </span>
                </span>
              )}
            </p>
          )}
        </div>

        <div className="text-right space-y-1.5">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-slate-900">
            INVOICE / FAKTUR PENJUALAN
          </h2>
          <table className="ml-auto text-xs">
            <tbody>
              <tr>
                <td className="pr-2 text-slate-500 text-left">No. Faktur</td>
                <td translate="no" className="notranslate font-mono font-bold text-slate-900">
                  : {sale.sale_number}
                </td>
              </tr>
              <tr>
                <td className="pr-2 text-slate-500 text-left">Tanggal</td>
                <td translate="no" className="notranslate font-medium text-slate-900">
                  : {formatDateLong(sale.sale_date)}
                </td>
              </tr>
              <tr>
                <td className="pr-2 text-slate-500 text-left">Status</td>
                <td className="pt-0.5">
                  :{' '}
                  <span
                    translate="no"
                    className={`notranslate inline-block px-2 py-0.5 rounded font-mono font-bold text-[11px] border ${
                      sale.payment_status === 'Lunas'
                        ? 'text-emerald-700 border-emerald-600 bg-emerald-50'
                        : 'text-amber-700 border-amber-600 bg-amber-50'
                    }`}
                  >
                    {sale.payment_status === 'Lunas' ? 'LUNAS' : 'PIUTANG'}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Pelanggan & Asal Pengiriman */}
      <div className="grid grid-cols-2 gap-6 py-4">
        <div className="space-y-0.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Ditagihkan Kepada:
          </p>
          <p translate="no" className="notranslate text-sm font-bold text-slate-900">
            {customerName}
          </p>
          <p className="text-xs text-slate-600">
            Kanal Penjualan: <span className="font-medium text-slate-800">{sale.sales_channel || 'Direct'}</span>
          </p>
        </div>

        <div className="space-y-0.5 text-right">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Asal Pengiriman:
          </p>
          <p translate="no" className="notranslate text-xs font-semibold text-slate-900">
            Kebun / Gudang: {sale.location_name || '-'}
          </p>
          <p className="text-xs text-slate-600">
            Status Order:{' '}
            <span className="font-medium text-slate-800">
              {sale.status === 'Realized' ? 'Realized (Terkirim)' : 'Order (Pesanan Masuk)'}
            </span>
          </p>
        </div>
      </div>

      {/* Tabel Rincian Item Panen */}
      <table className="w-full border-collapse border border-slate-400 text-xs">
        <thead>
          <tr className="bg-slate-100 text-slate-800">
            <th className="border border-slate-400 px-3 py-2 text-center w-10">NO</th>
            <th className="border border-slate-400 px-3 py-2 text-left">
              DESKRIPSI PRODUK PANEN &amp; BATCH
            </th>
            <th className="border border-slate-400 px-3 py-2 text-right w-28">KUANTITAS</th>
            <th className="border border-slate-400 px-3 py-2 text-right w-32">HARGA SATUAN</th>
            <th className="border border-slate-400 px-3 py-2 text-right w-36">SUBTOTAL</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-slate-400 px-3 py-3 text-center font-mono">1</td>
            <td translate="no" className="notranslate border border-slate-400 px-3 py-3 font-medium">
              {productDescription}
            </td>
            <td translate="no" className="notranslate border border-slate-400 px-3 py-3 text-right font-mono">
              {Number(sale.quantity).toLocaleString('id-ID', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              {sale.unit}
            </td>
            <td translate="no" className="notranslate border border-slate-400 px-3 py-3 text-right font-mono">
              {formatIdr(sale.price_per_unit)}
            </td>
            <td translate="no" className="notranslate border border-slate-400 px-3 py-3 text-right font-mono font-semibold">
              {formatIdr(sale.gross_revenue)}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Ringkasan Keuangan */}
      <div className="flex justify-end mt-4">
        <div className="w-80 space-y-1.5 text-xs">
          <div className="flex justify-between text-slate-700">
            <span>Subtotal (Omzet Kotor):</span>
            <span translate="no" className="notranslate font-mono font-medium">
              {formatIdr(sale.gross_revenue)}
            </span>
          </div>

          {(Number(sale.discount) || 0) > 0 && (
            <div className="flex justify-between text-rose-700">
              <span>Diskon:</span>
              <span translate="no" className="notranslate font-mono">
                -{formatIdr(sale.discount)}
              </span>
            </div>
          )}

          <div className="flex justify-between text-slate-700">
            <span>Ongkos Kirim:</span>
            {isBuyerShipping ? (
              <span translate="no" className="notranslate font-mono">
                +{formatIdr(shippingCost)}
              </span>
            ) : isSellerSubsidy ? (
              <span className="font-medium text-emerald-700">
                Gratis Ongkir (Subsidi Penjual)
              </span>
            ) : (
              <span translate="no" className="notranslate font-mono">
                Rp 0,00
              </span>
            )}
          </div>

          <div className="flex justify-between border-t-2 border-slate-900 pt-2 text-sm font-extrabold text-slate-900">
            <span>TOTAL TAGIHAN PEMBAYAR:</span>
            <span translate="no" className="notranslate font-mono">
              {formatIdr(buyerTotal)}
            </span>
          </div>
        </div>
      </div>

      {/* Instruksi Pembayaran Transfer & Tanda Tangan */}
      <div className="grid grid-cols-12 gap-6 pt-8 items-end">
        <div className="col-span-7 space-y-3">
          {hasBankInfo && (
            <div className="p-3 rounded-lg border border-slate-400 bg-slate-50 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                Instruksi Pembayaran Transfer:
              </p>
              <table className="text-xs">
                <tbody>
                  {bankName && (
                    <tr>
                      <td className="pr-3 text-slate-600">Bank</td>
                      <td translate="no" className="notranslate font-bold text-slate-900">
                        : {bankName}
                      </td>
                    </tr>
                  )}
                  {bankAccountNumber && (
                    <tr>
                      <td className="pr-3 text-slate-600">No. Rekening</td>
                      <td translate="no" className="notranslate font-mono font-bold text-slate-900">
                        : {bankAccountNumber}
                      </td>
                    </tr>
                  )}
                  {bankAccountHolder && (
                    <tr>
                      <td className="pr-3 text-slate-600">Atas Nama</td>
                      <td translate="no" className="notranslate font-semibold text-slate-900">
                        : {bankAccountHolder}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {footerNote && (
            <p className="text-[11px] text-slate-600 italic leading-relaxed">
              Catatan: {footerNote}
            </p>
          )}
        </div>

        <div className="col-span-5 text-center space-y-14">
          <p className="font-semibold text-slate-800">Hormat Kami,</p>
          <div>
            <p
              translate="no"
              className="notranslate border-t border-slate-500 pt-1 font-bold text-slate-900"
            >
              {ownerName || businessName}
            </p>
            {ownerName && <p className="text-[11px] text-slate-500">{businessName}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
