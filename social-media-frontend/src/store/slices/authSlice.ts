// src/store/slices/authSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../../types';

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
};

// Check localStorage for tokens and user info on app load
const loadUserFromLocalStorage = (): AuthState => {
  const accessToken = localStorage.getItem('accessToken');
  const user = localStorage.getItem('user');
  if (accessToken && user) {
    return { isAuthenticated: true, user: JSON.parse(user) };
  }
  return initialState;
};

const authSlice = createSlice({
  name: 'auth',
  initialState: loadUserFromLocalStorage(),
  reducers: {
    setCredentials(state, action: PayloadAction<{ user: User }>) {
      state.user = action.payload.user;
      state.isAuthenticated = true;
    },
    logOut(state) {
      state.user = null;
      state.isAuthenticated = false;
    },
    updateUser(state, action: PayloadAction<{ user: User }>) {
      if (state.user) {
        state.user = action.payload.user;
      }
    },
  },
});

export const { setCredentials, logOut, updateUser } = authSlice.actions;
export default authSlice.reducer;
