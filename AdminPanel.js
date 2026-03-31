import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('addSeller');
  const [sellers, setSellers] = useState([]);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  
  const [sellerForm, setSellerForm] = useState({
    name: '',
    contact: '',
    email: '',
    image: ''
  });

  const [productForm, setProductForm] = useState({
    sellerId: '',
    name: '',
    type: 'veg',
    cuisine: 'marathi',
    price: '',
    description: '',
    image: ''
  });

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

  const handleAddSeller = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!sellerForm.name || !sellerForm.contact || !sellerForm.email) {
      setMessage('Please fill in all required fields');
      setMessageType('error');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/seller', {
        ...sellerForm,
        image: sellerForm.image || `https://via.placeholder.com/300x200?text=${sellerForm.name}`
      });

      if (res.data.success) {
        setMessage(`✓ Seller "${sellerForm.name}" added successfully!`);
        setMessageType('success');
        setSellerForm({ name: '', contact: '', email: '', image: '' });
        fetchSellers();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      setMessage('Error adding seller. Please try again.');
      setMessageType('error');
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!productForm.sellerId || !productForm.name || !productForm.price) {
      setMessage('Please fill in all required fields');
      setMessageType('error');
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/api/seller/${productForm.sellerId}/product`,
        {
          id: Date.now(),
          name: productForm.name,
          type: productForm.type,
          cuisine: productForm.cuisine,
          price: parseFloat(productForm.price),
          description: productForm.description,
          image: productForm.image || `https://via.placeholder.com/250x200?text=${productForm.name}`
        }
      );

      if (res.data.success) {
        setMessage(`✓ Product "${productForm.name}" added successfully!`);
        setMessageType('success');
        setProductForm({ 
          sellerId: '', 
          name: '', 
          type: 'veg', 
          cuisine: 'marathi', 
          price: '', 
          description: '',
          image: '' 
        });
        fetchSellers();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      setMessage('Error adding product. Please try again.');
      setMessageType('error');
    }
  };

  const handleSellerFormChange = (e) => {
    const { name, value } = e.target;
    setSellerForm(prev => ({ ...prev, [name]: value }));
  };

  const handleProductFormChange = (e) => {
    const { name, value } = e.target;
    setProductForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">🔧 Admin Control Panel</h1>

      <div className="admin-content">
        {message && (
          <div className={messageType === 'success' ? 'success-alert' : 'error-alert'}>
            {message}
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', borderBottom: '2px solid #e0e0e0', paddingBottom: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('addSeller')}
            style={{
              padding: '12px 20px',
              background: activeTab === 'addSeller' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f0f0f0',
              color: activeTab === 'addSeller' ? 'white' : '#333',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            🏪 Add Restaurant
          </button>
          <button
            onClick={() => setActiveTab('addProduct')}
            style={{
              padding: '12px 20px',
              background: activeTab === 'addProduct' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f0f0f0',
              color: activeTab === 'addProduct' ? 'white' : '#333',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            🍽️ Add Product
          </button>
          <button
            onClick={() => setActiveTab('viewSellers')}
            style={{
              padding: '12px 20px',
              background: activeTab === 'viewSellers' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f0f0f0',
              color: activeTab === 'viewSellers' ? 'white' : '#333',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            👀 View All ({sellers.length})
          </button>
        </div>

        {activeTab === 'addSeller' && (
          <div className="admin-section">
            <h2 className="admin-section-title">🏪 Add New Restaurant</h2>
            
            <form onSubmit={handleAddSeller} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Restaurant Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={sellerForm.name}
                    onChange={handleSellerFormChange}
                    placeholder="e.g., Maharashtra Tiffins"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Contact Number *</label>
                  <input
                    type="tel"
                    name="contact"
                    value={sellerForm.contact}
                    onChange={handleSellerFormChange}
                    placeholder="e.g., +91 98765 43210"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={sellerForm.email}
                    onChange={handleSellerFormChange}
                    placeholder="e.g., contact@restaurant.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Image URL (Optional)</label>
                  <input
                    type="text"
                    name="image"
                    value={sellerForm.image}
                    onChange={handleSellerFormChange}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <button type="submit" className="admin-button">
                ➕ Add Restaurant
              </button>
            </form>
          </div>
        )}

        {activeTab === 'addProduct' && (
          <div className="admin-section">
            <h2 className="admin-section-title">🍽️ Add New Product</h2>
            
            <form onSubmit={handleAddProduct} className="admin-form">
              <div className="form-group">
                <label>Select Restaurant *</label>
                <select
                  name="sellerId"
                  value={productForm.sellerId}
                  onChange={handleProductFormChange}
                  required
                >
                  <option value="">-- Choose Restaurant --</option>
                  {sellers.map(seller => (
                    <option key={seller.id} value={seller.id}>
                      {seller.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Product Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={productForm.name}
                    onChange={handleProductFormChange}
                    placeholder="e.g., Veg Marathi Tiffin"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    value={productForm.price}
                    onChange={handleProductFormChange}
                    placeholder="e.g., 120"
                    step="0.01"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Type *</label>
                  <select name="type" value={productForm.type} onChange={handleProductFormChange} required>
                    <option value="veg">🥬 Vegetarian</option>
                    <option value="nonveg">🍗 Non-Vegetarian</option>
                    <option value="diet">🏃 Diet</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Cuisine *</label>
                  <select name="cuisine" value={productForm.cuisine} onChange={handleProductFormChange} required>
                    <option value="marathi">Marathi</option>
                    <option value="rajasthani">Rajasthani</option>
                    <option value="north-indian">North Indian</option>
                    <option value="south-indian">South Indian</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={productForm.description}
                  onChange={handleProductFormChange}
                  placeholder="Describe the product..."
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>Image URL (Optional)</label>
                <input
                  type="text"
                  name="image"
                  value={productForm.image}
                  onChange={handleProductFormChange}
                  placeholder="https://..."
                />
              </div>

              <button type="submit" className="admin-button">
                ➕ Add Product
              </button>
            </form>
          </div>
        )}

        {activeTab === 'viewSellers' && (
          <div className="admin-section">
            <h2 className="admin-section-title">👀 All Restaurants & Products</h2>
            
            {sellers.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#999' }}>No restaurants added yet</p>
            ) : (
              <div>
                {sellers.map(seller => (
                  <div key={seller.id} style={{
                    background: '#f9f9f9',
                    padding: '20px',
                    borderRadius: '10px',
                    marginBottom: '20px',
                    borderLeft: '4px solid #667eea'
                  }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
                      🏪 {seller.name}
                    </h3>
                    
                    <div style={{ fontSize: '13px', color: '#666', marginBottom: '15px', lineHeight: '1.8' }}>
                      <p>📞 {seller.contact}</p>
                      <p>✉️ {seller.email}</p>
                      <p>⭐ Rating: {seller.rating}</p>
                    </div>

                    <div>
                      <p style={{ fontSize: '13px', fontWeight: '600', color: '#667eea', marginBottom: '10px' }}>
                        📦 Products ({seller.products.length})
                      </p>
                      
                      {seller.products.length === 0 ? (
                        <p style={{ fontSize: '12px', color: '#999' }}>No products</p>
                      ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '10px' }}>
                          {seller.products.map(product => (
                            <div key={product.id} style={{
                              background: 'white',
                              padding: '12px',
                              borderRadius: '8px',
                              fontSize: '12px',
                              border: '1px solid #e0e0e0'
                            }}>
                              <p style={{ fontWeight: '600', marginBottom: '5px' }}>{product.name}</p>
                              <p>💰 ₹{product.price}</p>
                              <p>
                                {product.type === 'veg' && '🥬 Veg'} 
                                {product.type === 'nonveg' && '🍗 Non-Veg'} 
                                {product.type === 'diet' && '🏃 Diet'}
                                {' | ' + (product.cuisine.charAt(0).toUpperCase() + product.cuisine.slice(1))}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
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

export default AdminPanel;