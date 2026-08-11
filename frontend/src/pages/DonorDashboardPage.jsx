import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import api from '../lib/api.js';
import { MapPin, Droplet, Clock, CheckCircle, Phone, HeartPulse, Building2 } from 'lucide-react';

const DonorDashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [matchingRequests, setMatchingRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await api.get('/donor/profile');
        setProfile(profileRes.data);

        const requestsRes = await api.get('/request/matching');
        setMatchingRequests(requestsRes.data);
      } catch (error) {
        console.error('Error fetching donor data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleAvailability = async () => {
    try {
      const res = await api.put('/donor/profile', {
        availabilityStatus: !profile.availabilityStatus
      });
      setProfile(res.data);
    } catch (error) {
      alert('Failed to update availability');
    }
  };

  if (loading) return <div className="container" style={{padding: '3rem', textAlign: 'center'}}>Loading Dashboard...</div>;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>Welcome back, {user?.name}</h2>
          <p style={{ color: 'var(--text-muted)' }}>Manage your donor profile and view urgent alerts.</p>
        </div>
        <button 
          onClick={toggleAvailability}
          className={`btn ${profile?.availabilityStatus ? 'btn-primary' : 'btn-outline'}`}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          {profile?.availabilityStatus ? <CheckCircle size={18} /> : <Clock size={18} />}
          {profile?.availabilityStatus ? 'Currently Available' : 'Currently Unavailable'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Profile Stats */}
        <div className="card" style={{ height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Droplet color="var(--primary-color)" /> My Profile
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Blood Group</p>
              <h4 style={{ fontSize: '1.5rem', color: 'var(--primary-color)' }}>{profile?.bloodGroup}</h4>
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Location</p>
              <p style={{ fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} color="var(--secondary-color)" /> {profile?.location}
              </p>
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Contact Number</p>
              <p style={{ fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="var(--secondary-color)" /> {profile?.contactNumber}
              </p>
            </div>
          </div>
        </div>

        {/* Urgent Alerts */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>Urgent Plasma Requests (Matching You)</h3>
          {matchingRequests.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--bg-color)', borderRadius: '8px' }}>
              <HeartPulse size={48} color="var(--border-color)" style={{ marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-muted)' }}>There are currently no matching urgent requests in your area.</p>
              <p style={{ color: 'var(--text-muted)' }}>We will alert you when someone needs your help.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {matchingRequests.map(req => (
                <div key={req._id} style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ marginBottom: '0.25rem' }}>{req.patientName} <span className={`badge ${req.urgencyLevel === 'critical' ? 'badge-danger' : 'badge-warning'}`} style={{ marginLeft: '0.5rem' }}>{req.urgencyLevel}</span></h4>
                    <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <Building2 size={14} /> {req.hospitalId?.hospitalName}
                    </p>
                    <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin size={14} /> {req.location}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                     <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>{req.bloodGroupRequired}</h3>
                     <button className="btn btn-primary">Contact Hospital</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonorDashboardPage;
