import type { SiteSettings } from '../types/cms';

interface AboutPageProps {
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export function AboutPage({ settings, onNavigate }: AboutPageProps) {
  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">About {settings.companyName}</h1>
        <p className="page-hero__lead">
          Bridging tier-one global technology manufacturers with enterprise buyers, system
          integrators, and regional resellers through disciplined supply-chain execution.
        </p>
        <div className="page-hero__actions">
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={() => onNavigate('/become-a-partner')}
          >
            Become a Partner
          </button>
          <button
            type="button"
            className="admin-btn"
            onClick={() => onNavigate('/solutions')}
          >
            Explore Solutions
          </button>
        </div>
      </section>

      <section className="metrics-strip" aria-label="Operational highlights">
        <div className="metrics-strip__cell">
          <span className="metrics-strip__val">7 Pillars</span>
          <span className="metrics-strip__label">End-to-end technology and clean energy verticals</span>
        </div>
        <div className="metrics-strip__cell">
          <span className="metrics-strip__val">100% OEM</span>
          <span className="metrics-strip__label">Verified serial traceability and factory warranties</span>
        </div>
        <div className="metrics-strip__cell">
          <span className="metrics-strip__val">ESD Bays</span>
          <span className="metrics-strip__label">Pre-shipment burn-in, firmware, and rack staging</span>
        </div>
        <div className="metrics-strip__cell">
          <span className="metrics-strip__val">3PL Ready</span>
          <span className="metrics-strip__label">Bonded hubs, HS customs clearance, and RMA swaps</span>
        </div>
      </section>

      <section className="page-section">
        <h2 className="page-section__heading">Who We Are</h2>
        <div className="content-grid content-grid--two">
          <div className="surface-block">
            <h3 className="surface-block__title">Value-Added Technology Distribution</h3>
            <p className="surface-block__text">
              {settings.companyName} operates beyond conventional box-moving distribution. Our
              engineering, staging, and logistics desks work directly alongside system integrators
              and enterprise IT teams to validate bills of materials, stage multi-vendor hardware,
              and guarantee predictable delivery windows.
            </p>
          </div>
          <div className="surface-block">
            <h3 className="surface-block__title">Regional & Cross-Border Reach</h3>
            <p className="surface-block__text">
              Anchored in South Asia with global OEM sourcing corridors, our distribution hubs
              consolidate compute, networking, cybersecurity, mobility, and renewable energy
              hardware into single-invoice, customs-compliant shipments.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <h2 className="page-section__heading">Operating Pillars & Governance</h2>
        <div className="editorial-rows">
          <div className="editorial-row">
            <span className="editorial-row__num">01</span>
            <h3 className="editorial-row__title">Engineering-Led Procurement</h3>
            <p className="editorial-row__body">
              Every complex order passes through pre-sales technical checks to eliminate transceiver,
              rack-rail, power-supply, and licensing mismatches before hardware ships.
            </p>
          </div>
          <div className="editorial-row">
            <span className="editorial-row__num">02</span>
            <h3 className="editorial-row__title">Quality & Authenticity Controls</h3>
            <p className="editorial-row__body">
              Strict incoming inspection, ISO-aligned ESD handling, and factory serial registration
              protect enterprise buyers against gray-market hardware and warranty gaps.
            </p>
          </div>
          <div className="editorial-row">
            <span className="editorial-row__num">03</span>
            <h3 className="editorial-row__title">Channel-First Partnership</h3>
            <p className="editorial-row__body">
              We support system integrators, VARs, MSPs, and EPC contractors with deal registration
              protection, trade credit structures, and blind drop shipping to end-client sites.
            </p>
          </div>
          <div className="editorial-row">
            <span className="editorial-row__num">04</span>
            <h3 className="editorial-row__title">Corporate Governance & Ethics</h3>
            <p className="editorial-row__body">
              Guided by transparent commercial documentation, full HS export/import compliance, and
              accountable executive oversight across every customer and vendor relationship.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
