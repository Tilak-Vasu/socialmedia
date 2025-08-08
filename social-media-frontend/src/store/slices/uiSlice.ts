// src/store/slices/uiSlice.ts

import { createSlice } from '@reduxjs/toolkit';

interface UiState {
  isSideNavOpen: boolean;
}

const initialState: UiState = {
  isSideNavOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSideNav(state) {
      state.isSideNavOpen = !state.isSideNavOpen;
    },
    openSideNav(state) {
      state.isSideNavOpen = true;
    },
    closeSideNav(state) {
      state.isSideNavOpen = false;
    },
  },
});

export const { toggleSideNav, openSideNav, closeSideNav } = uiSlice.actions;
export default uiSlice.reducer;