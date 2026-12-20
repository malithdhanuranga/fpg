import type { SiteSettings } from '../types/cms';

export type LegalDocType = 'privacy' | 'terms' | 'quality';

interface LegalPageProps {
  type: LegalDocType;
  settings: SiteSettings;
}

export function LegalPage({ type, settings }: LegalPageProps) {
  if (type === 'privacy') {
    return (
      <>
        <section className="page-hero">
          <h1 className="page-hero__title">Privacy Policy</h1>
          <p className="page-hero__lead">
            How {settings.companyName} collects, uses, and safeguards business contact and inquiry
            information submitted through this website.
          </p>
        </section>
        <div className="legal-prose">
          <h2>1. Information We Collect</h2>
          <p>
            We collect business contact details voluntarily submitted through our Contact Us and
            Partner Application forms, including name, company name, work email, phone number, and
            equipment or project requirements.
          </p>
          <h2>2. How We Use Information</h2>
          <p>
            Submitted details are used strictly to respond to hardware quotations, pre-sales
            engineering inquiries, partner onboarding reviews, and RMA or logistics coordination. We
            do not sell or rent contact records to third parties.
          </p>
          <h2>3. Data Retention & Security</h2>
          <p>
            Records are stored securely with role-restricted administrative access and retained only
            as long as necessary for commercial fulfillment, warranty traceability, and statutory
            compliance.
          </p>
          <h2>4. Contact for Privacy Requests</h2>
          <p>
            To update or remove your inquiry records, email {settings.contactEmail} or call{' '}
            {settings.contactPhone}.
          </p>
        </div>
      </>
    );
  }

  if (type === 'terms') {
    return (
      <>
        <section className="page-hero">
          <h1 className="page-hero__title">Terms & Conditions</h1>
          <p className="page-hero__lead">
            General terms governing use of the {settings.companyName} website and commercial
            quotation requests.
          </p>
        </section>
        <div className="legal-prose">
          <h2>1. Informational & Quotation Scope</h2>
          <p>
            Product categories, solution specifications, and service descriptions published on this
            site are provided for commercial planning. Formal pricing, lead times, and delivery
            commitments are governed solely by written quotations and purchase orders issued by{' '}
            {settings.companyName}.
          </p>
          <h2>2. OEM Warranties & Serial Traceability</h2>
          <p>
            All hardware supplied through authorized channels carries the respective manufacturer's
            warranty terms alongside FPG staging and RMA support procedures where contracted.
          </p>
          <h2>3. Trade Compliance</h2>
          <p>
            Buyers and channel partners agree to comply with applicable import/export regulations,
            end-user declarations, and manufacturer territorial guidelines.
          </p>
          <h2>4. Intellectual Property</h2>
          <p>
            The FPG wordmark, visual identity, and original site content belong to{' '}
            {settings.companyName}. Third-party OEM names and trademarks remain the property of
            their respective owners.
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">Quality Assurance Policy</h1>
        <p className="page-hero__lead">
          {settings.companyName}'s commitment to 100% authentic OEM sourcing, ESD-safe hardware
          staging, and auditable logistics execution.
        </p>
      </section>
      <div className="legal-prose">
        <h2>1. Authorized Channel Integrity</h2>
        <p>
          Every server, switch, security appliance, endpoint, and renewable energy unit is sourced
          strictly through authorized OEM or tier-one distribution channels with full serial-number
          logging from receipt to dispatch.
        </p>
        <h2>2. Incoming Inspection & Staging Controls</h2>
        <p>
          Hardware passing through FPG staging bays undergoes visual seal inspection, ESD-protected
          handling, optional power-on burn-in diagnostics, and firmware baseline verification before
          leaving our facility.
        </p>
        <h2>3. Packaging, Freight & Traceability</h2>
        <p>
          Enterprise shipments are packed in anti-static, shock-monitored containers accompanied by
          digital serial manifests, test logs, HS customs documentation, and warranty schedules.
        </p>
        <h2>4. Continuous Improvement</h2>
        <p>
          We monitor dispatch SLA adherence, DOA rates, and RMA turnaround times across every
          distribution hub to maintain consistent enterprise reliability.
        </p>
      </div>
    </>
  );
}
