// Base URLs - Use environment variables for Next.js
export const axoisUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.salex.az";
export const axoisPanelUrl = process.env.NEXT_PUBLIC_API_PANEL_URL || "https://api-panel.salex.az";

// Optional: You can also export a configured axios instance here
import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: axoisUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// For panel-specific requests
export const panelAxiosInstance = axios.create({
  baseURL: axoisPanelUrl,
  headers: {
    "Content-Type": "application/json",
  },
});