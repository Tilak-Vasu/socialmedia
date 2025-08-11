// src/features/auth/LoginForm.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { SocialLoginButtons } from './SocialLoginButtons';
import { setCredentials } from '../../store/slices/authSlice';
import { login } from '../../api/authApi';

export const LoginForm: React.FC = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Attempt to log in using the credentials
      const response = await login({
        identifier, // Username or Email
        password,
      });

      // Extract the response data: user, access token, and refresh token
      const { user, access, refresh } = response.data;

      // Store tokens and user data locally (localStorage)
      localStorage.setItem('accessToken', access);  // Store access token
      localStorage.setItem('refreshToken', refresh);  // Store refresh token
      localStorage.setItem('user', JSON.stringify(user));  // Store user data

      // Update Redux store with the user data
      dispatch(setCredentials({ user }));

      // Navigate to home/dashboard
      navigate('/');
    } catch (err: any) {
      console.error('Login failed:', err.response?.data || err.message);
      setError('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Input field for the username or email */}
      <Input
        type="text"
        placeholder="Username or Email"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
        required
      />

      {/* Input field for the password */}
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {/* Display error message if credentials are invalid */}
      {error && <p className="text-red-500 text-sm">{error}</p>}

      {/* Login button */}
      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'Logging in...' : 'Login'}
      </Button>

      {/* Social login buttons */}
      <div className="mt-4">
        <SocialLoginButtons />
      </div>
    </form>
  );
};
