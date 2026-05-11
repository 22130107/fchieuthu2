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
  getPendingWishes,
  toggleWishLike,
} from '../controllers/wishController.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

const wishValidation = [
  body('content').trim().notEmpty().isLength({ min: 1, max: 5000 }),
  body('is_public').optional().isBoolean(),
];

// ── Static routes FIRST ───────────────────────────────────────────────────
router.get('/',                                   getWishes);
router.post('/',         authenticateToken,       wishValidation, createWish);
router.get('/my-wishes', authenticateToken,       getMyWishes);
router.get('/admin/pending', authenticateToken,   isAdmin, getPendingWishes);

// ── Dynamic /:id routes ───────────────────────────────────────────────────
router.get('/:id',                                getWishById);
router.put('/:id',       authenticateToken,       wishValidation, updateWish);
router.delete('/:id',    authenticateToken,       deleteWish);

router.post('/:id/approve', authenticateToken,    isAdmin, approveWish);
router.post('/:id/reject',  authenticateToken,    isAdmin, rejectWish);
router.post('/:id/like',    authenticateToken,    toggleWishLike);

export default router;
