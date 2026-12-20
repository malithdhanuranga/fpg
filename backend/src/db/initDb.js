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
    label: 'Enterprise & Cloud',
    href: '#slice-0',
    description: 'Infrastructure, multi-cloud aggregation, and AI systems',
  },
  {
    sort_order: 2,
    label: 'Cybersecurity & Mobility',
    href: '#slice-2',
    description: 'Zero-trust defense, commercial PCs, and enterprise devices',
  },
  {
    sort_order: 3,
    label: 'Logistics & Partners',
    href: '#slice-5',
    description: 'End-to-end 3PL fulfillment, financing, and channel enablement',
  },
];

const SEED_SLICES = [
  {
    sort_order: 1,
    title: 'Enterprise Infrastructure',
    icon: 'server',
    items: [
      ['Servers & Compute', 'High-density rack, tower, and hyperconverged systems sourced from tier-one OEMs for mission-critical enterprise workloads.'],
      ['Enterprise Storage & Data', 'All-flash arrays, SAN/NAS platforms, and backup appliances engineered for predictable throughput and rapid recovery.'],
      ['Networking & SDN', 'Core switches, enterprise routers, software-defined networking, and high-density Wi-Fi 7 built for modern campuses.'],
      ['Data Center Solutions', 'Turnkey racks, precision power, UPS systems, and structured fiber infrastructure delivered ready for deployment.'],
      ['IT Operations & Virtualization', 'Software-defined infrastructure and unified management suites that simplify hybrid operations at scale.'],
    ],
  },
  {
    sort_order: 2,
    title: 'Cloud & AI',
    icon: 'cloud',
    items: [
      ['Multi-Cloud Aggregation', 'Simplified procurement, billing, and subscription management across leading hyperscale cloud platforms.'],
      ['Cloud Migration & Architecture', 'Workload assessment, landing-zone design, and smooth transitions from on-premises systems to hybrid cloud.'],
      ['Enterprise AI Infrastructure', 'GPU-accelerated servers, high-speed interconnects, and AI-ready compute clusters sized for production workloads.'],
      ['Data & Analytics Platforms', 'Modern data lakehouses, governance pipelines, and analytics stacks that turn raw telemetry into business decisions.'],
      ['Managed Cloud FinOps', 'Ongoing cost optimization, license governance, and operational support across growing enterprise cloud estates.'],
    ],
  },
  {
    sort_order: 3,
    title: 'Cybersecurity',
    icon: 'security',
    items: [
      ['Network & Perimeter Defense', 'Next-generation firewalls, SD-WAN security appliances, and zero-trust access built for distributed branches.'],
      ['Endpoint Detection & Response', 'Proactive EDR and XDR protection defending workstations, servers, and remote fleets against modern threats.'],
      ['Cloud & Workload Security', 'Continuous posture management, container defense, and API protection across hybrid and multi-cloud apps.'],
      ['Identity & Access Control', 'Centralized IAM, multi-factor authentication, and privileged access governance for enterprise compliance.'],
      ['SIEM, SOC & Threat Intelligence', 'Real-time event correlation, automated threat hunting, and unified incident response frameworks.'],
    ],
  },
  {
    sort_order: 4,
    title: 'Endpoint & Mobility',
    icon: 'mobility',
    items: [
      ['Commercial PCs & Workstations', 'Business laptops, desktops, and engineering workstations pre-imaged and configured to corporate standards.'],
      ['Smartphones & Enterprise Mobility', 'Leading mobile handsets, rugged tablets, and wearables distributed across retail and enterprise channels.'],
      ['Printing & Imaging Systems', 'Commercial multifunction printers, managed print hardware, and authentic OEM consumables at scale.'],
      ['Collaboration & AV Hardware', 'Conference room displays, unified communications gear, and hybrid-workplace peripherals ready for rollout.'],
      ['Device Lifecycle & MDM', 'Zero-touch enrollment, fleet refresh programs, and warranty continuity across every deployed endpoint.'],
    ],
  },
  {
    sort_order: 5,
    title: 'Energy & Renewables',
    icon: 'energy',
    items: [
      ['High-Efficiency Solar Modules', 'Tier-one photovoltaic panels sourced for commercial rooftops, industrial facilities, and utility projects.'],
      ['Hybrid & String Inverters', 'Reliable grid-tied and hybrid power conversion hardware engineered for high-yield clean energy systems.'],
      ['Battery Storage Systems', 'Commercial and industrial energy storage units providing peak shaving and resilient backup power.'],
      ['Power Distribution & Protection', 'Certified DC/AC switchgear, surge protection, and monitoring gear for compliant solar installations.'],
      ['Clean Energy Project Kits', 'Pre-engineered solar and backup bundles consolidated into single-shipment deliveries for EPC partners.'],
    ],
  },
  {
    sort_order: 6,
    title: 'Supply Chain & Logistics',
    icon: 'logistics',
    items: [
      ['End-to-End 3PL Fulfillment', 'Integrated warehousing, inventory control, and last-mile distribution tailored for high-value tech cargo.'],
      ['Automated Distribution Hubs', 'Regional bonded warehouses with barcode traceability, ESD-safe handling, and strict stock accuracy.'],
      ['Pre-Shipment Staging & Testing', 'Firmware baselining, burn-in diagnostics, and custom rack integration before equipment leaves our bay.'],
      ['Global Freight & Customs', 'Air and sea forwarding with HS classification, import compliance, and complete commercial documentation.'],
      ['Reverse Logistics & RMA', 'Fast warranty returns, advance hardware replacements, and streamlined OEM repair coordination.'],
    ],
  },
  {
    sort_order: 7,
    title: 'Partner Ecosystem',
    icon: 'partners',
    items: [
      ['Value-Added Distribution', 'Connecting global technology OEMs with system integrators, VARs, and retail channels across key markets.'],
      ['Digital B2B Partner Portal', 'Real-time inventory visibility, instant quoting, digital ordering, and invoice tracking in one workspace.'],
      ['Pre-Sales Solutions Engineering', 'Certified architects helping partners validate BOMs, design solutions, and win complex enterprise tenders.'],
      ['Flexible Channel Financing', 'Structured trade credit, project-aligned net terms, and multi-currency billing that unlock larger deals.'],
      ['Enablement & Technical Training', 'Hands-on OEM certifications, proof-of-concept demo pools, and co-marketing programs for channel resellers.'],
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
