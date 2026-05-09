import express from 'express';
import { body } from 'express-validator';
import {
  getAllLetters,
  getLetterById,
  createLetter,
  updateLetter,
  deleteLetter
} from '../controllers/adminLetterController.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const letterValidation = [
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Content is required')
    .isLength({ min: 1, max: 10000 })
    .withMessage('Content must be between 1 and 10000 characters'),
  body('sender_id')
    .isInt()
    .withMessage('Sender ID must be an integer'),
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

// All routes require admin authentication
router.use(authenticateToken);
router.use(isAdmin);

// Admin letter management routes
router.get('/', getAllLetters);
router.get('/:id', getLetterById);
router.post('/', letterValidation, createLetter);
router.put('/:id', updateLetter);
router.delete('/:id', deleteLetter);

export default router;
