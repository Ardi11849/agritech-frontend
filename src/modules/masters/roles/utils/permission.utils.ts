/**
 * Aturan logika bisnis RBAC untuk normalisasi ketergantungan hak akses:
 * 1. Auto-Enable Read: Jika salah satu dari (Create, Update, Delete) bernilai true, maka Read wajib true.
 * 2. Cascade Disable: Jika Read bernilai false, maka seluruh mutasi (Create, Update, Delete) otomatis false.
 */
export interface NormalizedPermissions {
  can_create: boolean;
  can_read: boolean;
  can_update: boolean;
  can_delete: boolean;
}

export const normalizePermissions = (
  canRead: boolean,
  canCreate: boolean,
  canUpdate: boolean,
  canDelete: boolean
): NormalizedPermissions => {
  // Jika Read dimatikan, semua mutasi ditolak
  if (!canRead) {
    return {
      can_read: false,
      can_create: false,
      can_update: false,
      can_delete: false,
    };
  }

  // Jika mutasi ada yang aktif, pastikan Read selalu aktif
  const normalizedRead = canRead || canCreate || canUpdate || canDelete;

  return {
    can_read: normalizedRead,
    can_create: canCreate,
    can_update: canUpdate,
    can_delete: canDelete,
  };
};
