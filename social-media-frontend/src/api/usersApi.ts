import apiClient from './apiClient';
import type { Profile, User } from '../types';

/**
 * Fetches the profile of the currently authenticated user.
 */
export const getMyProfile = () => {
  return apiClient.get<Profile>('/users/me/');
};

/**
 * Updates the profile of the currently authenticated user.
 */
export const updateMyProfile = (profileData: Partial<Profile>) => {
  return apiClient.patch<Profile>('/users/me/', profileData);
};

/**
 * Fetches the public profile of any user by their username.
 */
export const getUserProfile = (username: string) => {
  return apiClient.get<Profile>(`/users/${username}/`);
};

/**
 * Searches for users by a query string.
 */
export const searchUsers = (query: string) => {
  return apiClient.get<User[]>(`/users/search/?q=${query}`);
};