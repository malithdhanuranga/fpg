import express from 'express';
import { pool } from '../config/db.js';
import { requireAdminAuth, signAdminToken, verifyPassword } from '../middleware/auth.js';

export const authRouter = express.Router();

authRouter.post('/login', async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const [rows] = await pool.query(
      'SELECT id, email, password_hash FROM admin_users WHERE email = ? LIMIT 1',
      [email],
    );

    const user = rows[0];
    if (!user || !verifyPassword(password, user.password_hash)) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = signAdminToken(user);
    return res.json({ token, user: { id: user.id, email: user.email } });
  } catch (err) {
    return next(err);
  }
});

authRouter.get('/me', requireAdminAuth, (req, res) => {
  res.json({ user: req.admin });
});
