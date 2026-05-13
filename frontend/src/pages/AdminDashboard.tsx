import React, { useState } from 'react';
import { LayoutDashboard, Package, List, ShoppingBag, MessageSquare } from 'lucide-react';
import ProductManagement from '../components/admin/ProductManagement';
import CategoryManagement from '../components/admin/CategoryManagement';
import OrderManagement from '../components/admin/OrderManagement';
import FeedbackMonitoring from '../components/admin/FeedbackMonitoring';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');

  const renderContent = () => {
    switch (activeTab) {
      case 'products': return <ProductManagement />;
      case 'categories': return <CategoryManagement />;
      case 'orders': return <OrderManagement />;
      case 'feedback': return <FeedbackMonitoring />;
      default: return <ProductManagement />;
    }
  };

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <h2 style={styles.sidebarTitle}>Admin Panel</h2>
        <nav style={styles.nav}>
          <button 
            onClick={() => setActiveTab('products')} 
            style={{ ...styles.navBtn, ...(activeTab === 'products' ? styles.activeBtn : {}) }}
          >
            <Package size={20} />
            Products
          </button>
          <button 
            onClick={() => setActiveTab('categories')} 
            style={{ ...styles.navBtn, ...(activeTab === 'categories' ? styles.activeBtn : {}) }}
          >
            <List size={20} />
            Categories
          </button>
          <button 
            onClick={() => setActiveTab('orders')} 
            style={{ ...styles.navBtn, ...(activeTab === 'orders' ? styles.activeBtn : {}) }}
          >
            <ShoppingBag size={20} />
            Orders
          </button>
          <button 
            onClick={() => setActiveTab('feedback')} 
            style={{ ...styles.navBtn, ...(activeTab === 'feedback' ? styles.activeBtn : {}) }}
          >
            <MessageSquare size={20} />
            Feedback
          </button>
        </nav>
      </aside>

      <main style={styles.mainContent}>
        {renderContent()}
      </main>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    minHeight: 'calc(100vh - 100px)',
    marginTop: '2rem',
    gap: '2rem',
  },
  sidebar: {
    width: '250px',
    backgroundColor: '#fff',
    borderRadius: '1rem',
    padding: '1.5rem',
    height: 'fit-content',
    border: '1px solid #e2e8f0',
  },
  sidebarTitle: {
    fontSize: '1.25rem',
    marginBottom: '2rem',
    color: '#1e293b',
    textAlign: 'center' as 'center',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '0.5rem',
  },
  navBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '0.75rem 1rem',
    borderRadius: '0.5rem',
    background: 'none',
    color: '#64748b',
    fontWeight: 500,
    transition: 'all 0.2s',
    textAlign: 'left' as 'left',
  },
  activeBtn: {
    backgroundColor: '#eff6ff',
    color: '#2563eb',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: '1rem',
    padding: '2rem',
    border: '1px solid #e2e8f0',
  }
};

export default AdminDashboard;
