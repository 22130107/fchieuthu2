import express from 'express';
import { getQuestions, submitQuiz } from '../controllers/quizController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Lấy danh sách câu hỏi
router.get('/questions', getQuestions);

// Nộp bài và nhận kết quả từ Gemini
router.post('/submit', authenticateToken, submitQuiz);

export default router;
