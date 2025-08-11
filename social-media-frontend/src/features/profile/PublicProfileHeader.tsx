// src/features/profile/PublicProfileHeader.tsx

import React from 'react';
import type { User } from '../../types';
import { Button } from '../../components/ui/Button'; // You might want a "Follow" button here later
import defaultAvatar from '../../assets/images/default-avatar.png';

interface PublicProfileHeaderProps {
  userProfile: User;
  postCount: number;
}

export const PublicProfileHeader = ({ userProfile, postCount }: PublicProfileHeaderProps) => {
  const { username, profile } = userProfile;
  const { bio, profile_picture } = profile;

  return (
    <header style={{ display: 'flex', alignItems: 'center', gap: '5rem', marginBottom: '44px' }}>
      <img
        src={profile_picture || defaultAvatar}
        alt={username}
        style={{ width: '150px', height: '150px', borderRadius: '50%' }}
      />
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '28px', margin: 0, fontWeight: 300 }}>{username}</h2>
          {/* A follow button could go here in the future */}
          {/* <Button variant="primary">Follow</Button> */}
        </div>
        <div style={{ display: 'flex', gap: '40px', marginBottom: '20px' }}>
          <div><strong>{postCount}</strong> posts</div>
        </div>
        <div>
          <p style={{ margin: 0 }}>{bio || 'No bio yet.'}</p>
        </div>
      </section>
    </header>
  );
};