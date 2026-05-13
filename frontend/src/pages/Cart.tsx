import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  const handleProceed = () => {
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div style={styles.emptyContainer}>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" style={styles.shopBtn}>Start Shopping</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Your Shopping Cart</h1>
      
      <div style={styles.content}>
        <div style={styles.itemList}>
          {cartItems.map((item) => (
            <div key={item._id} style={styles.itemCard}>
              <img src={item.images[0] || 'https://via.placeholder.com/100'} alt={item.name} style={styles.image} />
              <div style={styles.itemInfo}>
                <h3 style={styles.itemName}>{item.name}</h3>
                <p style={styles.itemPrice}>Rs. {item.price}</p>
              </div>
              <div style={styles.quantityControls}>
                <button onClick={() => removeFromCart(item._id)} style={styles.qtyBtn}>
                  <Minus size={16} />
                </button>
                <span style={styles.quantity}>{item.quantity}</span>
                <button onClick={() => addToCart(item)} style={styles.qtyBtn}>
                  <Plus size={16} />
                </button>
              </div>
              <button onClick={() => removeFromCart(item._id)} style={styles.removeBtn}>
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        <div style={styles.summaryCard}>
          <h2 style={styles.summaryTitle}>Order Summary</h2>
          <div style={styles.summaryRow}>
            <span>Subtotal ({totalItems} items)</span>
            <span>Rs. {totalPrice}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Shipping</span>
            <span style={{ color: '#10b981' }}>FREE</span>
          </div>
          <div style={{ ...styles.summaryRow, borderTop: '1px solid #e2e8f0', paddingTop: '1rem', marginTop: '1rem' }}>
            <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Total</span>
            <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#2563eb' }}>Rs. {totalPrice}</span>
          </div>
          <button onClick={handleProceed} style={styles.checkoutBtn}>
            Proceed to Checkout
            <ArrowRight size={20} />
          </button>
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
    gap: '2rem',
  },
  itemList: {
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '1rem',
  },
  itemCard: {
    display: 'flex',
    alignItems: 'center',
    padding: '1rem',
    backgroundColor: '#fff',
    borderRadius: '0.75rem',
    border: '1px solid #e2e8f0',
    gap: '1.5rem',
  },
  image: {
    width: '80px',
    height: '80px',
    objectFit: 'cover' as 'cover',
    borderRadius: '0.5rem',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: '1.1rem',
    margin: 0,
    color: '#1e293b',
  },
  itemPrice: {
    color: '#2563eb',
    fontWeight: 600,
    marginTop: '0.25rem',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    backgroundColor: '#f1f5f9',
    padding: '0.5rem',
    borderRadius: '0.5rem',
  },
  qtyBtn: {
    background: 'none',
    color: '#1e293b',
    display: 'flex',
    alignItems: 'center',
  },
  quantity: {
    fontWeight: 600,
    minWidth: '20px',
    textAlign: 'center' as 'center',
  },
  removeBtn: {
    background: 'none',
    color: '#ef4444',
  },
  summaryCard: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '1rem',
    border: '1px solid #e2e8f0',
    height: 'fit-content',
    position: 'sticky' as 'sticky',
    top: '100px',
  },
  summaryTitle: {
    fontSize: '1.25rem',
    marginBottom: '1.5rem',
    color: '#1e293b',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem',
    color: '#64748b',
  },
  checkoutBtn: {
    width: '100%',
    marginTop: '1.5rem',
    padding: '1rem',
    backgroundColor: '#2563eb',
    color: '#fff',
    borderRadius: '0.5rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
  },
  emptyContainer: {
    textAlign: 'center' as 'center',
    padding: '5rem 2rem',
  },
  shopBtn: {
    display: 'inline-block',
    marginTop: '1.5rem',
    padding: '0.75rem 2rem',
    backgroundColor: '#2563eb',
    color: '#fff',
    borderRadius: '0.5rem',
    fontWeight: 600,
  }
};

export default Cart;
