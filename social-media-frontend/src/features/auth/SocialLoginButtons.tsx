import React from 'react';
import { Button } from '../../components/ui/Button';
import { FaGoogle, FaFacebook, FaTwitter } from 'react-icons/fa';

export const SocialLoginButtons = () => {
  const buttonContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  };

  const socialButtonStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
  };

  return (
    <div style={buttonContainerStyle}>
      <Button variant="secondary" style={socialButtonStyle} onClick={() => console.log('Login with Google')}>
        <FaGoogle /> Continue with Google
      </Button>
      <Button variant="secondary" style={socialButtonStyle} onClick={() => console.log('Login with Facebook')}>
        <FaFacebook /> Continue with Facebook
      </Button>
      <Button variant="secondary" style={socialButtonStyle} onClick={() => console.log('Login with Twitter')}>
        <FaTwitter /> Continue with X
      </Button>
    </div>
  );
};