import type { SliceIconKey } from '../types/cms';

export interface SolutionMeta {
  slug: string;
  sliceIndex: number;
  title: string;
  icon: SliceIconKey;
  tagline: string;
  overview: string;
  industries: string[];
  businessScale: ('Enterprise' | 'Mid-Market' | 'System Integrators')[];
  deliverables: string[];
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export interface BrandPartner {
  id: number;
  name: string;
  category: 'Compute & Storage' | 'Networking & Security' | 'Cloud & AI' | 'Endpoints & Print' | 'Clean Energy';
  tier: string;
  focus: string;
}

export interface CaseStudyItem {
  id: number;
  title: string;
  industry: string;
  pillarSlug: string;
  summary: string;
  outcome: string;
  publishedAt: string;
}

export interface BrochureItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  specs: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
}

export interface JobOpening {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
}

export const SLICE_SLUGS: string[] = [
  'enterprise-infrastructure',
  'cloud-and-ai',
  'cybersecurity',
  'endpoint-and-mobility',
  'energy-and-renewables',
  'supply-chain-and-logistics',
  'partner-ecosystem',
];

export const SOLUTIONS_META: SolutionMeta[] = [
  {
    slug: 'enterprise-infrastructure',
    sliceIndex: 0,
    title: 'Enterprise Infrastructure',
    icon: 'server',
    tagline: 'Mission-critical compute, storage, and software-defined networking sourced from tier-one OEMs.',
    overview:
      'Flow Point Global Pvt Ltd supplies validated data center hardware from single-rack branch servers to multi-cabinet enterprise cores. Every bill of materials is cross-checked for rail, optic, and power compatibility prior to dispatch.',
    industries: ['Banking & Finance', 'Telecom', 'Healthcare', 'Public Sector'],
    businessScale: ['Enterprise', 'System Integrators'],
    deliverables: [
      'BOM validation and cross-vendor compatibility engineering',
      'Pre-shipment firmware baselining and burn-in verification',
      'Direct OEM warranty registration and serial traceability',
      'Turnkey rack integration with labeled cabling and power redundancy',
    ],
  },
  {
    slug: 'cloud-and-ai',
    sliceIndex: 1,
    title: 'Cloud & AI',
    icon: 'cloud',
    tagline: 'Multi-cloud aggregation, GPU-ready infrastructure, and FinOps governance for modern workloads.',
    overview:
      'Accelerate hybrid cloud and enterprise AI initiatives with consolidated hyperscaler procurement, GPU compute clusters, and structured data lakehouse stacks backed by certified cloud architects.',
    industries: ['Banking & Finance', 'Telecom', 'Retail & Logistics', 'Healthcare'],
    businessScale: ['Enterprise', 'Mid-Market', 'System Integrators'],
    deliverables: [
      'Unified multi-cloud billing and subscription management',
      'GPU server sizing, liquid/air cooling planning, and high-speed fabric',
      'Landing-zone architecture and zero-disruption migration blueprints',
      'Ongoing cloud FinOps audits and license governance',
    ],
  },
  {
    slug: 'cybersecurity',
    sliceIndex: 2,
    title: 'Cybersecurity',
    icon: 'security',
    tagline: 'Zero-trust perimeter defense, endpoint detection, and cloud posture protection at enterprise scale.',
    overview:
      'Protect distributed branches, hybrid clouds, and critical infrastructure with vetted next-generation firewalls, EDR/XDR platforms, identity controls, and centralized SIEM telemetry.',
    industries: ['Banking & Finance', 'Healthcare', 'Public Sector', 'Telecom'],
    businessScale: ['Enterprise', 'Mid-Market', 'System Integrators'],
    deliverables: [
      'Next-generation firewall and SD-WAN security pre-staging',
      'Enterprise EDR/XDR and ransomware resilience stacks',
      'Identity, MFA, and privileged access governance solutions',
      'Multi-cloud workload protection and SOC telemetry integration',
    ],
  },
  {
    slug: 'endpoint-and-mobility',
    sliceIndex: 3,
    title: 'Endpoint & Mobility',
    icon: 'mobility',
    tagline: 'Commercial PCs, rugged mobility, enterprise print, and hybrid collaboration gear ready for rollout.',
    overview:
      'Standardize workforce technology across offices, field teams, and retail floors. FPG consolidates commercial laptops, smartphones, multifunction printers, and meeting-room AV with zero-touch MDM enrollment.',
    industries: ['Retail & Logistics', 'Manufacturing', 'Healthcare', 'Banking & Finance'],
    businessScale: ['Enterprise', 'Mid-Market', 'System Integrators'],
    deliverables: [
      'Pre-imaged commercial laptops and engineering workstations',
      'Enterprise smartphone, rugged tablet, and wearable fleet supply',
      'Managed print hardware and authentic OEM consumables',
      'Zero-touch MDM provisioning and lifecycle refresh programs',
    ],
  },
  {
    slug: 'energy-and-renewables',
    sliceIndex: 4,
    title: 'Energy & Renewables',
    icon: 'energy',
    tagline: 'Commercial solar modules, hybrid inverters, and industrial battery storage consolidated for EPCs.',
    overview:
      'Support clean-energy transitions and resilient facility power with tier-one photovoltaic panels, string and hybrid inverters, industrial BESS cabinets, and certified DC/AC protection kits.',
    industries: ['Manufacturing', 'Retail & Logistics', 'Public Sector', 'Telecom'],
    businessScale: ['Enterprise', 'Mid-Market', 'System Integrators'],
    deliverables: [
      'Tier-one solar modules and commercial rooftop kits',
      'Grid-tied and hybrid inverter allocations with factory warranties',
      'Industrial battery storage systems for peak shaving and backup',
      'Single-shipment EPC project consolidation and customs clearance',
    ],
  },
  {
    slug: 'supply-chain-and-logistics',
    sliceIndex: 5,
    title: 'Supply Chain & Logistics',
    icon: 'logistics',
    tagline: 'End-to-end 3PL warehousing, ESD-safe staging bays, and global freight engineered for tech cargo.',
    overview:
      'High-value hardware requires precision logistics. Our bonded regional hubs combine barcode-tracked inventory, pre-shipment burn-in testing, HS customs compliance, and rapid reverse-logistics RMA workflows.',
    industries: ['Telecom', 'Manufacturing', 'Retail & Logistics', 'Public Sector'],
    businessScale: ['Enterprise', 'System Integrators'],
    deliverables: [
      'Bonded regional warehousing with strict ESD-safe handling',
      'Pre-shipment power-on diagnostics and custom rack assembly',
      'Door-to-door air and sea freight with HS classification docs',
      'Advance hardware replacement and single-point RMA coordination',
    ],
  },
  {
    slug: 'partner-ecosystem',
    sliceIndex: 6,
    title: 'Partner Ecosystem',
    icon: 'partners',
    tagline: 'Value-added distribution, trade credit, and pre-sales engineering built to scale channel partners.',
    overview:
      'FPG empowers system integrators, VARs, MSPs, and EPC contractors with deal registration support, tiered volume pricing, flexible credit terms, white-label drop shipping, and technical enablement.',
    industries: ['Banking & Finance', 'Telecom', 'Manufacturing', 'Retail & Logistics'],
    businessScale: ['System Integrators', 'Mid-Market'],
    deliverables: [
      'Deal registration and project-specific margin protection',
      'Certified pre-sales architects for tender and BOM support',
      'Flexible trade credit and multi-currency invoicing',
      'Blind white-label drop shipping straight to end-client sites',
    ],
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'presales',
    number: '01',
    title: 'Pre-Sales Solutions Engineering',
    summary: 'Certified technical architects supporting partners and enterprise IT teams from initial sizing to final BOM sign-off.',
    capabilities: [
      'Multi-vendor bill-of-materials validation and compatibility audits',
      'Rack elevation, power budget, and thermal load calculations',
      'Proof-of-concept demo hardware allocation before procurement',
      'Tender compliance documentation and OEM reference architectures',
    ],
  },
  {
    id: 'logistics-3pl',
    number: '02',
    title: '3PL Warehousing & Staging Logistics',
    summary: 'Specialized technology fulfillment combining bonded inventory, clean staging bays, and global customs clearance.',
    capabilities: [
      'Power-on burn-in testing and standardized firmware baselining',
      'Pre-wired, labeled server cabinet integration ready for floor rollout',
      'Shock-monitored pallets and ESD-compliant protective packaging',
      'Air and sea freight forwarding with HS classification and certificates',
    ],
  },
  {
    id: 'channel-financing',
    number: '03',
    title: 'Channel Financing & Trade Credit',
    summary: 'Structured commercial terms designed around enterprise project milestones and multi-phase hardware rollouts.',
    capabilities: [
      'Structured net credit lines for qualified system integrators and VARs',
      'Multi-currency invoicing and consolidated multi-vendor billing',
      'Project-aligned payment schedules for large infrastructure tenders',
      'Dedicated commercial desk for rapid quote and PO turnaround',
    ],
  },
  {
    id: 'cloud-finops',
    number: '04',
    title: 'Cloud Aggregation & FinOps',
    summary: 'Centralized hyperscaler procurement, migration readiness, and ongoing spend governance across hybrid estates.',
    capabilities: [
      'Consolidated cloud subscription billing and seat management',
      'Workload assessment and hybrid landing-zone planning',
      'Monthly FinOps utilization reviews and right-sizing recommendations',
      'Security posture checks across cloud and on-premises workloads',
    ],
  },
  {
    id: 'digital-b2b',
    number: '05',
    title: 'Digital B2B Ordering & Allocation',
    summary: 'Streamlined procurement operations giving channel partners predictable stock visibility and order traceability.',
    capabilities: [
      'Live allocation tracking from factory build to regional hub arrival',
      'Dedicated buffer stock programs for recurring branch kits and spares',
      'Automated reorder thresholds for standardized enterprise SKUs',
      'Complete digital serial manifests and warranty schedules per shipment',
    ],
  },
  {
    id: 'lifecycle-rma',
    number: '06',
    title: 'Lifecycle, XaaS & RMA Support',
    summary: 'Continuous post-deployment assurance covering advance hardware swaps, warranty claims, and responsible refresh.',
    capabilities: [
      'Next-business-day advance replacement from regional spares pools',
      'Single-point RMA intake and direct OEM warranty coordination',
      'Curated critical-spares kits for drives, fans, PSUs, and optics',
      'Coordinated fleet refresh and certified asset decommissioning',
    ],
  },
];

export const DEFAULT_BRANDS: BrandPartner[] = [
  { id: 1, name: 'Enterprise Compute OEMs', category: 'Compute & Storage', tier: 'Authorized Channel', focus: '1U–4U rack servers, blade chassis, hyperconverged clusters, and all-flash SAN/NAS arrays.' },
  { id: 2, name: 'All-Flash & Backup Storage', category: 'Compute & Storage', tier: 'Enterprise Tier', focus: 'NVMe enterprise storage, immutable ransomware backup appliances, and archival systems.' },
  { id: 3, name: 'Core Switching & Campus Fabric', category: 'Networking & Security', tier: 'Authorized Channel', focus: 'Multi-gigabit campus switches, 100G/400G data center spine-leaf fabric, and Wi-Fi 7.' },
  { id: 4, name: 'Next-Gen Firewall & Zero-Trust', category: 'Networking & Security', tier: 'Security Specialist', focus: 'Enterprise NGFW, SD-WAN appliances, EDR/XDR platforms, and SIEM/SOC tooling.' },
  { id: 5, name: 'Hyperscale Cloud Platforms', category: 'Cloud & AI', tier: 'Cloud Aggregator', focus: 'Multi-cloud infrastructure subscriptions, enterprise workspace suites, and FinOps tooling.' },
  { id: 6, name: 'AI & Accelerated Compute', category: 'Cloud & AI', tier: 'Solutions Partner', focus: 'GPU-accelerated training/inference nodes, high-speed optical interconnects, and data lakehouses.' },
  { id: 7, name: 'Commercial PCs & Workstations', category: 'Endpoints & Print', tier: 'Volume Distributor', focus: 'Enterprise laptops, CAD/engineering workstations, monitors, and commercial docking stations.' },
  { id: 8, name: 'Enterprise Mobility & Print', category: 'Endpoints & Print', tier: 'Volume Distributor', focus: 'Rugged tablets, corporate smartphones, multifunction printers, and authentic OEM consumables.' },
  { id: 9, name: 'Tier-One Solar PV Modules', category: 'Clean Energy', tier: 'Renewable Channel', focus: 'High-efficiency monocrystalline panels for commercial rooftops and industrial facilities.' },
  { id: 10, name: 'Hybrid Inverters & BESS', category: 'Clean Energy', tier: 'Renewable Channel', focus: 'String/hybrid inverters, industrial battery energy storage, and certified DC/AC protection.' },
];

export const DEFAULT_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 1,
    title: 'Pre-Staged Multi-Rack Delivery for Regional Banking Core',
    industry: 'Banking & Finance',
    pillarSlug: 'enterprise-infrastructure',
    summary: 'Consolidated compute servers, dual-fabric switches, and redundant UPS units from four OEMs into pre-wired, burn-in tested cabinets delivered ready for floor roll-in.',
    outcome: 'Cut on-site data center installation window from 3 weeks to 48 hours with zero DOA units.',
    publishedAt: '2026-10',
  },
  {
    id: 2,
    title: 'Zero-Touch SD-WAN & Wi-Fi 7 Rollout Across 45 Branches',
    industry: 'Retail & Logistics',
    pillarSlug: 'cybersecurity',
    summary: 'Pre-staged branch firewalls, PoE switches, and wireless access points with standardized firmware and asset tags shipped directly to regional sites.',
    outcome: 'Achieved 100% branch cutover schedule adherence with centralized security policy compliance.',
    publishedAt: '2026-09',
  },
  {
    id: 3,
    title: 'Hybrid Cloud & AI Compute Cluster Consolidation',
    industry: 'Telecom',
    pillarSlug: 'cloud-and-ai',
    summary: 'Delivered GPU-accelerated inference nodes paired with 100G optical transceivers and multi-cloud FinOps governance under a single procurement schedule.',
    outcome: 'Reduced lead-time variance by 35% through dedicated buffer allocation and BOM validation.',
    publishedAt: '2026-08',
  },
  {
    id: 4,
    title: 'Commercial Solar & Battery Storage Kit Fulfillment for Industrial Park',
    industry: 'Manufacturing',
    pillarSlug: 'energy-and-renewables',
    summary: 'Synchronized tier-one PV modules, hybrid inverters, switchgear, and BESS cabinets into phased site deliveries matched to EPC installation milestones.',
    outcome: 'Eliminated site storage bottlenecks and delivered complete HS/warranty documentation per lot.',
    publishedAt: '2026-07',
  },
];

export const DEFAULT_BROCHURES: BrochureItem[] = [
  {
    id: 'b-corp',
    title: 'FPG Corporate Capability Profile',
    category: 'Company Overview',
    summary: 'Complete overview of Flow Point Global Pvt Ltd distribution verticals, staging hubs, and SLA commitments.',
    specs: '7 Distribution Pillars · 3PL & Staging · Global Fulfillment',
  },
  {
    id: 'b-dc',
    title: 'Enterprise Infrastructure & Rack Integration Guide',
    category: 'Infrastructure',
    summary: 'Pre-shipment burn-in checklists, ESD handling standards, and custom cabinet integration specifications.',
    specs: '1U–4U Compute · 100G/400G Fabric · ISO-Aligned QA',
  },
  {
    id: 'b-partner',
    title: 'Channel Partner Enablement & Credit Handbook',
    category: 'Partner Program',
    summary: 'How system integrators, VARs, and EPC contractors onboard with FPG for deal registration and net terms.',
    specs: 'Volume Tiers · Blind Drop Shipping · Pre-Sales Desk',
  },
];

export const DEFAULT_NEWS: NewsItem[] = [
  {
    id: 'n-1',
    date: 'December 2026',
    title: 'FPG Expands Pre-Shipment Staging Capacity for Enterprise AI & Server Racks',
    summary: 'Added dedicated high-power burn-in bays and automated serial verification workflows to accelerate turnkey cabinet deliveries.',
  },
  {
    id: 'n-2',
    date: 'November 2026',
    title: 'New Commercial Clean Energy & Battery Storage Distribution Desk Launched',
    summary: 'Consolidated tier-one solar modules, hybrid inverters, and certified protection kits for regional EPC contractors.',
  },
  {
    id: 'n-3',
    date: 'October 2026',
    title: 'Streamlined Advance RMA & Critical Spares Pool Live for Channel Partners',
    summary: 'Qualified system integrators can now reserve regional spares kits for drives, power supplies, and optical transceivers.',
  },
];

export const DEFAULT_JOBS: JobOpening[] = [
  {
    id: 1,
    title: 'Pre-Sales Solutions Architect (Infrastructure & Networking)',
    department: 'Solutions Engineering',
    location: 'Colombo / Hybrid',
    type: 'Full-time',
    summary: 'Validate enterprise BOMs, design server/storage/network topologies, and support system integrators on complex tenders.',
  },
  {
    id: 2,
    title: 'Enterprise Channel Account Manager',
    department: 'Channel Sales',
    location: 'Colombo',
    type: 'Full-time',
    summary: 'Manage relationships with tier-one system integrators, VARs, and corporate buyers across hardware and cloud portfolios.',
  },
  {
    id: 3,
    title: 'Supply Chain & Global Freight Coordinator',
    department: 'Logistics & 3PL',
    location: 'Colombo / Distribution Hub',
    type: 'Full-time',
    summary: 'Coordinate air/sea inbound allocations, HS customs documentation, bonded stock accuracy, and SLA dispatch schedules.',
  },
  {
    id: 4,
    title: 'Hardware Staging & Burn-In Engineer',
    department: 'Technical Operations',
    location: 'Staging Hub',
    type: 'Full-time',
    summary: 'Execute power-on diagnostics, firmware baselining, rack integration, and ESD-compliant quality assurance prior to shipment.',
  },
  {
    id: 5,
    title: 'Cybersecurity & Cloud Specialist',
    department: 'Cloud & Security',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    summary: 'Lead partner enablement, multi-cloud quoting, and zero-trust security architecture workshops for enterprise accounts.',
  },
];
