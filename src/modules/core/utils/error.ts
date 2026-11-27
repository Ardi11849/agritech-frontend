/**
 * Helper untuk mengekstrak pesan error dari respons Axios atau objek error generic.
 * Digunakan secara konsisten di seluruh modul untuk menyajikan feedback yang ramah pengguna.
 */
export const extractErrorMessage = (err: unknown, defaultMessage = "Terjadi kesalahan pada sistem"): string => {
  if (!err) return defaultMessage;

  if (typeof err === "string") return err;

  if (typeof err === "object") {
    const axiosErr = err as {
      response?: {
        data?: {
          error?: string;
          message?: string;
        };
      };
      data?: {
        error?: string;
        message?: string;
      };
      message?: string;
    };

    return (
      axiosErr.response?.data?.error ||
      axiosErr.response?.data?.message ||
      axiosErr.data?.error ||
      axiosErr.data?.message ||
      axiosErr.message ||
      defaultMessage
    );
  }

  return defaultMessage;
};
