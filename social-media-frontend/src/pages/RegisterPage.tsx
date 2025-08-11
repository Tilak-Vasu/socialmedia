import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { RegisterForm } from '../features/auth/RegisterForm';

const RegisterPage = () => {
  const pageStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#fafafa',
  };

  return (
    <div style={pageStyle}>
      <Card style={{ width: '380px' }}>
        <h1 style={{ textAlign: 'center', fontFamily: `'Grand Hotel', cursive` }}>SocioHolic</h1>
        <p style={{ textAlign: 'center', color: '#8e8e8e', fontWeight: '600' }}>
          Sign up to see photos and videos from your friends.
        </p>
        <RegisterForm onRegisterSuccess={function (): void {
          throw new Error('Function not implemented.');
        } } />
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          Have an account? <Link to="/login" style={{ color: '#0095f6' }}>Log in</Link>
        </div>
      </Card>
    </div>
  );
};

export default RegisterPage;