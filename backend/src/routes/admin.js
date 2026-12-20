import express from 'express';
import { pool } from '../config/db.js';
import { requireAdminAuth } from '../middleware/auth.js';

export const adminRouter = express.Router();
adminRouter.use(requireAdminAuth);

const VALID_ICONS = new Set([
  'server',
  'cloud',
  'security',
  'mobility',
  'energy',
  'logistics',
  'partners',
  'network',
  'sourcing',
  'supply',
  'lifecycle',
]);

adminRouter.put('/settings', async (req, res, next) => {
  try {
    const b = req.body || {};
    await pool.query(
      `UPDATE site_settings
       SET hub_title = ?, company_name = ?, rail_label = ?, backdrop_url = ?,
           contact_email = ?, contact_phone = ?, headquarters = ?, cta_label = ?, cta_href = ?
       WHERE id = 1`,
      [
        String(b.hubTitle || 'FPG').slice(0, 64),
        String(b.companyName || 'Flow Point Global Pvt Ltd').slice(0, 160),
        String(b.railLabel || 'Flow Point Global').slice(0, 160),
        String(b.backdropUrl || '/assets/fpg-backdrop.jpg').slice(0, 512),
        String(b.contactEmail || '').slice(0, 160),
        String(b.contactPhone || '').slice(0, 64),
        String(b.headquarters || '').slice(0, 200),
        String(b.ctaLabel || 'Contact Us').slice(0, 80),
        String(b.ctaHref || '/contact').slice(0, 512),
      ],
    );
    const [rows] = await pool.query('SELECT * FROM site_settings WHERE id = 1 LIMIT 1');
    const row = rows[0];
    res.json({
      id: row.id,
      hubTitle: row.hub_title,
      companyName: row.company_name,
      railLabel: row.rail_label,
      backdropUrl: row.backdrop_url,
      contactEmail: row.contact_email,
      contactPhone: row.contact_phone,
      headquarters: row.headquarters,
      ctaLabel: row.cta_label,
      ctaHref: row.cta_href,
    });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/slices', async (req, res, next) => {
  try {
    const title = String(req.body?.title || '').trim().slice(0, 120);
    const icon = VALID_ICONS.has(req.body?.icon) ? req.body.icon : 'server';
    if (!title) return res.status(400).json({ error: 'Slice title is required' });

    const [maxRows] = await pool.query('SELECT COALESCE(MAX(sort_order), 0) AS maxOrder FROM slices');
    const sortOrder = Number(maxRows[0].maxOrder) + 1;

    const [result] = await pool.query(
      'INSERT INTO slices (sort_order, title, icon) VALUES (?, ?, ?)',
      [sortOrder, title, icon],
    );
    return res.status(201).json({
      id: result.insertId,
      sortOrder,
      title,
      icon,
      items: [],
    });
  } catch (err) {
    return next(err);
  }
});

adminRouter.put('/slices/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid slice ID' });

    const title = String(req.body?.title || '').trim().slice(0, 120);
    const icon = VALID_ICONS.has(req.body?.icon) ? req.body.icon : 'server';
    const sortOrder = Number.isFinite(Number(req.body?.sortOrder)) ? Number(req.body.sortOrder) : 1;
    if (!title) return res.status(400).json({ error: 'Slice title is required' });

    await pool.query('UPDATE slices SET title = ?, icon = ?, sort_order = ? WHERE id = ?', [
      title,
      icon,
      sortOrder,
      id,
    ]);
    return res.json({ id, title, icon, sortOrder });
  } catch (err) {
    return next(err);
  }
});

adminRouter.delete('/slices/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid slice ID' });
    await pool.query('DELETE FROM slices WHERE id = ?', [id]);
    return res.status(204).end();
  } catch (err) {
    return next(err);
  }
});

adminRouter.post('/slices/:sliceId/items', async (req, res, next) => {
  try {
    const sliceId = Number(req.params.sliceId);
    if (!Number.isInteger(sliceId)) return res.status(400).json({ error: 'Invalid slice ID' });

    const title = String(req.body?.title || '').trim().slice(0, 160);
    const description = String(req.body?.description || '').trim();
    if (!title) return res.status(400).json({ error: 'Point title is required' });

    const [maxRows] = await pool.query(
      'SELECT COALESCE(MAX(sort_order), 0) AS maxOrder FROM slice_items WHERE slice_id = ?',
      [sliceId],
    );
    const sortOrder = Number(maxRows[0].maxOrder) + 1;

    const [result] = await pool.query(
      'INSERT INTO slice_items (slice_id, sort_order, title, description) VALUES (?, ?, ?, ?)',
      [sliceId, sortOrder, title, description],
    );
    return res.status(201).json({
      id: result.insertId,
      sliceId,
      sortOrder,
      title,
      description,
    });
  } catch (err) {
    return next(err);
  }
});

adminRouter.put('/items/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid item ID' });

    const title = String(req.body?.title || '').trim().slice(0, 160);
    const description = String(req.body?.description || '').trim();
    const sortOrder = Number.isFinite(Number(req.body?.sortOrder)) ? Number(req.body.sortOrder) : 1;
    if (!title) return res.status(400).json({ error: 'Point title is required' });

    await pool.query(
      'UPDATE slice_items SET title = ?, description = ?, sort_order = ? WHERE id = ?',
      [title, description, sortOrder, id],
    );
    return res.json({ id, title, description, sortOrder });
  } catch (err) {
    return next(err);
  }
});

adminRouter.delete('/items/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid item ID' });
    await pool.query('DELETE FROM slice_items WHERE id = ?', [id]);
    return res.status(204).end();
  } catch (err) {
    return next(err);
  }
});

adminRouter.post('/nav-links', async (req, res, next) => {
  try {
    const label = String(req.body?.label || '').trim().slice(0, 120);
    const href = String(req.body?.href || '').trim().slice(0, 512);
    const description = String(req.body?.description || '').trim().slice(0, 255);
    if (!label || !href) return res.status(400).json({ error: 'Label and href are required' });

    const [maxRows] = await pool.query('SELECT COALESCE(MAX(sort_order), 0) AS maxOrder FROM nav_links');
    const sortOrder = Number(maxRows[0].maxOrder) + 1;

    const [result] = await pool.query(
      'INSERT INTO nav_links (sort_order, label, href, description) VALUES (?, ?, ?, ?)',
      [sortOrder, label, href, description],
    );
    return res.status(201).json({
      id: result.insertId,
      sortOrder,
      label,
      href,
      description,
    });
  } catch (err) {
    return next(err);
  }
});

adminRouter.put('/nav-links/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid link ID' });

    const label = String(req.body?.label || '').trim().slice(0, 120);
    const href = String(req.body?.href || '').trim().slice(0, 512);
    const description = String(req.body?.description || '').trim().slice(0, 255);
    const sortOrder = Number.isFinite(Number(req.body?.sortOrder)) ? Number(req.body.sortOrder) : 1;
    if (!label || !href) return res.status(400).json({ error: 'Label and href are required' });

    await pool.query(
      'UPDATE nav_links SET label = ?, href = ?, description = ?, sort_order = ? WHERE id = ?',
      [label, href, description, sortOrder, id],
    );
    return res.json({ id, label, href, description, sortOrder });
  } catch (err) {
    return next(err);
  }
});

adminRouter.delete('/nav-links/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid link ID' });
    await pool.query('DELETE FROM nav_links WHERE id = ?', [id]);
    return res.status(204).end();
  } catch (err) {
    return next(err);
  }
});

adminRouter.get('/inquiries', async (_req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM inquiries ORDER BY created_at DESC, id DESC LIMIT 100',
    );
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
});

adminRouter.get('/partner-applications', async (_req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM partner_applications ORDER BY created_at DESC, id DESC LIMIT 100',
    );
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
});
