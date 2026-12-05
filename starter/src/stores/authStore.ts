import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { authService } from '../services/authService';
import { tokenService } from '../services/tokenService';

import type {
  AuthUser,
  LoginCredentials,
} from '../types/auth';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isReady: boolean;
  lastUsername: string;

  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isReady: false,
      lastUsername: '',

      login: async (credentials) => {
        const user = await authService.login(credentials);

        set({
          user,
          isAuthenticated: true,
          lastUsername: user.username,
        });
      },

      logout: async () => {
        await tokenService.clearTokens();

        set({
          user: null,
          isAuthenticated: false,
        });
      },

      initialize: async () => {
        try {
          const token = await tokenService.getAccessToken();

          if (token) {
            const user = await authService.me();

            set({
              user,
              isAuthenticated: true,
            });
          }
        } catch {
          set({
            user: null,
            isAuthenticated: false,
          });
        } finally {
          set({ isReady: true });
        }
      },
    }),
    {
      name: 'panaderia.auth.preferences',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        lastUsername: state.lastUsername,
      }),
    }
  )
);
