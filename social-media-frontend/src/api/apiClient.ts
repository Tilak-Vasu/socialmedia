// src/api/apiClient.ts

import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
});

/**
 * Request Interceptor: Attaches the JWT access token to every outgoing request.
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


// --- THIS IS THE NEW, CORRECT RESPONSE INTERCEPTOR ---

// We need a variable to prevent multiple token refresh requests from firing at once
let isRefreshing = false;
let failedQueue: { resolve: (token: string) => void; reject: (error: any) => void; }[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // If a refresh is already in progress, queue this request
        return new Promise(function(resolve, reject) {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers['Authorization'] = 'Bearer ' + token;
          return apiClient(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        // If there's no refresh token, we must log out
        window.dispatchEvent(new Event('logout'));
        isRefreshing = false;
        return Promise.reject(error);
      }
      
      try {
        const rs = await axios.post('http://127.0.0.1:8000/api/auth/token/refresh/', {
          refresh: refreshToken
        });

        const { access } = rs.data;
        localStorage.setItem('accessToken', access);
        
        apiClient.defaults.headers.common['Authorization'] = 'Bearer ' + access;
        originalRequest.headers['Authorization'] = 'Bearer ' + access;
        
        processQueue(null, access); // Process the queue with the new token
        
        return apiClient(originalRequest); // Retry the original request
      
      } catch (_error) {
        // --- THIS IS THE TRUE LOGOUT CONDITION ---
        // If the refresh token endpoint itself fails, the session is invalid.
        processQueue(_error, null);
        window.dispatchEvent(new Event('logout'));
        return Promise.reject(_error);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;