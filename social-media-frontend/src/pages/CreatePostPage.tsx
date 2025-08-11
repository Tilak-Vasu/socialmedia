// src/pages/CreatePostPage.tsx

import React from 'react';
import { CreatePostForm } from '../features/posts/CreatePostForm';

const CreatePostPage = () => {
  // --- Inline Styles for the page layout ---
  const pageContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 20px',
    backgroundColor: '#fafafa', // A light background for the whole page
    minHeight: '100vh',
    boxSizing: 'border-box',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '24px',
    fontWeight: '600',
    color: '#262626',
    marginBottom: '24px',
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  };

  return (
    <div style={pageContainerStyle}>
      <h2 style={titleStyle}>Create a New Post</h2>
      {/* The CreatePostForm component now provides the white card */}
      <CreatePostForm />
    </div>
  );
};

export default CreatePostPage;