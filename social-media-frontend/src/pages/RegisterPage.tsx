import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import { Card } from '../components/ui/Card';
import { RegisterForm } from '../features/auth/RegisterForm';

const RegisterPage = () => {
  const navigate = useNavigate(); // Hook for navigation

  const pageStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#fafafa',
  };

  /**
   * After a successful registration, show an alert and redirect
   * the user to the login page.
   */
  const handleSuccess = () => {
    alert('Registration successful! Please log in to continue.');
    navigate('/login');
  };

  return (
    <div style={pageStyle}>
      <Card style={{ width: '380px' }}>
        <h1 style={{ textAlign: 'center', fontFamily: `'Grand Hotel', cursive` }}>SocioHolic</h1>
        <p style={{ textAlign: 'center', color: '#8e8e8e', fontWeight: '600' }}>
          Sign up to see photos and videos from your friends.
        </p>
        {/* --- THIS IS THE FIX --- */}
        {/* We now pass the working handleSuccess function */}
        <RegisterForm onRegisterSuccess={handleSuccess} />
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          Have an account? <Link to="/login" style={{ color: '#0095f6' }}>Log in</Link>
        </div>
      </Card>
    </div>
  );
};

export default RegisterPage;