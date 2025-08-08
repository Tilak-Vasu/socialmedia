import { useParams } from 'react-router-dom';
import { PostCard } from '../features/posts/PostCard';
import { CommentList } from '../features/posts/CommentList';
// Mock data for demonstration
// Mock data for demonstration
import type { Post, Comment } from '../types';

const SinglePostPage = () => {
  const { postId } = useParams<{ postId: string }>();

  // In a real app, fetch the specific post and its comments by postId
   const mockPost: Post = { 
     id: Number(postId), 
     author_username: 'jane_doe', 
     media_file: 'https://via.placeholder.com/600', 
     description: 'This is the detailed view of my beautiful sunset post!', 
     created_at: new Date().toISOString(), 
     likes_count: 150, 
     comments: [], // This would be populated by another API call
     is_liked_by_user: false 
   };

   const mockComments: Comment[] = [
     { id: 1, author_username: 'john_smith', text: 'Wow, amazing shot!', created_at: new Date().toISOString() },
     { id: 2, author_username: 'sara_lee', text: 'Love the colors!', created_at: new Date().toISOString() },
   ];

  return (
    <div>
      <PostCard post={mockPost} />
      <div style={{ marginTop: '20px' }}>
        <h3>Comments</h3>
        <CommentList comments={mockComments} />
        {/* An input form to add a new comment would go here */}
      </div>
    </div>
  );
};

export default SinglePostPage;