import apiClient from './apiClient';
import type { Post, Comment } from '../types';

/**
 * Fetches the main feed of all posts.
 */
export const getPosts = () => {
  return apiClient.get<Post[]>('/posts/');
};

/**
 * Fetches a single post by its ID.
 */
export const getPostById = (postId: number) => {
  return apiClient.get<Post>(`/posts/${postId}/`);
};

/**
 * Fetches all posts by a specific user ID.
 */
export const getUserPosts = (userId: number) => {
  return apiClient.get<Post[]>(`/posts/?author=${userId}`);
};

/**
 * Creates a new post. The data should be FormData.
 */
export const createPost = (postData: FormData) => {
  return apiClient.post<Post>('/posts/', postData, {
    // Important: Let the browser set the Content-Type for multipart/form-data
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

/**
 * Toggles a like on a post. Sends an empty POST request.
 */
export const likePost = (postId: number) => {
  return apiClient.post(`/posts/${postId}/like/`);
};

/**
 * Fetches all comments for a specific post.
 */
export const getCommentsForPost = (postId: number) => {
  return apiClient.get<Comment[]>(`/posts/${postId}/comments/`);
};

/**
 * Adds a new comment to a post.
 */
export const addCommentToPost = (postId: number, text: string) => {
  return apiClient.post<Comment>(`/posts/${postId}/comments/`, { text });
};

export const updatePost = (postId: number, description: string) => {
  return apiClient.patch<Post>(`/posts/${postId}/`, { description });
};

/**
 * Deletes a post by its ID.
 */
export const deletePost = (postId: number) => {
  return apiClient.delete(`/posts/${postId}/`);
};

export const getLikedPosts = () => {
  return apiClient.get<Post[]>('/posts/liked/');
};