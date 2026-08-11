import { useState, useEffect } from 'react';
import api from '../lib/api.js';
import { useNavigate } from 'react-router-dom';

const RequestPlasmaPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    patientName: '',
    bloodGroup: '',
    unitsRequired: 1,
    hospitalName: '',
    hospitalLocation: '',
    urgency: 'normal',
    contactNumber: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [myRequests, setMyRequests] = useState([]);

  useEffect(() => {
    fetchMyRequests();
  }, []);

  const fetchMyRequests = async () => {
    try {
      const res = await api.get('/notifications/user');
      setMyRequests(res.data);
    } catch (error) {
      console.error('Failed to fetch requests', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    try {
      await api.post('/notifications/request-plasma', formData);
      setSuccess(true);
      setFormData({
        patientName: '',
        bloodGroup: '',
        unitsRequired: 1,
        hospitalName: '',
        hospitalLocation: '',
        urgency: 'normal',
        contactNumber: '',
        message: ''
      });
      fetchMyRequests();
      
      // Navigate after 3 seconds
      setTimeout(() => navigate('/dashboard'), 3000);
    } catch (error) {
      alert(error.response?.data?.message || 'Error submitting request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)' }}>Request Blood Plasma</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Request Form */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>Submit New Request</h3>
          {success && (
            <div className="badge badge-success" style={{ display: 'block', padding: '1rem', marginBottom: '1.5rem', borderRadius: '8px' }}>
              Request submitted successfully! Redirecting to dashboard...
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Patient Name</label>
              <input type="text" className="form-control" name="patientName" value={formData.patientName} onChange={handleChange} required />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Blood Group Required</label>
                <select className="form-control" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required>
                  <option value="" disabled>Select</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Units Required</label>
                <input type="number" className="form-control" name="unitsRequired" min="1" value={formData.unitsRequired} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Hospital Name</label>
              <input type="text" className="form-control" name="hospitalName" value={formData.hospitalName} onChange={handleChange} required />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Hospital Location (City)</label>
                <input type="text" className="form-control" name="hospitalLocation" value={formData.hospitalLocation} onChange={handleChange} required />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Urgency</label>
                <select className="form-control" name="urgency" value={formData.urgency} onChange={handleChange} required>
                  <option value="normal">Normal</option>
                  <option value="urgent">Urgent</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Contact Number</label>
              <input type="text" className="form-control" name="contactNumber" value={formData.contactNumber} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Message / Additional Details (Optional)</label>
              <textarea className="form-control" name="message" value={formData.message} onChange={handleChange} rows="3"></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Plasma Request'}
            </button>
          </form>
        </div>

        {/* Tracking Sidebar */}
        <div>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>My Previous Requests</h3>
          {myRequests.length === 0 ? (
            <p>You have not made any plasma requests yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {myRequests.map(req => (
                <div key={req._id} className="card" style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: 0 }}>{req.patientName}</h4>
                    <span className={`badge ${
                      req.status === 'approved' ? 'badge-success' : 
                      req.status === 'rejected' ? 'badge-danger' : 'badge-warning'
                    }`}>
                      {req.status.toUpperCase()}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{req.hospitalName} ({req.hospitalLocation})</p>
                  <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}><strong>Blood Group:</strong> <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>{req.bloodGroup}</span> ({req.unitsRequired} Units)</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                    Submitted on: {new Date(req.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestPlasmaPage;
