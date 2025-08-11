// src/features/posts/EditPostModal.tsx

import  { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import type { Post } from '../../types';
import { updatePost } from '../../api/postsApi';

interface EditPostModalProps {
  post: Post;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (updatedPost: Post) => void; // Callback to update the UI
}

export const EditPostModal = ({ post, isOpen, onClose, onUpdate }: EditPostModalProps) => {
  const [description, setDescription] = useState(post.description || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await updatePost(post.id, description);
      onUpdate(response.data); // Pass the updated post back to the parent
      onClose();
    } catch (err) {
      setError('Failed to update post.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2>Edit Post</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ minWidth: '400px' }}>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={5}
          style={{ width: '100%', padding: '8px', marginBottom: '1rem' }}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <Button variant="secondary" onClick={onClose} disabled={isLoading}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit} isLoading={isLoading}>Save Changes</Button>
        </div>
      </div>
    </Modal>
  );
};