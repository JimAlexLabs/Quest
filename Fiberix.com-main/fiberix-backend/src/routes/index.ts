import { Router } from 'express';
import authRoutes from '../modules/auth/routes';
import customerRoutes from '../modules/customers/routes';
import deviceRoutes from '../modules/devices/routes';
import billingRoutes from '../modules/billing/routes';
import supportRoutes from '../modules/support/routes';
import analyticsRoutes from '../modules/analytics/routes';

const router = Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'fiberix-backend',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
  });
});

// API documentation endpoint
router.get('/', (req, res) => {
  res.json({
    message: 'Fiberix ISP Management Platform API',
    version: '1.0.0',
    endpoints: {
      auth: '/auth',
      customers: '/customers',
      devices: '/devices',
      billing: '/billing',
      support: '/support',
      analytics: '/analytics',
    },
    documentation: '/api-docs',
  });
});

// Mount route modules
router.use('/auth', authRoutes);
router.use('/customers', customerRoutes);
router.use('/devices', deviceRoutes);
router.use('/billing', billingRoutes);
router.use('/support', supportRoutes);
router.use('/analytics', analyticsRoutes);

export default router;
