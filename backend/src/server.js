import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { checkDbHealth } from './config/db.js';
import { authRouter } from './routes/auth.js';
import { contentRouter } from './routes/content.js';
import { adminRouter } from './routes/admin.js';
import { publicFormsRouter } from './routes/publicForms.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 4000);

app.use(
  helmet({
    contentSecurityPolicy: false,
  }),
);

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
  }),
);

app.use(express.json({ limit: '1mb' }));

app.get('/api/health', async (_req, res) => {
  try {
    await checkDbHealth();
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(503).json({ status: 'degraded', database: 'disconnected', error: err.message });
  }
});

app.use('/api/auth', authRouter);
app.use('/api/content', contentRouter);
app.use('/api/public', publicFormsRouter);
app.use('/api/admin', adminRouter);

// Serve built React frontend in production if frontend/dist exists
const frontendDist = path.resolve(__dirname, '../../frontend/dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    return res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

// Global JSON error handler
app.use((err, _req, res, _next) => {
  console.error('[FPG CMS Error]', err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`FPG CMS server listening on http://localhost:${PORT}`);
});
