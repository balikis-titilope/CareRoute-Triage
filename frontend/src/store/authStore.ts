import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

// ─── Auth Store ───────────────────────────────────────────────────────────────

interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  setAuth: (token: string, user: User) => Promise<void>;
  clearAuth: () => Promise<void>;
  loadFromStorage: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isLoading: true,

  setAuth: async (token, user) => {
    await AsyncStorage.setItem('careroute_token', token);
    await AsyncStorage.setItem('careroute_user', JSON.stringify(user));
    set({ token, user });
  },

  clearAuth: async () => {
    await AsyncStorage.removeItem('careroute_token');
    await AsyncStorage.removeItem('careroute_user');
    set({ token: null, user: null });
  },

  loadFromStorage: async () => {
    try {
      const token = await AsyncStorage.getItem('careroute_token');
      const userStr = await AsyncStorage.getItem('careroute_user');
      const user = userStr ? JSON.parse(userStr) as User : null;
      set({ token, user, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },
}));
