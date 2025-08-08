import apiClient from './apiClient';
import type { AuthResponse } from '../types';

// --- Type Definitions for API Payloads ---

/**
 * The exact object shape the backend's /login/ endpoint expects.
 */
export interface LoginCredentials {
  login: string;
  password: string;
}

/**
 * The exact object shape the backend's /registration/ endpoint expects.
 */
export interface RegisterCredentials {
  email: string;
  username: string;
  password: string;
}

// --- API Functions ---

/**
 * Sends a POST request to log in a user with their email and password.
 * @param credentials - An object containing the user's email and password.
 * @returns A promise that resolves with the authentication response (tokens and user data).
 */
export const login = (credentials: LoginCredentials) => {
  return apiClient.post<AuthResponse>('/auth/login/', credentials);
};

/**
 * Sends a POST request to register a new user.
 * @param credentials - An object containing the new user's email, username, and password.
 * @returns A promise that resolves on successful registration.
 */
export const register = (credentials: RegisterCredentials) => {
  // The registration endpoint might not return the full AuthResponse,
  // so we can use a more generic type for the response if needed.
  return apiClient.post('/auth/registration/', credentials);
};

/**
 * Sends a POST request to handle a social media login (e.g., Google, Facebook).
 * @param provider - The name of the social provider ('google', 'facebook', 'twitter').
 * @param token - The access_token or authorization_code received from the social provider.
 * @returns A promise that resolves with the authentication response.
 */
export const socialLogin = (provider: 'google' | 'facebook' | 'twitter', token: string) => {
  // dj-rest-auth typically expects the token in this format
  const payload = {
    access_token: token,
  };
  return apiClient.post<AuthResponse>(`/auth/${provider}/`, payload);
};