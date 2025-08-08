import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiUser, FiChevronLeft, FiChevronRight, FiLogIn } from 'react-icons/fi';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { toggleSideNav } from '../../store/slices/uiSlice';
import { useAuth } from '../../hooks/useAuth';
import defaultAvatar from '../../assets/default-avatar.png';

export const SideNav = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { isSideNavOpen } = useSelector((state: RootState) => state.ui);
  const { isAuthenticated, user } = useAuth();

  // --- STYLES ---

  const asideStyle: React.CSSProperties = {
    width: isSideNavOpen ? '244px' : '72px',
    borderRight: '1px solid #dbdbdb',
    height: 'calc(100vh - 60px)',
    position: 'fixed',
    top: '60px',
    backgroundColor: '#fff',
    transition: 'width 0.3s ease-in-out',
    display: 'flex',
    flexDirection: 'column',
    padding: '20px 12px',
    boxSizing: 'border-box',
    zIndex: 99,
  };

  const toggleContainerStyle: React.CSSProperties = {
    flexGrow: 1,
    display: 'flex',
    alignItems: 'center',
  };

  const toggleButtonStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  outline: 'none',
  width: '100%',
  padding: '10px 0',
  cursor: 'pointer',
  textAlign: isSideNavOpen ? 'right' : 'center',
  color: '#262626',
};


  const profileCardStyle: React.CSSProperties = {
    padding: '12px 0 12px 12px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    minHeight: '64px',
    overflow: 'hidden',
    flexShrink: 0,
    marginBottom: '1rem',
  };
  
  const navLinksContainerStyle: React.CSSProperties = {
    flexShrink: 0,
  };

  const linkStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '12px',
    borderRadius: '8px',
  };

  const activeLinkStyle: React.CSSProperties = {
    ...linkStyle,
    fontWeight: 'bold',
  };

  const textSpanStyle: React.CSSProperties = {
    opacity: isSideNavOpen ? 1 : 0,
    transition: 'opacity 0.1s linear',
    whiteSpace: 'nowrap',
  };
const avatarStyle: React.CSSProperties = {
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  flexShrink: 0,
  transition: 'width 0.2s ease, height 0.2s ease',
  marginLeft: '-10px', // Adjust this value as needed
};

  // --- RENDER LOGIC ---

  return (
    <aside style={asideStyle}>
      {/* Top Section: Profile Card or Login Button */}
      <div style={profileCardStyle}>
        {isAuthenticated && user ? (
          // Authenticated View
          <>
            <img
            src={user.profile?.profile_picture || defaultAvatar}
              alt={user.username}
              style={avatarStyle}
            />
            <div style={textSpanStyle}>
              <strong>{user.username}</strong>
            </div>
          </>
        ) : (
          // Guest View: Show a Login link instead of profile info
          // This is a design choice. The TopNav handles the main login button.
          // This area can be left empty or used for a "Login" prompt.
          <Link to="/login" style={linkStyle}>
             <FiLogIn size={24}/>
             <span style={textSpanStyle}>Log In</span>
          </Link>
        )}
      </div>

      {/* Navigation Links */}
      <nav style={navLinksContainerStyle}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li>
            <Link to="/" style={location.pathname === '/' ? activeLinkStyle : linkStyle}>
              <FiHome size={24} />
              <span style={textSpanStyle}>Home</span>
            </Link>
          </li>
          {isAuthenticated && user && (
            <li>
              <Link to={`/profile/${user.username}`} style={location.pathname.startsWith('/profile') ? activeLinkStyle : linkStyle}>
                <FiUser size={24} />
                <span style={textSpanStyle}>Profile</span>
              </Link>
            </li>
          )}
        </ul>
      </nav>

      {/* Toggle Button is always at the bottom of the flex container */}
      <div style={toggleContainerStyle}>
        <button style={toggleButtonStyle} onClick={() => dispatch(toggleSideNav())}>
          {isSideNavOpen ? <FiChevronLeft size={24} /> : <FiChevronRight size={24} />}
        </button>
      </div>
    </aside>
  );
};