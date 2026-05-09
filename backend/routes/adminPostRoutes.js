import express from 'express';
import { body } from 'express-validator';
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getPostsByCategory
} from '../controllers/adminPostController.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const postValidation = [
  body('category')
    .isIn(['schedule', 'brand', 'fact', 'gameshow', 'project', 'music'])
    .withMessage('Invalid category'),
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 255 })
    .withMessage('Title must not exceed 255 characters'),
  body('content')
    .optional()
    .trim(),
  body('media_url')
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage('Media URL must not exceed 255 characters'),
  body('event_date')
    .optional()
    .isISO8601()
    .withMessage('event_date must be a valid date'),
  body('external_link')
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage('External link must not exceed 255 characters')
];

// All routes require admin authentication
router.use(authenticateToken);
router.use(isAdmin);

// Admin post management routes
router.get('/', getAllPosts);
router.get('/category/:category', getPostsByCategory);
router.get('/:id', getPostById);
router.post('/', postValidation, createPost);
router.put('/:id', updatePost);
router.delete('/:id', deletePost);

export default router;
