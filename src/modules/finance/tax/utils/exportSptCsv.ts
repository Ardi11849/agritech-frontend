import { TaxAnnualRecapResponse, TaxAnnualMonthRow } from '../types';
import { CompanyProfile } from '@/modules/masters/company/types';

const FORMULA_PREFIX_REGEX = /^[=+\-@\t\r]/;
const PURE_NEGATIVE_NUMBER_REGEX = /^-\d+(\.\d+)?$/;

/**
 * RFC 4180 CSV Escaping + Proteksi CSV Formula Injection
 */
export function escapeCsvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  let str = String(value);

  // Lindungi dari CSV Formula Injection kecuali angka negatif murni
  if (FORMULA_PREFIX_REGEX.test(str) && !PURE_NEGATIVE_NUMBER_REGEX.test(str)) {
    str = `'${str}`;
  }

  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Lindungi digit panjang (NPWP, NIB, NTPN) agar Excel tidak mengubahnya menjadi notasi ilmiah (1.23E+15)
 */
function formatExcelSafeCode(code: string | null | undefined): string {
  const trimmed = (code || '').trim();
  if (!trimmed) return '-';
  // Jika seluruhnya angka panjang >= 10 digit, tambahkan prefix kutip tunggal agar diperlakukan sebagai teks
  if (/^\d{10,}$/.test(trimmed)) {
    return escapeCsvCell(`'${trimmed}`);
  }
  return escapeCsvCell(trimmed);
}

function getRowStatusLabel(row: TaxAnnualMonthRow): string {
  if (row.status === 'Paid') return 'LUNAS';
  if (row.is_tax_exempt) return 'BEBAS PAJAK';
  if ((Number(row.tax_amount) || 0) <= 0) return 'NIHIL';
  return 'BELUM BAYAR';
}

function formatPaymentDate(iso: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().split('T')[0];
}

/**
 * Membangun konten CSV UTF-8 BOM (\uFEFF) Rekap Omzet Tahunan 12 Bulan Siap SPT (PP 55/2022)
 * dan langsung memicu unduhan file Rekap-SPT-UMKM-{year}.csv.
 */
export function exportSptAnnualRecapCsv(
  recap: TaxAnnualRecapResponse,
  company: CompanyProfile
): string {
  const filename = `Rekap-SPT-UMKM-${recap.year}.csv`;
  const taxpayerLabel =
    recap.taxpayer_type === 'Corporate'
      ? 'WP Badan Usaha (CV / PT / Koperasi / Firma)'
      : 'WP Orang Pribadi (UU HPP & PP 55/2022)';

  const rows: string[][] = [
    ['REKAPITULASI PEREDARAN BRUTO DAN PPH FINAL UMKM (PP 55/2022)'],
    ['Nama Usaha', company.business_name || 'AgriTech Smart Farm'],
    ['Pemilik / Penanggung Jawab', company.owner_name || '-'],
    ...(company.npwp?.trim() ? [['NPWP / NIK', formatExcelSafeCode(company.npwp)]] : []),
    ['Jenis Wajib Pajak', taxpayerLabel],
    ['Tahun Pajak', String(recap.year)],
    [
      'Skema & Tarif',
      `${recap.scheme_name} (${Number(recap.tax_rate_percent).toFixed(2)}%)`,
    ],
    [
      'Batas Bebas Pajak Tahunan (Rp)',
      Number(recap.tax_free_threshold || 0).toFixed(2),
    ],
    [], // Baris kosong pemisah
    [
      'Masa Pajak',
      'Jumlah Transaksi',
      'Omzet Bruto (Rp)',
      'Akumulasi YTD (Rp)',
      'DPP Kena Pajak (Rp)',
      'PPh Final (Rp)',
      'Status',
      'Kode NTPN / Billing',
      'Tanggal Bayar',
    ],
  ];

  // 12 Baris Bulanan (angka desimal murni toFixed(2) siap SUM() di Excel)
  recap.months.forEach((m) => {
    rows.push([
      m.month_name,
      String(m.realized_sales_count || 0),
      Number(m.gross_revenue || 0).toFixed(2),
      Number(m.cumulative_ytd_revenue || 0).toFixed(2),
      Number(m.taxable_revenue || 0).toFixed(2),
      Number(m.tax_amount || 0).toFixed(2),
      getRowStatusLabel(m),
      formatExcelSafeCode(m.billing_code),
      formatPaymentDate(m.payment_date),
    ]);
  });

  // Baris TOTAL Tahunan
  const paidSummary = `Lunas: Rp ${Number(recap.totals.total_tax_paid || 0).toLocaleString(
    'id-ID',
    { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  )} | Sisa: Rp ${Number(recap.totals.total_tax_unpaid || 0).toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  rows.push([
    `TOTAL ${recap.year}`,
    String(recap.totals.total_sales_count || 0),
    Number(recap.totals.total_gross_revenue || 0).toFixed(2),
    '-',
    Number(recap.totals.total_taxable_revenue || 0).toFixed(2),
    Number(recap.totals.total_tax_payable || 0).toFixed(2),
    paidSummary,
    '-',
    '-',
  ]);

  const csvContent = rows
    .map((cols) => cols.map((cell) => escapeCsvCell(cell)).join(','))
    .join('\r\n');

  const blob = new Blob(['\uFEFF' + csvContent], {
    type: 'text/csv;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return filename;
}
