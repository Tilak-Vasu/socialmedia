import apiClient from './apiClient';
import type { Profile, User, Post } from '../types';

/**
 * Fetches the full user object of the currently authenticated user.
 * (Corresponds to a view that uses the CurrentUserSerializer).
 */
export const getMyProfile = () => {
  return apiClient.get<User>('/users/me/');
};

/**
 * Updates the profile of the currently authenticated user.
 * Sends data as multipart/form-data to handle potential file uploads.
 * Expects the updated full User object in response.
 */
export const updateMyProfile = (formData: FormData) => {
  return apiClient.patch<User>('/users/me/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

/**
 * Fetches the public profile (full User object) of any user by their username.
 * This is the correct version needed by the ProfilePage.
 */
export const getUserProfile = (username: string) => {
  return apiClient.get<User>(`/users/${username}/`);
};

/**
 * Fetches all posts created by a specific user.
 * This is the new function required by the ProfilePage.
 * It requires a custom endpoint on your backend (e.g., at /api/posts/user/<username>/).
 */
export const getPostsForUser = (username: string) => {
  return apiClient.get<Post[]>(`/posts/user/${username}/`);
};

/**
 * Searches for users by a query string.
 * Returns a list of simplified User objects.
 */
export const searchUsers = (query: string) => {
  return apiClient.get<User[]>(`/users/search/?q=${query}`);
};