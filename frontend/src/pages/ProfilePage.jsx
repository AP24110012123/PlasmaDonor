import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import api from '../lib/api.js';

const ProfilePage = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState({});
  const [isDonor, setIsDonor] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/user/profile');
        setProfile(res.data);
      } catch (error) {
        console.error('Error fetching profile', error);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await api.put('/user/profile', {
        name: profile.name,
        phone: profile.phone,
        city: profile.city,
        availability: profile.availability
      });
      setMessage({ text: 'Profile updated successfully', type: 'success' });
    } catch (error) {
      setMessage({ text: error.response?.data?.message || 'Error updating profile', type: 'error' });
    }
  };

  const handleRegisterDonor = async (e) => {
    e.preventDefault();
    try {
      await api.post('/donor/register', {
        bloodGroup: user.bloodGroup,
      });
      setIsDonor(true);
      setMessage({ text: 'Successfully registered as a donor!', type: 'success' });
    } catch (error) {
      setMessage({ text: error.response?.data?.message || 'Error registering as donor', type: 'error' });
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Profile Settings</h2>
      
      {message.text && (
        <div style={{ 
          padding: '1rem', 
          marginBottom: '1rem', 
          borderRadius: '8px', 
          background: message.type === 'success' ? '#e6f4ea' : '#fce8e6',
          color: message.type === 'success' ? 'var(--success)' : 'var(--danger)'
        }}>
          {message.text}
        </div>
      )}

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: '1 1 400px' }}>
          <h3 style={{ marginBottom: '1rem' }}>Personal Information</h3>
          <form onSubmit={handleUpdateProfile}>
            <div className="form-group">
              <label>Name</label>
              <input 
                type="text" 
                className="form-control" 
                value={profile.name || ''} 
                onChange={(e) => setProfile({...profile, name: e.target.value})} 
              />
            </div>
            <div className="form-group">
              <label>Email (Read Only)</label>
              <input type="email" className="form-control" value={profile.email || ''} disabled />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input 
                type="text" 
                className="form-control" 
                value={profile.phone || ''} 
                onChange={(e) => setProfile({...profile, phone: e.target.value})} 
              />
            </div>
            <div className="form-group">
              <label>City</label>
              <input 
                type="text" 
                className="form-control" 
                value={profile.city || ''} 
                onChange={(e) => setProfile({...profile, city: e.target.value})} 
              />
            </div>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input 
                  type="checkbox" 
                  checked={profile.availability || false} 
                  onChange={(e) => setProfile({...profile, availability: e.target.checked})} 
                />
                Available to Donate
              </label>
            </div>
            <button type="submit" className="btn btn-primary">Save Changes</button>
          </form>
        </div>

        <div className="card" style={{ flex: '1 1 300px' }}>
          <h3 style={{ marginBottom: '1rem' }}>Donor Status</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
            Registering as a donor makes your profile visible to people searching for plasma in your city.
          </p>
          {isDonor ? (
            <div style={{ padding: '1rem', background: '#e6f4ea', borderRadius: '8px', color: 'var(--success)', textAlign: 'center' }}>
              <strong>You are registered as a donor!</strong>
            </div>
          ) : (
            <button onClick={handleRegisterDonor} className="btn btn-primary" style={{ width: '100%' }}>
              Register as Donor Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
