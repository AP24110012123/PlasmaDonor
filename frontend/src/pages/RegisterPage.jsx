import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import { HeartPulse, Building2 } from 'lucide-react';

const RegisterPage = () => {
  const [role, setRole] = useState('donor'); // 'donor' or 'hospital'
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    contactNumber: '',
    location: '',
    // Donor specific
    bloodGroup: '',
    // Hospital specific
    hospitalName: '',
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        contactNumber: formData.contactNumber,
        location: formData.location,
        role: role
      };

      if (role === 'donor') {
        payload.bloodGroup = formData.bloodGroup;
      } else {
        payload.hospitalName = formData.hospitalName || formData.name;
      }

      await register(payload);
      navigate(role === 'hospital' ? '/hospital-dashboard' : '/donor-dashboard');
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={styles.wrapper}>
      <div className="card" style={styles.card}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Join VitalPlasma</h2>
          <p style={{ color: 'var(--text-muted)' }}>Create your account to start saving lives.</p>
        </div>

        {/* Role Selection Tabs */}
        <div style={styles.roleTabs}>
          <button 
            type="button"
            style={{...styles.tab, ...(role === 'donor' ? styles.activeTab : {})}}
            onClick={() => setRole('donor')}
          >
            <HeartPulse size={20} /> Register as Donor
          </button>
          <button 
            type="button"
            style={{...styles.tab, ...(role === 'hospital' ? styles.activeTab : {})}}
            onClick={() => setRole('hospital')}
          >
            <Building2 size={20} /> Register as Hospital
          </button>
        </div>

        {error && <div className="badge badge-danger" style={{ display: 'block', padding: '1rem', marginBottom: '1.5rem', borderRadius: '8px' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          {role === 'hospital' && (
            <div className="form-group">
              <label>Hospital Name</label>
              <input type="text" className="form-control" name="hospitalName" onChange={handleChange} required />
            </div>
          )}

          <div className="form-group">
            <label>{role === 'donor' ? 'Full Name' : 'Admin Contact Name'}</label>
            <input type="text" className="form-control" name="name" onChange={handleChange} required />
          </div>
          
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" name="email" onChange={handleChange} required />
          </div>

          <div style={{display: 'flex', gap: '1rem'}}>
            <div className="form-group" style={{flex: 1}}>
              <label>Password</label>
              <input type="password" className="form-control" name="password" onChange={handleChange} required minLength="6" />
            </div>
            <div className="form-group" style={{flex: 1}}>
              <label>Confirm Password</label>
              <input type="password" className="form-control" name="confirmPassword" onChange={handleChange} required />
            </div>
          </div>

          <div style={{display: 'flex', gap: '1rem'}}>
            <div className="form-group" style={{flex: 1}}>
              <label>Contact Number</label>
              <input type="text" className="form-control" name="contactNumber" onChange={handleChange} required />
            </div>
            {role === 'donor' && (
              <div className="form-group" style={{flex: 1}}>
                <label>Blood Group</label>
                <select className="form-control" name="bloodGroup" onChange={handleChange} required defaultValue="">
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
            )}
          </div>

          <div className="form-group">
            <label>City / Location</label>
            <input type="text" className="form-control" name="location" onChange={handleChange} required placeholder="e.g. New York, NY" />
          </div>

          <button type="submit" className="btn btn-primary" style={{width: '100%', marginTop: '1rem', padding: '1rem'}} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        <p style={{textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)'}}>
          Already part of the network? <Link to="/login" style={{color: 'var(--primary-color)', fontWeight: '600'}}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '4rem 0',
  },
  card: {
    width: '100%',
    maxWidth: '650px',
  },
  roleTabs: {
    display: 'flex',
    marginBottom: '2rem',
    background: 'var(--bg-color)',
    borderRadius: '8px',
    padding: '0.5rem',
  },
  tab: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '1rem',
    border: 'none',
    background: 'transparent',
    fontWeight: '600',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    borderRadius: '6px',
    transition: 'all 0.3s ease',
  },
  activeTab: {
    background: 'var(--surface-color)',
    color: 'var(--accent-color)',
    boxShadow: 'var(--shadow-sm)',
  }
};

export default RegisterPage;
