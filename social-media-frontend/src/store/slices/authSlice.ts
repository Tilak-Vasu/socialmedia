import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../../types';

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

// Load persisted user from localStorage
const storedUser = localStorage.getItem('user');
const initialState: AuthState = {
  isAuthenticated: !!storedUser,
  user: storedUser ? JSON.parse(storedUser) : null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // This action is dispatched after a successful login API call
    setCredentials(state, action: PayloadAction<{ user: User }>) {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      // Persist to localStorage
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },
    // This action is dispatched when the user clicks "Log Out"
    logOut(state) {
      state.user = null;
      state.isAuthenticated = false;
      // Remove persisted data
      localStorage.removeItem('user');
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    },
  },
});

export const { setCredentials, logOut } = authSlice.actions;
export default authSlice.reducer;
