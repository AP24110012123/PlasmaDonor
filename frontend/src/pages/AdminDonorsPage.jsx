import { useState, useEffect } from 'react';
import api from '../lib/api.js';

const AdminDonorsPage = () => {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {
    try {
      const res = await api.get('/admin/donors');
      setDonors(res.data);
    } catch (error) {
      console.error('Error fetching donors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (donorId) => {
    if (window.confirm('Are you sure you want to remove this donor profile?')) {
      try {
        await api.delete(`/admin/donors/${donorId}`);
        fetchDonors();
      } catch (error) {
        alert(error.response?.data?.message || 'Error deleting donor');
      }
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Manage Donors</h2>
      
      <div className="card" style={{ overflowX: 'auto' }}>
        {loading ? (
          <p>Loading donors...</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Donor Name</th>
                <th>Blood Group</th>
                <th>City</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {donors.map(donor => (
                <tr key={donor._id}>
                  <td>{donor.userId?.name}</td>
                  <td><span className="badge badge-danger">{donor.bloodGroup}</span></td>
                  <td>{donor.location}</td>
                  <td>{donor.contactNumber}</td>
                  <td>
                    <span className="badge badge-success">Active</span>
                  </td>
                  <td>
                    <button 
                      onClick={() => handleDelete(donor._id)} 
                      className="btn btn-primary"
                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                    >
                      Delete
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

export default AdminDonorsPage;
