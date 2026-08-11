import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import api from '../lib/api.js';
import { PlusCircle, Search, MapPin, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const HospitalDashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // New Request Form State
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    bloodGroupRequired: '',
    location: '',
    urgencyLevel: 'normal'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const profileRes = await api.get('/hospital/profile');
      setProfile(profileRes.data);

      const reqRes = await api.get('/request/hospital');
      setRequests(reqRes.data);
    } catch (error) {
      console.error('Error fetching hospital data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    try {
      await api.post('/request', formData);
      setShowForm(false);
      setFormData({ patientName: '', bloodGroupRequired: '', location: '', urgencyLevel: 'normal' });
      fetchData(); // Refresh list
      alert('Plasma request broadcasted successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating request');
    }
  };

  if (loading) return <div className="container" style={{padding: '3rem', textAlign: 'center'}}>Loading Dashboard...</div>;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>{profile?.hospitalName}</h2>
          <p style={{ color: 'var(--text-muted)' }}>Hospital Administration Dashboard</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/find-donor" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Search size={18} /> Search Donors Database
          </Link>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <PlusCircle size={18} /> {showForm ? 'Cancel Request' : 'Broadcast Plasma Request'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--primary-color)' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Broadcast Emergency Plasma Request</h3>
          <form onSubmit={handleSubmitRequest}>
             <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Patient Name</label>
                  <input type="text" className="form-control" value={formData.patientName} onChange={(e) => setFormData({...formData, patientName: e.target.value})} required />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Required Blood Group</label>
                  <select className="form-control" value={formData.bloodGroupRequired} onChange={(e) => setFormData({...formData, bloodGroupRequired: e.target.value})} required>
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
             </div>
             <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Hospital Location / Branch</label>
                  <input type="text" className="form-control" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} placeholder={profile?.location} required />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Urgency Level</label>
                  <select className="form-control" value={formData.urgencyLevel} onChange={(e) => setFormData({...formData, urgencyLevel: e.target.value})}>
                    <option value="normal">Normal</option>
                    <option value="urgent">Urgent</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
             </div>
             <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>Broadcast Alert to Nearby Donors</button>
          </form>
        </div>
      )}

      <div className="card">
        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity color="var(--secondary-color)" /> Active Broadcasted Requests
        </h3>
        
        {requests.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No active requests broadcasted.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Blood Group</th>
                <th>Location</th>
                <th>Urgency</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req._id}>
                  <td style={{ fontWeight: '500' }}>{req.patientName}</td>
                  <td><span className="badge badge-danger" style={{ fontSize: '1rem' }}>{req.bloodGroupRequired}</span></td>
                  <td>{req.location}</td>
                  <td>
                    <span className={`badge ${req.urgencyLevel === 'critical' ? 'badge-danger' : req.urgencyLevel === 'urgent' ? 'badge-warning' : 'badge-primary'}`}>
                      {req.urgencyLevel.toUpperCase()}
                    </span>
                  </td>
                  <td>
                     <span className={`badge ${req.requestStatus === 'pending' ? 'badge-warning' : req.requestStatus === 'fulfilled' ? 'badge-success' : 'badge-primary'}`}>
                      {req.requestStatus.toUpperCase()}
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

export default HospitalDashboardPage;
