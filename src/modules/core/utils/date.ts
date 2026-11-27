/**
 * Helper untuk memformat tanggal ke format lokal Indonesia (DD MMM YYYY, HH:mm).
 */
export const formatDate = (dateStr?: string | Date | null, fallback = "-"): string => {
  if (!dateStr) return fallback;
  try {
    const d = typeof dateStr === "string" ? new Date(dateStr) : dateStr;
    if (isNaN(d.getTime())) return fallback;

    return d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return String(dateStr);
  }
};
