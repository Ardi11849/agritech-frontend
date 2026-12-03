import { ModuleGroup, Module } from '@/modules/auth/types/role';
import { AppLocale, MODULE_SYNONYMS, resolveHybridTranslation } from '../i18n';

export interface FlatNavigationItem {
  id: string;
  name: string;
  nameId: string;
  nameEn: string;
  keywords: string[];
  path: string;
  icon: string;
  groupId: string;
  groupName: string;
  parentId: string | null;
  parentName: string | null;
  breadcrumb: string;
  fullBreadcrumb: string;
  level: 1 | 2;
}

/**
 * Format kapitalisasi nama modul jika string lowercase
 */
const formatModuleName = (name: string): string => {
  if (!name) return '';
  return name.replace(/\b\w/g, (c) => c.toUpperCase());
};

/**
 * Mengubah struktur pohon ModuleGroup[] menjadi daftar flat FlatNavigationItem[]
 * untuk keperluan pencarian cepat (Command Palette Ctrl+K).
 */
export const flattenModuleGroups = (groups: ModuleGroup[] = []): FlatNavigationItem[] => {
  const result: FlatNavigationItem[] = [];
  const registeredPaths = new Set<string>();

  // 1. Tambahkan item pinned Dashboard secara default
  const dashboardMeta = MODULE_SYNONYMS['/dashboard'];
  result.push({
    id: 'nav_dashboard',
    name: 'Dashboard',
    nameId: dashboardMeta?.id || 'Dashboard',
    nameEn: dashboardMeta?.en || 'Dashboard',
    keywords: dashboardMeta?.keywords || ['dashboard', 'ringkasan', 'overview'],
    path: '/dashboard',
    icon: 'LuLayoutDashboard',
    groupId: 'core',
    groupName: 'Navigasi Utama',
    parentId: null,
    parentName: null,
    breadcrumb: 'Navigasi Utama',
    fullBreadcrumb: 'Navigasi Utama › Dashboard',
    level: 1,
  });
  registeredPaths.add('/dashboard');

  // 1b. Tambahkan item pinned Profil & Keamanan Akun (Self-Service Exempt Route untuk semua role)
  const profileMeta = MODULE_SYNONYMS['/profile'];
  result.push({
    id: 'nav_profile',
    name: 'Profil & Keamanan Akun',
    nameId: profileMeta?.id || 'Profil & Keamanan Akun',
    nameEn: profileMeta?.en || 'Profile & Account Security',
    keywords: profileMeta?.keywords || ['profil', 'profile', 'akun', 'password', 'keamanan'],
    path: '/profile',
    icon: 'FaUserCog',
    groupId: 'core',
    groupName: 'Akun Saya',
    parentId: null,
    parentName: null,
    breadcrumb: 'Akun Saya',
    fullBreadcrumb: 'Akun Saya › Profil & Keamanan Akun',
    level: 1,
  });
  registeredPaths.add('/profile');

  // 2. Iterasi setiap grup navigasi aktif
  groups.forEach((group) => {
    if (!group.is_active || !group.module) return;

    group.module.forEach((mod: Module) => {
      if (!mod.is_active) return;

      const children = (mod.children || mod.sub_modules || []).filter((c: Module) => c.is_active);
      const hasChildren = children.length > 0;
      const cleanParentIcon = mod.icon ? mod.icon.replace(/\s+/g, '') : 'LuFolder';
      const parentDisplayName = formatModuleName(mod.name);

      if (hasChildren) {
        // Modul memiliki sub-modul (Accordion parent)
        children.forEach((child: Module) => {
          const rawChildPath = child.path.startsWith('/') ? child.path : `/${child.path}`;
          const childPath = rawChildPath.toLowerCase();

          // Hindari duplikasi path
          if (registeredPaths.has(childPath)) return;
          registeredPaths.add(childPath);

          const childDisplayName = formatModuleName(child.name);
          const synonymMeta = MODULE_SYNONYMS[childPath];
          const translationId = synonymMeta?.id || resolveHybridTranslation(child.name, 'id').text || childDisplayName;
          const translationEn = synonymMeta?.en || resolveHybridTranslation(child.name, 'en').text || childDisplayName;
          const cleanChildIcon = child.icon ? child.icon.replace(/\s+/g, '') : cleanParentIcon;

          result.push({
            id: child.id,
            name: childDisplayName,
            nameId: translationId,
            nameEn: translationEn,
            keywords: synonymMeta?.keywords || [
              child.name.toLowerCase(),
              childDisplayName.toLowerCase(),
              group.name.toLowerCase(),
              mod.name.toLowerCase(),
            ],
            path: childPath,
            icon: cleanChildIcon,
            groupId: group.id,
            groupName: group.name,
            parentId: mod.id,
            parentName: parentDisplayName,
            breadcrumb: `${group.name} › ${parentDisplayName}`,
            fullBreadcrumb: `${group.name} › ${parentDisplayName} › ${childDisplayName}`,
            level: 2,
          });
        });
      } else {
        // Modul Level 1 tanpa sub-modul
        const rawModPath = mod.path.startsWith('/') ? mod.path : `/${mod.path}`;
        const modPath = rawModPath.toLowerCase();

        // Lewati jika rute mengarah ke /dashboard (karena sudah di-pin)
        if (modPath === '/dashboard' || registeredPaths.has(modPath)) return;
        registeredPaths.add(modPath);

        const synonymMeta = MODULE_SYNONYMS[modPath];
        const translationId = synonymMeta?.id || resolveHybridTranslation(mod.name, 'id').text || parentDisplayName;
        const translationEn = synonymMeta?.en || resolveHybridTranslation(mod.name, 'en').text || parentDisplayName;

        result.push({
          id: mod.id,
          name: parentDisplayName,
          nameId: translationId,
          nameEn: translationEn,
          keywords: synonymMeta?.keywords || [
            mod.name.toLowerCase(),
            parentDisplayName.toLowerCase(),
            group.name.toLowerCase(),
          ],
          path: modPath,
          icon: cleanParentIcon,
          groupId: group.id,
          groupName: group.name,
          parentId: null,
          parentName: null,
          breadcrumb: group.name,
          fullBreadcrumb: `${group.name} › ${parentDisplayName}`,
          level: 1,
        });
      }
    });
  });

  return result;
};

/**
 * Mencari modul dengan algoritma ranking relevansi bilingual (Simulasi 2 PRD §3.2)
 * Mendukung pencarian dengan istilah ID maupun EN.
 */
export const searchNavigationModules = (
  items: FlatNavigationItem[],
  query: string,
  lang: AppLocale = 'id'
): FlatNavigationItem[] => {
  const q = query.trim().toLowerCase();
  if (!q) return items;

  // Skor kecocokan untuk ranking
  const scoredItems = items
    .map((item) => {
      let score = 0;
      const primaryName = lang === 'en' ? item.nameEn : item.nameId;
      const secondaryName = lang === 'en' ? item.nameId : item.nameEn;
      const lowerPrimary = primaryName.toLowerCase();
      const lowerSecondary = secondaryName.toLowerCase();
      const lowerPath = item.path.toLowerCase();
      const lowerBreadcrumb = item.fullBreadcrumb.toLowerCase();

      if (lowerPrimary === q || lowerSecondary === q) {
        score += 100; // Exact match nama
      } else if (lowerPrimary.startsWith(q) || lowerSecondary.startsWith(q)) {
        score += 80; // Starts with nama
      } else if (lowerPrimary.includes(q) || lowerSecondary.includes(q)) {
        score += 60; // Includes nama
      } else if (item.keywords.some((kw) => kw === q)) {
        score += 50; // Exact match sinonim keyword
      } else if (item.keywords.some((kw) => kw.includes(q))) {
        score += 40; // Includes keyword
      } else if (lowerPath.includes(q)) {
        score += 30; // Match path URL
      } else if (lowerBreadcrumb.includes(q)) {
        score += 20; // Match parent/grup name
      }

      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scoredItems.map((entry) => entry.item);
};
