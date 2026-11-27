/**
 * Helper untuk mengekstrak inisial nama pengguna (maksimal 2 huruf kapital).
 */
export const getInitials = (name?: string, fallback = "U"): string => {
  if (!name || !name.trim()) return fallback;
  return name
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
};
