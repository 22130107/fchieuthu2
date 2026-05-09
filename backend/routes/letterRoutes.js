import express from 'express';
import { body } from 'express-validator';
import {
  createLetter,
  getLetters,
  getMySentLetters,
  getMyReceivedLetters,
  getLetterById,
  updateLetter,
  deleteLetter,
  getUnreadCount
} from '../controllers/letterController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const letterValidation = [
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Content is required')
    .isLength({ min: 1, max: 10000 })
    .withMessage('Content must be between 1 and 10000 characters'),
  body('receiver_id')
    .optional()
    .isInt()
    .withMessage('Receiver ID must be an integer'),
  body('is_public')
    .optional()
    .isBoolean()
    .withMessage('is_public must be a boolean'),
  body('delivery_date')
    .optional()
    .isISO8601()
    .withMessage('delivery_date must be a valid date')
];

// Public routes
router.get('/', getLetters); // Can be accessed without login, but with optional auth

// Protected routes (require authentication)
router.post('/', authenticateToken, letterValidation, createLetter);
router.get('/sent', authenticateToken, getMySentLetters);
router.get('/received', authenticateToken, getMyReceivedLetters);
router.get('/unread-count', authenticateToken, getUnreadCount);
router.get('/:id', getLetterById); // Optional auth
router.put('/:id', authenticateToken, letterValidation, updateLetter);
router.delete('/:id', authenticateToken, deleteLetter);

export default router;
