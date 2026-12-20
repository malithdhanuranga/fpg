import type { SiteSettings } from '../types/cms';

interface EsgPageProps {
  settings: SiteSettings;
}

export function EsgPage({ settings }: EsgPageProps) {
  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">ESG, Sustainability & Governance</h1>
        <p className="page-hero__lead">
          {settings.companyName} embeds energy efficiency, circular IT hardware recovery, and
          transparent trade governance across every distribution and logistics workflow.
        </p>
      </section>

      <section className="page-section">
        <div className="content-grid">
          <article className="surface-block">
            <span className="surface-block__num">01 · Environment</span>
            <h2 className="surface-block__title">Clean Energy & Circular IT</h2>
            <p className="surface-block__text">
              Accelerating regional clean-energy adoption through tier-one solar and battery storage
              distribution while reducing hardware waste via lifecycle refresh and certified e-waste
              decommissioning.
            </p>
            <ul className="check-list">
              <li>Consolidated multi-vendor freight to cut redundant air shipments</li>
              <li>High-efficiency power supplies and modern data center cooling hardware</li>
              <li>Responsible end-of-life asset recovery and certified recycling handoffs</li>
            </ul>
          </article>

          <article className="surface-block">
            <span className="surface-block__num">02 · Social</span>
            <h2 className="surface-block__title">Technical Enablement & Safety</h2>
            <p className="surface-block__text">
              Investing in partner engineering certifications, strict warehouse safety standards,
              and equal-opportunity technical career paths across our operations.
            </p>
            <ul className="check-list">
              <li>Hands-on OEM certification tracks for regional partner engineers</li>
              <li>ESD-safe, ergonomically structured staging bays and logistics hubs</li>
              <li>Community digital-access and technical mentorship initiatives</li>
            </ul>
          </article>

          <article className="surface-block">
            <span className="surface-block__num">03 · Governance</span>
            <h2 className="surface-block__title">Trade Compliance & Authenticity</h2>
            <p className="surface-block__text">
              Zero tolerance for gray-market or counterfeit components. Every hardware shipment is
              backed by verifiable OEM serial chains and transparent customs documentation.
            </p>
            <ul className="check-list">
              <li>100% authorized OEM sourcing with serial-level warranty verification</li>
              <li>Accurate HS code classification and export-control screening</li>
              <li>ISO-aligned incoming quality inspection and auditable invoicing</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
