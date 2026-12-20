interface PartnersPageProps {
  onNavigate: (path: string) => void;
}

export function PartnersPage({ onNavigate }: PartnersPageProps) {
  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">Channel Partner Ecosystem</h1>
        <p className="page-hero__lead">
          Built for System Integrators, Value-Added Resellers, Managed Service Providers, and EPC
          contractors scaling enterprise hardware and cloud deployments.
        </p>
        <div className="page-hero__actions">
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={() => onNavigate('/become-a-partner')}
          >
            Apply to Become a Partner
          </button>
          <button
            type="button"
            className="admin-btn"
            onClick={() => onNavigate('/services')}
          >
            View Partner Services
          </button>
        </div>
      </section>

      <section className="page-section">
        <h2 className="page-section__heading">Why Partners Choose FPG</h2>
        <div className="content-grid content-grid--two">
          <div className="surface-block">
            <span className="surface-block__num">01</span>
            <h3 className="surface-block__title">Deal Registration & Margin Protection</h3>
            <p className="surface-block__text">
              Structured volume tiers and OEM deal registration alignment that protect partner
              margins on competitive enterprise and public-sector tenders.
            </p>
          </div>
          <div className="surface-block">
            <span className="surface-block__num">02</span>
            <h3 className="surface-block__title">Pre-Sales Architects on Demand</h3>
            <p className="surface-block__text">
              Extend your technical bench with certified engineers who cross-check BOMs, verify
              optic and rail compatibility, and build reference diagrams.
            </p>
          </div>
          <div className="surface-block">
            <span className="surface-block__num">03</span>
            <h3 className="surface-block__title">White-Label Drop Shipping</h3>
            <p className="surface-block__text">
              Blind fulfillment with partner packing lists, custom asset tags, and pre-staged
              firmware shipped straight to your end-client's data center or branch.
            </p>
          </div>
          <div className="surface-block">
            <span className="surface-block__num">04</span>
            <h3 className="surface-block__title">Trade Credit & Buffer Allocations</h3>
            <p className="surface-block__text">
              Flexible credit lines, multi-currency invoicing, and reserved regional buffer stock
              that keep multi-phase rollouts moving smoothly.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <h2 className="page-section__heading">Partner Engagement Tiers</h2>
        <div className="editorial-rows">
          <div className="editorial-row">
            <span className="editorial-row__num">Tier 1</span>
            <h3 className="editorial-row__title">Registered Reseller</h3>
            <p className="editorial-row__body">
              Direct access to verified OEM catalog pricing, rapid quote turnaround, authentic
              warranty documentation, and standard hub dispatch.
            </p>
          </div>
          <div className="editorial-row">
            <span className="editorial-row__num">Tier 2</span>
            <h3 className="editorial-row__title">Premier Integrator</h3>
            <p className="editorial-row__body">
              Dedicated pre-sales BOM engineering, deal registration support, pre-shipment burn-in
              staging, and structured net trade credit facilities.
            </p>
          </div>
          <div className="editorial-row">
            <span className="editorial-row__num">Tier 3</span>
            <h3 className="editorial-row__title">Strategic Alliance</h3>
            <p className="editorial-row__body">
              Reserved regional buffer stock, custom rack integration, advance next-business-day
              RMA spares pools, and joint OEM enablement workshops.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
