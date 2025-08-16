import React, { useState, useRef, useEffect } from 'react';
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import './Header.css';

const Header = () => {
  const { user, setShowDynamicUserProfile, handleLogOut } = useDynamicContext();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const handleUserClick = () => {
    setShowDropdown(!showDropdown);
  };

  const handleProfileClick = () => {
    setShowDynamicUserProfile(true);
    setShowDropdown(false);
  };

  const handleLogoutClick = () => {
    handleLogOut();
    setShowDropdown(false);
  };

  const getDisplayName = () => {
    if (user?.email) return user.email;
    if (user?.alias) return user.alias;
    if (user?.verifiedCredentials?.[0]?.address) {
      const address = user.verifiedCredentials[0].address;
      return `${address.slice(0, 6)}...${address.slice(-4)}`;
    }
    return 'Connected';
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <div className="logo-icon">📋</div>
          <span className="logo-text">AssetPassport</span>
        </div>
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search assets, transactions..." 
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>
      <div className="header-right">
        <div className="notifications">
          <span className="notification-icon">🔔</span>
          <span className="notification-badge">1</span>
        </div>
        {user && (
          <div className="user-info" ref={dropdownRef}>
            <button 
              className="user-button"
              onClick={handleUserClick}
            >
              <span className="user-avatar">👤</span>
              <span className="user-name">{getDisplayName()}</span>
              <span className="dropdown-arrow">▼</span>
            </button>
            {showDropdown && (
              <div className="user-dropdown">
                <button className="dropdown-item" onClick={handleProfileClick}>
                  <span className="dropdown-icon">⚙️</span>
                  Profile & Settings
                </button>
                <div className="dropdown-divider"></div>
                <button className="dropdown-item logout" onClick={handleLogoutClick}>
                  <span className="dropdown-icon">🚪</span>
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;