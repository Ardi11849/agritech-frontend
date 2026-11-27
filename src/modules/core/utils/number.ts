/**
 * Helper pemformat angka, desimal, dan persentase
 */

export const formatNumber = (val: number | string | null | undefined): string => {
  if (val === null || val === undefined || isNaN(Number(val))) return '0';
  return Number(val).toLocaleString('id-ID');
};

export const formatDecimal = (val: number | string | null | undefined, digits = 2): string => {
  if (val === null || val === undefined || isNaN(Number(val))) return '0.00';
  return Number(val).toLocaleString('id-ID', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
};
