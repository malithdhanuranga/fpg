import { SERVICE_OFFERINGS } from '../data/sitePagesData';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">Value-Added Distribution Services</h1>
        <p className="page-hero__lead">
          Pre-sales architecture, ESD-safe staging bays, channel financing, cloud FinOps, and
          advance RMA support engineered to keep enterprise rollouts on schedule.
        </p>
        <div className="page-hero__actions">
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={() => onNavigate('/contact?category=Supply%20Chain%20%26%20Logistics')}
          >
            Speak With Operations Desk
          </button>
        </div>
      </section>

      <section className="page-section">
        <div className="content-grid content-grid--two">
          {SERVICE_OFFERINGS.map((svc) => (
            <article key={svc.id} className="surface-block">
              <span className="surface-block__num">{svc.number}</span>
              <h2 className="surface-block__title">{svc.title}</h2>
              <p className="surface-block__text">{svc.summary}</p>
              <ul className="check-list">
                {svc.capabilities.map((cap, idx) => (
                  <li key={idx}>{cap}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
