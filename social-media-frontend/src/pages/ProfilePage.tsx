import { useParams } from 'react-router-dom';
import { ProfileHeader } from '../features/profile/ProfileHeader';
import { PostList } from '../features/posts/PostList';
import { useAuth } from '../hooks/useAuth';
// Mock data for demonstration
// Mock data for demonstration
import type { Profile, Post } from '../types';

const ProfilePage = () => {
  const { username } = useParams<{ username: string }>();
  const { user: loggedInUser } = useAuth(); // Get the currently logged-in user

  // In a real app, you would fetch this data from your API based on the `username` param
  const mockProfile: Profile = {
    username: username || 'user',
    bio: 'This is a sample bio. I love coding and creating cool things!',
    profile_picture: 'https://via.placeholder.com/150',
  };

  const mockPosts: Post[] = [
     { id: 1, author_username: username || 'user', media_file: 'https://via.placeholder.com/300', description: 'Post 1', created_at: new Date().toISOString(), likes_count: 10, comments: [], is_liked_by_user: false },
     { id: 2, author_username: username || 'user', media_file: 'https://via.placeholder.com/300', description: 'Post 2', created_at: new Date().toISOString(), likes_count: 20, comments: [], is_liked_by_user: false },
  ];
  
  const isOwnProfile = loggedInUser?.username === username;

  return (
    <div>
      <ProfileHeader profile={mockProfile} postCount={mockPosts.length} isOwnProfile={isOwnProfile} />
      <hr />
      {/* This will eventually be a grid view of posts */}
      <PostList posts={mockPosts} isLoading={false} error={null} />
    </div>
  );
};

export default ProfilePage;