import { useState, useEffect } from 'react';
import api from '../lib/api.js';

const AdminRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get('/admin/requests');
      setRequests(res.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (requestId, newStatus) => {
    try {
      await api.put(`/admin/requests/${requestId}`, { status: newStatus });
      fetchRequests();
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating status');
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Manage Plasma Requests</h2>
      
      <div className="card" style={{ overflowX: 'auto' }}>
        {loading ? (
          <p>Loading requests...</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Hospital & City</th>
                <th>Required Type</th>
                <th>Urgency</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req._id}>
                  <td>
                    <strong>{req.patientName}</strong><br/>
                  </td>
                  <td>
                    {req.hospitalId?.hospitalName}<br/>
                    <small>{req.location}</small>
                  </td>
                  <td><span className="badge badge-danger">{req.bloodGroupRequired}</span></td>
                  <td>
                    <span className={`badge ${req.urgencyLevel === 'critical' ? 'badge-danger' : req.urgencyLevel === 'urgent' ? 'badge-warning' : 'badge-success'}`}>
                      {req.urgencyLevel}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${req.requestStatus === 'fulfilled' ? 'badge-success' : 'badge-warning'}`}>
                      {req.requestStatus}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn btn-outline"
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                      onClick={() => alert(`Hospital Contact: ${req.hospitalId?.contactDetails}`)}
                    >
                      View Contact
                    </button>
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

export default AdminRequestsPage;
