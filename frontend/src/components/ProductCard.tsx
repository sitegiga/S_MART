import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
}

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();

  return (
    <div style={styles.card}>
      <img 
        src={product.images[0] || 'https://via.placeholder.com/200'} 
        alt={product.name} 
        style={styles.image}
      />
      <div style={styles.info}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.price}>Rs. {product.price}</p>
        <button 
          style={styles.button} 
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: '#fff',
    border: '1px solid #e2e8f0',
    borderRadius: '0.75rem',
    overflow: 'hidden',
    transition: 'transform 0.2s',
    display: 'flex',
    flexDirection: 'column' as 'column',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover' as 'cover',
  },
  info: {
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '0.75rem',
  },
  name: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#1e293b',
    margin: 0,
  },
  price: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#2563eb',
    margin: 0,
  },
  button: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    backgroundColor: '#2563eb',
    color: '#fff',
    padding: '0.6rem',
    borderRadius: '0.5rem',
    fontWeight: 600,
    marginTop: 'auto',
  }
};

export default ProductCard;
