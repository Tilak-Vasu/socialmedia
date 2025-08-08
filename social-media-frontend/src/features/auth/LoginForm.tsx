import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { SocialLoginButtons } from './SocialLoginButtons';
import { setCredentials } from '../../store/slices/authSlice';
import { openSideNav } from '../../store/slices/uiSlice';
import { login } from '../../api/authApi';

export const LoginForm = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await login({
        login: identifier, // changed from username to login
        password,
      });

      const { user, access, refresh } = response.data;

      localStorage.setItem('accessToken', access);
      localStorage.setItem('refreshToken', refresh);

      dispatch(setCredentials({ user }));
      dispatch(openSideNav());

      navigate('/');
    } catch (err: any) {
      console.error('Login failed:', err.response?.data || err.message);
      setError('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      <Input
        label="Username or Email Address"
        type="text"
        id="login-identifier"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
        placeholder="Enter your username or email"
        disabled={isLoading}
        required
      />

      <Input
        label="Password"
        type="password"
        id="login-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        disabled={isLoading}
        required
      />

      <Button
        type="submit"
        isLoading={isLoading}
        disabled={isLoading}
        style={{ width: '100%', marginTop: '1rem' }}
      >
        Log In
      </Button>

      <div
        style={{ textAlign: 'center', margin: '1.5rem 0', color: '#8e8e8e' }}
      >
        OR
      </div>

      <SocialLoginButtons />
    </form>
  );
};
