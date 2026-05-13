import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API from '../services/api';

const Checkout = () => {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const orderData = {
      orderItems: cartItems.map(item => ({
        product: item._id,
        quantity: item.quantity,
        price: item.price
      })),
      shippingAddress: `${address}, ${city}, ${postalCode}`,
      paymentMethod,
      totalPrice,
    };

    try {
      await API.post('/orders', orderData);
      clearCart();
      alert('Order placed successfully!');
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Checkout</h1>
      
      <div style={styles.content}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.subTitle}>Shipping Details</h2>
          {error && <p style={styles.error}>{error}</p>}
          
          <div style={styles.inputGroup}>
            <label>Address</label>
            <input 
              type="text" 
              value={address} 
              onChange={(e) => setAddress(e.target.value)} 
              required 
              style={styles.input}
            />
          </div>

          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label>City</label>
              <input 
                type="text" 
                value={city} 
                onChange={(e) => setCity(e.target.value)} 
                required 
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <label>Postal Code</label>
              <input 
                type="text" 
                value={postalCode} 
                onChange={(e) => setPostalCode(e.target.value)} 
                required 
                style={styles.input}
              />
            </div>
          </div>

          <h2 style={{ ...styles.subTitle, marginTop: '2rem' }}>Payment Method</h2>
          <div style={styles.radioGroup}>
            <label style={styles.radioLabel}>
              <input 
                type="radio" 
                checked={paymentMethod === 'Cash on Delivery'} 
                onChange={() => setPaymentMethod('Cash on Delivery')} 
              />
              Cash on Delivery
            </label>
          </div>

          <button type="submit" disabled={loading} style={styles.submitBtn}>
            {loading ? 'Placing Order...' : 'Confirm Order'}
          </button>
        </form>

        <div style={styles.orderSummary}>
          <h2 style={styles.subTitle}>Your Order</h2>
          <div style={styles.items}>
            {cartItems.map(item => (
              <div key={item._id} style={styles.item}>
                <span>{item.name} x {item.quantity}</span>
                <span>Rs. {item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div style={styles.totalRow}>
            <span>Total</span>
            <span>Rs. {totalPrice}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem 0',
  },
  title: {
    marginBottom: '2rem',
    color: '#1e293b',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 350px',
    gap: '3rem',
  },
  form: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '1rem',
    border: '1px solid #e2e8f0',
  },
  subTitle: {
    fontSize: '1.25rem',
    marginBottom: '1.5rem',
    color: '#1e293b',
  },
  inputGroup: {
    marginBottom: '1.25rem',
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '0.5rem',
  },
  input: {
    padding: '0.75rem',
    borderRadius: '0.5rem',
    border: '1px solid #e2e8f0',
    outline: 'none',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  radioGroup: {
    marginBottom: '2rem',
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: 500,
  },
  submitBtn: {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#2563eb',
    color: '#fff',
    borderRadius: '0.5rem',
    fontWeight: 600,
    fontSize: '1rem',
  },
  orderSummary: {
    backgroundColor: '#f8fafc',
    padding: '2rem',
    borderRadius: '1rem',
    height: 'fit-content',
  },
  items: {
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    color: '#64748b',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    borderTop: '1px solid #e2e8f0',
    paddingTop: '1rem',
    fontWeight: 700,
    fontSize: '1.1rem',
    color: '#1e293b',
  },
  error: {
    color: '#dc2626',
    backgroundColor: '#fee2e2',
    padding: '0.75rem',
    borderRadius: '0.5rem',
    marginBottom: '1rem',
    fontSize: '0.9rem',
  }
};

export default Checkout;
