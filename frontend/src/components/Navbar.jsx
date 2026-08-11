import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { HeartPulse, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'hospital') return '/hospital-dashboard';
    return '/donor-dashboard';
  };

  return (
    <nav style={styles.navbar}>
      <div className="container" style={styles.navContainer}>
        <Link to="/" style={styles.brand}>
          <HeartPulse size={28} color="var(--primary-color)" style={{ marginRight: '8px' }} />
          Vital<span style={{color: 'var(--primary-color)'}}>Plasma</span>
        </Link>
        <div style={styles.navLinks}>
          <Link to="/" style={styles.link}>Home</Link>
          
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginLeft: '1rem' }}>
              {(user.role === 'donor' || user.role === 'admin') && (
                <Link to="/request-plasma" style={styles.link}>
                  Need Plasma?
                </Link>
              )}
              <Link to={getDashboardLink()} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}>
                <UserIcon size={18} /> Dashboard
              </Link>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                <LogOut size={18} /> Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '1rem', marginLeft: '1rem' }}>
              <Link to="/login" style={styles.loginBtn}>Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>Join Network</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    background: 'var(--white)',
    boxShadow: '0 4px 20px rgba(0, 43, 91, 0.08)',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    fontSize: '1.5rem',
    fontWeight: '800',
    color: 'var(--accent-color)',
    display: 'flex',
    alignItems: 'center',
    letterSpacing: '-0.5px'
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
  },
  link: {
    fontWeight: '600',
    color: 'var(--text-main)',
    transition: 'color 0.3s ease',
  },
  loginBtn: {
    fontWeight: '600',
    color: 'var(--accent-color)',
    display: 'flex',
    alignItems: 'center',
    padding: '0.5rem 1rem',
  },
  logoutBtn: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-muted)',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'color 0.3s ease',
  }
};

export default Navbar;
