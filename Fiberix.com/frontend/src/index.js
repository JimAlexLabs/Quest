import PropTypes from 'prop-types';             
import React from 'react';                      
import { createRoot } from 'react-dom/client';

import './index.css';
import App from './App';


// Error Boundary Component for Production
class ErrorBoundary extends React.Component {
  static getDerivedStateFromError(_error) {
    return { hasError: true };
  }

  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    
    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error caught by boundary:', error, errorInfo);
    }
    
    // In production, you might want to send this to an error reporting service
    // Example: Sentry.captureException(error, { extra: errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          padding: '20px',
          textAlign: 'center',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
        }}>
          <h1 style={{ color: '#dc2626', marginBottom: '16px' }}>
            Something went wrong
          </h1>
          <p style={{ color: '#6b7280', marginBottom: '24px', maxWidth: '400px' }}>
            We&apos;re sorry, but something unexpected happened. Please try refreshing the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            Refresh Page
          </button>
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <details style={{ marginTop: '20px', textAlign: 'left', maxWidth: '600px' }}>
              <summary style={{ cursor: 'pointer', color: '#374151' }}>
                Error Details (Development Only)
              </summary>
              <pre style={{
                backgroundColor: '#f3f4f6',
                padding: '16px',
                borderRadius: '6px',
                overflow: 'auto',
                fontSize: '12px',
                color: '#dc2626'
              }}>
                {this.state.error && this.state.error.toString()}
                {this.state.errorInfo && this.state.errorInfo.componentStack}
              </pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node 
};

// Performance monitoring for production
const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

// Performance callback function
const sendToAnalytics = ({ name, delta, id }) => {
  // In production, you might want to send this to Google Analytics or another analytics service
  if (process.env.NODE_ENV === 'production') {
    // Example: gtag('event', name, { value: delta, event_label: id });
    console.log('Web Vitals:', { name, delta, id });
  }
};

// Main application render
const container = document.getElementById('root');
const root = createRoot(container);

// Remove loading spinner
const loadingSpinner = document.querySelector('.loading-spinner');
if (loadingSpinner) {
  loadingSpinner.remove();
}

root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);

// Report web vitals in production
if (process.env.NODE_ENV === 'production') {
  reportWebVitals(sendToAnalytics);
}

// Service Worker for PWA (if available)
if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration);
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Global error handler for unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
  if (process.env.NODE_ENV === 'development') {
    console.error('Unhandled promise rejection:', event.reason);
  }
  // In production, you might want to send this to an error reporting service
  event.preventDefault();
});

// Global error handler for uncaught errors
window.addEventListener('error', (event) => {
  if (process.env.NODE_ENV === 'development') {
    console.error('Uncaught error:', event.error);
  }
  // In production, you might want to send this to an error reporting service
}); 