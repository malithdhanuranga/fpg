import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { hashPassword } from '../middleware/auth.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SEED_SETTINGS = {
  hub_title: 'FPG',
  company_name: 'Flow Point Global Pvt Ltd',
  rail_label: 'Flow Point Global',
  backdrop_url: '/assets/fpg-backdrop.jpg',
  contact_email: 'sales@flowpointglobal.com',
  contact_phone: '+94703030999',
  headquarters: 'Global Distribution & Staging Hubs',
  cta_label: 'Contact Us',
  cta_href: '/contact',
};

const SEED_NAV_LINKS = [
  {
    sort_order: 1,
    label: 'Hardware Catalog',
    href: '#slice-0',
    description: 'Enterprise servers, storage, and edge systems',
  },
  {
    sort_order: 2,
    label: 'Staging & Logistics',
    href: '#slice-3',
    description: 'Pre-shipment burn-in, rack integration, and global freight',
  },
  {
    sort_order: 3,
    label: 'Partner Program',
    href: '#slice-5',
    description: 'Volume pricing, deal registration, and drop shipping',
  },
];

const SEED_SLICES = [
  {
    sort_order: 1,
    title: 'Enterprise Hardware',
    icon: 'server',
    items: [
      ['Compute & Rack Servers', 'Certified 1U to 4U rack and blade servers staged with verified firmware and tested power redundancies.'],
      ['Storage Arrays & NVMe', 'High-throughput SAN, NAS, and all-flash arrays sized for enterprise workloads and predictable IOPS.'],
      ['Edge & Industrial Systems', 'Ruggedized compute nodes and fanless gateways built for harsh industrial and branch environments.'],
      ['Workstations & Endpoints', 'Configured engineering workstations and commercial laptops pre-imaged before dispatch.'],
      ['Power & Cooling Units', 'Enterprise UPS systems, smart PDUs, and precision rack cooling engineered for continuous uptime.'],
    ],
  },
  {
    sort_order: 2,
    title: 'Networking & Fiber',
    icon: 'network',
    items: [
      ['Core & Aggregation Switches', 'Multi-gigabit and 100G/400G managed switches sourced directly from tier-one OEM channels.'],
      ['Enterprise Wireless & Wi-Fi 7', 'High-density access points and controllers engineered for campuses, warehouses, and offices.'],
      ['Optical Transceivers & Fiber', 'Verified SFP+, QSFP28, and pre-terminated fiber assemblies tested for signal integrity.'],
      ['SD-WAN & Security Appliances', 'Next-generation firewalls and branch routers pre-staged for rapid zero-touch rollout.'],
      ['Structured Cabling Kits', 'Certified patch panels, racks, and cable management bundles shipped ready for installation.'],
    ],
  },
  {
    sort_order: 3,
    title: 'OEM Sourcing',
    icon: 'sourcing',
    items: [
      ['Authorized Vendor Channels', 'Direct allocation agreements with leading server, networking, and silicon manufacturers.'],
      ['BOM Engineering Checks', 'Technical validation of bills of materials to catch transceiver, rail, and power mismatches early.'],
      ['Lifecycle & EOL Transitions', 'Proactive replacement mapping when legacy SKUs reach end-of-sale or extended lead times.'],
      ['Multi-Vendor Consolidation', 'Single-invoice procurement uniting compute, switching, and accessories into one shipment.'],
      ['Serial & Warranty Verification', 'Authentic OEM serial registration and factory warranty traceability on every dispatched unit.'],
    ],
  },
  {
    sort_order: 4,
    title: 'Staging & Logistics',
    icon: 'logistics',
    items: [
      ['Pre-Shipment Burn-In Testing', 'Power-on diagnostics, memory checks, and firmware baselining inside our clean staging bays.'],
      ['Custom Rack Integration', 'Pre-wired, labeled, and balanced server cabinets delivered ready to roll onto the data center floor.'],
      ['Global Freight & Customs', 'Door-to-door air and sea logistics with commercial invoicing, HS classification, and compliance docs.'],
      ['Bonded Regional Warehousing', 'Strategic buffer stock held close to deployment sites for rapid multi-phase rollouts.'],
      ['Anti-Static Protective Packing', 'Shock-monitored pallets and ESD-safe packaging engineered for sensitive enterprise hardware.'],
    ],
  },
  {
    sort_order: 5,
    title: 'Supply Chain Control',
    icon: 'supply',
    items: [
      ['Real-Time Allocation Tracking', 'Live visibility into stock reservations, factory build dates, and in-transit milestones.'],
      ['Buffer Stock Programs', 'Dedicated inventory commitments that insulate critical infrastructure projects from lead-time spikes.'],
      ['Automated Reorder Triggers', 'Threshold-based replenishment for standardized branch kits, spares, and consumables.'],
      ['Quality & Compliance Audits', 'Strict incoming inspection, batch traceability, and ISO-aligned handling across every hub.'],
      ['Predictable SLA Fulfillment', 'Defined dispatch windows and escalation paths backed by dedicated logistics coordinators.'],
    ],
  },
  {
    sort_order: 6,
    title: 'Partner Enablement',
    icon: 'partners',
    items: [
      ['System Integrator Pricing', 'Tiered volume terms, deal registration support, and project-specific margin protection.'],
      ['Pre-Sales Solutions Desk', 'Certified engineers assisting resellers with sizing, rack diagrams, and power budgets.'],
      ['White-Label Drop Shipping', 'Blind fulfillment with partner packing slips and custom asset tags straight to end-client sites.'],
      ['Flexible Trade Credit', 'Structured net terms and multi-currency invoicing tailored for enterprise project cycles.'],
      ['Demo & PoC Hardware Pools', 'Evaluation hardware units that accelerate technical sign-off before full procurement.'],
    ],
  },
  {
    sort_order: 7,
    title: 'Lifecycle & RMA',
    icon: 'lifecycle',
    items: [
      ['Advance Hardware Replacement', 'Next-business-day swap units dispatched from regional spares pools to minimize downtime.'],
      ['Streamlined RMA Handling', 'Single-point warranty claims and OEM coordination without multi-vendor ticket handoffs.'],
      ['Spare Parts Kit Management', 'Curated critical-spares bundles covering fans, power supplies, drives, and optics.'],
      ['Refresh & Decommissioning', 'Coordinated hardware swaps and certified asset recovery during infrastructure upgrades.'],
      ['Documentation & Asset Logs', 'Complete serial manifests, test certificates, and warranty schedules archived per order.'],
    ],
  },
];

async function initDatabase() {
  const dbName = process.env.DB_NAME || 'fpg_cms';
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });

  try {
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbName.replace(/`/g, '')}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    );
    await conn.changeUser({ database: dbName });

    const schemaSql = await fs.readFile(path.join(__dirname, 'schema.sql'), 'utf8');
    await conn.query(schemaSql);

    // Seed site_settings if empty
    const [settingsRows] = await conn.query('SELECT id FROM site_settings WHERE id = 1');
    if (settingsRows.length === 0) {
      await conn.query(
        `INSERT INTO site_settings
          (id, hub_title, company_name, rail_label, backdrop_url, contact_email, contact_phone, headquarters, cta_label, cta_href)
         VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          SEED_SETTINGS.hub_title,
          SEED_SETTINGS.company_name,
          SEED_SETTINGS.rail_label,
          SEED_SETTINGS.backdrop_url,
          SEED_SETTINGS.contact_email,
          SEED_SETTINGS.contact_phone,
          SEED_SETTINGS.headquarters,
          SEED_SETTINGS.cta_label,
          SEED_SETTINGS.cta_href,
        ],
      );
      console.log('Seeded default site_settings.');
    }

    // Seed slices + slice_items if empty
    const [sliceRows] = await conn.query('SELECT COUNT(*) AS cnt FROM slices');
    if (sliceRows[0].cnt === 0) {
      for (const slice of SEED_SLICES) {
        const [res] = await conn.query(
          'INSERT INTO slices (sort_order, title, icon) VALUES (?, ?, ?)',
          [slice.sort_order, slice.title, slice.icon],
        );
        const sliceId = res.insertId;
        for (let i = 0; i < slice.items.length; i++) {
          const [title, description] = slice.items[i];
          await conn.query(
            'INSERT INTO slice_items (slice_id, sort_order, title, description) VALUES (?, ?, ?, ?)',
            [sliceId, i + 1, title, description],
          );
        }
      }
      console.log(`Seeded ${SEED_SLICES.length} slices with orbital points.`);
    }

    // Seed nav_links if empty
    const [navRows] = await conn.query('SELECT COUNT(*) AS cnt FROM nav_links');
    if (navRows[0].cnt === 0) {
      for (const link of SEED_NAV_LINKS) {
        await conn.query(
          'INSERT INTO nav_links (sort_order, label, href, description) VALUES (?, ?, ?, ?)',
          [link.sort_order, link.label, link.href, link.description],
        );
      }
      console.log(`Seeded ${SEED_NAV_LINKS.length} navigation links.`);
    }

    // Seed initial admin user if empty
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@flowpointglobal.com').trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
    const [adminRows] = await conn.query('SELECT id FROM admin_users WHERE email = ?', [adminEmail]);
    if (adminRows.length === 0) {
      await conn.query('INSERT INTO admin_users (email, password_hash) VALUES (?, ?)', [
        adminEmail,
        hashPassword(adminPassword),
      ]);
      console.log(`Seeded admin account: ${adminEmail}`);
    }

    console.log('FPG MySQL CMS database initialization complete.');
  } finally {
    await conn.end();
  }
}

initDatabase().catch((err) => {
  console.error('Failed to initialize MySQL database:', err.message);
  process.exit(1);
});
