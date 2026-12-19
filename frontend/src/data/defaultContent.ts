import type { CmsContent } from '../types/cms';

export const DEFAULT_CMS_CONTENT: CmsContent = {
  source: 'fallback',
  settings: {
    id: 1,
    hubTitle: 'FPG',
    companyName: 'Flow Point Global Pvt Ltd',
    railLabel: 'Flow Point Global',
    backdropUrl: '/assets/fpg-backdrop.jpg',
    contactEmail: 'sales@flowpointglobal.com',
    contactPhone: '+94703030999',
    headquarters: 'Global Distribution & Staging Hubs',
    ctaLabel: 'Contact Us',
    ctaHref: '/contact',
  },
  navLinks: [
    {
      id: 1,
      sortOrder: 1,
      label: 'Hardware Catalog',
      href: '#slice-0',
      description: 'Enterprise servers, storage, and edge systems',
    },
    {
      id: 2,
      sortOrder: 2,
      label: 'Staging & Logistics',
      href: '#slice-3',
      description: 'Pre-shipment burn-in, rack integration, and global freight',
    },
    {
      id: 3,
      sortOrder: 3,
      label: 'Partner Program',
      href: '#slice-5',
      description: 'Volume pricing, deal registration, and drop shipping',
    },
  ],
  slices: [
    {
      id: 1,
      sortOrder: 1,
      title: 'Enterprise Hardware',
      icon: 'server',
      items: [
        {
          id: 101,
          sliceId: 1,
          sortOrder: 1,
          title: 'Compute & Rack Servers',
          description:
            'Certified 1U to 4U rack and blade servers staged with verified firmware and tested power redundancies.',
        },
        {
          id: 102,
          sliceId: 1,
          sortOrder: 2,
          title: 'Storage Arrays & NVMe',
          description:
            'High-throughput SAN, NAS, and all-flash arrays sized for enterprise workloads and predictable IOPS.',
        },
        {
          id: 103,
          sliceId: 1,
          sortOrder: 3,
          title: 'Edge & Industrial Systems',
          description:
            'Ruggedized compute nodes and fanless gateways built for harsh industrial and branch environments.',
        },
        {
          id: 104,
          sliceId: 1,
          sortOrder: 4,
          title: 'Workstations & Endpoints',
          description:
            'Configured engineering workstations and commercial laptops pre-imaged before dispatch.',
        },
        {
          id: 105,
          sliceId: 1,
          sortOrder: 5,
          title: 'Power & Cooling Units',
          description:
            'Enterprise UPS systems, smart PDUs, and precision rack cooling engineered for continuous uptime.',
        },
      ],
    },
    {
      id: 2,
      sortOrder: 2,
      title: 'Networking & Fiber',
      icon: 'network',
      items: [
        {
          id: 201,
          sliceId: 2,
          sortOrder: 1,
          title: 'Core & Aggregation Switches',
          description:
            'Multi-gigabit and 100G/400G managed switches sourced directly from tier-one OEM channels.',
        },
        {
          id: 202,
          sliceId: 2,
          sortOrder: 2,
          title: 'Enterprise Wireless & Wi-Fi 7',
          description:
            'High-density access points and controllers engineered for campuses, warehouses, and offices.',
        },
        {
          id: 203,
          sliceId: 2,
          sortOrder: 3,
          title: 'Optical Transceivers & Fiber',
          description:
            'Verified SFP+, QSFP28, and pre-terminated fiber assemblies tested for signal integrity.',
        },
        {
          id: 204,
          sliceId: 2,
          sortOrder: 4,
          title: 'SD-WAN & Security Appliances',
          description:
            'Next-generation firewalls and branch routers pre-staged for rapid zero-touch rollout.',
        },
        {
          id: 205,
          sliceId: 2,
          sortOrder: 5,
          title: 'Structured Cabling Kits',
          description:
            'Certified patch panels, racks, and cable management bundles shipped ready for installation.',
        },
      ],
    },
    {
      id: 3,
      sortOrder: 3,
      title: 'OEM Sourcing',
      icon: 'sourcing',
      items: [
        {
          id: 301,
          sliceId: 3,
          sortOrder: 1,
          title: 'Authorized Vendor Channels',
          description:
            'Direct allocation agreements with leading server, networking, and silicon manufacturers.',
        },
        {
          id: 302,
          sliceId: 3,
          sortOrder: 2,
          title: 'BOM Engineering Checks',
          description:
            'Technical validation of bills of materials to catch transceiver, rail, and power mismatches early.',
        },
        {
          id: 303,
          sliceId: 3,
          sortOrder: 3,
          title: 'Lifecycle & EOL Transitions',
          description:
            'Proactive replacement mapping when legacy SKUs reach end-of-sale or extended lead times.',
        },
        {
          id: 304,
          sliceId: 3,
          sortOrder: 4,
          title: 'Multi-Vendor Consolidation',
          description:
            'Single-invoice procurement uniting compute, switching, and accessories into one shipment.',
        },
        {
          id: 305,
          sliceId: 3,
          sortOrder: 5,
          title: 'Serial & Warranty Verification',
          description:
            'Authentic OEM serial registration and factory warranty traceability on every dispatched unit.',
        },
      ],
    },
    {
      id: 4,
      sortOrder: 4,
      title: 'Staging & Logistics',
      icon: 'logistics',
      items: [
        {
          id: 401,
          sliceId: 4,
          sortOrder: 1,
          title: 'Pre-Shipment Burn-In Testing',
          description:
            'Power-on diagnostics, memory checks, and firmware baselining inside our clean staging bays.',
        },
        {
          id: 402,
          sliceId: 4,
          sortOrder: 2,
          title: 'Custom Rack Integration',
          description:
            'Pre-wired, labeled, and balanced server cabinets delivered ready to roll onto the data center floor.',
        },
        {
          id: 403,
          sliceId: 4,
          sortOrder: 3,
          title: 'Global Freight & Customs',
          description:
            'Door-to-door air and sea logistics with commercial invoicing, HS classification, and compliance docs.',
        },
        {
          id: 404,
          sliceId: 4,
          sortOrder: 4,
          title: 'Bonded Regional Warehousing',
          description:
            'Strategic buffer stock held close to deployment sites for rapid multi-phase rollouts.',
        },
        {
          id: 405,
          sliceId: 4,
          sortOrder: 5,
          title: 'Anti-Static Protective Packing',
          description:
            'Shock-monitored pallets and ESD-safe packaging engineered for sensitive enterprise hardware.',
        },
      ],
    },
    {
      id: 5,
      sortOrder: 5,
      title: 'Supply Chain Control',
      icon: 'supply',
      items: [
        {
          id: 501,
          sliceId: 5,
          sortOrder: 1,
          title: 'Real-Time Allocation Tracking',
          description:
            'Live visibility into stock reservations, factory build dates, and in-transit milestones.',
        },
        {
          id: 502,
          sliceId: 5,
          sortOrder: 2,
          title: 'Buffer Stock Programs',
          description:
            'Dedicated inventory commitments that insulate critical infrastructure projects from lead-time spikes.',
        },
        {
          id: 503,
          sliceId: 5,
          sortOrder: 3,
          title: 'Automated Reorder Triggers',
          description:
            'Threshold-based replenishment for standardized branch kits, spares, and consumables.',
        },
        {
          id: 504,
          sliceId: 5,
          sortOrder: 4,
          title: 'Quality & Compliance Audits',
          description:
            'Strict incoming inspection, batch traceability, and ISO-aligned handling across every hub.',
        },
        {
          id: 505,
          sliceId: 5,
          sortOrder: 5,
          title: 'Predictable SLA Fulfillment',
          description:
            'Defined dispatch windows and escalation paths backed by dedicated logistics coordinators.',
        },
      ],
    },
    {
      id: 6,
      sortOrder: 6,
      title: 'Partner Enablement',
      icon: 'partners',
      items: [
        {
          id: 601,
          sliceId: 6,
          sortOrder: 1,
          title: 'System Integrator Pricing',
          description:
            'Tiered volume terms, deal registration support, and project-specific margin protection.',
        },
        {
          id: 602,
          sliceId: 6,
          sortOrder: 2,
          title: 'Pre-Sales Solutions Desk',
          description:
            'Certified engineers assisting resellers with sizing, rack diagrams, and power budgets.',
        },
        {
          id: 603,
          sliceId: 6,
          sortOrder: 3,
          title: 'White-Label Drop Shipping',
          description:
            'Blind fulfillment with partner packing slips and custom asset tags straight to end-client sites.',
        },
        {
          id: 604,
          sliceId: 6,
          sortOrder: 4,
          title: 'Flexible Trade Credit',
          description:
            'Structured net terms and multi-currency invoicing tailored for enterprise project cycles.',
        },
        {
          id: 605,
          sliceId: 6,
          sortOrder: 5,
          title: 'Demo & PoC Hardware Pools',
          description:
            'Evaluation hardware units that accelerate technical sign-off before full procurement.',
        },
      ],
    },
    {
      id: 7,
      sortOrder: 7,
      title: 'Lifecycle & RMA',
      icon: 'lifecycle',
      items: [
        {
          id: 701,
          sliceId: 7,
          sortOrder: 1,
          title: 'Advance Hardware Replacement',
          description:
            'Next-business-day swap units dispatched from regional spares pools to minimize downtime.',
        },
        {
          id: 702,
          sliceId: 7,
          sortOrder: 2,
          title: 'Streamlined RMA Handling',
          description:
            'Single-point warranty claims and OEM coordination without multi-vendor ticket handoffs.',
        },
        {
          id: 703,
          sliceId: 7,
          sortOrder: 3,
          title: 'Spare Parts Kit Management',
          description:
            'Curated critical-spares bundles covering fans, power supplies, drives, and optics.',
        },
        {
          id: 704,
          sliceId: 7,
          sortOrder: 4,
          title: 'Refresh & Decommissioning',
          description:
            'Coordinated hardware swaps and certified asset recovery during infrastructure upgrades.',
        },
        {
          id: 705,
          sliceId: 7,
          sortOrder: 5,
          title: 'Documentation & Asset Logs',
          description:
            'Complete serial manifests, test certificates, and warranty schedules archived per order.',
        },
      ],
    },
  ],
};
