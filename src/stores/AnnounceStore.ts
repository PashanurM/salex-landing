// src/stores/AnnounceStore.ts
import { create } from "zustand";
import { sendAnnounce, getAnnounce, Announce, AnnounceData } from "../lib/api/announce";

// Make sure AnnounceData matches your API interface
interface AnnounceStore {
  announces: Announce[];
  loading: boolean;
  error: string | null;
  
  fetchAnnounces: () => Promise<void>;
  addAnnounce: (announceData: AnnounceData) => Promise<void>;
}

const useAnnounceStore = create<AnnounceStore>((set) => ({
  announces: [],
  loading: false,
  error: null,

  fetchAnnounces: async () => {
    set({ loading: true, error: null });
    try {
      const data = await getAnnounce();
      set({ announces: data, loading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : "An error occurred", 
        loading: false 
      });
    }
  },

  addAnnounce: async (announceData: AnnounceData) => {
    set({ loading: true, error: null });
    try {
      const newAnnounce = await sendAnnounce(announceData);
      set((state) => ({
        announces: [...state.announces, newAnnounce],
        loading: false,
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : "An error occurred", 
        loading: false 
      });
    }
  },
}));

export default useAnnounceStore;