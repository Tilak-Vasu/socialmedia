// src/pages/LoginPage.tsx

import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { LoginForm } from '../features/auth/LoginForm';
import { RegisterForm } from '../features/auth/RegisterForm';

const LoginPage = () => {
  // This state controls whether the Login or Register form is displayed.
  const [isLoginView, setIsLoginView] = useState(true);

  /**
   * This function is passed as a prop to the RegisterForm.
   * After a successful registration, it will be called to switch
   * the view back to the login form for the user.
   */
  const handleRegisterSuccess = () => {
    // You can add a more sophisticated toast notification here later.
    alert('Registration successful! Please log in to continue.');
    setIsLoginView(true);
  };

  // --- STYLES ---

  const pageStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#fafafa',
  };

  const cardStyle: React.CSSProperties = {
    width: '380px',
    padding: '40px',
  };
  
  const headerStyle: React.CSSProperties = {
    textAlign: 'center',
    fontFamily: `'Grand Hotel', cursive`,
    fontSize: '3rem',
    margin: '0 0 2rem 0',
  };

  const switchTextStyle: React.CSSProperties = {
    textAlign: 'center',
    marginTop: '1.5rem',
    fontSize: '14px',
    padding: '20px',
    borderTop: '1px solid #dbdbdb'
  };

  const switchLinkStyle: React.CSSProperties = {
    color: '#0095f6',
    fontWeight: '600',
    cursor: 'pointer',
  };

  return (
    <div style={pageStyle}>
      <Card style={cardStyle}>
        <h1 style={headerStyle}>SocioHolic</h1>
        
        {/* Conditionally render the correct form based on the state */}
        {isLoginView ? (
          <LoginForm />
        ) : (
          <RegisterForm onRegisterSuccess={handleRegisterSuccess} />
        )}
      </Card>

      <Card style={{ ...cardStyle, marginTop: '10px', padding: 0 }}>
        <div style={switchTextStyle}>
          {isLoginView ? (
            <>
              Don't have an account?{' '}
              <span style={switchLinkStyle} onClick={() => setIsLoginView(false)}>
                Sign up
              </span>
            </>
          ) : (
            <>
              Have an account?{' '}
              <span style={switchLinkStyle} onClick={() => setIsLoginView(true)}>
                Log in
              </span>
            </>
          )}
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;