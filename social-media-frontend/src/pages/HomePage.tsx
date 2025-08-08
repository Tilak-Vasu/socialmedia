import { useEffect, useState } from 'react';
import { getPosts } from '../api/postsApi'; // Assuming this function is created
import type { Post } from '../types';
import { PostList } from '../features/posts/PostList';
import { Spinner } from '../components/ui/Spinner';

const HomePage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // This is a placeholder; in a real app, getPosts() would make an API call.
        // const response = await getPosts();
        // setPosts(response.data);
        console.log('Fetching posts...');
        // Mock data for demonstration
        const mockPosts: Post[] = [
          { id: 1, author_username: 'jane_doe', media_file: 'https://via.placeholder.com/600', description: 'A beautiful sunset!', created_at: new Date().toISOString(), likes_count: 150, comments: [], is_liked_by_user: false },
          { id: 2, author_username: 'john_smith', media_file: null, description: 'Just had a great idea for a new project. What does everyone think about a text-only social media feature?', created_at: new Date().toISOString(), likes_count: 42, comments: [], is_liked_by_user: true },
        ];
        setPosts(mockPosts);
      } catch (err) {
        setError('Failed to fetch posts.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div>
      <center><h1>Home Feed</h1></center>
      <PostList posts={posts} isLoading={isLoading} error={error} />
    </div>
  );
};

export default HomePage;