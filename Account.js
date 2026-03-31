import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Account = ({ user }) => {
  const [memberships, setMemberships] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('memberships');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, [user.id]);

  const fetchUserData = async () => {
    try {
      // Fetch memberships
      const memberRes = await axios.get(`http://localhost:5000/api/membership/${user.id}`);
      setMemberships(memberRes.data);
      
      // Note: You'll need to add orders endpoint in backend
      setOrders([]);
    } catch (err) {
      console.error('Error fetching user data:', err);
    } finally {
      setLoading(false);
    }
  };

  const cancelMembership = async (membershipId) => {
    if (window.confirm('Are you sure you want to cancel this membership?')) {
      try {
        await axios.delete(`http://localhost:5000/api/membership/${membershipId}`);
        setMemberships(memberships.filter(m => m.id !== membershipId));
        alert('Membership cancelled successfully');
      } catch (err) {
        alert('Error cancelling membership');
      }
    }
  };

  return (
    <div className="account-container">
      <h1 className="account-title">👤 My Account</h1>

      <div className="account-content">
        {/* Profile Section */}
        <div style={{ marginBottom: '30px', paddingBottom: '30px', borderBottom: '2px solid #e0e0e0' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px', color: '#333' }}>
            👨‍💼 Profile Information
          </h2>
          
          <div className="account-info-row">
            <div className="account-info-item">
              <label>Username</label>
              <p>{user.username}</p>
            </div>
            <div className="account-info-item">
              <label>Role</label>
              <p>{user.role === 'admin' ? '🔧 Administrator' : '👤 Customer'}</p>
            </div>
          </div>

          <div className="account-info-row">
            <div className="account-info-item">
              <label>Email</label>
              <p>{user.email}</p>
            </div>
            <div className="account-info-item">
              <label>Member Since</label>
              <p>{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', borderBottom: '2px solid #e0e0e0' }}>
          <button
            onClick={() => setActiveTab('memberships')}
            style={{
              padding: '12px 20px',
              background: activeTab === 'memberships' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
              color: activeTab === 'memberships' ? 'white' : '#333',
              border: 'none',
              borderRadius: '8px 8px 0 0',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            ⭐ My Memberships ({memberships.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '12px 20px',
              background: activeTab === 'orders' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
              color: activeTab === 'orders' ? 'white' : '#333',
              border: 'none',
              borderRadius: '8px 8px 0 0',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            📦 Order History
          </button>
        </div>

        {/* Memberships Tab */}
        {activeTab === 'memberships' && (
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px', color: '#333' }}>
              ⭐ Active Memberships
            </h3>

            {loading ? (
              <p>Loading...</p>
            ) : memberships.length === 0 ? (
              <div style={{ 
                textAlign: 'center', 
                padding: '40px', 
                background: '#f9f9f9', 
                borderRadius: '10px',
                color: '#999'
              }}>
                <p style={{ marginBottom: '15px' }}>No active memberships</p>
                <a href="/membership" style={{ color: '#667eea', textDecoration: 'none', fontWeight: '600' }}>
                  Browse Membership Plans →
                </a>
              </div>
            ) : (
              <div>
                {memberships.map(membership => (
                  <div key={membership.id} style={{
                    background: '#f9f9f9',
                    padding: '20px',
                    borderRadius: '10px',
                    marginBottom: '15px',
                    borderLeft: '4px solid #667eea'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                      <div>
                        <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '8px', color: '#333' }}>
                          ⭐ Premium Membership #{membership.id}
                        </h4>
                        <p style={{ fontSize: '13px', color: '#666' }}>
                          Started: {new Date(membership.startDate).toLocaleDateString()}
                        </p>
                      </div>
                      <span style={{
                        background: '#51cf66',
                        color: 'white',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        ✓ {membership.status}
                      </span>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                      <p style={{ fontSize: '12px', fontWeight: '600', color: '#667eea', marginBottom: '8px' }}>
                        📦 TIFFIN TYPE
                      </p>
                      <p style={{ fontSize: '14px', color: '#333', fontWeight: '600' }}>
                        {membership.tiffinType === 'veg' && '🥬 Vegetarian'}
                        {membership.tiffinType === 'nonveg' && '🍗 Non-Vegetarian'}
                        {membership.tiffinType === 'diet' && '🏃 Diet & Fitness'}
                        {membership.tiffinType === 'alternative' && '🔄 Alternative (Mix & Match)'}
                      </p>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                      <p style={{ fontSize: '12px', fontWeight: '600', color: '#667eea', marginBottom: '8px' }}>
                        🏪 RESTAURANTS
                      </p>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
                        {membership.sellerNames && membership.sellerNames.map((name, idx) => (
                          <div key={idx} style={{
                            background: 'white',
                            padding: '10px',
                            borderRadius: '6px',
                            textAlign: 'center',
                            fontSize: '13px',
                            fontWeight: '600',
                            color: '#333'
                          }}>
                            🏢 {name}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                      <p style={{ fontSize: '12px', fontWeight: '600', color: '#667eea', marginBottom: '8px' }}>
                        💰 BENEFITS
                      </p>
                      <ul style={{ fontSize: '13px', color: '#666', lineHeight: '1.8', marginLeft: '20px' }}>
                        <li>✓ Daily tiffin delivery</li>
                        <li>✓ 15% discount on all items</li>
                        <li>✓ Free customization (extras)</li>
                        <li>✓ Priority delivery</li>
                        <li>✓ Free cancellation anytime</li>
                      </ul>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <button
                        style={{
                          padding: '10px',
                          background: '#f0f0f0',
                          color: '#333',
                          border: '2px solid #e0e0e0',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600',
                          fontSize: '13px'
                        }}
                      >
                        📝 Manage
                      </button>
                      <button
                        onClick={() => cancelMembership(membership.id)}
                        style={{
                          padding: '10px',
                          background: '#ff6b6b',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600',
                          fontSize: '13px'
                        }}
                      >
                        ❌ Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px', color: '#333' }}>
              📦 Order History
            </h3>

            {orders.length === 0 ? (
              <div style={{ 
                textAlign: 'center', 
                padding: '40px', 
                background: '#f9f9f9', 
                borderRadius: '10px',
                color: '#999'
              }}>
                <p>No orders yet</p>
              </div>
            ) : (
              <div>
                {orders.map(order => (
                  <div key={order.id} style={{
                    background: '#f9f9f9',
                    padding: '20px',
                    borderRadius: '10px',
                    marginBottom: '15px'
                  }}>
                    <p>Order #{order.id}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Account;