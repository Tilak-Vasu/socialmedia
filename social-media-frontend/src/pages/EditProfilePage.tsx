import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { useAuth } from '../hooks/useAuth';
import type { User } from '../types';
import { getMyProfile, updateMyProfile } from '../api/usersApi';
import defaultAvatar from '../assets/default-avatar.png';
import { updateUser } from '../store/slices/authSlice'; // Import the new action

const EditProfilePage = () => {
  const { user: authUser } = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // State for the component's lifecycle (loading, errors)
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // State for the form inputs
  const [bio, setBio] = useState('');
  const [profilePictureFile, setProfilePictureFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  // Effect to fetch the current user's data on page load
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await getMyProfile();
        setCurrentUser(response.data);
        setBio(response.data.profile?.bio || '');
      } catch (err) {
        setError('Failed to load your profile data.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchCurrentUser();
  }, []);

  // Handler for when a new profile picture is selected
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProfilePictureFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Handler for submitting the form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    
    const formData = new FormData();
    if (bio !== currentUser?.profile?.bio) formData.append('bio', bio);
    if (profilePictureFile) formData.append('profile_picture', profilePictureFile);

    if (!formData.entries().next().value) {
      navigate(`/profile/${authUser?.username}`);
      return;
    }

    try {
      const response = await updateMyProfile(formData);
      
      // --- This is the key step for instant UI updates ---
      // Dispatch the action with the fresh user data from the API response
      dispatch(updateUser({ user: response.data }));
      
      navigate(`/profile/${authUser?.username}`);
    } catch (err) {
      setError('Failed to update profile. Please try again.');
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <Spinner />;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!currentUser) return <div>Could not find user data.</div>;

  const currentAvatar = preview || currentUser.profile?.profile_picture || defaultAvatar;

  return (
    <div style={{ maxWidth: '700px', margin: '2rem auto' }}>
      <Card>
        <h2 style={{ marginTop: 0 }}>Edit Profile</h2>
        <form onSubmit={handleSubmit}>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
            <img src={currentAvatar} alt="Profile Preview" style={{ width: '80px', height: '80px', borderRadius: '50%' }} />
            <div>
              <h3>{currentUser.username}</h3>
              <label htmlFor="photo-upload" style={{ color: '#0095f6', fontWeight: 'bold', cursor: 'pointer' }}>
                Change profile photo
              </label>
              <input id="photo-upload" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />
            </div>
          </div>
          <div>
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              style={{ width: '100%', padding: '8px', marginTop: '8px' }}
              placeholder="Tell us about yourself..."
            />
          </div>
          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
            <Button type="submit" isLoading={isSaving} disabled={isSaving}>
              Save Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default EditProfilePage;