import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const config = {
  // Application
  nodeEnv: process.env['NODE_ENV'] || 'development',
  port: parseInt(process.env['PORT'] || '8000', 10),
  host: process.env['HOST'] || '0.0.0.0',
  apiVersion: process.env['API_VERSION'] || 'v1',
  
  // JWT
  jwtSecret: process.env['JWT_SECRET'] || 'your-super-secret-jwt-key-change-this-in-production',
  jwtExpiresIn: process.env['JWT_EXPIRES_IN'] || '7d',
  refreshTokenSecret: process.env['REFRESH_TOKEN_SECRET'] || 'your-refresh-token-secret-key',
  refreshTokenExpiresIn: process.env['REFRESH_TOKEN_EXPIRES_IN'] || '30d',
  
  // Database
  database: {
    url: process.env['DATABASE_URL'] || 'postgresql://fiberix_user:fiberix_password@localhost:5432/fiberix_db?schema=public',
    host: process.env['DATABASE_HOST'] || 'localhost',
    port: parseInt(process.env['DATABASE_PORT'] || '5432', 10),
    name: process.env['DATABASE_NAME'] || 'fiberix_db',
    user: process.env['DATABASE_USER'] || 'fiberix_user',
    password: process.env['DATABASE_PASSWORD'] || 'fiberix_password',
  },
  
  // Redis
  redis: {
    url: process.env['REDIS_URL'] || 'redis://localhost:6379',
    host: process.env['REDIS_HOST'] || 'localhost',
    port: parseInt(process.env['REDIS_PORT'] || '6379', 10),
    password: process.env['REDIS_PASSWORD'] || 'redis_password',
    db: parseInt(process.env['REDIS_DB'] || '0', 10),
  },
  
  // Email
  email: {
    host: process.env['EMAIL_HOST'] || 'smtp.gmail.com',
    port: parseInt(process.env['EMAIL_PORT'] || '587', 10),
    useTls: process.env['EMAIL_USE_TLS'] === 'true',
    user: process.env['EMAIL_HOST_USER'] || '',
    password: process.env['EMAIL_HOST_PASSWORD'] || '',
    fromEmail: process.env['DEFAULT_FROM_EMAIL'] || 'noreply@fiberixconnect.com',
    fromName: process.env['EMAIL_FROM_NAME'] || 'Fiberix Connect',
  },
  
  // M-Pesa
  mpesa: {
    consumerKey: process.env['MPESA_CONSUMER_KEY'] || '',
    consumerSecret: process.env['MPESA_CONSUMER_SECRET'] || '',
    businessShortcode: process.env['MPESA_BUSINESS_SHORTCODE'] || '',
    passkey: process.env['MPESA_PASSKEY'] || '',
    environment: process.env['MPESA_ENVIRONMENT'] || 'sandbox',
    callbackUrl: process.env['MPESA_CALLBACK_URL'] || '',
  },
  
  // Stripe
  stripe: {
    publicKey: process.env['STRIPE_PUBLIC_KEY'] || '',
    secretKey: process.env['STRIPE_SECRET_KEY'] || '',
    webhookSecret: process.env['STRIPE_WEBHOOK_SECRET'] || '',
    currency: process.env['STRIPE_CURRENCY'] || 'usd',
  },
  
  // PayPal
  paypal: {
    clientId: process.env['PAYPAL_CLIENT_ID'] || '',
    clientSecret: process.env['PAYPAL_CLIENT_SECRET'] || '',
    mode: process.env['PAYPAL_MODE'] || 'sandbox',
    webhookId: process.env['PAYPAL_WEBHOOK_ID'] || '',
  },
  
  // Twilio
  twilio: {
    accountSid: process.env['TWILIO_ACCOUNT_SID'] || '',
    authToken: process.env['TWILIO_AUTH_TOKEN'] || '',
    phoneNumber: process.env['TWILIO_PHONE_NUMBER'] || '',
  },
  
  // MikroTik
  mikrotik: {
    defaultUsername: process.env['MIKROTIK_DEFAULT_USERNAME'] || 'admin',
    defaultPassword: process.env['MIKROTIK_DEFAULT_PASSWORD'] || 'admin',
    apiPort: parseInt(process.env['MIKROTIK_API_PORT'] || '8728', 10),
    sslPort: parseInt(process.env['MIKROTIK_SSL_PORT'] || '8729', 10),
  },
  
  // Security
  security: {
    bcryptRounds: parseInt(process.env['BCRYPT_ROUNDS'] || '12', 10),
    rateLimitWindowMs: parseInt(process.env['RATE_LIMIT_WINDOW_MS'] || '900000', 10),
    rateLimitMaxRequests: parseInt(process.env['RATE_LIMIT_MAX_REQUESTS'] || '100', 10),
    sessionSecret: process.env['SESSION_SECRET'] || 'your-session-secret-key',
  },
  
  // CORS
  corsOrigin: process.env['CORS_ORIGIN'] || 'http://localhost:3000',
  
  // File Upload
  upload: {
    maxSize: parseInt(process.env['UPLOAD_MAX_SIZE'] || '10485760', 10),
    path: process.env['UPLOAD_PATH'] || './uploads',
    allowedTypes: process.env['ALLOWED_FILE_TYPES']?.split(',') || ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'],
  },
  
  // Logging
  logging: {
    level: process.env['LOG_LEVEL'] || 'info',
    file: process.env['LOG_FILE'] || './logs/fiberix.log',
    enableRequestLogging: process.env['ENABLE_REQUEST_LOGGING'] === 'true',
  },
  
  // Admin Panel
  admin: {
    email: process.env['ADMIN_EMAIL'] || 'admin@fiberixconnect.com',
    password: process.env['ADMIN_PASSWORD'] || 'admin123',
    cookieSecret: process.env['ADMINJS_COOKIE_SECRET'] || 'your-adminjs-cookie-secret',
  },
  
  // Monitoring
  monitoring: {
    healthCheckInterval: parseInt(process.env['HEALTH_CHECK_INTERVAL'] || '30000', 10),
    enableMetrics: process.env['ENABLE_METRICS'] === 'true',
    metricsPort: parseInt(process.env['METRICS_PORT'] || '9090', 10),
  },
  
  // Development
  development: {
    enableSwagger: process.env['ENABLE_SWAGGER'] === 'true',
    swaggerTitle: process.env['SWAGGER_TITLE'] || 'Fiberix ISP Management API',
    swaggerVersion: process.env['SWAGGER_VERSION'] || '1.0.0',
    swaggerDescription: process.env['SWAGGER_DESCRIPTION'] || 'Complete ISP management platform API',
    enableSeeding: process.env['ENABLE_SEEDING'] === 'true',
    seedAdminUser: process.env['SEED_ADMIN_USER'] === 'true',
  },
} as const;

// Type for the config object
export type Config = typeof config;

// Validate required environment variables
export function validateConfig() {
  const requiredVars = [
    'JWT_SECRET',
    'DATABASE_URL',
    'REDIS_URL',
  ];

  const missingVars = requiredVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    throw new Error(`Missing required environment variables: ${missingVars.join(', ')}`);
  }
}

// Export default config
export default config;
