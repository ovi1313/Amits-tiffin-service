import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NavBar = ({ user, cart, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        🍜 Amit's Tiffin Service
      </div>
      
      <div className="navbar-menu">
        <Link to="/">🏠 Home</Link>
        <Link to="/sellers">🏪 Sellers</Link>
        <Link to="/membership">⭐ Membership</Link>
        <Link to="/account">👤 Account</Link>
        
        {user && user.role === 'admin' && (
          <Link to="/admin" style={{ background: '#ff922b', color: 'white' }}>
            🔧 Admin Panel
          </Link>
        )}
        
        <Link to="/cart">
          <span className="cart-icon">
            🛒 Cart
            {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
          </span>
        </Link>

        <button onClick={handleLogout} style={{ color: '#ff6b6b', fontWeight: '700' }}>
          🚪 Logout
        </button>
      </div>
    </nav>
  );
};

export default NavBar;