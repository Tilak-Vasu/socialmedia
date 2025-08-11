// src/features/posts/CreatePostForm.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../../api/postsApi';
import { FiImage, FiType } from 'react-icons/fi';
import { Button } from '../../components/ui/Button';

export const CreatePostForm = () => {
  const [postType, setPostType] = useState<'media' | 'text'>('media');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // --- Handlers (no changes needed) ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (postType === 'media' && !file && !description.trim()) {
      setError('Please select a file or write a description.');
      return;
    }
    if (postType === 'text' && !description.trim()) {
      setError('Please write something for your post.');
      return;
    }
    setIsLoading(true);
    const formData = new FormData();
    if (description.trim()) formData.append('description', description);
    if (file) formData.append('media_file', file);
    
    try {
      await createPost(formData);
      navigate('/');
    } catch (err) {
      setError('Failed to create post. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- Inline Styles ---
  const formContainerStyle: React.CSSProperties = {
    width: '100%',
    maxWidth: '800px',
    minHeight: '500px', // Set a minimum height for the card
    backgroundColor: '#ffffff',
    border: '1px solid #dbdbdb',
    borderRadius: '12px',
    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.07)',
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    display: 'flex', // Use flexbox to control the layout vertically
    flexDirection: 'column',
  };

  const formStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1, // KEY FIX: Make the form itself grow to fill parent
    padding: '0 32px 32px',
  };

  const tabsStyle: React.CSSProperties = {
    display: 'flex',
    borderBottom: '1px solid #dbdbdb',
    flexShrink: 0, // Prevent tabs from shrinking
  };

  const tabButtonStyle: React.CSSProperties = {
    flex: '1',
    padding: '16px',
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    color: '#8e8e8e',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderBottom: '2px solid transparent',
    transition: 'color 0.2s, border-color 0.2s',
  };

  const tabButtonActiveStyle: React.CSSProperties = {
    ...tabButtonStyle,
    color: '#262626',
    fontWeight: 600,
    borderBottom: '2px solid #262626',
  };

  const errorMessageStyle: React.CSSProperties = {
    color: '#ed4956',
    backgroundColor: '#fdeeee',
    padding: '12px',
    borderRadius: '6px',
    margin: '24px 0 0', // Adjusted margin
    textAlign: 'center',
    border: '1px solid #ed4956',
  };

  const contentAreaStyle: React.CSSProperties = {
    display: 'flex',
    gap: '24px',
    flexGrow: 1, // KEY FIX: This content area will now expand
    marginTop: '24px',
  };

  const fileInputContainerStyle: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px dashed #dbdbdb',
    borderRadius: '8px',
    cursor: 'pointer',
    color: '#8e8e8e',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    transition: 'border-color 0.2s, background-color 0.2s',
  };

  const previewImageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };
  
  const captionContainerStyle: React.CSSProperties = {
    flex: 1,
    display: 'flex',
  };

  const textareaStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px',
    border: '1px solid #dbdbdb',
    borderRadius: '8px',
    fontSize: '16px',
    fontFamily: 'inherit',
    resize: 'none',
    flexGrow: 1, // Ensure textarea fills its container
  };

  const submitButtonStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px',
    fontSize: '16px',
    marginTop: '24px',
    backgroundColor: '#0095f6',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'background-color 0.2s',
    flexShrink: 0, // Prevent button from shrinking
  };

  return (
    <div style={formContainerStyle}>
      <div style={tabsStyle}>
        <button style={postType === 'media' ? tabButtonActiveStyle : tabButtonStyle} onClick={() => setPostType('media')}>
          <FiImage /> Media
        </button>
        <button style={postType === 'text' ? tabButtonActiveStyle : tabButtonStyle} onClick={() => setPostType('text')}>
          <FiType /> Text
        </button>
      </div>

      <form onSubmit={handleSubmit} style={formStyle}>
        {error && <p style={errorMessageStyle}>{error}</p>}
        
        <div style={contentAreaStyle}>
          {postType === 'media' ? (
            <>
              <label htmlFor="file-upload" style={fileInputContainerStyle} onMouseEnter={(e) => e.currentTarget.style.borderColor = '#8e8e8e'} onMouseLeave={(e) => e.currentTarget.style.borderColor = '#dbdbdb'}>
                {preview ? (
                  <img src={preview} alt="Preview" style={previewImageStyle} />
                ) : (
                  <span>Click to select a Photo or Video</span>
                )}
              </label>
              <input 
                id="file-upload" 
                type="file" 
                accept="image/*,video/*" 
                onChange={handleFileChange} 
                style={{ display: 'none' }}
              />
              <div style={captionContainerStyle}>
                <textarea
                  style={textareaStyle}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write a caption..."
                />
              </div>
            </>
          ) : (
            <textarea
              style={textareaStyle}
              rows={10}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's on your mind?"
            />
          )}
        </div>

        <Button 
          type="submit" 
          disabled={isLoading}
          style={{...submitButtonStyle, ...(isLoading ? { backgroundColor: '#b2dffc', cursor: 'not-allowed' } : {})}}
        >
          {isLoading ? 'Sharing...' : 'Share Post'}
        </Button>
      </form>
    </div>
  );
};