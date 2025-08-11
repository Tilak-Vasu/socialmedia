// src/features/auth/RegisterForm.jsx

import React, { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { SocialLoginButtons } from './SocialLoginButtons';
// The register function now sends the correct payload to our new endpoint
import { register } from '../../api/authApi';
import { AxiosError } from 'axios';

interface RegisterFormProps {
  onRegisterSuccess: () => void;
}

export const RegisterForm = ({ onRegisterSuccess }: RegisterFormProps) => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState(''); // Renamed for clarity
  const [password2, setPassword2] = useState(''); // For password confirmation
  
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({}); // Clear previous errors

    // Client-side validation to ensure passwords match
    if (password !== password2) {
      setErrors({ password2: "Passwords do not match." });
      return;
    }

    setIsLoading(true);
    try {
      // --- This is the key: send all four required fields ---
      await register({ email, username, password, password2 });
      
      // On success, call the prop function to switch the view to the login form
      onRegisterSuccess();

    } catch (err) {
      const error = err as AxiosError<any>;
      if (error.response && error.response.data) {
        // Our new backend sends an object with field-specific errors, which is great!
        // e.g., { email: ["A user with that email already exists."], username: ["..."] }
        const backendErrors = error.response.data;
        const formattedErrors: { [key: string]: string } = {};

        for (const key in backendErrors) {
          // Join array of messages into a single string
          formattedErrors[key] = backendErrors[key].join(' ');
        }
        setErrors(formattedErrors);

      } else {
        setErrors({ general: 'An unexpected error occurred. Please try again.' });
      }
      console.error('Registration failed:', error.response?.data);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {errors.general && <p style={{ color: 'red', textAlign: 'center', fontSize: '14px', marginBottom: '1rem' }}>{errors.general}</p>}
      
      <Input
        label="Email Address"
        type="email"
        id="register-email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        disabled={isLoading}
        required
        error={errors.email}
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
        error={errors.username}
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
        error={errors.password}
      />
      <Input
        label="Confirm Password"
        type="password"
        id="register-password2"
        value={password2}
        onChange={(e) => setPassword2(e.target.value)}
        placeholder="Enter your password again"
        disabled={isLoading}
        required
        error={errors.password2}
      />
      
      <Button type="submit" isLoading={isLoading} disabled={isLoading} style={{ width: '100%', marginTop: '1rem' }}>
        Sign Up
      </Button>
      
      <div style={{ textAlign: 'center', margin: '1.5rem 0', color: '#8e8e8e' }}>OR</div>
      
      <SocialLoginButtons />
    </form>
  );
};