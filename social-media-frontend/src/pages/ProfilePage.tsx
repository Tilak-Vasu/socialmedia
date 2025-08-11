import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProfileHeader } from '../features/profile/ProfileHeader';
import { PostList } from '../features/posts/PostList';
import { Spinner } from '../components/ui/Spinner';
import { getUserProfile, getPostsForUser } from '../api/usersApi';
import type { User, Post } from '../types';

const ProfilePage = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate(); // For navigating to the edit page
  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!username) return;
      setIsLoading(true);
      setError(null);
      try {
        const [profileResponse, postsResponse] = await Promise.all([
          getUserProfile(username),
          getPostsForUser(username),
        ]);
        setProfileUser(profileResponse.data);
        setPosts(postsResponse.data);
      } catch (err) {
        console.error('Failed to fetch profile data:', err);
        setError('Could not load the profile. This user may not exist.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfileData();
  }, [username]);

  const handlePostUpdate = (updatedPost: Post) => {
    setPosts(currentPosts =>
      currentPosts.map(p => (p.id === updatedPost.id ? updatedPost : p))
    );
  };

  const handlePostDelete = (postId: number) => {
    setPosts(currentPosts => currentPosts.filter(p => p.id !== postId));
  };

  const handleEditClick = () => {
    navigate('/profile/edit');
  };

  if (isLoading) {
    const spinnerContainerStyle: React.CSSProperties = {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: 'calc(100vh - 120px)',
    };
    return <div style={spinnerContainerStyle}><Spinner /></div>;
  }
  
  if (error || !profileUser) {
    const errorContainerStyle: React.CSSProperties = {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      height: 'calc(100vh - 120px)',
      color: '#8e8e8e',
      fontSize: '16px',
    };
    return <div style={errorContainerStyle}><p>{error || 'User not found.'}</p></div>;
  }

  const isOwnProfile = profileUser.username === username;

  return (
    <div className="profile-page-container">
      <ProfileHeader
        userProfile={profileUser}
        postCount={posts.length}
        isOwnProfile={isOwnProfile}
        onEditClick={handleEditClick}
      />
      <hr style={{ border: 'none', borderTop: '1px solid #dbdbdb', margin: '2rem 0' }} />
      {posts.length > 0 ? (
        <PostList
          posts={posts}
          onPostUpdate={handlePostUpdate}
          onPostDelete={handlePostDelete}
        />
      ) : (
        <div style={{ textAlign: 'center', color: '#8e8e8e', padding: '4rem 0' }}>
          <h3>No Posts Yet</h3>
          {isOwnProfile && <p>When you share photos and videos, they'll appear here.</p>}
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
