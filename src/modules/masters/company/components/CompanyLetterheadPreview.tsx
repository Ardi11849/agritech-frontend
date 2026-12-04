'use client';

import React from 'react';
import { FaEye, FaInfoCircle } from 'react-icons/fa';
import { UpdateCompanyProfilePayload } from '../types';

interface CompanyLetterheadPreviewProps {
  draft: UpdateCompanyProfilePayload;
  lastUpdated?: string;
}

export const CompanyLetterheadPreview: React.FC<CompanyLetterheadPreviewProps> = ({
  draft,
  lastUpdated,
}) => {
  const businessName = (draft.business_name || '').trim() || 'AgriTech Smart Farm';
  const tagline = (draft.tagline || '').trim();
  const address = (draft.address || '').trim();
  const phone = (draft.phone || '').trim();
  const email = (draft.email || '').trim();
  const npwp = (draft.npwp || '').trim();
  const nib = (draft.nib || '').trim();
  const bankName = (draft.bank_name || '').trim();
  const bankAccountNumber = (draft.bank_account_number || '').trim();
  const bankAccountHolder = (draft.bank_account_holder || '').trim();
  const footerNote = (draft.invoice_footer_note || '').trim();

  const hasContactLine = Boolean(phone || email);
  const hasLegalLine = Boolean(npwp || nib);
  const hasBankInfo = Boolean(bankName || bankAccountNumber);

  return (
    <div className="bg-[#0F1626] border border-slate-800 rounded-2xl p-5 shadow-xs lg:sticky lg:top-24 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
          <FaEye className="w-3.5 h-3.5" />
          <span>Live Preview Kop Dokumen (WYSIWYG)</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
          Kertas Putih A4
        </span>
      </div>

      {/* Simulated White Paper Sheet */}
      <div className="bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-300 p-5 space-y-4 text-xs">
        {/* Kop Usaha */}
        <div className="border-b-2 border-slate-800 pb-3 space-y-1">
          <h4
            translate="no"
            className="notranslate text-base font-extrabold uppercase tracking-tight text-slate-900 leading-snug"
          >
            {businessName}
          </h4>
          {tagline && <p className="text-[11px] font-medium text-emerald-700">{tagline}</p>}
          {address && <p className="text-[11px] text-slate-600 leading-relaxed">{address}</p>}
          {hasContactLine && (
            <p className="text-[11px] text-slate-700 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              {phone && (
                <span>
                  Telp/WA:{' '}
                  <strong translate="no" className="notranslate font-mono">
                    {phone}
                  </strong>
                </span>
              )}
              {phone && email && <span className="text-slate-400">•</span>}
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
          {hasLegalLine && (
            <p className="text-[10px] text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5 pt-0.5">
              {npwp && (
                <span>
                  NPWP:{' '}
                  <span translate="no" className="notranslate font-mono text-slate-700">
                    {npwp}
                  </span>
                </span>
              )}
              {npwp && nib && <span className="text-slate-400">•</span>}
              {nib && (
                <span>
                  NIB:{' '}
                  <span translate="no" className="notranslate font-mono text-slate-700">
                    {nib}
                  </span>
                </span>
              )}
            </p>
          )}
        </div>

        {/* Mockup Body Area */}
        <div className="py-5 px-3 rounded-lg bg-slate-50 border border-dashed border-slate-300 text-center text-[11px] text-slate-400">
          [ Area Rincian Invoice / Surat Jalan / Rekap SPT Tahunan ]
        </div>

        {/* Kotak Instruksi Pembayaran Transfer (hanya tampil jika bank / no rek diisi) */}
        {hasBankInfo && (
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
              Instruksi Pembayaran Transfer:
            </p>
            <p className="text-xs font-bold text-slate-900">
              <span translate="no" className="notranslate">
                {bankName || 'Bank'}
              </span>
              {bankAccountNumber && (
                <>
                  {' — '}
                  <span translate="no" className="notranslate font-mono">
                    {bankAccountNumber}
                  </span>
                </>
              )}
            </p>
            {bankAccountHolder && (
              <p className="text-[11px] text-slate-600">
                a.n.{' '}
                <strong translate="no" className="notranslate text-slate-800">
                  {bankAccountHolder}
                </strong>
              </p>
            )}
          </div>
        )}

        {/* Footer Note */}
        {footerNote && (
          <p className="text-[10px] italic text-slate-500 border-t border-slate-200 pt-2.5 leading-relaxed">
            &ldquo;{footerNote}&rdquo;
          </p>
        )}
      </div>

      <div className="flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed">
        <FaInfoCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div>
          <p>
            Perubahan di form kiri langsung diperbarui pada pratinjau ini. Kolom opsional yang kosong (NPWP, NIB, atau rekening) akan otomatis disembunyikan saat cetak.
          </p>
          {lastUpdated && (
            <p className="text-[10px] text-slate-500 mt-1">
              Terakhir disimpan:{' '}
              <span translate="no" className="notranslate font-mono">
                {new Date(lastUpdated).toLocaleString('id-ID')}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
