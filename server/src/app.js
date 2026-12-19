import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

// Route imports
import authRoutes from './modules/auth/auth.routes.js';
import customersRoutes from './modules/customers/customers.routes.js';
import creditsRoutes from './modules/credits/credits.routes.js';
import paymentsRoutes from './modules/payments/payments.routes.js';
import activityRoutes from './modules/activity/activity.routes.js';

// Middleware imports
import { errorHandler } from './middleware/errorHandler.js';

// Refuse to start with a missing or weak JWT secret (tokens would be forgeable).
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be set and at least 32 characters long.');
}

const app = express();

app.disable('x-powered-by');
// Behind Vercel / a reverse proxy: trust the first hop so rate limiting sees real client IPs.
app.set('trust proxy', 1);
app.use(helmet());

// ─── Global Middleware ───────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));

// Brute-force protection for login: 10 failed attempts per 15 minutes per IP.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: { success: false, message: 'Too many login attempts. Please try again in 15 minutes.' },
});

// General API limit to blunt scraping / abuse.
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please slow down.' },
});

// ─── Health Check ────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: "Dagi's Credit Tracker API is running!", timestamp: new Date().toISOString() });
});

// ─── API Routes ──────────────────────────────────────────────────
app.use('/api', apiLimiter);
app.use('/api/auth/login', loginLimiter);
app.use('/api/auth', authRoutes);
app.use('/api/customers', customersRoutes); // /api/customers/...
app.use('/api', creditsRoutes);             // /api/customers/:id/credits + /api/credits/:id
app.use('/api', paymentsRoutes);            // /api/customers/:id/payments + /api/payments/:id
app.use('/api', activityRoutes);            // /api/activity/... + /api/dashboard/...

// ─── 404 Handler ─────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found.` });
});

// ─── Global Error Handler ────────────────────────────────────────
app.use(errorHandler);

export default app;
