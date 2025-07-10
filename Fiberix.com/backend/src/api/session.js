import express from 'express';
import { 
  getSessions, 
  getSession, 
  disconnectSession,
  getActiveUsers,
  disconnectUserFromRouter
} from '../controllers/sessionController.js';
import { authenticateToken, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// GET /api/sessions - List sessions
router.get('/', getSessions);

// GET /api/sessions/:id - Get single session
router.get('/:id', getSession);

// POST /api/sessions/:id/disconnect - Disconnect session
router.post('/:id/disconnect', requireRole(['superadmin', 'staff']), disconnectSession);

// GET /api/sessions/active-users - Get active users from router
router.get('/active-users', requireRole(['superadmin', 'staff']), getActiveUsers);

// POST /api/sessions/disconnect-user/:user_id - Disconnect user from router
router.post('/disconnect-user/:user_id', requireRole(['superadmin', 'staff']), disconnectUserFromRouter);

export default router; 