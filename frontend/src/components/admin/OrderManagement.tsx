import React, { useState, useEffect } from 'react';
import API from '../../services/api';

interface Order {
  _id: string;
  customer: { name: string, email: string };
  totalPrice: number;
  status: string;
  createdAt: string;
}

const OrderManagement = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const { data } = await API.get('/orders');
    setOrders(data);
  };

  const updateStatus = async (id: string, status: string) => {
    await API.put(`/orders/${id}/status`, { status });
    fetchOrders();
  };

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Manage Orders</h2>
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o._id} style={styles.row}>
                <td>{o._id.substring(0, 8)}...</td>
                <td>{o.customer.name}</td>
                <td>Rs. {o.totalPrice}</td>
                <td>
                  <span style={{ 
                    ...styles.badge, 
                    backgroundColor: o.status === 'delivered' ? '#dcfce7' : '#fef9c3',
                    color: o.status === 'delivered' ? '#166534' : '#854d0e'
                  }}>
                    {o.status}
                  </span>
                </td>
                <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                <td>
                  <select 
                    onChange={(e) => updateStatus(o._id, e.target.value)} 
                    value={o.status}
                    style={styles.select}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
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
  tableContainer: { overflowX: 'auto' as 'auto' },
  table: { width: '100%', borderCollapse: 'collapse' as 'collapse' },
  headerRow: { borderBottom: '2px solid #e2e8f0', textAlign: 'left' as 'left', color: '#64748b' },
  row: { borderBottom: '1px solid #e2e8f0' },
  badge: { padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.8rem', fontWeight: 600 },
  select: { padding: '0.4rem', borderRadius: '0.4rem', border: '1px solid #e2e8f0' }
};

export default OrderManagement;
