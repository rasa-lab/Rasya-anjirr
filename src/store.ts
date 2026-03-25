import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Role = 'free' | 'beginner' | 'premium' | 'master' | 'owner';

export interface User {
  username: string;
  role: Role;
  expiredAt?: number;
}

export interface ApiKeys {
  gemini: string;
  openRouter: string;
  openai: string;
  grok: string;
}

interface AppState {
  currentScreen: 'boot' | 'login' | 'dashboard' | 'owner';
  user: User | null;
  apiKeys: ApiKeys;
  language: string;
  activeMode: string;
  activeCreator: string;
  chatHistory: any[];
  
  setScreen: (screen: 'boot' | 'login' | 'dashboard' | 'owner') => void;
  setUser: (user: User | null) => void;
  setApiKeys: (keys: Partial<ApiKeys>) => void;
  setLanguage: (lang: string) => void;
  setActiveMode: (mode: string) => void;
  setActiveCreator: (creator: string) => void;
  addChatMessage: (msg: any) => void;
  clearChatHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentScreen: 'boot',
      user: null,
      apiKeys: { gemini: '', openRouter: '', openai: '', grok: '' },
      language: 'id',
      activeMode: 'normal',
      activeCreator: 'hiburan',
      chatHistory: [],

      setScreen: (screen) => set({ currentScreen: screen }),
      setUser: (user) => set({ user }),
      setApiKeys: (keys) => set((state) => ({ apiKeys: { ...state.apiKeys, ...keys } })),
      setLanguage: (lang) => set({ language: lang }),
      setActiveMode: (mode) => set({ activeMode: mode }),
      setActiveCreator: (creator) => set({ activeCreator: creator }),
      addChatMessage: (msg) => set((state) => ({ chatHistory: [...state.chatHistory, msg] })),
      clearChatHistory: () => set({ chatHistory: [] }),
    }),
    {
      name: 'blackhawks-storage',
    }
  )
);
