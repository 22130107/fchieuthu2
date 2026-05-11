import express from 'express';
import { body } from 'express-validator';
import { getPageLetters, upsertPageLetter } from '../controllers/pageLetterController.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

const letterValidation = [
  body('greeting').trim().notEmpty().withMessage('Greeting is required'),
  body('body')
    .isArray({ min: 1 })
    .withMessage('Body must be a non-empty array of paragraphs'),
  body('body.*').trim().notEmpty().withMessage('Each paragraph must not be empty'),
  body('signature').trim().notEmpty().withMessage('Signature is required'),
];

// Public — lấy 2 lá thư hiển thị
router.get('/', getPageLetters);

// Admin only — tạo/cập nhật lá thư theo slot
router.put('/:slot', authenticateToken, isAdmin, letterValidation, upsertPageLetter);

export default router;
