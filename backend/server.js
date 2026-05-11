import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import wishRoutes from './routes/wishRoutes.js';
import letterRoutes from './routes/letterRoutes.js';
import adminLetterRoutes from './routes/adminLetterRoutes.js';
import adminPostRoutes from './routes/adminPostRoutes.js';
import fanartRoutes from './routes/fanartRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import quizRoutes from './routes/quizRoutes.js';
import pageLetterRoutes from './routes/pageLetterRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (test page)
app.use(express.static('public'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/wishes', wishRoutes);
app.use('/api/letters', letterRoutes);
app.use('/api/admin/letters', adminLetterRoutes);
app.use('/api/admin/posts', adminPostRoutes);
app.use('/api/fanarts', fanartRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/page-letters', pageLetterRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'FClub API is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    success: false, 
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV}`);
  console.log(`🔗 Frontend URL: ${process.env.FRONTEND_URL}`);
  console.log(`✉️ Letters API enabled!`);
  console.log(`📋 Posts API enabled!`);
  console.log(`🎨 Fanarts API enabled!`);
  console.log(`☁️  Upload API enabled!`);
  console.log(`📸 Cloudinary configured: ${process.env.CLOUDINARY_CLOUD_NAME || 'Not configured'}`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use. Please kill the existing process or change PORT in .env`);
    process.exit(1);
  } else {
    throw err;
  }
});
