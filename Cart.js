import React, { useState } from 'react';
import axios from 'axios';

const Cart = ({ cart, setCart, user }) => {
  const [address, setAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.finalPrice, 0);

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (!address.trim()) {
      alert('Please enter your delivery address');
      return;
    }

    if (!phoneNumber.trim()) {
      alert('Please enter your phone number');
      return;
    }

    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/order', {
        userId: user.id,
        items: cart,
        address,
        totalPrice: total
      });

      if (response.data.success) {
        setOrderPlaced(true);
        setOrderId(response.data.orderId);
        setCart([]);
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setOrderPlaced(false);
          setAddress('');
          setPhoneNumber('');
        }, 3000);
      }
    } catch (error) {
      alert('Error placing order. Please try again.');
      console.error('Order error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-container">
      <h1 className="cart-title">🛒 Your Cart</h1>
      
      <div className="cart-content">
        {orderPlaced && (
          <div className="success-message">
            ✓ Order Placed Successfully! Order ID: #{orderId}
          </div>
        )}

        {cart.length === 0 && !orderPlaced ? (
          <div className="cart-empty">
            <p>Your cart is empty</p>
            <p style={{ fontSize: '14px', color: '#ccc', marginTop: '10px' }}>
              Browse sellers to add items to your cart
            </p>
          </div>
        ) : cart.length === 0 && orderPlaced ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <h2 style={{ color: '#51cf66', marginBottom: '10px' }}>🎉 Order Confirmed!</h2>
            <p style={{ color: '#666' }}>Your tiffin will be delivered soon.</p>
          </div>
        ) : (
          <>
            <div>
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-header">
                    <div>
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-details">
                        From: <strong>{item.sellerName}</strong>
                      </div>
                    </div>
                    <div className="cart-item-price">₹{item.finalPrice}</div>
                  </div>

                  <div className="cart-item-details">
                    <div>Type: {item.type === 'veg' ? '🥬 Vegetarian' : item.type === 'nonveg' ? '🍗 Non-Veg' : '🏃 Diet'}</div>
                    <div>Cuisine: {item.cuisine.charAt(0).toUpperCase() + item.cuisine.slice(1)}</div>
                    <div>Price: ₹{item.price}</div>
                  </div>

                  {item.extras.length > 0 && (
                    <div className="cart-item-extras">
                      Extras: {item.extras.join(', ')} (+₹{item.extraCost})
                    </div>
                  )}

                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    🗑️ Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="cart-total">
                <span>Total:</span>
                <span>₹{total}</span>
              </div>

              <form onSubmit={handlePlaceOrder}>
                <div className="form-section">
                  <label>📍 Delivery Address</label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter your full delivery address"
                    rows="3"
                    disabled={loading}
                  />
                </div>

                <div className="form-section">
                  <label>📱 Phone Number</label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Enter your contact number"
                    disabled={loading}
                  />
                </div>

                <div className="payment-section">
                  <label style={{ fontWeight: '600', marginBottom: '10px', display: 'block' }}>
                    💳 Payment Method
                  </label>
                  
                  <div className="payment-method">
                    <input
                      type="radio"
                      id="card"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      disabled={loading}
                    />
                    <label htmlFor="card">Credit/Debit Card</label>
                  </div>

                  <div className="payment-method">
                    <input
                      type="radio"
                      id="upi"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      disabled={loading}
                    />
                    <label htmlFor="upi">UPI</label>
                  </div>

                  <div className="payment-method">
                    <input
                      type="radio"
                      id="wallet"
                      value="wallet"
                      checked={paymentMethod === 'wallet'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      disabled={loading}
                    />
                    <label htmlFor="wallet">Digital Wallet</label>
                  </div>

                  <div className="payment-method">
                    <input
                      type="radio"
                      id="cod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      disabled={loading}
                    />
                    <label htmlFor="cod">Cash on Delivery</label>
                  </div>
                </div>

                <div className="checkout-buttons">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setCart([])}
                    disabled={loading}
                  >
                    🗑️ Clear Cart
                  </button>

                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={loading || cart.length === 0}
                  >
                    {loading ? '⏳ Processing...' : `✓ Confirm Order (₹${total})`}
                  </button>
                </div>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;