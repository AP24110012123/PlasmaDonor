import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div style={{ padding: '0', flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContent}>
          <h1 style={styles.title}>Give the Gift of Life. <br/>Donate Plasma.</h1>
          <p style={styles.subtitle}>
            Your plasma donation can save lives. Join our community of heroes today and make a real difference for patients in need.
          </p>
          <div style={styles.ctaGroup}>
            <Link to="/register" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              Become a Donor
            </Link>
            <Link to="/find-donor" className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '1rem 2rem', background: 'white' }}>
              Find Plasma
            </Link>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section style={styles.infoSection} className="container">
        <h2 style={{textAlign: 'center', marginBottom: '3rem'}}>Why Donate Plasma?</h2>
        <div style={styles.grid}>
          <div className="card" style={{textAlign: 'center'}}>
            <div style={styles.iconWrapper}>❤️</div>
            <h3>Save Lives</h3>
            <p style={{color: 'var(--text-muted)', marginTop: '1rem'}}>Plasma is used to create life-saving therapies for patients with rare and chronic diseases.</p>
          </div>
          <div className="card" style={{textAlign: 'center'}}>
            <div style={styles.iconWrapper}>🛡️</div>
            <h3>Safe & Easy</h3>
            <p style={{color: 'var(--text-muted)', marginTop: '1rem'}}>The donation process is highly regulated, safe, and takes just a little bit of your time.</p>
          </div>
          <div className="card" style={{textAlign: 'center'}}>
            <div style={styles.iconWrapper}>🤝</div>
            <h3>Community</h3>
            <p style={{color: 'var(--text-muted)', marginTop: '1rem'}}>Join thousands of others in your city who are actively helping those in critical need.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #fce8e6 0%, #fef7e0 100%)',
    padding: '6rem 0',
    textAlign: 'center',
    flex: 1,
    display: 'flex',
    alignItems: 'center',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  title: {
    fontSize: '3.5rem',
    color: 'var(--accent-color)',
    lineHeight: '1.2',
    marginBottom: '1.5rem',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: 'var(--text-muted)',
    marginBottom: '2.5rem',
    maxWidth: '600px',
    margin: '0 auto 2.5rem auto',
  },
  ctaGroup: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
  },
  infoSection: {
    padding: '5rem 20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  iconWrapper: {
    fontSize: '3rem',
    marginBottom: '1rem',
  }
};

export default HomePage;
