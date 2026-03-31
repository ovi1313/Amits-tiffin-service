import React from 'react';

const HomePage = () => {
  return (
    <div className="home-container">
      <div className="home-banner">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80" 
          alt="Delicious Food" 
        />
      </div>

      <div className="home-content">
        <h1 className="home-title">Welcome to Amit's Tiffin Service</h1>
        
        <p className="home-description">
          Discover the finest homemade tiffins prepared by top-rated local restaurants. 
          From vegetarian delights to premium non-vegetarian meals and healthy diet options, 
          we bring authentic flavors of Marathi and Rajasthani cuisine right to your doorstep.
        </p>

        <div className="home-features">
          <div className="feature-box">
            <h3>🎯 Quality Food</h3>
            <p>Fresh & Homemade</p>
          </div>
          <div className="feature-box">
            <h3>⚡ Fast Delivery</h3>
            <p>Quick Service</p>
          </div>
          <div className="feature-box">
            <h3>💰 Best Prices</h3>
            <p>Affordable Meals</p>
          </div>
          <div className="feature-box">
            <h3>🏆 Top Rated</h3>
            <p>Premium Providers</p>
          </div>
        </div>

        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <p style={{ color: '#666', marginBottom: '15px' }}>
            Join thousands of satisfied customers enjoying fresh tiffin daily
          </p>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.href = '/sellers'}
            style={{ fontSize: '16px' }}
          >
            Browse Our Sellers →
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;