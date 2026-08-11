import { NavLink } from 'react-router-dom';
import { Users, Heart, FileText, Settings, Bell } from 'lucide-react';

const AdminSidebar = () => {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.menu}>
        <NavLink to="/admin" end style={({isActive}) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}>
          <Settings size={20} /> Dashboard
        </NavLink>
        <NavLink to="/admin/users" style={({isActive}) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}>
          <Users size={20} /> Manage Users
        </NavLink>
        <NavLink to="/admin/donors" style={({isActive}) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}>
          <Heart size={20} /> Manage Donors
        </NavLink>
        <NavLink to="/admin/requests" style={({isActive}) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}>
          <FileText size={20} /> Plasma Requests
        </NavLink>
        <NavLink to="/admin/notifications" style={({isActive}) => isActive ? {...styles.link, ...styles.activeLink} : styles.link}>
          <Bell size={20} /> User Notifications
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
    background: 'var(--accent-color)',
    color: 'var(--white)',
  }
};

export default AdminSidebar;
