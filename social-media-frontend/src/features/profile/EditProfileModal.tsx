import { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import type { Profile } from '../../types';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
}

export const EditProfileModal = ({ isOpen, onClose, profile }: EditProfileModalProps) => {
  const [bio, setBio] = useState(profile.bio || '');

  const handleSubmit = () => {
    console.log('Updating profile with new bio:', bio);
    // API call to update profile would go here
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2>Edit Profile</h2>
      <div>
        <label>Bio</label>
        <textarea 
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={4}
          style={{ width: '100%', marginTop: '8px' }}
        />
      </div>
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant="primary" onClick={handleSubmit}>Save Changes</Button>
      </div>
    </Modal>
  );
};