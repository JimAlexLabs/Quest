import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.js';
import ProtectedRoute from './components/ProtectedRoute.js';
import Layout from './components/Layout.js';

// Admin Pages
import LoginPage from './pages/LoginPage.js';
import DashboardPage from './pages/admin/DashboardPage.js';
import RoutersPage from './pages/admin/RoutersPage.js';
import PackagesPage from './pages/admin/PackagesPage.js';
import VouchersPage from './pages/admin/VouchersPage.js';
import SessionsPage from './pages/admin/SessionsPage.js';
import PaymentsPage from './pages/admin/PaymentsPage.js';

// Customer Portal Pages
import WifiLoginPage from './pages/wifi/WifiLoginPage.js';
import PackageSelectionPage from './pages/wifi/PackageSelectionPage.js';
import PaymentPage from './pages/wifi/PaymentPage.js';
import SessionPage from './pages/wifi/SessionPage.js';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/wifi" element={<WifiLoginPage />} />
          <Route path="/wifi/packages" element={<PackageSelectionPage />} />
          <Route path="/wifi/payment" element={<PaymentPage />} />
          <Route path="/wifi/session" element={<SessionPage />} />

          {/* Protected Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
              <Layout>
                <DashboardPage />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/routers" element={
            <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
              <Layout>
                <RoutersPage />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/packages" element={
            <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
              <Layout>
                <PackagesPage />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/vouchers" element={
            <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
              <Layout>
                <VouchersPage />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/sessions" element={
            <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
              <Layout>
                <SessionsPage />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/payments" element={
            <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
              <Layout>
                <PaymentsPage />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Default redirect */}
          <Route path="*" element={<LoginPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App; 