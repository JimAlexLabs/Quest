import express from 'express';
import { 
  createPackage, 
  getPackages, 
  getPackage, 
  updatePackage, 
  deletePackage 
} from '../controllers/packageController.js';
import { authenticateToken, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// POST /api/packages - Create package (admin/staff only)
router.post('/', requireRole(['superadmin', 'staff']), createPackage);

// GET /api/packages - List packages
router.get('/', getPackages);

// GET /api/packages/:id - Get single package
router.get('/:id', getPackage);

// PUT /api/packages/:id - Update package (admin/staff only)
router.put('/:id', requireRole(['superadmin', 'staff']), updatePackage);

// DELETE /api/packages/:id - Delete package (admin/staff only)
router.delete('/:id', requireRole(['superadmin', 'staff']), deletePackage);

export default router; 