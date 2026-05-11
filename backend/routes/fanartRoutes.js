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
  rejectFanart,
  // Likes & Comments
  toggleLike,
  getLikes,
  getComments,
  addComment,
  deleteComment,
} from '../controllers/fanartController.js';
import { authenticateToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

const fanartValidation = [
  body('title').optional().trim().isLength({ max: 200 }),
  body('description').optional().trim(),
  body('image_url').trim().notEmpty().isLength({ max: 255 }),
];

// ── Static routes FIRST (trước /:id để không bị match nhầm) ──────────────
router.get('/',                                    getFanarts);
router.post('/',          authenticateToken,       fanartValidation, createFanart);
router.get('/my-fanarts', authenticateToken,       getMyFanarts);
router.get('/admin/pending', authenticateToken,    isAdmin, getPendingFanarts);

// ── Comment delete — static segment "comments" phải trước /:id ───────────
router.delete('/comments/:commentId', authenticateToken, deleteComment);

// ── Dynamic /:id routes ───────────────────────────────────────────────────
router.get('/:id',                                 getFanartById);
router.put('/:id',        authenticateToken,       fanartValidation, updateFanart);
router.delete('/:id',     authenticateToken,       deleteFanart);

router.post('/:id/approve', authenticateToken,     isAdmin, approveFanart);
router.post('/:id/reject',  authenticateToken,     isAdmin, rejectFanart);

router.get('/:id/likes',                           getLikes);
router.post('/:id/like',  authenticateToken,       toggleLike);

router.get('/:id/comments',                        getComments);
router.post('/:id/comments', authenticateToken,    addComment);

export default router;
