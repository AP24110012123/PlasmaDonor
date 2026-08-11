import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import AdminSidebar from './AdminSidebar.jsx';

const Layout = () => {
  const location = useLocation();
  const path = location.pathname;

  const isAdminRoute = path.startsWith('/admin');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      
      {isAdminRoute ? (
        <div className="container" style={{ display: 'flex', flex: 1, padding: '2rem 20px', gap: '2rem' }}>
          <AdminSidebar />
          <div style={{ flex: 1, overflowX: 'hidden' }}>
            <Outlet />
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, paddingBottom: '3rem' }}>
          <Outlet />
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Layout;
