import React, { useEffect, useState } from 'react';
import API from '../services/api';
import ProductCard from '../components/ProductCard';

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
}

interface Category {
  _id: string;
  name: string;
}

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          API.get('/products'),
          API.get('/categories')
        ]);
        setProducts(prodRes.data);
        setCategories(catRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="home">
      <header style={styles.hero}>
        <h1>Welcome to  S_MART</h1>
        <p>Your one-stop shop for all your daily needs at the best PKR prices.</p>
        <button style={styles.ctaButton}>Shop Now</button>
      </header>

      <section style={styles.section}>
        <h2>Featured Categories</h2>
        <div style={styles.grid}>
          {loading ? (
            <p>Loading categories...</p>
          ) : (
            categories.map((cat) => (
              <div key={cat._id} style={styles.card}>{cat.name}</div>
            ))
          )}
          {categories.length === 0 && !loading && (
            ['Groceries', 'Household', 'Electronics', 'Personal Care'].map((name) => (
              <div key={name} style={styles.card}>{name}</div>
            ))
          )}
        </div>
      </section>

      <section style={styles.section}>
        <h2>Latest Products</h2>
        {loading ? (
          <p style={{ textAlign: 'center', color: '#64748b' }}>Loading products...</p>
        ) : (
          <div style={styles.productGrid}>
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
            {products.length === 0 && (
              <p style={{ gridColumn: '1/-1', textAlign: 'center' }}>No products found.</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

const styles = {
  hero: {
    padding: '4rem 2rem',
    textAlign: 'center' as 'center',
    backgroundColor: '#eff6ff',
    borderRadius: '1rem',
    marginBottom: '3rem',
  },
  ctaButton: {
    marginTop: '1.5rem',
    padding: '0.75rem 2rem',
    backgroundColor: '#2563eb',
    color: '#fff',
    borderRadius: '0.5rem',
    fontSize: '1.1rem',
    fontWeight: 600,
  },
  section: {
    marginBottom: '4rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
    marginTop: '2rem',
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginTop: '2rem',
  },
  card: {
    padding: '2rem',
    backgroundColor: '#fff',
    border: '1px solid #e2e8f0',
    borderRadius: '0.75rem',
    textAlign: 'center' as 'center',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'transform 0.2s',
  }
};

export default Home;
