/**
 * Aturan validasi input untuk formulir Role (Peran).
 */

export const validateRoleForm = (name: string): string | null => {
  if (!name || !name.trim()) {
    return "Nama peran (role) wajib diisi.";
  }
  if (name.trim().length > 50) {
    return "Nama peran maksimal 50 karakter.";
  }
  return null;
};
