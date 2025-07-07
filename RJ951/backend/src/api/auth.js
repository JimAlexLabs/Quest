import express from 'express';
import { register, login, me, invite } from '../controllers/authController.js';
import { authenticateToken, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// POST /api/auth/register - Create new tenant + superadmin
router.post('/register', register);

// POST /api/auth/login - JWT login
router.post('/login', login);

// GET /api/auth/me - Get current user info (protected)
router.get('/me', authenticateToken, me);

// POST /api/auth/invite - Invite staff (admin/staff only)
router.post('/invite', authenticateToken, requireRole(['superadmin', 'staff']), invite);

export default router; 