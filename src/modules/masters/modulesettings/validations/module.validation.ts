/**
 * Aturan validasi input untuk pengaturan Grup Navigasi dan Modul Sistem.
 */

export const validateGroupForm = (name: string, icon: string): string | null => {
  if (!name || !name.trim()) {
    return "Nama grup navigasi wajib diisi.";
  }
  if (!icon || !icon.trim()) {
    return "Nama ikon navigasi wajib diisi.";
  }
  return null;
};

export interface SimpleModuleItem {
  id: string;
  name: string;
  path: string;
  group_id: string;
  parent_id?: string | null;
}

/**
 * Filter kandidat parent modul (PRD §3.3 & Design §2.3)
 * M_valid_parents = { m in M | m.group_id == G_selected and !m.parent_id and m.id != I_edit }
 */
export const filterValidParentModules = <T extends SimpleModuleItem>(
  allModules: T[] = [],
  selectedGroupId: string,
  editingModuleId?: string | null
): T[] => {
  if (!selectedGroupId) return [];

  return allModules.filter((m) => {
    // 1. Wajib berada dalam grup navigasi yang sama
    if (m.group_id !== selectedGroupId) return false;

    // 2. Wajib merupakan modul Root / Level 1 (tidak memiliki parent_id)
    if (m.parent_id && m.parent_id.trim() !== '') return false;

    // 3. Tidak boleh menjadi parent bagi dirinya sendiri (anti-circular)
    if (editingModuleId && m.id === editingModuleId) return false;

    return true;
  });
};

export const validateModuleForm = (
  name: string,
  path: string,
  groupId: string,
  icon: string,
  moduleId?: string,
  parentId?: string | null
): string | null => {
  if (!name || !name.trim()) {
    return "Nama modul wajib diisi.";
  }
  if (!path || !path.trim()) {
    return "Path URL rute wajib diisi.";
  }
  if (!path.startsWith("/")) {
    return "Path URL rute harus diawali dengan tanda garis miring (contoh: /master/plants).";
  }
  if (!groupId) {
    return "Grup navigasi wajib dipilih.";
  }
  if (!icon || !icon.trim()) {
    return "Nama ikon navigasi wajib diisi.";
  }
  // Anti-circular dependency check
  if (moduleId && parentId && moduleId === parentId) {
    return "Modul tidak dapat memilih dirinya sendiri sebagai parent.";
  }
  return null;
};
