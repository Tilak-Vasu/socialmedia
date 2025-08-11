/**
 * The detailed profile information for a user.
 */
export interface Profile {
  bio: string | null;
  profile_picture: string; // URL from the backend, e.g., "http://.../media/profile_pics/user.jpg"
}

/**
 * A user object that now INCLUDES their profile information.
 */
export interface User {
  id: number;
  username: string;
  profile: Profile; // The nested profile object.
}

/**
 * Represents a single comment on a post.
 */
export interface Comment {
  author: any;
  id: number;
  author_username: string;
  text: string;
  created_at: string;
}

/**
 * The core Post object, now with a full author object.
 */
export interface Post {
  id: number;
  author: User; // Contains the author's username AND profile (with profile_picture).
  media_file: string | null; // URL from the backend, e.g., "http://.../media/posts/post.mp4"
  description: string | null;
  created_at: string;
  likes_count: number;
  comments: Comment[];
  is_liked_by_user: boolean;
}

/**
 * The structure for the login response, returning a full User object.
 */
export interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}