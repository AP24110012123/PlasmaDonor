import { useState, useEffect } from 'react';
import api from '../lib/api.js';

const FindDonorPage = () => {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    bloodGroup: '',
    location: ''
  });

  const fetchDonors = async () => {
    setLoading(true);
    try {
      let query = '';
      if (filters.bloodGroup) query += `bloodGroup=${encodeURIComponent(filters.bloodGroup)}&`;
      if (filters.location) query += `location=${encodeURIComponent(filters.location)}`;
      
      const res = await api.get(`/donor/search?${query}`);
      setDonors(res.data);
    } catch (error) {
      console.error('Error fetching donors:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h2 style={{ marginBottom: '2rem', color: 'var(--accent-color)' }}>Find Plasma Donors</h2>
      
      <div className="card" style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 200px' }}>
          <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '500'}}>Blood Group</label>
          <select className="form-control" name="bloodGroup" value={filters.bloodGroup} onChange={handleFilterChange}>
            <option value="">All Blood Groups</option>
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
        <div style={{ flex: '1 1 200px' }}>
          <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '500'}}>Location</label>
          <input 
            type="text" 
            className="form-control" 
            name="location" 
            placeholder="E.g. New York"
            value={filters.location}
            onChange={handleFilterChange} 
          />
        </div>
      </div>

      {loading ? (
        <p style={{textAlign: 'center'}}>Loading donors...</p>
      ) : donors.length === 0 ? (
        <div className="card" style={{textAlign: 'center', padding: '3rem'}}>
          <p style={{color: 'var(--text-muted)'}}>No active donors found matching your criteria.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {donors.map(donor => (
            <div key={donor._id} className="card">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                <h3 style={{fontSize: '1.2rem', color: 'var(--text-main)'}}>{donor.userId?.name}</h3>
                <span className="badge badge-danger" style={{fontSize: '1rem'}}>{donor.bloodGroup}</span>
              </div>
              <p style={{marginBottom: '0.5rem'}}><strong>Location:</strong> {donor.location}</p>
              <p style={{marginBottom: '1rem'}}><strong>Phone:</strong> {donor.contactNumber}</p>
              <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Available to donate</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
  }
};

export default FindDonorPage;
