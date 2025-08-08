import React, { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { FiImage, FiType } from 'react-icons/fi';

export const CreatePostForm = () => {
  const [postType, setPostType] = useState<'media' | 'text'>('media');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ postType, description, file });
    // API logic will go here
  };

  return (
    <div className="create-post-form">
      <div style={{ display: 'flex', borderBottom: '1px solid #ccc', marginBottom: '1rem' }}>
        <Button variant={postType === 'media' ? 'primary' : 'secondary'} onClick={() => setPostType('media')}><FiImage /> Media</Button>
        <Button variant={postType === 'text' ? 'primary' : 'secondary'} onClick={() => setPostType('text')}><FiType /> Text</Button>
      </div>

      <form onSubmit={handleSubmit}>
        {postType === 'media' && (
          <div>
            <Input type="file" accept="image/*,video/*" onChange={handleFileChange} />
            {preview && <img src={preview} alt="Preview" style={{ maxWidth: '100%', marginTop: '1rem' }} />}
          </div>
        )}

        <div style={{ marginTop: '1rem' }}>
          <textarea
            rows={postType === 'text' ? 10 : 3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={postType === 'text' ? 'What\'s on your mind?' : 'Add a caption...'}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <Button type="submit" style={{ marginTop: '1rem' }}>Share</Button>
      </form>
    </div>
  );
};