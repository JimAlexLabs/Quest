import express from 'express';
import { 
  initiatePayment, 
  webhookCallback, 
  getPayments 
} from '../controllers/paymentController.js';
import { authenticateToken, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// POST /api/payment/stk - Initiate M-Pesa STK Push (public)
router.post('/stk', initiatePayment);

// POST /api/payment/webhook - M-Pesa webhook callback (public)
router.post('/webhook', webhookCallback);

// GET /api/payment - Get payments (admin only)
router.get('/', authenticateToken, requireRole(['superadmin', 'staff']), getPayments);

export default router; 
 