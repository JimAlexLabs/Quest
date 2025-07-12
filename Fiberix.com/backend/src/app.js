import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import authRouter from './api/auth.js';
import routerRouter from './api/router.js';
import paymentRouter from './api/payment.js';
import voucherRouter from './api/voucher.js';
import packageRouter from './api/package.js';
import sessionRouter from './api/session.js';
import { errorHandler } from './middlewares/errorHandler.js';
import sequelize from './utils/db.js';
import 'dotenv/config';
import { User, Tenant, Router, Package, Session, Voucher, Payment, Log } from './models/index.js';

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'fiberix-backend' }));

// API routes
app.use('/api/auth', authRouter);
app.use('/api/routers', routerRouter);
app.use('/api/payment', paymentRouter);
app.use('/api/vouchers', voucherRouter);
app.use('/api/packages', packageRouter);
app.use('/api/sessions', sessionRouter);

// Error handler (must be last)
app.use(errorHandler);

// Database sync and server start
const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    // Sync database models
    await sequelize.sync({ alter: true });
    console.log('Database synced successfully');

    // Start server
    app.listen(PORT, () => console.log(`Fiberix backend running on port ${PORT}`));
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer(); 