import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { toast } from "react-toastify";

// 🌐 Base URL (must end with slash)
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "";
console.log("BASE_URL:", BASE_URL);

const instance = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: false, // set to true if your .NET backend uses cookies/sessions
  timeout: 15000, // optional: 15s timeout to avoid hanging requests
});

// ✅ Attach token to every request
instance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Global response interceptor
instance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<any>) => {
    // Token expired → redirect
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        window.location.href = "/";
      }
    }

    // Backend error message
    const msg =
      error.response?.data?.error ||
      error.response?.data?.Message ||
      error.message ||
      "An error occurred";

    console.error("API Error:", msg);

    return Promise.reject(error);
  }
);

// ✅ Shared error handler
const handleError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    console.error("Axios Error:", error.message);
  } else {
    console.error("Unknown Error:", error);
  }
  throw error;
};

// ✅ Reusable request methods
const request = {
  // GET -------------------------------------------------------------------
  get: async <T,>(
    url: string,
    params?: any,
    config?: AxiosRequestConfig
  ): Promise<T> => {
    try {
      const safeParams =
        typeof params === "object" && params !== null ? params : {};
      const safeConfig =
        typeof config === "object" && config !== null ? config : {};

      const res = await instance.get(url, {
        params: safeParams,
        ...safeConfig,
      });
      return res.data?.Data ?? (res.data as T);
    } catch (error) {
      console.error("🚨 request.get ERROR:", error);
      handleError(error);
      throw error;
    }
  },

  // POST ------------------------------------------------------------------
  post: async <T,>(
    url: string,
    data: any = {},
    params: any = {},
    config: AxiosRequestConfig = {}
  ): Promise<T> => {
    try {
      const isFormData = data instanceof FormData;

      console.log("🚀 request.post called:");
      console.log("   URL:", url);
      console.log("   isFormData:", isFormData);
      if (isFormData) {
        for (const [k, v] of data.entries()) console.log(`   ${k}:`, v);
      } else {
        console.log("   JSON body:", data);
      }

      const res = await instance.post(url, data, {
        params,
        ...config,
        headers: {
          ...(config.headers || {}),
          ...(isFormData
            ? { "Content-Type": undefined }
            : { "Content-Type": "application/json" }),
        },
      });

      console.log("✅ POST success:", res.status, res.data);
      return res.data as T;
    } catch (error) {
      console.error("❌ POST error caught in request.ts:", error);
      handleError(error);
      throw error;
    }
  },

  // PUT -------------------------------------------------------------------
  put: async <T,>(
    url: string,
    data: any = {},
    config: AxiosRequestConfig = {}
  ): Promise<T> => {
    try {
      const res = await instance.put(url, data, config);
      return res.data as T;
    } catch (error) {
      handleError(error);
      throw error;
    }
  },

  // DELETE ----------------------------------------------------------------
  delete: async <T,>(
    url: string,
    params: any = {},
    config: AxiosRequestConfig = {}
  ): Promise<T> => {
    try {
      const res = await instance.delete(url, { params, ...config });
      return res.data as T;
    } catch (error) {
      handleError(error);
      throw error;
    }
  },

  // SSG / ISR Support -----------------------------------------------------
  getWithRevalidate: async <T,>(
    url: string,
    revalidate: number
  ): Promise<T> => {
    try {
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("token") || ""
          : "";

      const res = await fetch(`${BASE_URL}${url}`, {
        next: { revalidate },
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        let message = `Request failed (${res.status} ${res.statusText})`;
        try {
          const text = await res.text();
          if (text) {
            const json = JSON.parse(text);
            message = json.error || json.Message || json.message || message;
          }
        } catch {
          // ignore parse errors
        }

        console.error("❌ getWithRevalidate failed:", {
          url,
          status: res.status,
          statusText: res.statusText,
        });

        // Instead of throwing (which breaks the entire component)
        // Return a safe fallback object
        return { Success: false, Data: [] } as T;
      }

      // ✅ handle successful but empty responses
      const text = await res.text();
      if (!text) {
        // Return default structure safely (depends on your endpoint)
        return [] as T; // Orders endpoint returns array
      }

      // ✅ safely parse JSON
      try {
        return JSON.parse(text) as T;
      } catch (e) {
        console.warn("⚠️ Invalid JSON response:", text);
        return [] as T;
      }
    } catch (error) {
      console.error("getWithRevalidate error:", error);
      throw error;
    }
  },
};

export default request;
