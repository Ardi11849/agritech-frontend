/**
 * Helper validasi dan pemformat nomor telepon mitra (Supplier & Customer)
 * Aturan PRD:
 * - Karakter sah: digit 0-9, '+', '-', ' ', '(', ')'
 * - Total panjang <= 25 karakter
 * - Jumlah digit murni: 6 hingga 20 digit
 */

export const validatePhone = (phone: string | null | undefined): string | null => {
  if (!phone || !phone.trim()) return null;
  const trimmed = phone.trim();

  if (trimmed.length > 25) {
    return 'Nomor telepon maksimal 25 karakter.';
  }

  // Karakter sah hanya 0-9, +, -, spasi, (, )
  const validCharRegex = /^[0-9+\-\s()]+$/;
  if (!validCharRegex.test(trimmed)) {
    return 'Format nomor telepon tidak valid. Hanya boleh memuat angka, +, -, spasi, dan tanda kurung.';
  }

  const digitsOnly = trimmed.replace(/\D/g, '');
  if (digitsOnly.length < 6 || digitsOnly.length > 20) {
    return 'Jumlah digit nomor telepon harus antara 6 hingga 20 digit.';
  }

  return null;
};

/**
 * Menghasilkan URL tautan WhatsApp (wa.me) dari nomor telepon
 */
export const getWhatsAppUrl = (phone: string | null | undefined): string | null => {
  if (!phone || !phone.trim()) return null;
  let digits = phone.trim().replace(/\D/g, '');
  if (digits.startsWith('0')) {
    digits = '62' + digits.slice(1);
  }
  return `https://wa.me/${digits}`;
};

/**
 * Menghasilkan URL tel: dari nomor telepon
 */
export const getTelUrl = (phone: string | null | undefined): string | null => {
  if (!phone || !phone.trim()) return null;
  const cleaned = phone.trim().replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
};
