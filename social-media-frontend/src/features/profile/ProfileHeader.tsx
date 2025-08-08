import type { User } from '../../types'; // Expects the full User object
 // Expects the full User object
import { Button } from '../../components/ui/Button';
import defaultAvatar from '../../assets/default-avatar.png';

interface ProfileHeaderProps {
  userProfile: User; // Changed from 'Profile' to 'User'
  postCount: number;
  isOwnProfile: boolean;
}

export const ProfileHeader = ({ userProfile, postCount, isOwnProfile }: ProfileHeaderProps) => {
  if (!userProfile) return null;

  const { username, profile } = userProfile;
  const { bio, profile_picture } = profile;

  return (
    <header style={{ display: 'flex', gap: '50px', marginBottom: '44px' }}>
      <img
        src={profile_picture || defaultAvatar}
        alt={username}
        style={{ width: '150px', height: '150px', borderRadius: '50%' }}
      />
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '28px', margin: 0, fontWeight: 300 }}>{username}</h2>
          {isOwnProfile && (
            <Button variant="secondary">Edit Profile</Button>
          )}
        </div>
        <div style={{ display: 'flex', gap: '40px', marginBottom: '20px' }}>
          <div><strong>{postCount}</strong> posts</div>
        </div>
        <div>
          <p style={{ margin: 0 }}>{bio}</p>
        </div>
      </section>
    </header>
  );
};
