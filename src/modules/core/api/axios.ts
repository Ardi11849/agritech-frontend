import axios from "axios";
import { getAuthTokenAction } from "@/modules/auth/actions/auth.actions";
import { triggerGlobalLoading, dismissGlobalLoading } from "../context/LoadingContext";
import { triggerGlobalToast } from "../context/ToastContext";
import { extractErrorMessage, humanizeTechnicalErrorMessage } from "../utils/error";
export { extractErrorMessage, humanizeTechnicalErrorMessage };
export * from "../types/api";

// Base URL: Menggunakan proxy rewrite Next.js di browser, atau env internal di server
const getBaseUrl = () => {
  if (typeof window !== "undefined") {
    return ""; // Browser memanggil relative path /api/... via Next.js rewrites
  }
  return process.env.API_URL || "http://localhost:8080";
};

export const api = axios.create({
  baseURL: getBaseUrl(),
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

let tokenPromise: Promise<string | null> | null = null;

export const resetTokenCache = () => {
  tokenPromise = null;
};

// Request Interceptor: Bridge token dari server-side HttpOnly cookie jika in-memory header belum terisi
api.interceptors.request.use(async (config) => {
  if (typeof window !== "undefined") {
    const existingAuth = config.headers.Authorization || api.defaults.headers.common["Authorization"];
    if (existingAuth) {
      if (!config.headers.Authorization) {
        config.headers.Authorization = existingAuth;
      }
      return config;
    }

    try {
      if (!tokenPromise) {
        tokenPromise = getAuthTokenAction().catch(() => null);
      }
      const token = await tokenPromise;
      if (token) {
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.warn("Failed to retrieve auth token bridge:", err);
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // 1. Enrich error.message dengan pesan bisnis asli dari backend (jika ada)
    const backendMessage = extractErrorMessage(error, "");
    if (backendMessage && error instanceof Error) {
      error.message = backendMessage;
    }

    // 2. Redirect jika token invalid / 401
    if (error.response?.status === 401 && typeof window !== "undefined") {
      if (!window.location.pathname.startsWith("/login")) {
        const returnUrl = encodeURIComponent(window.location.pathname + window.location.search);
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.href = `/login?redirect=${returnUrl}`;
      }
    }
    return Promise.reject(error);
  }
);

/**
 * Helper untuk log error yang aman:
 * Mengabaikan HTTP 4xx (expected business validation guard) agar tidak memicu
 * Next.js Red Dev Error Overlay (N 1 Issue), dan hanya me-warn error >= 500 atau network failure.
 */
const logUnexpectedApiError = (method: string, error: unknown) => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    if (status && status >= 400 && status < 500) {
      // 4xx adalah validasi bisnis, jangan console.error
      return;
    }
  }
  console.warn(`[API ${method}]: Operasi gagal:`, error);
};

export const get = async <T = unknown>(url: string, params?: Record<string, unknown>): Promise<T> => {
  try {
    const response = await api.get<T>(url, { params });
    return response.data;
  } catch (error) {
    logUnexpectedApiError("GET", error);
    throw error;
  }
};

export const post = async <T = unknown>(url: string, data?: Record<string, unknown>): Promise<T> => {
  if (typeof window !== "undefined") {
    triggerGlobalLoading({
      message: "Menyimpan Data...",
      submessage: "Mohon tunggu, sistem sedang memvalidasi dan mencatat data Anda.",
    });
  }
  try {
    const response = await api.post<T>(url, data);
    return response.data;
  } catch (error) {
    logUnexpectedApiError("POST", error);
    if (typeof window !== "undefined" && (!axios.isAxiosError(error) || error.response?.status !== 401)) {
      triggerGlobalToast({
        type: "error",
        message: extractErrorMessage(error, "Gagal menyimpan data ke sistem."),
      });
    }
    throw error;
  } finally {
    if (typeof window !== "undefined") {
      dismissGlobalLoading();
    }
  }
};

export const postFile = async <T = unknown>(url: string, data: Record<string, unknown>): Promise<T> => {
  if (typeof window !== "undefined") {
    triggerGlobalLoading({
      message: "Mengunggah Berkas...",
      submessage: "Mohon tunggu, proses unggah berkas sedang berlangsung.",
    });
  }
  try {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      const val = data[key];
      if (val instanceof Blob) {
        formData.append(key, val);
      } else if (typeof val === "string") {
        formData.append(key, val);
      } else if (val !== undefined && val !== null) {
        formData.append(key, String(val));
      }
    });
    const response = await api.post<T>(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    logUnexpectedApiError("POST File", error);
    if (typeof window !== "undefined" && (!axios.isAxiosError(error) || error.response?.status !== 401)) {
      triggerGlobalToast({
        type: "error",
        message: extractErrorMessage(error, "Gagal mengunggah berkas."),
      });
    }
    throw error;
  } finally {
    if (typeof window !== "undefined") {
      dismissGlobalLoading();
    }
  }
};

export const put = async <T = unknown>(url: string, data?: Record<string, unknown>): Promise<T> => {
  if (typeof window !== "undefined") {
    triggerGlobalLoading({
      message: "Memperbarui Data...",
      submessage: "Mohon tunggu, perubahan data sedang disimpan ke server.",
    });
  }
  try {
    const response = await api.put<T>(url, data);
    return response.data;
  } catch (error) {
    logUnexpectedApiError("PUT", error);
    if (typeof window !== "undefined" && (!axios.isAxiosError(error) || error.response?.status !== 401)) {
      triggerGlobalToast({
        type: "error",
        message: extractErrorMessage(error, "Gagal memperbarui data."),
      });
    }
    throw error;
  } finally {
    if (typeof window !== "undefined") {
      dismissGlobalLoading();
    }
  }
};

export const patch = async <T = unknown>(url: string, data?: unknown): Promise<T> => {
  if (typeof window !== "undefined") {
    triggerGlobalLoading({
      message: "Memperbarui Data...",
      submessage: "Mohon tunggu, perubahan parsial sedang diproses.",
    });
  }
  try {
    const response = await api.patch<T>(url, data);
    return response.data;
  } catch (error) {
    logUnexpectedApiError("PATCH", error);
    if (typeof window !== "undefined" && (!axios.isAxiosError(error) || error.response?.status !== 401)) {
      triggerGlobalToast({
        type: "error",
        message: extractErrorMessage(error, "Gagal memperbarui data."),
      });
    }
    throw error;
  } finally {
    if (typeof window !== "undefined") {
      dismissGlobalLoading();
    }
  }
};

export const del = async <T = unknown>(url: string, data?: unknown): Promise<T> => {
  if (typeof window !== "undefined") {
    triggerGlobalLoading({
      message: "Menghapus Data...",
      submessage: "Mohon tunggu, penghapusan rekaman sedang diproses di server.",
    });
  }
  try {
    const response = await api.delete<T>(url, { data });
    return response.data;
  } catch (error) {
    logUnexpectedApiError("DELETE", error);
    if (typeof window !== "undefined" && (!axios.isAxiosError(error) || error.response?.status !== 401)) {
      triggerGlobalToast({
        type: "error",
        message: extractErrorMessage(error, "Gagal menghapus data dari sistem."),
      });
    }
    throw error;
  } finally {
    if (typeof window !== "undefined") {
      dismissGlobalLoading();
    }
  }
};

export const updateToken = (token: string | undefined) => {
  resetTokenCache();
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};
