import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import { Star } from 'lucide-react';

interface Feedback {
  _id: string;
  customerName: string;
  message: string;
  rating: number;
  createdAt: string;
}

const FeedbackMonitoring = () => {
  const [feedback, setFeedback] = useState<Feedback[]>([]);

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    const { data } = await API.get('/feedback');
    setFeedback(data);
  };

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Customer Feedback</h2>
      <div style={styles.grid}>
        {feedback.map(f => (
          <div key={f._id} style={styles.card}>
            <div style={styles.header}>
              <h4 style={{ margin: 0 }}>{f.customerName}</h4>
              <div style={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < f.rating ? '#fbbf24' : 'none'} 
                    color={i < f.rating ? '#fbbf24' : '#d1d5db'} 
                  />
                ))}
              </div>
            </div>
            <p style={styles.message}>"{f.message}"</p>
            <span style={styles.date}>{new Date(f.createdAt).toLocaleDateString()}</span>
          </div>
        ))}
        {feedback.length === 0 && <p>No feedback received yet.</p>}
      </div>
    </div>
  );
};

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' },
  card: { padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '0.75rem', backgroundColor: '#fff' },
  header: { display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' },
  stars: { display: 'flex', gap: '0.2rem' },
  message: { fontStyle: 'italic' as 'italic', color: '#475569', marginBottom: '1rem' },
  date: { fontSize: '0.8rem', color: '#94a3b8' }
};

export default FeedbackMonitoring;
