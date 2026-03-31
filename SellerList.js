import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const SellerList = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/sellers');
        setSellers(res.data);
      } catch (err) {
        console.error('Error fetching sellers:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSellers();
  }, []);

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center', color: 'white' }}>Loading...</div>;
  }

  return (
    <div className="sellers-container">
      <h1 className="sellers-title">🏪 Our Tiffin Providers</h1>
      
      <div className="sellers-grid">
        {sellers.map(seller => (
          <div key={seller.id} className="seller-card">
            <img src={seller.image} alt={seller.name} className="seller-image" />
            
            <div className="seller-info">
              <h2 className="seller-name">{seller.name}</h2>
              
              <div className="seller-rating">
                ⭐ {seller.rating} Rating
              </div>
              
              <div className="seller-contact">
                📞 {seller.contact}
              </div>
              
              <div className="seller-email">
                ✉️ {seller.email}
              </div>

              <div className="seller-contact" style={{ marginBottom: '15px' }}>
                📦 {seller.products.length} Items Available
              </div>
              
              <Link to={`/seller/${seller.id}`}>
                <button className="seller-button">
                  View Menu →
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerList;