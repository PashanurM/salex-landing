// src/api/announce.ts
import { api } from "@/lib/token-utils";
import { axoisUrl } from "./axios";

// You can also create a TypeScript interface for the announce data
export interface AnnounceData {
  // Define your announce data structure here
  name: string;
  surname: string;
  email: string;
  phoneNumber: string;
  message: string;
  // Add other fields as needed
}

export interface Announce {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  // Add other fields based on your API response
}

// Send Announce (POST)
export const sendAnnounce = async (data: AnnounceData): Promise<Announce> => {
  try {
    const response = await api.post<Announce>(`${axoisUrl}/announce/send`, data);
    return response.data;
  } catch (error) {
    console.error("Error sending announce:", error);
    throw error;
  }
};

// Get Announce (GET)
export const getAnnounce = async (): Promise<Announce[]> => {
  try {
    const response = await api.get<Announce[]>(`${axoisUrl}/announce/get`);
    return response.data;
  } catch (error) {
    console.error("Error fetching announce:", error);
    throw error;
  }
};

// Type-safe version of sendAnnounce (if you want to keep both)
export const sendAnnounceTyped = async (data: AnnounceData): Promise<Announce> => {
  return sendAnnounce(data);
};