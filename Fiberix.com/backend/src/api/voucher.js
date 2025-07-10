import express from 'express';
import { 
  generateVouchers, 
  getVouchers, 
  getVoucher, 
  redeemVoucher, 
  exportVouchers 
} from '../controllers/voucherController.js';
import { authenticateToken, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// POST /api/vouchers/generate - Generate vouchers (admin/staff only)
router.post('/generate', requireRole(['superadmin', 'staff']), generateVouchers);

// GET /api/vouchers - List vouchers
router.get('/', getVouchers);

// GET /api/vouchers/:code - Get voucher by code
router.get('/:code', getVoucher);

// POST /api/vouchers/redeem - Redeem voucher
router.post('/redeem', redeemVoucher);

// GET /api/vouchers/export - Export vouchers as PDF (admin/staff only)
router.get('/export', requireRole(['superadmin', 'staff']), exportVouchers);

export default router; 
 