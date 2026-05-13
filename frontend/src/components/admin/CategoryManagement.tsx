import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import { Trash2, Edit, Plus } from 'lucide-react';

interface Category {
  _id: string;
  name: string;
  description: string;
}

const CategoryManagement = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const { data } = await API.get('/categories');
    setCategories(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/categories/${editingId}`, { name, description });
      } else {
        await API.post('/categories', { name, description });
      }
      setName('');
      setDescription('');
      setEditingId(null);
      fetchCategories();
    } catch (error) {
      console.error('Error saving category:', error);
    }
  };

  const deleteCategory = async (id: string) => {
    if (window.confirm('Are you sure?')) {
      await API.delete(`/categories/${id}`);
      fetchCategories();
    }
  };

  const startEdit = (cat: Category) => {
    setName(cat.name);
    setDescription(cat.description);
    setEditingId(cat._id);
  };

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Manage Categories</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <input 
            placeholder="Category Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
            style={styles.input}
          />
          <input 
            placeholder="Description" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            required 
            style={styles.input}
          />
          <button type="submit" style={styles.addBtn}>
            {editingId ? <Edit size={20} /> : <Plus size={20} />}
            {editingId ? 'Update' : 'Add'}
          </button>
        </div>
      </form>

      <div style={styles.list}>
        {categories.map((cat) => (
          <div key={cat._id} style={styles.item}>
            <div>
              <h4 style={{ margin: 0 }}>{cat.name}</h4>
              <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>{cat.description}</p>
            </div>
            <div style={styles.actions}>
              <button onClick={() => startEdit(cat)} style={styles.editBtn}><Edit size={18} /></button>
              <button onClick={() => deleteCategory(cat._id)} style={styles.deleteBtn}><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  form: {
    marginBottom: '2rem',
    backgroundColor: '#f8fafc',
    padding: '1.5rem',
    borderRadius: '0.75rem',
  },
  inputGroup: {
    display: 'flex',
    gap: '1rem',
  },
  input: {
    flex: 1,
    padding: '0.75rem',
    borderRadius: '0.5rem',
    border: '1px solid #e2e8f0',
  },
  addBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: '#2563eb',
    color: '#fff',
    padding: '0.75rem 1.5rem',
    borderRadius: '0.5rem',
    fontWeight: 600,
  },
  list: {
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '1rem',
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    border: '1px solid #e2e8f0',
    borderRadius: '0.5rem',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
  },
  editBtn: {
    background: 'none',
    color: '#2563eb',
  },
  deleteBtn: {
    background: 'none',
    color: '#ef4444',
  }
};

export default CategoryManagement;
