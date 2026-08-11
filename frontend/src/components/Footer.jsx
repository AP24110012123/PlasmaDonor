const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.content}>
          <h3 style={styles.brand}>Plasma<span style={{color: 'var(--primary-color)'}}>Save</span></h3>
          <p style={styles.text}>Connecting plasma donors with patients in need. Every drop counts.</p>
        </div>
        <div style={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} PlasmaSave. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: 'var(--accent-color)',
    color: 'var(--white)',
    padding: '3rem 0 1rem 0',
    marginTop: 'auto',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
  },
  content: {
    marginBottom: '2rem',
    textAlign: 'center',
  },
  brand: {
    fontSize: '1.5rem',
    color: 'var(--white)',
    marginBottom: '1rem',
  },
  text: {
    color: '#cbd5e1',
    maxWidth: '400px',
    margin: '0 auto',
  },
  bottom: {
    borderTop: '1px solid rgba(255,255,255,0.1)',
    paddingTop: '1rem',
    textAlign: 'center',
    fontSize: '0.9rem',
    color: '#94a3b8',
  }
};

export default Footer;
