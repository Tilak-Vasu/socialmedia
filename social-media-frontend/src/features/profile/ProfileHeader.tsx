import type { User } from '../../types';
import { Button } from '../../components/ui/Button';
import defaultAvatar from '../../assets/default-avatar.png';

interface ProfileHeaderProps {
  userProfile: User;
  postCount: number;
  isOwnProfile: boolean;
  onEditClick: () => void;
}

export const ProfileHeader = ({ userProfile, postCount, isOwnProfile, onEditClick }: ProfileHeaderProps) => {
  const { username, profile } = userProfile;
  const { bio, profile_picture } = profile || {}; // Add fallback for undefined profile

  return (
    <header style={{ display: 'flex', alignItems: 'center', gap: '3rem', marginBottom: '40px' }}>
      {/* Profile Picture */}
      <div
        style={{
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '4px solid #fff',
          marginLeft: '40px', // Increased margin for more noticeable shift to the right
          marginTop: '30px',
        }}
      >
        <img
          src={profile_picture || defaultAvatar}
          alt={username}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Profile Info */}
      <section style={{ flex: 1, marginTop: '30px' }}> {/* Added margin-top for overall downward shift */}
        {/* Username & Edit Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '10px' }}>
          <h2 style={{ fontSize: '32px', margin: 0, fontWeight: 600, color: '#333' }}>{username}</h2>
          {isOwnProfile && (
            <Button variant="secondary" onClick={onEditClick}>
              Edit Profile
            </Button>
          )}
        </div>

        {/* Post Count */}
        <div style={{ display: 'flex', gap: '40px', marginBottom: '20px' }}>
          <div style={{ fontSize: '18px', fontWeight: '500', color: '#666' }}>
            <strong>{postCount}</strong> posts
          </div>
        </div>

        {/* Bio */}
        <div>
          <p style={{ fontSize: '16px', color: '#666', marginTop: '20px' }}> {/* Increased margin-top to shift bio downward */}
            {bio || 'No bio yet.'}
          </p>
        </div>
      </section>
    </header>
  );
};
