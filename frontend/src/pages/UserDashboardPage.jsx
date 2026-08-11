import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import api from '../lib/api.js';

const UserDashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await api.get('/request/myrequests');
        setRequests(res.data);
      } catch (error) {
        console.error('Error fetching requests:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Welcome, {user?.name}</h2>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3>Your Quick Stats</h3>
        <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
          <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px', flex: 1 }}>
            <p style={{ color: 'var(--text-muted)' }}>Blood Group</p>
            <h4 style={{ fontSize: '1.5rem', color: 'var(--primary-color)' }}>{user?.bloodGroup}</h4>
          </div>
          <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px', flex: 1 }}>
            <p style={{ color: 'var(--text-muted)' }}>City</p>
            <h4 style={{ fontSize: '1.5rem' }}>{user?.city}</h4>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Your Plasma Requests</h3>
        {loading ? (
          <p>Loading requests...</p>
        ) : requests.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>You haven't made any plasma requests yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Hospital</th>
                <th>Required Group</th>
                <th>Urgency</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req._id}>
                  <td>{req.patientName}</td>
                  <td>{req.hospitalName}</td>
                  <td><span className="badge badge-danger">{req.bloodGroupRequired}</span></td>
                  <td>
                    <span className={`badge ${req.urgencyLevel === 'critical' ? 'badge-danger' : req.urgencyLevel === 'urgent' ? 'badge-warning' : 'badge-success'}`}>
                      {req.urgencyLevel}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${req.status === 'approved' ? 'badge-success' : req.status === 'pending' ? 'badge-warning' : 'badge-danger'}`}>
                      {req.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UserDashboardPage;
