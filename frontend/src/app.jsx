import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import DonorRoute from './components/DonorRoute.jsx';
import HospitalRoute from './components/HospitalRoute.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';

// Pages
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';

import DonorDashboardPage from './pages/DonorDashboardPage.jsx';
import HospitalDashboardPage from './pages/HospitalDashboardPage.jsx';
import FindDonorPage from './pages/FindDonorPage.jsx';

import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import AdminUsersPage from './pages/AdminUsersPage.jsx';
import AdminDonorsPage from './pages/AdminDonorsPage.jsx';
import AdminRequestsPage from './pages/AdminRequestsPage.jsx';
import AdminNotificationsPage from './pages/AdminNotificationsPage.jsx';
import RequestPlasmaPage from './pages/RequestPlasmaPage.jsx';

// Utility for generic dashboard redirect
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext.jsx';

const DashboardRedirect = () => {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/login" />;
  if (user.role === 'admin') return <Navigate to="/admin" />;
  if (user.role === 'hospital') return <Navigate to="/hospital-dashboard" />;
  return <Navigate to="/donor-dashboard" />;
};

const NotFound = () => (
  <div style={{ textAlign: 'center', padding: '5rem 0' }}>
    <h2 style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>404</h2>
    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Page Not Found</p>
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* Public Routes */}
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />

            {/* Generic Protected Route */}
            <Route path="dashboard" element={<DashboardRedirect />} />
            <Route path="request-plasma" element={<ProtectedRoute />}>
               <Route index element={<RequestPlasmaPage />} />
            </Route>

            {/* Donor Routes */}
            <Route path="donor-dashboard" element={<DonorRoute />}>
               <Route index element={<DonorDashboardPage />} />
            </Route>

            {/* Hospital Routes */}
            <Route path="hospital-dashboard" element={<HospitalRoute />}>
               <Route index element={<HospitalDashboardPage />} />
            </Route>
            <Route path="find-donor" element={<HospitalRoute />}>
               <Route index element={<FindDonorPage />} />
            </Route>

            {/* Admin Routes */}
            <Route path="admin" element={<AdminRoute />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="donors" element={<AdminDonorsPage />} />
              <Route path="requests" element={<AdminRequestsPage />} />
              <Route path="notifications" element={<AdminNotificationsPage />} />
            </Route>
            
            {/* Catch-all 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
