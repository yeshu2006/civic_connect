import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMenu, FiPlus, FiLogOut, FiLogIn, FiSearch } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar({ onToggleSidebar }) {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [quickSearch, setQuickSearch] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const trimmed = quickSearch.trim();
    if (trimmed) {
      navigate(`/issues?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/issues');
    }
  };

  const showSearch = location.pathname !== '/issues';

  return (
    <header className="top-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
        <button
          onClick={onToggleSidebar}
          className="btn btn-secondary btn-sm mobile-only"
          style={{ alignItems: 'center', padding: '6px 8px' }}
          aria-label="Toggle Navigation"
        >
          <FiMenu size={16} />
        </button>

        {showSearch && (
          <form onSubmit={handleQuickSearch} className="navbar-search desktop-only">
            <FiSearch
              size={14}
              style={{
                position: 'absolute',
                left: 10,
                color: 'var(--text-tertiary)',
                pointerEvents: 'none'
              }}
            />
            <input
              type="text"
              className="navbar-search-input"
              placeholder="Quick search issues..."
              aria-label="Quick search civic issues"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
            />
          </form>
        )}

        {user?.department && (
          <span
            className="desktop-only"
            style={{
              fontSize: '12px',
              fontWeight: 600,
              padding: '3px 10px',
              borderRadius: '20px',
              background: 'var(--primary-light)',
              color: 'var(--primary)',
              border: '1px solid var(--primary-border)',
              whiteSpace: 'nowrap'
            }}
          >
            {user.department} Dept
          </span>
        )}

        {user?.role === 'super_admin' && (
          <span
            className="desktop-only"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              padding: '3px 9px',
              borderRadius: '20px',
              background: '#171717',
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap'
            }}
          >
            Super Admin
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Link to="/report" className="btn btn-primary btn-sm">
          <FiPlus size={14} />
          <span>Report Issue</span>
        </Link>

        {isAuthenticated ? (
          <button
            onClick={handleLogout}
            className="btn btn-outline btn-sm"
            style={{ borderColor: 'var(--border)' }}
            title="Sign out"
          >
            <FiLogOut size={14} />
            <span className="desktop-only">Sign Out</span>
          </button>
        ) : (
          <Link to="/login" className="btn btn-secondary btn-sm">
            <FiLogIn size={14} />
            <span>Sign In</span>
          </Link>
        )}
      </div>
    </header>
  );
}
