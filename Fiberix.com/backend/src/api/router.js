import express from 'express';
import { 
  createRouter, 
  getRouters, 
  getRouter, 
  updateRouter, 
  deleteRouter, 
  testConnection 
} from '../controllers/routerController.js';
import { authenticateToken, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// POST /api/routers - Add new router
router.post('/', requireRole(['superadmin', 'staff']), createRouter);

// GET /api/routers - List all routers
router.get('/', getRouters);

// GET /api/routers/:id - Get single router
router.get('/:id', getRouter);

// PUT /api/routers/:id - Update router
router.put('/:id', requireRole(['superadmin', 'staff']), updateRouter);

// DELETE /api/routers/:id - Delete router
router.delete('/:id', requireRole(['superadmin', 'staff']), deleteRouter);

// GET /api/routers/:id/test - Test router connection
router.get('/:id/test', testConnection);

export default router; 