// src/store/store.ts

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';

// --- Your existing configuration is perfect ---
const storeConfig = {
  reducer: {
    auth: authReducer,
    ui: uiReducer,
  },
};

export const store = configureStore(storeConfig);

// --- Type definitions are perfect ---
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// We are not directly exporting the store to avoid circular dependencies,
// the interceptor will handle this.