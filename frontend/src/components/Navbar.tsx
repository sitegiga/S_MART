import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, LogOut, MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>S_MART</Link>
        
        <div style={styles.searchContainer}>
          <input type="text" placeholder="Search products..." style={styles.searchInput} />
          <Search size={20} style={styles.searchIcon} />
        </div>

        <div style={styles.links}>
          <Link to="/feedback" style={styles.iconLink} title="Feedback">
            <MessageSquare size={24} />
          </Link>
          <Link to="/cart" style={styles.iconLink}>
            <div style={styles.cartIconWrapper}>
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span style={styles.cartBadge}>{totalItems}</span>
              )}
            </div>
          </Link>
          
          {userInfo ? (
            <div style={styles.userSection}>
              <span style={styles.userName}>{userInfo.name.split(' ')[0]}</span>
              {userInfo.role === 'admin' && (
                <Link to="/admin" style={styles.link}>Admin</Link>
              )}
              <button onClick={handleLogout} style={styles.logoutBtn}>
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link to="/login" style={styles.iconLink}>
              <User size={24} />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '1rem 0',
    position: 'sticky' as 'sticky',
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#2563eb',
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: '0.5rem',
    padding: '0.5rem 1rem',
    width: '40%',
  },
  searchInput: {
    border: 'none',
    background: 'none',
    width: '100%',
    outline: 'none',
    fontSize: '0.9rem',
  },
  searchIcon: {
    color: '#64748b',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
  },
  link: {
    fontWeight: 500,
    color: '#1e293b',
  },
  iconLink: {
    color: '#1e293b',
    display: 'flex',
    alignItems: 'center',
  },
  cartIconWrapper: {
    position: 'relative' as 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  cartBadge: {
    position: 'absolute' as 'absolute',
    top: '-8px',
    right: '-8px',
    backgroundColor: '#ef4444',
    color: '#fff',
    borderRadius: '50%',
    padding: '2px 6px',
    fontSize: '0.7rem',
    fontWeight: 700,
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  userName: {
    fontWeight: 600,
    color: '#1e293b',
  },
  logoutBtn: {
    background: 'none',
    color: '#ef4444',
    display: 'flex',
    alignItems: 'center',
    padding: '0.25rem',
  }
};

export default Navbar;
