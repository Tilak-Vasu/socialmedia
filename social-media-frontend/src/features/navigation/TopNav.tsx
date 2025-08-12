import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { FiPlusSquare, FiHeart, FiUser, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { logOut } from '../../store/slices/authSlice';
import { searchUsers } from '../../api/usersApi';
import type { User } from '../../types';
import defaultAvatar from '../../assets/default-avatar.png';

export const TopNav = () => {
  const { isAuthenticated, user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // States for profile dropdown and search functionality
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Function to handle user logout
  const handleLogout = () => {
    dispatch(logOut());
    navigate('/login');
  };

  // Effect for fetching search results with debounce
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const debounceTimer = setTimeout(() => {
      searchUsers(searchQuery)
        .then(response => {
          setSearchResults(response.data);
        })
        .catch(error => {
          console.error("Failed to search for users:", error);
          setSearchResults([]); // Clear results in case of an error
        });
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  // Effect to handle clicks outside of dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setSearchResults([]);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearchResultClick = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  // --- Component Styles ---
  const navStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '75px',
    backgroundColor: '#fff',
    borderBottom: '1px solid #dbdbdb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 20px',
    zIndex: 100,
  };

  const logoStyle: React.CSSProperties = {
    fontFamily: `'Grand Hotel', cursive`,
    fontSize: '1.8rem',
    color: '#262626',
    textDecoration: 'none',
  };

  // Keep the original search bar styles
  const searchContainerStyle: React.CSSProperties = {
    position: 'relative',
    flexGrow: 1,
    width: '60px', // Adjusted to match post width
    marginTop: '14px', // Added margin-top to bring the search bar down
    marginLeft: '80px', // This will push the search bar to the right side
    marginRight: '30px',
  };

  const searchInputStyle: React.CSSProperties = {
    width: '100%',
    padding: '9px 12px 9px 20px', // Adjusted for no search icon
    backgroundColor: '#efefef',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
  };

  const searchDropdownStyle: React.CSSProperties = {
    position: 'absolute',
    top: '45px',
    left: 0,
    right: 0,
    backgroundColor: 'white',
    border: '1px solid #dbdbdb',
    borderRadius: '6px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    zIndex: 110,
    maxHeight: '360px',
    overflowY: 'auto',
  };

  const searchItemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 16px',
    cursor: 'pointer',
    textDecoration: 'none',
    color: 'inherit',
  };

  const searchItemImageStyle: React.CSSProperties = {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    objectFit: 'cover',
  };

  const actionIconsStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '22px',
    flex: '1 1 0%',
    position: 'relative',
  };

  const dropdownStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50px',
    right: 0,
    backgroundColor: 'white',
    border: '1px solid #dbdbdb',
    borderRadius: '6px',
    boxShadow: '0 0 5px rgba(0,0,0,0.1)',
    zIndex: 110,
    width: '230px',
  };

  const dropdownItemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    cursor: 'pointer',
  };

  return (
    <nav style={navStyle}>
      {/* Logo */}
      <div style={{ flex: '1 1 0%' }}>
        <Link to="/" style={logoStyle}>SocioHolic</Link>
      </div>

      {/* Search Bar and Results Dropdown */}
      <div style={searchContainerStyle} ref={searchContainerRef}>
        <Input
          type="search"
          placeholder="Search Username"
          style={searchInputStyle}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchResults.length > 0 && (
          <div style={searchDropdownStyle}>
            {searchResults.map((foundUser) => (
              <Link
                key={foundUser.id}
                to={`/user/${foundUser.username}`}
                style={searchItemStyle}
                onClick={handleSearchResultClick}
              >
                <img
                  src={foundUser.profile?.profile_picture || defaultAvatar}
                  alt={foundUser.username}
                  style={searchItemImageStyle}
                />
                <span>{foundUser.username}</span>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Action Icons and Profile Dropdown */}
      <div style={actionIconsStyle}>
        {isAuthenticated && user ? (
          <>
            <Link to="/create"><FiPlusSquare size={24} /></Link>
            <Link to="/liked"><FiHeart size={24} /></Link>
            <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <FiUser size={24} />
            </button>
            {isDropdownOpen && (
              <div style={dropdownStyle} ref={dropdownRef}>
                <Link to={`/profile/${user.username}`} style={{ ...dropdownItemStyle, textDecoration: 'none', color: 'inherit' }} onClick={() => setIsDropdownOpen(false)}>
                  <FiUser size={16} />
                  <span>Profile</span>
                </Link>
                <div style={dropdownItemStyle} onClick={handleLogout}>
                  <FiLogOut size={16} />
                  <span>Log Out</span>
                </div>
              </div>
            )}
          </>
        ) : (
          <Link to="/login"><Button variant="primary">Log In</Button></Link>
        )}
      </div>
    </nav>
  );
};
