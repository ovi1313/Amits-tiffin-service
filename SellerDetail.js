import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const SellerDetail = ({ cart, setCart }) => {
  const { id } = useParams();
  const [seller, setSeller] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedExtras, setSelectedExtras] = useState({});
  const [addedItems, setAddedItems] = useState({});

  useEffect(() => {
    const fetchSeller = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/seller/${id}`);
        setSeller(res.data);
        
        // Initialize extras for each product
        const extras = {};
        res.data.products.forEach(p => {
          extras[p.id] = { onions: false, lemons: false };
        });
        setSelectedExtras(extras);
      } catch (err) {
        console.error('Error fetching seller:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSeller();
  }, [id]);

  const toggleExtra = (productId, extra) => {
    setSelectedExtras(prev => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [extra]: !prev[productId][extra]
      }
    }));
  };

  const addToCart = (product) => {
    const extras = selectedExtras[product.id];
    let extraCost = 0;
    let extraText = [];

    if (extras.onions) {
      extraCost += 5;
      extraText.push('Extra Onions');
    }
    if (extras.lemons) {
      extraCost += 5;
      extraText.push('Extra Lemons');
    }

    const cartItem = {
      id: `${product.id}-${Date.now()}`,
      ...product,
      sellerName: seller.name,
      sellerContact: seller.contact,
      extras: extraText,
      extraCost,
      finalPrice: product.price + extraCost
    };

    setCart([...cart, cartItem]);
    
    // Show feedback
    setAddedItems(prev => ({
      ...prev,
      [product.id]: true
    }));
    setTimeout(() => {
      setAddedItems(prev => ({
        ...prev,
        [product.id]: false
      }));
    }, 2000);
  };

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center', color: 'white' }}>Loading...</div>;
  }

  if (!seller) {
    return <div style={{ padding: '40px', textAlign: 'center', color: 'white' }}>Seller not found</div>;
  }

  return (
    <div className="seller-detail-container">
      <div className="seller-header">
        <img src={seller.image} alt={seller.name} className="seller-header-image" />
        
        <h1 className="seller-header-title">{seller.name}</h1>
        
        <div className="seller-header-info">
          <div>
            <strong>📞 Contact:</strong> {seller.contact}
          </div>
          <div>
            <strong>✉️ Email:</strong> {seller.email}
          </div>
          <div>
            <strong>⭐ Rating:</strong> {seller.rating}
          </div>
          <div>
            <strong>📦 Items:</strong> {seller.products.length}
          </div>
        </div>
      </div>

      <div className="products-container">
        <h2 className="products-title">🍽️ Menu</h2>
        
        <div className="products-grid">
          {seller.products.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} className="product-image" />
              
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                
                <span className={`product-type ${product.type}`}>
                  {product.type === 'veg' && '🥬 Vegetarian'}
                  {product.type === 'nonveg' && '🍗 Non-Veg'}
                  {product.type === 'diet' && '🏃 Diet'}
                </span>

                <p className="product-cuisine">
                  🍳 {product.cuisine.charAt(0).toUpperCase() + product.cuisine.slice(1)}
                </p>

                <p className="product-description">
                  {product.description}
                </p>

                <div className="product-price">
                  ₹{product.price}
                </div>

                <div className="product-extras">
                  <label className="extra-option">
                    <input
                      type="checkbox"
                      checked={selectedExtras[product.id]?.onions || false}
                      onChange={() => toggleExtra(product.id, 'onions')}
                    />
                    🧅 Extra Onions (+₹5)
                  </label>
                  
                  <label className="extra-option">
                    <input
                      type="checkbox"
                      checked={selectedExtras[product.id]?.lemons || false}
                      onChange={() => toggleExtra(product.id, 'lemons')}
                    />
                    🍋 Extra Lemons (+₹5)
                  </label>
                </div>

                <button 
                  className="product-button"
                  onClick={() => addToCart(product)}
                >
                  {addedItems[product.id] ? '✓ Added!' : '🛒 Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SellerDetail;