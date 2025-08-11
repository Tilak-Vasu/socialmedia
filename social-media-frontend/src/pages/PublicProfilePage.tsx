import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Spinner } from '../components/ui/Spinner';

// --- NEW: Import the reusable components from your features directory ---
import { ProfileHeader } from '../features/profile/ProfileHeader';
import { PostList } from '../features/posts/PostList';

// Import your API functions and types
import { getUserProfile, getPostsForUser } from '../api/usersApi';
import type { User, Post } from '../types';

const PublicProfilePage = () => {
    const { username } = useParams<{ username: string }>();

    const [profileUser, setProfileUser] = useState<User | null>(null);
    const [posts, setPosts] = useState<Post[]>([]); // Renamed for consistency with your example
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPublicProfileData = async () => {
            if (!username) return;
            setIsLoading(true);
            setError(null);
            try {
                // Fetch data just like the original profile page
                const [profileResponse, postsResponse] = await Promise.all([
                    getUserProfile(username),
                    getPostsForUser(username)
                ]);

                setProfileUser(profileResponse.data);
                setPosts(postsResponse.data);

            } catch (err) {
                console.error("Failed to load public profile:", err);
                setError('This user could not be found.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchPublicProfileData();
    }, [username]);

    // --- Loading and Error states, similar to your example ---
    if (isLoading) {
        const spinnerContainerStyle: React.CSSProperties = {
            display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 120px)',
        };
        return <div style={spinnerContainerStyle}><Spinner /></div>;
    }
  
    if (error || !profileUser) {
        const errorContainerStyle: React.CSSProperties = {
            display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center',
            height: 'calc(100vh - 120px)', color: '#8e8e8e', fontSize: '16px',
        };
        return <div style={errorContainerStyle}><p>{error || 'User not found.'}</p></div>;
    }

    // --- The main component render, using your existing components ---
    return (
        <div className="profile-page-container">
            <ProfileHeader
                userProfile={profileUser}
                postCount={posts.length}
                // --- KEY CHANGE 1: Always set to false for a public page ---
                // This will ensure the "Edit Profile" button is not shown.
                isOwnProfile={false} onEditClick={function (): void {
                    throw new Error('Function not implemented.');
                } }                // We intentionally do NOT pass the `onEditClick` handler.
            />

            <hr style={{ border: 'none', borderTop: '1px solid #dbdbdb', margin: '2rem 0' }} />

            {posts.length > 0 ? (
                <PostList
                    posts={posts} onPostUpdate={function (updatedPost: Post): void {
                        throw new Error('Function not implemented.');
                    } } onPostDelete={function (postId: number): void {
                        throw new Error('Function not implemented.');
                    } }                    // --- KEY CHANGE 2: Omit edit/delete handlers for view-only mode ---
                    // By not passing `onPostUpdate` or `onPostDelete`, the PostList
                    // component will not show any edit or delete options on the posts.
                />
            ) : (
                <div style={{ textAlign: 'center', color: '#8e8e8e', padding: '4rem 0' }}>
                    <h3>This user has no posts yet.</h3>
                </div>
            )}
        </div>
    );
};

export default PublicProfilePage;