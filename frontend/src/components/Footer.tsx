import React from 'react';
import { Link } from 'react-router-dom';
import { BookAIcon, XIcon , Inbox, MapPin, Phone, Mail} from 'lucide-react'; 


const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.grid}>
          {/* Brand Section */}
          <div style={styles.section}>
            <h3 style={styles.brand}>S_MART</h3>
            <p style={styles.text}>Your one-stop digital marketplace for quality assets and final year projects.</p>
            <div style={styles.socials}>
              <a href="#" style={styles.socialIcon}><BookAIcon size={20} /></a>
              <a href="#" style={styles.socialIcon}><XIcon size={20} /></a>
              <a href="#" style={styles.socialIcon}><Inbox size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={styles.section}>
            <h4 style={styles.heading}>Quick Links</h4>
            <ul style={styles.list}>
              <li><Link to="/" style={styles.link}>Home</Link></li>
              <li><Link to="/categories" style={styles.link}>Categories</Link></li>
              <li><Link to="/feedback" style={styles.link}>Feedback</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div style={styles.section}>
            <h4 style={styles.heading}>Contact Us</h4>
            <ul style={styles.list}>
              <li style={styles.contactItem}><MapPin size={18} /> Islamabad, Pakistan</li>
              <li style={styles.contactItem}><Phone size={18} /> +92 300 1234567</li>
              <li style={styles.contactItem}><Mail size={18} /> support@smart.com</li>
            </ul>
          </div>
        </div>

        <div style={styles.bottomBar}>
          <p style={styles.copyright}>
            © {new Date().getFullYear()} S_MART. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    padding: '4rem 0 2rem 0',
    marginTop: '4rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '3rem',
    marginBottom: '3rem',
  },
  section: {
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '1.25rem',
  },
  brand: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#3b82f6',
    margin: 0,
  },
  heading: {
    fontSize: '1.1rem',
    fontWeight: 600,
    margin: 0,
    color: '#fff',
  },
  text: {
    fontSize: '0.95rem',
    color: '#94a3b8',
    lineHeight: 1.6,
    margin: 0,
  },
  socials: {
    display: 'flex',
    gap: '1rem',
    marginTop: '0.5rem',
  },
  socialIcon: {
    color: '#f8fafc',
    transition: 'color 0.2s',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '0.75rem',
  },
  link: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.95rem',
    transition: 'color 0.2s',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: '#94a3b8',
    fontSize: '0.95rem',
  },
  bottomBar: {
    borderTop: '1px solid #334155',
    paddingTop: '2rem',
    textAlign: 'center' as 'center',
  },
  copyright: {
    fontSize: '0.9rem',
    color: '#64748b',
    margin: 0,
  },
};

export default Footer;
