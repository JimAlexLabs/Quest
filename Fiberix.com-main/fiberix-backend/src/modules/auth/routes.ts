import { Router } from 'express';
import * as authController from './authController';
import { authLimiter } from '../../middleware/security';

const router = Router();

// Apply rate limiting to auth routes
router.use(authLimiter);

// Authentication routes
router.post('/login', authController.login);
router.post('/register', authController.register);
router.post('/refresh', authController.refreshToken);
router.post('/logout', authController.logout);
router.get('/me', authController.getCurrentUser);
router.post('/change-password', authController.changePassword);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

export default router;
