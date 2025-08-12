// src/features/auth/SocialLoginButtons.tsx

import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { setCredentials } from '../../store/slices/authSlice';
import { Button } from '../../components/ui/Button';
import { FaGoogle, FaFacebook, FaTwitter } from 'react-icons/fa';

export const SocialLoginButtons = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    /**
     * This function is called after a user successfully logs in with Google.
     * It receives a token from Google, which it sends to our Django backend.
     */
    const handleGoogleLoginSuccess = async (tokenResponse: any) => {
        const accessToken = tokenResponse.access_token;

        try {
            // Send Google's token to our backend's /api/auth/google/ endpoint
            const response = await axios.post(
                'http://127.0.0.1:8000/api/auth/google/', 
                { access_token: accessToken }
            );

            // Our backend verifies the token and returns its own tokens and user data
            const { user, access, refresh } = response.data;

            // Store our backend's tokens and user data in localStorage and Redux
            localStorage.setItem('accessToken', access);
            localStorage.setItem('refreshToken', refresh);
            localStorage.setItem('user', JSON.stringify(user));

            dispatch(setCredentials({ user }));
            navigate('/'); // Redirect to homepage on successful login

        } catch (error) {
            console.error("Backend Google login failed:", error);
            alert("An error occurred. Please try again.");
        }
    };

    // This hook provides the function to trigger the Google login popup
    const googleLogin = useGoogleLogin({
        onSuccess: handleGoogleLoginSuccess,
        onError: () => console.error('Google Popup Login Failed'),
    });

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
            {/* The Google button is now functional */}
            <Button variant="secondary" style={socialButtonStyle} onClick={() => googleLogin()}>
                <FaGoogle /> Continue with Google
            </Button>
            
            {/* Other buttons remain placeholders for now */}
            <Button variant="secondary" style={socialButtonStyle} onClick={() => alert('Facebook login not implemented yet.')}>
                <FaFacebook /> Continue with Facebook
            </Button>
            <Button variant="secondary" style={socialButtonStyle} onClick={() => alert('Twitter login not implemented yet.')}>
                <FaTwitter /> Continue with X
            </Button>
        </div>
    );
};