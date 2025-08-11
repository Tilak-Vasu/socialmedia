import { useEffect, useState } from 'react';
import type { Post } from '../types';
import { PostList } from '../features/posts/PostList';
import { Spinner } from '../components/ui/Spinner';
import { getLikedPosts } from '../api/postsApi';

const LikedPostsPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLikedPosts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getLikedPosts();
        setPosts(response.data);
      } catch (err) {
        console.error("Failed to fetch liked posts:", err);
        setError("Could not load your liked posts.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchLikedPosts();
  }, []);

  const handlePostUpdate = (updatedPost: Post) => {
    setPosts(currentPosts => currentPosts.map(p => (p.id === updatedPost.id ? updatedPost : p)));
  };

  const handlePostDelete = (postId: number) => {
    // Note: A user unliking a post is different from deleting it.
    // A simple approach is to just remove it from this list.
    setPosts(currentPosts => currentPosts.filter(p => p.id !== postId));
  };

  if (isLoading) {
    return <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><Spinner /></div>;
  }
  if (error) {
    return <div style={{ textAlign: 'center', color: 'red', padding: '4rem' }}>{error}</div>;
  }

  return (
    <div>
      <h1 style={{ textAlign: 'center', fontWeight: 400 }}>Liked Posts</h1>
      {posts.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#8e8e8e', padding: '4rem 0' }}>
          <h3>No liked posts yet</h3>
          <p>Posts you like will appear here.</p>
        </div>
      ) : (
        <PostList
          posts={posts}
          isLoading={isLoading}
          error={error}
          onPostUpdate={handlePostUpdate}
          onPostDelete={handlePostDelete}
        />
      )}
    </div>
  );
};

export default LikedPostsPage;
