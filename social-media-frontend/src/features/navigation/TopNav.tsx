import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { FiPlusSquare, FiHeart, FiUser, FiLogOut } from 'react-icons/fi';
// import { FiSearch } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { logOut } from '../../store/slices/authSlice';

export const TopNav = () => {
  const { isAuthenticated, user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    dispatch(logOut());
    navigate('/login');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  // --- STYLES ---
  const navStyle: React.CSSProperties = { position: 'fixed', top: 0, left: 0, right: 0, height: '60px', backgroundColor: '#fff', borderBottom: '1px solid #dbdbdb', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', zIndex: 100 };
  const logoStyle: React.CSSProperties = { fontFamily: `'Grand Hotel', cursive`, fontSize: '1.8rem', color: '#262626' };
  const searchContainerStyle: React.CSSProperties = { position: 'relative', display: 'flex', alignItems: 'center' };
  // const searchIconStyle: React.CSSProperties = { position: 'absolute', left: '14px', color: '#8e8e8e' };
  const searchInputStyle: React.CSSProperties = { width: '268px', padding: '9px 12px 9px 40px', backgroundColor: '#efefef', border: 'none', borderRadius: '8px' };
  const actionIconsStyle: React.CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '22px', flex: '1 1 0%', position: 'relative' };
  const dropdownStyle: React.CSSProperties = { position: 'absolute', top: '50px', right: 0, backgroundColor: 'white', border: '1px solid #dbdbdb', borderRadius: '6px', boxShadow: '0 0 5px rgba(0,0,0,0.1)', zIndex: 110, width: '230px' };
  const dropdownItemStyle: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', cursor: 'pointer' };

  return (
    <nav style={navStyle}>
      <div style={{ flex: '1 1 0%' }}>
        <Link to="/" style={logoStyle}>AppName</Link>
      </div>
      <div style={searchContainerStyle}>
        
        <Input type="search" placeholder="Search Username" style={searchInputStyle} />
      </div>
      <div style={actionIconsStyle}>
        {isAuthenticated && user ? (
          <>
            <Link to="/create"><FiPlusSquare size={24} /></Link>
            <button style={{ background: 'none', border: 'none' }}><FiHeart size={24} /></button>
            <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} style={{ background: 'none', border: 'none' }}>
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