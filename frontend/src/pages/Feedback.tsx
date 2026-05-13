import React, { useState } from 'react';
import API from '../services/api';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FeedbackPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/feedback', { customerName: name, email, message, rating });
      setSuccess(true);
      setTimeout(() => navigate('/'), 3000);
    } catch (error) {
      console.error('Error submitting feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={styles.successContainer}>
        <h2>Thank you for your feedback!</h2>
        <p>Your message helps us improve our services. Redirecting to home...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h1 style={styles.title}>Your Feedback</h1>
        <p style={styles.subTitle}>We value your opinion. Tell us how we're doing!</p>

        <div style={styles.inputGroup}>
          <label>Name</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label>Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label>Rating</label>
          <div style={styles.stars}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star} 
                size={32} 
                onClick={() => setRating(star)}
                fill={star <= rating ? '#fbbf24' : 'none'} 
                color={star <= rating ? '#fbbf24' : '#d1d5db'}
                style={{ cursor: 'pointer' }}
              />
            ))}
          </div>
        </div>

        <div style={styles.inputGroup}>
          <label>Message</label>
          <textarea 
            value={message} 
            onChange={(e) => setMessage(e.target.value)} 
            required 
            style={{ ...styles.input, height: '120px' }}
          />
        </div>

        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: { display: 'flex', justifyContent: 'center', padding: '3rem 0' },
  form: { backgroundColor: '#fff', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0', width: '100%', maxWidth: '500px' },
  title: { marginBottom: '0.5rem', textAlign: 'center' as 'center' },
  subTitle: { color: '#64748b', textAlign: 'center' as 'center', marginBottom: '2rem' },
  inputGroup: { marginBottom: '1.5rem', display: 'flex', flexDirection: 'column' as 'column', gap: '0.5rem' },
  input: { padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', outline: 'none' },
  stars: { display: 'flex', gap: '0.5rem', justifyContent: 'center' as 'center' },
  submitBtn: { width: '100%', padding: '1rem', backgroundColor: '#2563eb', color: '#fff', borderRadius: '0.5rem', fontWeight: 600 },
  successContainer: { textAlign: 'center' as 'center', padding: '5rem 2rem' }
};

export default FeedbackPage;
