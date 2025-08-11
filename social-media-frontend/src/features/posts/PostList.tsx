import type { Post } from '../../types';
import { PostCard } from './PostCard';

// --- Updated interface without isLoading and error ---
interface PostListProps {
  posts: Post[];
  onPostUpdate: (updatedPost: Post) => void;
  onPostDelete: (postId: number) => void;
}

export const PostList = ({ posts, onPostUpdate, onPostDelete }: PostListProps) => {
  return (
    <div>
      {posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          onPostUpdate={onPostUpdate}
          onPostDelete={onPostDelete}
        />
      ))}
    </div>
  );
};