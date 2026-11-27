import axios from "axios";
import { getAuthTokenAction } from "@/modules/auth/actions/auth.actions";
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

export const get = async <T = unknown>(url: string, params?: Record<string, unknown>): Promise<T> => {
  try {
    const response = await api.get<T>(url, { params });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      // Expected unauthorized response handled by caller or interceptor
    } else {
      console.error("GET request failed:", error);
    }
    throw error;
  }
};

export const post = async <T = unknown>(url: string, data?: Record<string, unknown>): Promise<T> => {
  try {
    const response = await api.post<T>(url, data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      // Expected unauthorized response handled by caller or interceptor
    } else {
      console.error("POST request failed:", error);
    }
    throw error;
  }
};

export const postFile = async <T = unknown>(url: string, data: Record<string, unknown>): Promise<T> => {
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
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      // Expected unauthorized response handled by caller or interceptor
    } else {
      console.error("POST file request failed:", error);
    }
    throw error;
  }
};

export const put = async <T = unknown>(url: string, data?: Record<string, unknown>): Promise<T> => {
  try {
    const response = await api.put<T>(url, data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      // Expected unauthorized response handled by caller or interceptor
    } else {
      console.error("PUT request failed:", error);
    }
    throw error;
  }
};

export const patch = async <T = unknown>(url: string, data?: unknown): Promise<T> => {
  try {
    const response = await api.patch<T>(url, data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      // Expected unauthorized response handled by caller or interceptor
    } else {
      console.error("PATCH request failed:", error);
    }
    throw error;
  }
};

export const del = async <T = unknown>(url: string, data?: unknown): Promise<T> => {
  try {
    const response = await api.delete<T>(url, { data });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      // Expected unauthorized response handled by caller or interceptor
    } else {
      console.error("DELETE request failed:", error);
    }
    throw error;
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
