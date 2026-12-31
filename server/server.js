import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from server directory or root directory before any other logic
const envPaths = [
  path.join(__dirname, '.env'),
  path.join(process.cwd(), 'server', '.env'),
  path.join(process.cwd(), '.env')
];
for (const envPath of envPaths) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
    break;
  }
}

import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import { connectDB } from './config/db.js';
import { seedInitialData } from './utils/seedData.js';
import { errorHandler } from './middleware/errorHandler.js';

import authRoutes from './routes/authRoutes.js';
import issueRoutes from './routes/issueRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;
const isVercel = Boolean(process.env.VERCEL);

// Core Middleware
const allowedOrigins = process.env.CLIENT_URL
  ? (process.env.CLIENT_URL === '*' ? '*' : process.env.CLIENT_URL.split(',').map((s) => s.trim()))
  : '*';

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));
app.use(morgan('dev'));

// Static serving for locally stored uploads fallback
const uploadsPath = isVercel ? path.join('/tmp', 'civicconnect-uploads') : path.join(__dirname, 'uploads');
app.use('/uploads', express.static(uploadsPath));

// Health Check API (does not block on DB so uptime checks stay instant)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'CivicConnect API',
    version: '1.0.0',
    runtime: isVercel ? 'vercel-serverless' : 'node'
  });
});

// Ensure MongoDB is connected before handling API requests (crucial for serverless cold starts)
let seedAttempted = false;
const ensureDB = async (req, res, next) => {
  try {
    await connectDB();
    if (!seedAttempted) {
      seedAttempted = true;
      await seedInitialData().catch((err) => {
        console.warn('Initial seed check skipped:', err.message);
      });
    }
    next();
  } catch (err) {
    console.error('Database connection error:', err.message);
    res.status(503).json({
      success: false,
      message: 'Database connection unavailable. Verify MONGODB_URI in server environment variables.',
      error: process.env.NODE_ENV === 'production' ? undefined : err.message
    });
  }
};

// Mount Routes
app.use('/api/auth', ensureDB, authRoutes);
app.use('/api/issues', ensureDB, issueRoutes);
app.use('/api/admin', ensureDB, adminRoutes);
app.use('/api/analytics', ensureDB, analyticsRoutes);
app.use('/api/ai', ensureDB, aiRoutes);

// Catch 404 for unhandled API routes
app.all('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint '${req.originalUrl}' not found.`
  });
});

// Serve frontend client build in production when dist exists, else show API status JSON
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
if (!isVercel && fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res, next) => {
    if (req.originalUrl.startsWith('/api') || req.originalUrl.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.status(200).json({
      success: true,
      service: 'CivicConnect API',
      health: '/api/health'
    });
  });
}

// Central Error Handling Middleware
app.use(errorHandler);

// Start HTTP listener only when running outside Vercel Serverless
if (!isVercel) {
  const startServer = async () => {
    try {
      await connectDB();
      await seedInitialData();

      app.listen(PORT, () => {
        console.log(`===============================================`);
        console.log(`CivicConnect API Server running on port ${PORT}`);
        console.log(`Health check: http://localhost:${PORT}/api/health`);
        console.log(`===============================================`);
      });
    } catch (err) {
      console.error('Failed to start CivicConnect server:', err);
      process.exit(1);
    }
  };

  startServer();
}

export default app;
