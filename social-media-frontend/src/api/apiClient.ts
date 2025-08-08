import axios from 'axios';
// You might use your Redux store to get the token, this is just an example
// import { store } from '../store/store';

const apiClient = axios.create({
  // Use an environment variable for the base URL in a real app
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Axios interceptor to add the JWT token to every outgoing request.
 * This is a crucial piece of security for communicating with your backend.
 */
apiClient.interceptors.request.use(
  (config) => {
    // In a real app, you would get the token from your state management (e.g., Redux)
    // const token = store.getState().auth.accessToken;
    const token = localStorage.getItem('accessToken'); // Example using localStorage

    if (token) {
      // Add the 'Authorization' header if a token exists
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;