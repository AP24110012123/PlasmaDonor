import { useState, useEffect } from 'react';
import api from '../lib/api.js';
import { Bell } from 'lucide-react';

const AdminNotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/admin/notifications');
      setNotifications(res.data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/admin/notifications/${id}`, { status });
      fetchNotifications();
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this notification?')) {
      try {
        await api.delete(`/admin/notifications/${id}`);
        fetchNotifications();
      } catch (error) {
        alert(error.response?.data?.message || 'Error deleting notification');
      }
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Bell color="var(--primary-color)" /> Manage Plasma Requests
      </h2>
      
      <div className="card" style={{ overflowX: 'auto' }}>
        {loading ? (
          <p>Loading notifications...</p>
        ) : notifications.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No plasma requests found.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Blood/Units</th>
                <th>Target Hospital</th>
                <th>Urgency</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {notifications.map(note => (
                <tr key={note._id}>
                  <td>
                    <div style={{ fontWeight: '600' }}>{note.patientName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{note.contactNumber}</div>
                  </td>
                  <td>
                    <span className="badge badge-danger">{note.bloodGroup}</span>
                    <div style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}>{note.unitsRequired} Units</div>
                  </td>
                  <td>
                    <div>{note.hospitalName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{note.hospitalLocation}</div>
                  </td>
                  <td>
                    <span className={`badge ${note.urgency === 'critical' ? 'badge-danger' : note.urgency === 'urgent' ? 'badge-warning' : 'badge-primary'}`}>
                      {note.urgency.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${note.status === 'approved' ? 'badge-success' : note.status === 'rejected' ? 'badge-danger' : 'badge-warning'}`}>
                      {note.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {note.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => handleStatusChange(note._id, 'approved')} 
                            className="btn btn-primary"
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', background: 'var(--success)' }}
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleStatusChange(note._id, 'rejected')} 
                            className="btn btn-primary"
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', background: 'var(--danger)' }}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button 
                        onClick={() => handleDelete(note._id)} 
                        className="btn btn-outline"
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', borderColor: 'var(--danger)', color: 'var(--danger)' }}
                      >
                        Delete
                      </button>
                    </div>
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

export default AdminNotificationsPage;
