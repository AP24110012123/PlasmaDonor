import { NavLink } from 'react-router-dom';
import { User, Activity, Edit3 } from 'lucide-react';

const UserSidebar = () => {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.menu}>
        <NavLink to="/dashboard" style={({isActive}) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}>
          <Activity size={20} /> Dashboard
        </NavLink>
        <NavLink to="/profile" style={({isActive}) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}>
          <User size={20} /> Profile & Donor Status
        </NavLink>
        <NavLink to="/request-plasma" style={({isActive}) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}>
          <Edit3 size={20} /> Request Plasma
        </NavLink>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: '250px',
    background: 'var(--white)',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    height: 'fit-content',
  },
  menu: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    color: 'var(--text-main)',
    fontWeight: '500',
    transition: 'all 0.3s ease',
  },
  activeLink: {
    background: 'var(--primary-color)',
    color: 'var(--white)',
  }
};

export default UserSidebar;
