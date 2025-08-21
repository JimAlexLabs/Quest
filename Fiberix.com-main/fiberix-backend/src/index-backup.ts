import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { config } from './config';
import { initializeSwagger } from './config/swagger';
import { rateLimiter } from './middleware/security';
import { errorHandler } from './middleware/errorHandler';
import { prisma } from './config/database';

// Import route modules
import authRoutes from './modules/auth/routes';
import customerRoutes from './modules/customers/routes';
import deviceRoutes from './modules/devices/routes';
import billingRoutes from './modules/billing/routes';
import supportRoutes from './modules/support/routes';
import analyticsRoutes from './modules/analytics/routes';

// Create Express app
const app = express();
const server = createServer(app);

// Create Socket.IO server
const io = new Server(server, {
  cors: {
    origin: config.corsOrigin,
    methods: ['GET', 'POST'],
  },
});

// =====================================================
// MIDDLEWARE
// =====================================================

// Security middleware
app.use(helmet());
app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
}));

// Rate limiting
app.use(rateLimiter);

// Logging
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// =====================================================
// SWAGGER DOCUMENTATION
// =====================================================

initializeSwagger(app);

// =====================================================
// HEALTH CHECK
// =====================================================

app.get('/healthz', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'fiberix-backend',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: config.nodeEnv
  });
});

// =====================================================
// API ROUTES
// =====================================================

// API documentation endpoint
app.get('/api/v1', (_req, res) => {
  res.json({
    message: 'Fiberix ISP Management Platform API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/v1/auth',
      customers: '/api/v1/customers',
      devices: '/api/v1/devices',
      billing: '/api/v1/billing',
      support: '/api/v1/support',
      analytics: '/api/v1/analytics',
    },
    documentation: '/api-docs',
  });
});

// Mount route modules
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/customers', customerRoutes);
app.use('/api/v1/devices', deviceRoutes);
app.use('/api/v1/billing', billingRoutes);
app.use('/api/v1/support', supportRoutes);
app.use('/api/v1/analytics', analyticsRoutes);

// =====================================================
// SOCKET.IO EVENTS
// =====================================================

io.on('connection', (socket) => {
  console.log('🔌 Client connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected:', socket.id);
  });

  // Handle real-time notifications
  socket.on('join-room', (room) => {
    socket.join(room);
    console.log(`👥 Client ${socket.id} joined room: ${room}`);
  });

  socket.on('leave-room', (room) => {
    socket.leave(room);
    console.log(`👥 Client ${socket.id} left room: ${room}`);
  });
});

// =====================================================
// ERROR HANDLING
// =====================================================

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl,
  });
});

// Global error handler
app.use(errorHandler);

// =====================================================
// SERVER INITIALIZATION
// =====================================================

async function startServer() {
  try {
    console.log('🚀 Starting Fiberix ISP Management Platform...');
    console.log(`📊 Environment: ${config.nodeEnv}`);
    console.log(`🌐 Port: ${config.port}`);
    console.log(`🏠 Host: ${config.host}`);

    // Test database connection
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    // Start server
    server.listen(config.port, config.host, () => {
      console.log('\n✅ Fiberix ISP Management Platform is running!');
      console.log('================================================');
      console.log(`🌐 Server: http://${config.host}:${config.port}`);
      console.log(`🏥 Health: http://${config.host}:${config.port}/healthz`);
      console.log(`📚 API: http://${config.host}:${config.port}/api/v1`);
      console.log(`📖 Docs: http://${config.host}:${config.port}/api-docs`);
      console.log('================================================\n');
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// =====================================================
// GRACEFUL SHUTDOWN
// =====================================================

process.on('SIGTERM', async () => {
  console.log('🛑 SIGTERM received. Shutting down gracefully...');
  await prisma.$disconnect();
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', async () => {
  console.log('🛑 SIGINT received. Shutting down gracefully...');
  await prisma.$disconnect();
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

// =====================================================
// UNHANDLED ERROR HANDLING
// =====================================================

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

// Start the server
startServer();
