// src/api/authApi.ts

import apiClient from './apiClient';
import type { AuthResponse } from '../types';

// --- Type Definitions for API Payloads ---

/**
 * The exact object shape the backend's /login/ endpoint expects.
 * Your backend serializer expects `identifier` (username OR email) and `password`.
 */
export interface LoginCredentials {
  identifier: string; // ✅ Matches backend
  password: string;
}

/**
 * The exact object shape the backend's /registration/ endpoint expects.
 */
export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
  password2: string; // For password confirmation
}

// --- API Functions ---

/**
 * Sends a POST request to log in a user with their username or email and password.
 * @param credentials - An object containing `identifier` and `password`.
 * @returns A promise that resolves with the authentication response (tokens and user data).
 */
export const login = (credentials: LoginCredentials) => {
  return apiClient.post<AuthResponse>('/auth/login/', credentials);
};

/**
 * Sends a POST request to register a new user.
 */
export const register = (credentials: RegisterCredentials) => {
  return apiClient.post('/auth/registration/', credentials);
};

/**
 * Sends a POST request to handle a social media login (e.g., Google, Facebook).
 */
export const socialLogin = (
  provider: 'google' | 'facebook' | 'twitter',
  token: string
) => {
  const payload = {
    access_token: token,
  };
  return apiClient.post<AuthResponse>(`/auth/${provider}/`, payload);
};
