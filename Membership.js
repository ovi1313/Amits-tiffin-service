import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Membership = ({ user, setMemberships }) => {
  const [sellers, setSellers] = useState([]);
  const [selectedSellers, setSelectedSellers] = useState([]);
  const [tiffinType, setTiffinType] = useState('veg');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSellers();
  }, []);

  const fetchSellers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/sellers');
      setSellers(res.data);
    } catch (err) {
      console.error('Error fetching sellers:', err);
    }
  };

  const toggleSeller = (sellerId) => {
    if (selectedSellers.includes(sellerId)) {
      setSelectedSellers(selectedSellers.filter(id => id !== sellerId));
    } else {
      setSelectedSellers([...selectedSellers, sellerId]);
    }
  };

  const handleJoinMembership = async (e) => {
    e.preventDefault();
    setError('');

    if (selectedSellers.length === 0) {
      setError('Please select at least one restaurant');
      return;
    }

    if (!tiffinType) {
      setError('Please select a tiffin type');
      return;
    }

    setLoading(true);

    try {
      // Get seller names for display
      const sellerNames = selectedSellers.map(id => 
        sellers.find(s => s.id === id)?.name
      ).filter(Boolean);

      const res = await axios.post('http://localhost:5000/api/membership', {
        userId: user.id,
        sellerIds: selectedSellers,
        sellerNames: sellerNames,
        tiffinType: tiffinType
      });

      if (res.data.success) {
        setSuccess(true);
        setSelectedSellers([]);
        setTiffinType('veg');
        
        // Reset success message after 3 seconds
        setTimeout(() => {
          setSuccess(false);
        }, 3000);
      }
    } catch (err) {
      setError('Failed to create membership. Please try again.');
      console.error('Membership error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="membership-container">
      <h1 className="membership-title">⭐ Tiffin Membership Plans</h1>

      <div className="membership-content">
        {/* Success Message */}
        {success && (
          <div className="success-alert">
            ✓ Membership created successfully! You can now order from your selected restaurants with 15% discount.
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="error-alert">
            ❌ {error}
          </div>
        )}

        {/* Membership Benefits */}
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '30px'
        }}>
          <h3 style={{ marginBottom: '15px', fontSize: '16px', fontWeight: '700' }}>
            ✨ Membership Benefits
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', fontSize: '13px' }}>
            <div>✓ 15% Discount on all tiffins</div>
            <div>✓ Free delivery & priority service</div>
            <div>✓ Daily meal delivery</div>
            <div>✓ Custom extras (onions, lemons, etc.)</div>
            <div>✓ Skip anytime without penalty</div>
            <div>✓ 24/7 customer support</div>
          </div>
        </div>

        {/* Membership Form */}
        <form onSubmit={handleJoinMembership}>
          {/* Step 1: Select Restaurants */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '700', 
              marginBottom: '15px', 
              color: '#333',
              paddingBottom: '10px',
              borderBottom: '2px solid #667eea'
            }}>
              📍 Step 1: Select Restaurants
            </h3>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
              gap: '15px' 
            }}>
              {sellers.map(seller => (
                <div
                  key={seller.id}
                  onClick={() => toggleSeller(seller.id)}
                  style={{
                    padding: '15px',
                    border: selectedSellers.includes(seller.id) 
                      ? '3px solid #667eea' 
                      : '2px solid #e0e0e0',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    background: selectedSellers.includes(seller.id) 
                      ? '#f0f0ff' 
                      : 'white',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                    <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#333' }}>
                      {seller.name}
                    </h4>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      border: '2px solid #667eea',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: selectedSellers.includes(seller.id) ? '#667eea' : 'white',
                      color: 'white',
                      fontWeight: '700',
                      fontSize: '14px'
                    }}>
                      {selectedSellers.includes(seller.id) ? '✓' : ''}
                    </div>
                  </div>

                  <p style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
                    ⭐ {seller.rating} | {seller.products.length} items
                  </p>

                  <p style={{ fontSize: '12px', color: '#999' }}>
                    📞 {seller.contact}
                  </p>
                </div>
              ))}
            </div>

            {selectedSellers.length > 0 && (
              <div style={{ 
                marginTop: '15px', 
                padding: '10px 15px', 
                background: '#e8f5e9', 
                borderRadius: '8px',
                color: '#2e7d32',
                fontSize: '13px',
                fontWeight: '600'
              }}>
                ✓ {selectedSellers.length} restaurant(s) selected
              </div>
            )}
          </div>

          {/* Step 2: Choose Tiffin Type */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              fontSize: '18px', 
              fontWeight: '700', 
              marginBottom: '15px', 
              color: '#333',
              paddingBottom: '10px',
              borderBottom: '2px solid #667eea'
            }}>
              🍽️ Step 2: Choose Tiffin Type
            </h3>

            <p style={{ fontSize: '13px', color: '#666', marginBottom: '15px' }}>
              Select the type of tiffin you want delivered daily:
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              {/* Vegetarian */}
              <div
                onClick={() => setTiffinType('veg')}
                style={{
                  background: tiffinType === 'veg' 
                    ? 'linear-gradient(135deg, #51cf66 0%, #40c057 100%)' 
                    : '#f0f0f0',
                  color: tiffinType === 'veg' ? 'white' : '#333',
                  padding: '20px',
                  borderRadius: '10px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  border: tiffinType === 'veg' ? '2px solid white' : '2px solid #e0e0e0',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>🥬</div>
                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '5px' }}>
                  Vegetarian
                </h4>
                <p style={{ fontSize: '12px', opacity: 0.9 }}>
                  Pure veg meals daily
                </p>
              </div>

              {/* Non-Vegetarian */}
              <div
                onClick={() => setTiffinType('nonveg')}
                style={{
                  background: tiffinType === 'nonveg' 
                    ? 'linear-gradient(135deg, #ff6b6b 0%, #ff5252 100%)' 
                    : '#f0f0f0',
                  color: tiffinType === 'nonveg' ? 'white' : '#333',
                  padding: '20px',
                  borderRadius: '10px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  border: tiffinType === 'nonveg' ? '2px solid white' : '2px solid #e0e0e0',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>🍗</div>
                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '5px' }}>
                  Non-Vegetarian
                </h4>
                <p style={{ fontSize: '12px', opacity: 0.9 }}>
                  Meat & chicken curries
                </p>
              </div>

              {/* Diet & Fitness */}
              <div
                onClick={() => setTiffinType('diet')}
                style={{
                  background: tiffinType === 'diet' 
                    ? 'linear-gradient(135deg, #339af0 0%, #1c7ed6 100%)' 
                    : '#f0f0f0',
                  color: tiffinType === 'diet' ? 'white' : '#333',
                  padding: '20px',
                  borderRadius: '10px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  border: tiffinType === 'diet' ? '2px solid white' : '2px solid #e0e0e0',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>🏃</div>
                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '5px' }}>
                  Diet & Fitness
                </h4>
                <p style={{ fontSize: '12px', opacity: 0.9 }}>
                  Low calorie meals
                </p>
              </div>

              {/* Alternative */}
              <div
                onClick={() => setTiffinType('alternative')}
                style={{
                  background: tiffinType === 'alternative' 
                    ? 'linear-gradient(135deg, #f59f00 0%, #e67700 100%)' 
                    : '#f0f0f0',
                  color: tiffinType === 'alternative' ? 'white' : '#333',
                  padding: '20px',
                  borderRadius: '10px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  border: tiffinType === 'alternative' ? '2px solid white' : '2px solid #e0e0e0',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>🔄</div>
                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '5px' }}>
                  Alternative
                </h4>
                <p style={{ fontSize: '12px', opacity: 0.9 }}>
                  Mix & match daily
                </p>
              </div>
            </div>
          </div>

          {/* Step 3: Submit */}
          <div style={{ 
            background: '#f0f0f0', 
            padding: '20px', 
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '13px', color: '#666', marginBottom: '15px' }}>
              💰 Monthly Membership: <strong>₹2,999</strong> | Billed monthly
            </p>

            <button
              type="submit"
              className="membership-button"
              disabled={loading || selectedSellers.length === 0}
            >
              {loading ? '⏳ Processing...' : `✓ Subscribe to ${tiffinType.charAt(0).toUpperCase() + tiffinType.slice(1)} Membership`}
            </button>

            <p style={{ fontSize: '12px', color: '#999', marginTop: '15px' }}>
              Cancel anytime. 30-day money back guarantee.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Membership;