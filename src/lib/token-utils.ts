// src/lib/token-utils.ts
import axios from "axios";
import { axoisUrl } from "./api/axios";

// Token ilə bağlı dəyişənlər
const TOKEN_KEY = "token";
const TOKEN_CREATED_AT_KEY = "token_created_at";
const TOKEN_VALIDITY_MS = 10 * 24 * 60 * 60 * 1000; // 10 gün

// Axios instance
export const api = axios.create({
  baseURL: axoisUrl,
});

// Yeni token alma funksiyası
export const fetchToken = async (): Promise<string> => {
  try {
    console.log("Fetching token from:", `${axoisUrl}/selnaz/user`);
    const res = await axios.post(`${axoisUrl}/selnaz/user`);
    
    if (!res.data) {
      throw new Error("Empty response from token endpoint");
    }
    
    const newToken = res.data as string;
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEY, newToken);
      localStorage.setItem(TOKEN_CREATED_AT_KEY, Date.now().toString());
    }
    api.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
    return newToken;
  } catch (err: any) {
    console.error("Token yenilənmədi:", err.message);
    
    // Check if it's a network error
    if (err.code === 'ECONNREFUSED' || err.response?.status === 502) {
      console.error("Backend server is unreachable. Check if the server is running.");
    }
    
    // Return a fallback token for development
    if (process.env.NODE_ENV === 'development') {
      console.warn("Using development fallback token");
      const devToken = "dev-fallback-token-" + Date.now();
      if (typeof window !== "undefined") {
        localStorage.setItem(TOKEN_KEY, devToken);
        localStorage.setItem(TOKEN_CREATED_AT_KEY, Date.now().toString());
      }
      api.defaults.headers.common["Authorization"] = `Bearer ${devToken}`;
      return devToken;
    }
    
    throw err;
  }
};

// Mövcud tokeni yoxla və lazım olsa yenilə
export const initToken = async (): Promise<string> => {
  if (typeof window === "undefined") {
    // Server-side: try to fetch, but don't fail the build
    try {
      return await fetchToken();
    } catch (error) {
      console.warn("Server-side token fetch failed, using placeholder");
      return "server-token-placeholder";
    }
  }

  // Client-side
  let token = localStorage.getItem(TOKEN_KEY);
  const createdAt = parseInt(localStorage.getItem(TOKEN_CREATED_AT_KEY) || "0", 10);

  if (!token || !createdAt || Date.now() - createdAt > TOKEN_VALIDITY_MS) {
    try {
      token = await fetchToken();
    } catch (error) {
      // If fetch fails, use existing token or empty string
      console.warn("Token refresh failed, using existing token if available");
      if (!token) {
        token = "";
      }
    }
  } else {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }
  return token || "";
};

// Type for retry config
interface RetryConfig {
  _retry?: boolean;
  headers?: {
    Authorization?: string;
  };
}

// 403 interceptoru
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as RetryConfig;

    if (error.response?.status === 403 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const newToken = await fetchToken();
        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // If token refresh fails, reject the request
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);