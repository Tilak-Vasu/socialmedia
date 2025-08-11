import { useEffect, useState } from 'react';
import type { Post } from '../types';
import { PostList } from '../features/posts/PostList';
import { Spinner } from '../components/ui/Spinner';
// --- Import the REAL API function ---
import { getPosts } from '../api/postsApi';

const HomePage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // This function now fetches REAL data from your live backend for EVERYONE.
    const fetchPosts = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // --- REAL API CALL ---
        const response = await getPosts();
        setPosts(response.data);

      } catch (err) {
        console.error("Failed to fetch posts:", err);
        setError("Could not load the feed. Please try again later.");
        setPosts([]); // Clear any old posts on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []); // The empty dependency array means this runs only once when the component first mounts.

  // --- Handler functions for updating and deleting posts ---
  const handlePostUpdate = (updatedPost: Post) => {
    setPosts(prevPosts => prevPosts.map(post => (post.id === updatedPost.id ? updatedPost : post)));
  };

  const handlePostDelete = (postId: number) => {
    setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
  };

  // --- RENDER LOGIC ---

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <Spinner />
      </div>
    );
  }

  if (error) {
     return <div style={{ textAlign: 'center', color: 'red', padding: '4rem' }}>{error}</div>;
  }

  return (
    <div>
      <h1 style={{ textAlign: 'center', fontWeight: 400 }}>Home Feed</h1>
      
      {/* Handle the case where the feed is genuinely empty */}
      {posts.length === 0 && !isLoading && (
        <div style={{ textAlign: 'center', color: '#8e8e8e', padding: '4rem 0' }}>
          <h3>Nothing to see here yet!</h3>
          <p>When users start posting, their content will appear here.</p>
        </div>
      )}

      {/* The PostList now receives real data or an empty array */}
      <PostList 
        posts={posts} 
        // isLoading={isLoading} 
        // error={null} 
        onPostUpdate={handlePostUpdate} 
        onPostDelete={handlePostDelete} 
      />
    </div>
  );
};

export default HomePage;
