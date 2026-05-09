import express from 'express';
import { body } from 'express-validator';
import {
  createWish,
  getWishes,
  getMyWishes,
  getWishById,
  updateWish,
  deleteWish,
  approveWish,
  rejectWish,
  getPendingWishes
} from '../controllers/wishController.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const wishValidation = [
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Content is required')
    .isLength({ min: 1, max: 5000 })
    .withMessage('Content must be between 1 and 5000 characters'),
  body('is_public')
    .optional()
    .isBoolean()
    .withMessage('is_public must be a boolean')
];

// Public routes (can be accessed without login, but with optional auth)
router.get('/', getWishes); // Get all approved public wishes

// Protected routes (require authentication)
router.post('/', authenticateToken, wishValidation, createWish);
router.get('/my-wishes', authenticateToken, getMyWishes);
router.get('/:id', getWishById);
router.put('/:id', authenticateToken, wishValidation, updateWish);
router.delete('/:id', authenticateToken, deleteWish);

// Admin routes
router.get('/admin/pending', authenticateToken, isAdmin, getPendingWishes);
router.post('/:id/approve', authenticateToken, isAdmin, approveWish);
router.post('/:id/reject', authenticateToken, isAdmin, rejectWish);

export default router;
