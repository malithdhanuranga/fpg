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
      label: 'Enterprise & Cloud',
      href: '#slice-0',
      description: 'Infrastructure, multi-cloud aggregation, and AI systems',
    },
    {
      id: 2,
      sortOrder: 2,
      label: 'Cybersecurity & Mobility',
      href: '#slice-2',
      description: 'Zero-trust defense, commercial PCs, and enterprise devices',
    },
    {
      id: 3,
      sortOrder: 3,
      label: 'Logistics & Partners',
      href: '#slice-5',
      description: 'End-to-end 3PL fulfillment, financing, and channel enablement',
    },
  ],
  slices: [
    {
      id: 1,
      sortOrder: 1,
      title: 'Enterprise Infrastructure',
      icon: 'server',
      items: [
        {
          id: 101,
          sliceId: 1,
          sortOrder: 1,
          title: 'Servers & Compute',
          description:
            'High-density rack, tower, and hyperconverged systems sourced from tier-one OEMs for mission-critical enterprise workloads.',
        },
        {
          id: 102,
          sliceId: 1,
          sortOrder: 2,
          title: 'Enterprise Storage & Data',
          description:
            'All-flash arrays, SAN/NAS platforms, and backup appliances engineered for predictable throughput and rapid recovery.',
        },
        {
          id: 103,
          sliceId: 1,
          sortOrder: 3,
          title: 'Networking & SDN',
          description:
            'Core switches, enterprise routers, software-defined networking, and high-density Wi-Fi 7 built for modern campuses.',
        },
        {
          id: 104,
          sliceId: 1,
          sortOrder: 4,
          title: 'Data Center Solutions',
          description:
            'Turnkey racks, precision power, UPS systems, and structured fiber infrastructure delivered ready for deployment.',
        },
        {
          id: 105,
          sliceId: 1,
          sortOrder: 5,
          title: 'IT Operations & Virtualization',
          description:
            'Software-defined infrastructure and unified management suites that simplify hybrid operations at scale.',
        },
      ],
    },
    {
      id: 2,
      sortOrder: 2,
      title: 'Cloud & AI',
      icon: 'cloud',
      items: [
        {
          id: 201,
          sliceId: 2,
          sortOrder: 1,
          title: 'Multi-Cloud Aggregation',
          description:
            'Simplified procurement, billing, and subscription management across leading hyperscale cloud platforms.',
        },
        {
          id: 202,
          sliceId: 2,
          sortOrder: 2,
          title: 'Cloud Migration & Architecture',
          description:
            'Workload assessment, landing-zone design, and smooth transitions from on-premises systems to hybrid cloud.',
        },
        {
          id: 203,
          sliceId: 2,
          sortOrder: 3,
          title: 'Enterprise AI Infrastructure',
          description:
            'GPU-accelerated servers, high-speed interconnects, and AI-ready compute clusters sized for production workloads.',
        },
        {
          id: 204,
          sliceId: 2,
          sortOrder: 4,
          title: 'Data & Analytics Platforms',
          description:
            'Modern data lakehouses, governance pipelines, and analytics stacks that turn raw telemetry into business decisions.',
        },
        {
          id: 205,
          sliceId: 2,
          sortOrder: 5,
          title: 'Managed Cloud FinOps',
          description:
            'Ongoing cost optimization, license governance, and operational support across growing enterprise cloud estates.',
        },
      ],
    },
    {
      id: 3,
      sortOrder: 3,
      title: 'Cybersecurity',
      icon: 'security',
      items: [
        {
          id: 301,
          sliceId: 3,
          sortOrder: 1,
          title: 'Network & Perimeter Defense',
          description:
            'Next-generation firewalls, SD-WAN security appliances, and zero-trust access built for distributed branches.',
        },
        {
          id: 302,
          sliceId: 3,
          sortOrder: 2,
          title: 'Endpoint Detection & Response',
          description:
            'Proactive EDR and XDR protection defending workstations, servers, and remote fleets against modern threats.',
        },
        {
          id: 303,
          sliceId: 3,
          sortOrder: 3,
          title: 'Cloud & Workload Security',
          description:
            'Continuous posture management, container defense, and API protection across hybrid and multi-cloud apps.',
        },
        {
          id: 304,
          sliceId: 3,
          sortOrder: 4,
          title: 'Identity & Access Control',
          description:
            'Centralized IAM, multi-factor authentication, and privileged access governance for enterprise compliance.',
        },
        {
          id: 305,
          sliceId: 3,
          sortOrder: 5,
          title: 'SIEM, SOC & Threat Intelligence',
          description:
            'Real-time event correlation, automated threat hunting, and unified incident response frameworks.',
        },
      ],
    },
    {
      id: 4,
      sortOrder: 4,
      title: 'Endpoint & Mobility',
      icon: 'mobility',
      items: [
        {
          id: 401,
          sliceId: 4,
          sortOrder: 1,
          title: 'Commercial PCs & Workstations',
          description:
            'Business laptops, desktops, and engineering workstations pre-imaged and configured to corporate standards.',
        },
        {
          id: 402,
          sliceId: 4,
          sortOrder: 2,
          title: 'Smartphones & Enterprise Mobility',
          description:
            'Leading mobile handsets, rugged tablets, and wearables distributed across retail and enterprise channels.',
        },
        {
          id: 403,
          sliceId: 4,
          sortOrder: 3,
          title: 'Printing & Imaging Systems',
          description:
            'Commercial multifunction printers, managed print hardware, and authentic OEM consumables at scale.',
        },
        {
          id: 404,
          sliceId: 4,
          sortOrder: 4,
          title: 'Collaboration & AV Hardware',
          description:
            'Conference room displays, unified communications gear, and hybrid-workplace peripherals ready for rollout.',
        },
        {
          id: 405,
          sliceId: 4,
          sortOrder: 5,
          title: 'Device Lifecycle & MDM',
          description:
            'Zero-touch enrollment, fleet refresh programs, and warranty continuity across every deployed endpoint.',
        },
      ],
    },
    {
      id: 5,
      sortOrder: 5,
      title: 'Energy & Renewables',
      icon: 'energy',
      items: [
        {
          id: 501,
          sliceId: 5,
          sortOrder: 1,
          title: 'High-Efficiency Solar Modules',
          description:
            'Tier-one photovoltaic panels sourced for commercial rooftops, industrial facilities, and utility projects.',
        },
        {
          id: 502,
          sliceId: 5,
          sortOrder: 2,
          title: 'Hybrid & String Inverters',
          description:
            'Reliable grid-tied and hybrid power conversion hardware engineered for high-yield clean energy systems.',
        },
        {
          id: 503,
          sliceId: 5,
          sortOrder: 3,
          title: 'Battery Storage Systems',
          description:
            'Commercial and industrial energy storage units providing peak shaving and resilient backup power.',
        },
        {
          id: 504,
          sliceId: 5,
          sortOrder: 4,
          title: 'Power Distribution & Protection',
          description:
            'Certified DC/AC switchgear, surge protection, and monitoring gear for compliant solar installations.',
        },
        {
          id: 505,
          sliceId: 5,
          sortOrder: 5,
          title: 'Clean Energy Project Kits',
          description:
            'Pre-engineered solar and backup bundles consolidated into single-shipment deliveries for EPC partners.',
        },
      ],
    },
    {
      id: 6,
      sortOrder: 6,
      title: 'Supply Chain & Logistics',
      icon: 'logistics',
      items: [
        {
          id: 601,
          sliceId: 6,
          sortOrder: 1,
          title: 'End-to-End 3PL Fulfillment',
          description:
            'Integrated warehousing, inventory control, and last-mile distribution tailored for high-value tech cargo.',
        },
        {
          id: 602,
          sliceId: 6,
          sortOrder: 2,
          title: 'Automated Distribution Hubs',
          description:
            'Regional bonded warehouses with barcode traceability, ESD-safe handling, and strict stock accuracy.',
        },
        {
          id: 603,
          sliceId: 6,
          sortOrder: 3,
          title: 'Pre-Shipment Staging & Testing',
          description:
            'Firmware baselining, burn-in diagnostics, and custom rack integration before equipment leaves our bay.',
        },
        {
          id: 604,
          sliceId: 6,
          sortOrder: 4,
          title: 'Global Freight & Customs',
          description:
            'Air and sea forwarding with HS classification, import compliance, and complete commercial documentation.',
        },
        {
          id: 605,
          sliceId: 6,
          sortOrder: 5,
          title: 'Reverse Logistics & RMA',
          description:
            'Fast warranty returns, advance hardware replacements, and streamlined OEM repair coordination.',
        },
      ],
    },
    {
      id: 7,
      sortOrder: 7,
      title: 'Partner Ecosystem',
      icon: 'partners',
      items: [
        {
          id: 701,
          sliceId: 7,
          sortOrder: 1,
          title: 'Value-Added Distribution',
          description:
            'Connecting global technology OEMs with system integrators, VARs, and retail channels across key markets.',
        },
        {
          id: 702,
          sliceId: 7,
          sortOrder: 2,
          title: 'Digital B2B Partner Portal',
          description:
            'Real-time inventory visibility, instant quoting, digital ordering, and invoice tracking in one workspace.',
        },
        {
          id: 703,
          sliceId: 7,
          sortOrder: 3,
          title: 'Pre-Sales Solutions Engineering',
          description:
            'Certified architects helping partners validate BOMs, design solutions, and win complex enterprise tenders.',
        },
        {
          id: 704,
          sliceId: 7,
          sortOrder: 4,
          title: 'Flexible Channel Financing',
          description:
            'Structured trade credit, project-aligned net terms, and multi-currency billing that unlock larger deals.',
        },
        {
          id: 705,
          sliceId: 7,
          sortOrder: 5,
          title: 'Enablement & Technical Training',
          description:
            'Hands-on OEM certifications, proof-of-concept demo pools, and co-marketing programs for channel resellers.',
        },
      ],
    },
  ],
};
