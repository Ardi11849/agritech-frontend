/**
 * Aturan validasi input form data pengguna (Master User).
 */
export interface UserFormValidationInput {
  name: string;
  username: string;
  email: string;
  password?: string;
  role_id: string;
  isEdit?: boolean;
}

export const validateUserForm = (input: UserFormValidationInput): string | null => {
  if (!input.name || !input.name.trim()) {
    return "Nama lengkap wajib diisi.";
  }

  if (input.name.trim().length > 100) {
    return "Nama lengkap maksimal 100 karakter.";
  }

  if (!input.username || !input.username.trim()) {
    return "Username wajib diisi.";
  }

  if (input.username.trim().length < 3) {
    return "Username minimal 3 karakter.";
  }

  if (input.username.trim().length > 50) {
    return "Username maksimal 50 karakter.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email || !emailRegex.test(input.email.trim())) {
    return "Format email perusahaan tidak valid.";
  }

  if (!input.isEdit && (!input.password || input.password.length < 6)) {
    return "Kata sandi minimal 6 karakter untuk akun baru.";
  }

  if (input.isEdit && input.password && input.password.trim().length > 0 && input.password.length < 6) {
    return "Kata sandi baru minimal 6 karakter jika ingin diubah.";
  }

  if (!input.role_id) {
    return "Penugasan peran (role) wajib dipilih.";
  }

  return null;
};
