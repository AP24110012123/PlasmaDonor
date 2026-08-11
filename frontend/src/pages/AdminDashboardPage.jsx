import { useState, useEffect } from 'react';
import api from '../lib/api.js';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({
    users: 0,
    donors: 0,
    hospitals: 0,
    requests: 0,
    pendingRequests: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const usersRes = await api.get('/admin/users');
        const donorsRes = await api.get('/admin/donors');
        const hospitalsRes = await api.get('/admin/hospitals');
        const requestsRes = await api.get('/admin/requests');
        
        setStats({
          users: usersRes.data.length,
          donors: donorsRes.data.length,
          hospitals: hospitalsRes.data.length,
          requests: requestsRes.data.length,
          pendingRequests: requestsRes.data.filter(r => r.requestStatus === 'pending').length
        });
      } catch (error) {
        console.error('Error fetching admin stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Admin Dashboard</h2>
      
      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div className="card" style={{ borderLeft: '4px solid var(--text-main)' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Total Users</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>{stats.users}</p>
          </div>
          
          <div className="card" style={{ borderLeft: '4px solid var(--success)' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Active Donors</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>{stats.donors}</p>
          </div>

          <div className="card" style={{ borderLeft: '4px solid var(--secondary-color)' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Registered Hospitals</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>{stats.hospitals}</p>
          </div>
          
          <div className="card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Total Requests</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>{stats.requests}</p>
          </div>
          
          <div className="card" style={{ borderLeft: '4px solid var(--warning)' }}>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Pending Requests</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>{stats.pendingRequests}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
