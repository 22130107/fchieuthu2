import express from 'express';
import { body } from 'express-validator';
import {
  createFanart,
  getFanarts,
  getMyFanarts,
  getFanartById,
  updateFanart,
  deleteFanart,
  // Admin functions
  getPendingFanarts,
  approveFanart,
  rejectFanart
} from '../controllers/fanartController.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const fanartValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Title must not exceed 200 characters'),
  body('description')
    .optional()
    .trim(),
  body('image_url')
    .trim()
    .notEmpty()
    .withMessage('Image URL is required')
    .isLength({ max: 255 })
    .withMessage('Image URL must not exceed 255 characters')
];

// Public routes
router.get('/', getFanarts); // Get approved fanarts (public)

// Protected routes (require authentication)
router.post('/', authenticateToken, fanartValidation, createFanart);
router.get('/my-fanarts', authenticateToken, getMyFanarts);
router.get('/:id', getFanartById);
router.put('/:id', authenticateToken, fanartValidation, updateFanart);
router.delete('/:id', authenticateToken, deleteFanart);

// Admin routes
router.get('/admin/pending', authenticateToken, isAdmin, getPendingFanarts);
router.post('/:id/approve', authenticateToken, isAdmin, approveFanart);
router.post('/:id/reject', authenticateToken, isAdmin, rejectFanart);

export default router;
