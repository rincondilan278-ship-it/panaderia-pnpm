import axios, { type InternalAxiosRequestConfig } from 'axios';
import { tokenService } from './tokenService';

import type {
  AuthUser,
  AuthTokens,
  LoginCredentials,
  LoginResponse,
} from '../types/auth';

const publicApi = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 15000,
});

const authApi = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 15000,
});

function toUser(data: AuthUser): AuthUser {
  return {
    id: data.id,
    username: data.username,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
  };
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthUser> {
    const { data } = await publicApi.post<LoginResponse>(
      '/auth/login',
      credentials
    );

    await tokenService.saveTokens({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    });

    return toUser(data);
  },

  async me(): Promise<AuthUser> {
    const { data } = await authApi.get<AuthUser>('/auth/me');
    return toUser(data);
  },

  async refreshTokens(): Promise<AuthTokens> {
    const refreshToken = await tokenService.getRefreshToken();

    if (!refreshToken) {
      throw new Error('No existe una sesion activa');
    }

    const { data } = await publicApi.post<AuthTokens>(
      '/auth/refresh',
      { refreshToken }
    );

    await tokenService.saveTokens(data);

    return data;
  },
};

authApi.interceptors.request.use(async (config) => {
  const token = await tokenService.getAccessToken();

  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }

  return config;
});

type RetryConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

let refreshPromise: Promise<AuthTokens> | null = null;

authApi.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      throw error;
    }

    const config = error.config as RetryConfig | undefined;

    if (error.response?.status !== 401 || !config || config._retry) {
      throw error;
    }

    config._retry = true;

    if (!refreshPromise) {
      refreshPromise = authService.refreshTokens().finally(() => {
        refreshPromise = null;
      });
    }

    const tokens = await refreshPromise;

    config.headers.set(
      'Authorization',
      `Bearer ${tokens.accessToken}`
    );

    return authApi.request(config);
  }
);
