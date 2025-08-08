// src/features/auth/RegisterForm.tsx

import React, { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { SocialLoginButtons } from './SocialLoginButtons';
// --- KEY CHANGE: We import the real register function ---
import { register } from '../../api/authApi';

interface RegisterFormProps {
  onRegisterSuccess: () => void;
}

export const RegisterForm = ({ onRegisterSuccess }: RegisterFormProps) => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // --- THIS IS THE REAL API CALL ---
      await register({ email, username, password });
      
      // On success, call the prop function to switch back to the login view
      onRegisterSuccess();

    } catch (err: any) {
      // Provide more specific error messages if possible
      if (err.response && err.response.data) {
        // Example: Check for specific backend error messages
        if (err.response.data.email) {
          setError(err.response.data.email[0]);
        } else if (err.response.data.username) {
          setError(err.response.data.username[0]);
        } else {
          setError('An unknown error occurred.');
        }
      } else {
        setError('Registration failed. Please try again.');
      }
      console.error('Registration failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      <Input
        label="Email Address"
        type="email"
        id="register-email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        disabled={isLoading}
        required
      />
      <Input
        label="Username"
        type="text"
        id="register-username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Choose a unique username"
        disabled={isLoading}
        required
      />
      <Input
        label="Password"
        type="password"
        id="register-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Create a strong password"
        disabled={isLoading}
        required
      />
      <Button type="submit" isLoading={isLoading} disabled={isLoading} style={{ width: '100%', marginTop: '1rem' }}>
        Sign Up
      </Button>
      
      <div style={{ textAlign: 'center', margin: '1.5rem 0', color: '#8e8e8e' }}>OR</div>

      <SocialLoginButtons />
    </form>
  );
};