import PropTypes from 'prop-types';
import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/Layout.js';
import ProtectedRoute from './components/ProtectedRoute.js';
import { AuthProvider } from './contexts/AuthContext.js';


// Loading component for lazy-loaded pages
const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500" />
  </div>
);

// Lazy load pages for better performance
const LoginPage = lazy(() => import('./pages/LoginPage.js'));
const DashboardPage = lazy(() => import('./pages/admin/DashboardPage.js'));
const RoutersPage = lazy(() => import('./pages/admin/RoutersPage.js'));
const PackagesPage = lazy(() => import('./pages/admin/PackagesPage.js'));
const VouchersPage = lazy(() => import('./pages/admin/VouchersPage.js'));
const SessionsPage = lazy(() => import('./pages/admin/SessionsPage.js'));
const PaymentsPage = lazy(() => import('./pages/admin/PaymentsPage.js'));

// Customer Portal Pages
const WifiLoginPage = lazy(() => import('./pages/wifi/WifiLoginPage.js'));
const PackageSelectionPage = lazy(() => import('./pages/wifi/PackageSelectionPage.js'));
const PaymentPage = lazy(() => import('./pages/wifi/PaymentPage.js'));
const SessionPage = lazy(() => import('./pages/wifi/SessionPage.js'));

// Error Boundary for individual routes
class RouteErrorBoundary extends React.Component {
  static getDerivedStateFromError(_error) {
    return { hasError: true };
  }

  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Route Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-screen p-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">
              Page Error
            </h1>
            <p className="text-gray-600 mb-6">
              There was an error loading this page. Please try again.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

RouteErrorBoundary.propTypes = {
  children: PropTypes.node // ✅ Replace this
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            {/* Public Routes */}
            <Route 
              path="/login" 
              element={
                <RouteErrorBoundary>
                  <LoginPage />
                </RouteErrorBoundary>
              } 
            />
            <Route 
              path="/wifi" 
              element={
                <RouteErrorBoundary>
                  <WifiLoginPage />
                </RouteErrorBoundary>
              } 
            />
            <Route 
              path="/wifi/packages" 
              element={
                <RouteErrorBoundary>
                  <PackageSelectionPage />
                </RouteErrorBoundary>
              } 
            />
            <Route 
              path="/wifi/payment" 
              element={
                <RouteErrorBoundary>
                  <PaymentPage />
                </RouteErrorBoundary>
              } 
            />
            <Route 
              path="/wifi/session" 
              element={
                <RouteErrorBoundary>
                  <SessionPage />
                </RouteErrorBoundary>
              } 
            />

            {/* Protected Admin Routes */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
                  <RouteErrorBoundary>
                    <Layout>
                      <DashboardPage />
                    </Layout>
                  </RouteErrorBoundary>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/routers" 
              element={
                <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
                  <RouteErrorBoundary>
                    <Layout>
                      <RoutersPage />
                    </Layout>
                  </RouteErrorBoundary>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/packages" 
              element={
                <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
                  <RouteErrorBoundary>
                    <Layout>
                      <PackagesPage />
                    </Layout>
                  </RouteErrorBoundary>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/vouchers" 
              element={
                <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
                  <RouteErrorBoundary>
                    <Layout>
                      <VouchersPage />
                    </Layout>
                  </RouteErrorBoundary>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/sessions" 
              element={
                <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
                  <RouteErrorBoundary>
                    <Layout>
                      <SessionsPage />
                    </Layout>
                  </RouteErrorBoundary>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/payments" 
              element={
                <ProtectedRoute requiredRoles={['superadmin', 'staff']}>
                  <RouteErrorBoundary>
                    <Layout>
                      <PaymentsPage />
                    </Layout>
                  </RouteErrorBoundary>
                </ProtectedRoute>
              } 
            />

            {/* Health check endpoint */}
            <Route 
              path="/health" 
              element={
                <div className="flex items-center justify-center h-screen">
                  <div className="text-center">
                    <h1 className="text-2xl font-bold text-green-600 mb-2">Healthy</h1>
                    <p className="text-gray-600">Fiberix WiFi Management System</p>
                  </div>
                </div>
              } 
            />

            {/* Default redirects */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Suspense>
      </Router>
    </AuthProvider>
  );
}

export default App; 