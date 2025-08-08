import type { Post } from '../../types';
import { PostCard } from './PostCard';
import { Spinner } from '../../components/ui/Spinner';

interface PostListProps {
  posts: Post[];
  isLoading: boolean;
  error: string | null;
}

export const PostList = ({ posts, isLoading, error }: PostListProps) => {
  if (isLoading) return <Spinner />;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};