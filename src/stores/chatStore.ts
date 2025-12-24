// src/stores/chat-store.ts
import { create } from "zustand";

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatStore {
  messages: Message[];
  hidden: boolean;
  setMessages: (msgs: Message[]) => void;
  addMessage: (msg: Omit<Message, 'id' | 'timestamp'> & Partial<Pick<Message, 'id' | 'timestamp'>>) => void;
  clearMessages: () => void;
  hideMessages: () => void;
  showMessages: () => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  hidden: false,
  
  setMessages: (msgs) => set({ messages: msgs }),
  
  addMessage: (msg) => {
    const newMessage: Message = {
      id: msg.id || `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text: msg.text,
      sender: msg.sender,
      timestamp: msg.timestamp || new Date(),
    };
    
    set((state) => ({
      messages: [...state.messages, newMessage]
    }));
  },
  
  clearMessages: () => set({ messages: [] }),
  
  hideMessages: () => set({ hidden: true }),
  
  showMessages: () => set({ hidden: false }),
}));