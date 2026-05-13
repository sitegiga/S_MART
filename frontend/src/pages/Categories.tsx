import React, { useState, useEffect } from 'react';
import API from '../services/api';
import ProductCard from '../components/ProductCard';

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  category: { _id: string, name: string };
}

interface Category {
  _id: string;
  name: string;
}

const CategoriesPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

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

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category._id === selectedCategory);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Browse Categories</h1>
      
      <div style={styles.filterBar}>
        <button 
          onClick={() => setSelectedCategory('all')} 
          style={{ ...styles.filterBtn, ...(selectedCategory === 'all' ? styles.activeBtn : {}) }}
        >
          All
        </button>
        {categories.map(cat => (
          <button 
            key={cat._id} 
            onClick={() => setSelectedCategory(cat._id)} 
            style={{ ...styles.filterBtn, ...(selectedCategory === cat._id ? styles.activeBtn : {}) }}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div style={styles.grid}>
          {filteredProducts.map(p => (
            <ProductCard key={p._id} product={p} />
          ))}
          {filteredProducts.length === 0 && <p style={{ gridColumn: '1/-1', textAlign: 'center' }}>No products found in this category.</p>}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: '2rem 0' },
  title: { marginBottom: '2rem', color: '#1e293b' },
  filterBar: { display: 'flex', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' as 'wrap' },
  filterBtn: { padding: '0.6rem 1.5rem', borderRadius: '2rem', border: '1px solid #e2e8f0', backgroundColor: '#fff', fontWeight: 500 },
  activeBtn: { backgroundColor: '#2563eb', color: '#fff', borderColor: '#2563eb' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }
};

export default CategoriesPage;
