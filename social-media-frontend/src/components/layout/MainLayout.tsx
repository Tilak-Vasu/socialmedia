import React from 'react';
// These imports are placeholders for components you will build in the 'features' directory
import {TopNav} from '../../features/navigation/TopNav';
import {SideNav} from '../../features/navigation/SideNav';

// src/features/navigation/MainLayout.tsx

// src/features/navigation/MainLayout.tsx
import type { RootState } from '../../store/store';
import { useSelector } from 'react-redux';


export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const { isSideNavOpen } = useSelector((state: RootState) => state.ui);

  const mainContentStyle: React.CSSProperties = {
    paddingTop: '60px',
    // --- DYNAMIC PADDING ---
    // When the sidebar is closed, we need a little padding so the toggle button has space.
    paddingLeft: isSideNavOpen ? '244px' : '50px',
    width: '100%',
    transition: 'padding-left 0.3s ease-in-out',
  };

  return (
    <div>
      <TopNav />
      <SideNav />
      <main style={mainContentStyle}>
        {/* No need for extra max-width div here, content will flow naturally */}
        {children}
      </main>
    </div>
  );
};

export default MainLayout;