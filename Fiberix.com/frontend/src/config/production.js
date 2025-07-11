// Production Configuration for Fiberix Frontend

const productionConfig = {
  // API Configuration
  api: {
    baseURL: process.env.REACT_APP_API_URL || 'https://api.fiberix.com/api',
    timeout: parseInt(process.env.REACT_APP_API_TIMEOUT) || 15000,
    retryAttempts: 3,
    retryDelay: 1000,
  },

  // Authentication
  auth: {
    tokenKey: process.env.REACT_APP_AUTH_TOKEN_KEY || 'fiberix_auth_token',
    refreshTokenKey: process.env.REACT_APP_REFRESH_TOKEN_KEY || 'fiberix_refresh_token',
    tokenExpiryBuffer: 5 * 60 * 1000, // 5 minutes
  },

  // Application
  app: {
    name: process.env.REACT_APP_NAME || 'Fiberix WiFi',
    version: process.env.REACT_APP_VERSION || '1.0.0',
    environment: process.env.REACT_APP_ENVIRONMENT || 'production',
  },

  // Features
  features: {
    pwa: process.env.REACT_APP_ENABLE_PWA === 'true',
    analytics: process.env.REACT_APP_ENABLE_ANALYTICS === 'true',
    errorReporting: process.env.REACT_APP_ENABLE_ERROR_REPORTING === 'true',
  },

  // External Services
  services: {
    stripe: {
      publicKey: process.env.REACT_APP_STRIPE_PUBLIC_KEY || '',
    },
    paypal: {
      clientId: process.env.REACT_APP_PAYPAL_CLIENT_ID || '',
    },
  },

  // Security
  security: {
    enableHttpsOnly: process.env.REACT_APP_ENABLE_HTTPS_ONLY !== 'false',
    enableSecureCookies: process.env.REACT_APP_ENABLE_SECURE_COOKIES !== 'false',
  },

  // Performance
  performance: {
    enableWebVitals: true,
    enableLazyLoading: true,
    enableCodeSplitting: true,
    enableServiceWorker: true,
  },

  // Error Handling
  errorHandling: {
    enableErrorBoundary: true,
    enableGlobalErrorHandler: true,
    enableUnhandledRejectionHandler: true,
  },
};

export default productionConfig; 