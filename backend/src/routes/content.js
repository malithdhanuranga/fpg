import express from 'express';
import { pool } from '../config/db.js';

export const contentRouter = express.Router();

function mapSettings(row) {
  return {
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
  };
}

contentRouter.get('/', async (_req, res, next) => {
  try {
    const [[settingsRows], [sliceRows], [itemRows], [navRows]] = await Promise.all([
      pool.query('SELECT * FROM site_settings WHERE id = 1 LIMIT 1'),
      pool.query('SELECT * FROM slices ORDER BY sort_order ASC, id ASC'),
      pool.query('SELECT * FROM slice_items ORDER BY sort_order ASC, id ASC'),
      pool.query('SELECT * FROM nav_links ORDER BY sort_order ASC, id ASC'),
    ]);

    const itemsBySlice = new Map();
    for (const row of itemRows) {
      const list = itemsBySlice.get(row.slice_id) || [];
      list.push({
        id: row.id,
        sliceId: row.slice_id,
        sortOrder: row.sort_order,
        title: row.title,
        description: row.description,
      });
      itemsBySlice.set(row.slice_id, list);
    }

    const slices = sliceRows.map((s) => ({
      id: s.id,
      sortOrder: s.sort_order,
      title: s.title,
      icon: s.icon,
      items: itemsBySlice.get(s.id) || [],
    }));

    const navLinks = navRows.map((n) => ({
      id: n.id,
      sortOrder: n.sort_order,
      label: n.label,
      href: n.href,
      description: n.description,
    }));

    res.json({
      settings: settingsRows[0] ? mapSettings(settingsRows[0]) : null,
      slices,
      navLinks,
    });
  } catch (err) {
    next(err);
  }
});
