import express from 'express';
import { pool } from '../config/db.js';

export const publicFormsRouter = express.Router();

publicFormsRouter.post('/inquiries', async (req, res, next) => {
  try {
    const b = req.body || {};
    const name = String(b.name || '').trim().slice(0, 160);
    const company = String(b.company || '').trim().slice(0, 180);
    const email = String(b.email || '').trim().slice(0, 180);
    const phone = String(b.phone || '').trim().slice(0, 64);
    const department = String(b.department || 'Sales & Quotes').trim().slice(0, 80);
    const category = String(b.category || '').trim().slice(0, 160);
    const message = String(b.message || '').trim();

    if (!name || !company || !email || !message) {
      return res.status(400).json({ error: 'Name, company, email, and message are required' });
    }

    const [result] = await pool.query(
      `INSERT INTO inquiries (name, company, email, phone, department, category, message)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, company, email, phone, department, category, message],
    );
    return res.status(201).json({ id: result.insertId, status: 'received' });
  } catch (err) {
    return next(err);
  }
});

publicFormsRouter.post('/partner-applications', async (req, res, next) => {
  try {
    const b = req.body || {};
    const companyName = String(b.companyName || '').trim().slice(0, 180);
    const regNumber = String(b.regNumber || '').trim().slice(0, 100);
    const businessType = String(b.businessType || 'System Integrator (SI)').trim().slice(0, 100);
    const contactName = String(b.contactName || '').trim().slice(0, 160);
    const email = String(b.email || '').trim().slice(0, 180);
    const phone = String(b.phone || '').trim().slice(0, 64);
    const markets = String(b.markets || '').trim().slice(0, 255);
    const interests = String(b.interests || '').trim();

    if (!companyName || !contactName || !email || !phone || !interests) {
      return res.status(400).json({ error: 'Required partner application fields are missing' });
    }

    const [result] = await pool.query(
      `INSERT INTO partner_applications
        (company_name, reg_number, business_type, contact_name, email, phone, markets, interests)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [companyName, regNumber, businessType, contactName, email, phone, markets, interests],
    );
    return res.status(201).json({ id: result.insertId, status: 'received' });
  } catch (err) {
    return next(err);
  }
});
