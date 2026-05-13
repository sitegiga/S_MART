import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import { Trash2, Edit, Plus, Camera } from 'lucide-react';

interface Product {
  _id: string;
  name: string;
  price: number;
  stock: number;
  description: string;
  category: { _id: string, name: string };
  images: string[];
}

interface Category {
  _id: string;
  name: string;
}

const ProductManagement = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    stock: 0,
    description: '',
    category: '',
    images: [] as string[]
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [prodRes, catRes] = await Promise.all([
      API.get('/products'),
      API.get('/categories')
    ]);
    setProducts(prodRes.data);
    setCategories(catRes.data);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (e.g., 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size too large. Please upload an image under 5MB.');
      return;
    }

    const uploadData = new FormData();
    uploadData.append('image', file);

    setUploading(true);
    try {
      const { data } = await API.post('/products/upload', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      if (data && data.url) {
        setFormData(prev => ({ ...prev, images: [data.url] }));
      }
    } catch (error: any) {
      console.error('Image upload failed:', error);
      const errorMessage = error.response?.data?.message || 'Upload failed. Check console.';
      alert(`Error: ${errorMessage}`);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/products/${editingId}`, formData);
      } else {
        await API.post('/products', formData);
      }
      setFormData({ name: '', price: 0, stock: 0, description: '', category: '', images: [] });
      setEditingId(null);
      fetchData();
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const deleteProduct = async (id: string) => {
    if (window.confirm('Are you sure?')) {
      await API.delete(`/products/${id}`);
      fetchData();
    }
  };

  const startEdit = (p: Product) => {
    setFormData({
      name: p.name,
      price: p.price,
      stock: p.stock,
      description: p.description,
      category: p.category._id,
      images: p.images
    });
    setEditingId(p._id);
  };

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Manage Products</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.grid}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Product Name</label>
            <input 
              placeholder="Enter product name" 
              value={formData.name} 
              onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
              required style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Product Price (PKR)</label>
            <input 
              type="number" 
              placeholder="Enter price" 
              value={formData.price} 
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })} 
              required style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Product Stock</label>
            <input 
              type="number" 
              placeholder="Enter stock quantity" 
              value={formData.stock} 
              onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })} 
              required style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Product Category</label>
            <select 
              value={formData.category} 
              onChange={(e) => setFormData({ ...formData, category: e.target.value })} 
              required style={styles.input}
            >
              <option value="">Select Category</option>
              {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        <div style={{ ...styles.inputGroup, marginTop: '1rem' }}>
          <label style={styles.label}>Product Description</label>
          <textarea 
            placeholder="Enter detailed description" 
            value={formData.description} 
            onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
            required 
            style={{ ...styles.input, height: '100px', width: '100%' }}
          />
        </div>

        <div style={{ ...styles.inputGroup, marginTop: '1rem' }}>
          <label style={styles.label}>Product Image</label>
          <div style={styles.imageUploadWrapper}>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload} 
              style={styles.fileInput}
              id="image-upload"
            />
            <label htmlFor="image-upload" style={styles.uploadLabel}>
              <Camera size={20} />
              {uploading ? 'Uploading...' : 'Choose Product Image'}
            </label>
            {formData.images.length > 0 && (
              <div style={styles.previewContainer}>
                <img src={formData.images[0]} alt="Preview" style={styles.preview} />
              </div>
            )}
          </div>
        </div>

        <button type="submit" disabled={uploading} style={styles.addBtn}>
          {editingId ? <Edit size={20} /> : <Plus size={20} />}
          {editingId ? 'Update Product' : 'Add Product'}
        </button>
      </form>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id} style={styles.row}>
                <td>{p.name}</td>
                <td>Rs. {p.price}</td>
                <td>{p.stock}</td>
                <td>{p.category.name}</td>
                <td style={styles.actions}>
                  <button onClick={() => startEdit(p)} style={styles.editBtn}><Edit size={18} /></button>
                  <button onClick={() => deleteProduct(p._id)} style={styles.deleteBtn}><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  form: {
    marginBottom: '3rem',
    backgroundColor: '#f8fafc',
    padding: '2rem',
    borderRadius: '1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
  },
  input: {
    padding: '0.75rem',
    borderRadius: '0.5rem',
    border: '1px solid #e2e8f0',
    outline: 'none',
  },
  addBtn: {
    marginTop: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: '#2563eb',
    color: '#fff',
    padding: '0.75rem 2rem',
    borderRadius: '0.5rem',
    fontWeight: 600,
  },
  tableContainer: {
    overflowX: 'auto' as 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as 'collapse',
    textAlign: 'left' as 'left',
  },
  headerRow: {
    borderBottom: '2px solid #e2e8f0',
    color: '#64748b',
  },
  row: {
    borderBottom: '1px solid #e2e8f0',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    padding: '1rem 0',
  },
  editBtn: { background: 'none', color: '#2563eb' },
  deleteBtn: { background: 'none', color: '#ef4444' },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#475569',
  },
  imageUploadWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '0.5rem',
    border: '2px dashed #e2e8f0',
    borderRadius: '0.5rem',
    backgroundColor: '#fff',
  },
  fileInput: {
    display: 'none',
  },
  uploadLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#f1f5f9',
    color: '#475569',
    borderRadius: '0.375rem',
    cursor: 'pointer',
    fontWeight: 500,
  },
  previewContainer: {
    height: '60px',
    width: '60px',
    borderRadius: '0.375rem',
    overflow: 'hidden',
    border: '1px solid #e2e8f0',
  },
  preview: {
    width: '100%',
    height: '100%',
    objectFit: 'cover' as 'cover',
  }
};

export default ProductManagement;
