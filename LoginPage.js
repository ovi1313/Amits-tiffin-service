import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginPage = ({ setUser }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!form.username || !form.password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/login', form);
      if (res.data.success) {
        setUser(res.data.user);
        navigate('/');
      } else {
        setError(res.data.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (username, password) => {
    setForm({ username, password });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">🍜 Amit's Tiffin</h1>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </div>

          {error && <div className="login-error">❌ {error}</div>}

          <button 
            type="submit" 
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #e0e0e0' }}>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px', textAlign: 'center' }}>
            Quick Login:
          </p>
          <button
            onClick={() => handleQuickLogin('customer', 'cust123')}
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '10px',
              background: '#51cf66',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            👤 Login as Customer
          </button>
          <button
            onClick={() => handleQuickLogin('admin', 'admin123')}
            style={{
              width: '100%',
              padding: '10px',
              background: '#ff922b',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            🔧 Login as Admin
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;