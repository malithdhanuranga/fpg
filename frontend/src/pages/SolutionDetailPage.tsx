import { SliceIcon } from '../components/SliceIcons';
import { DEFAULT_CASE_STUDIES, SOLUTIONS_META } from '../data/sitePagesData';
import type { WheelSlice } from '../types/cms';

interface SolutionDetailPageProps {
  slug: string;
  slices: WheelSlice[];
  onNavigate: (path: string) => void;
}

export function SolutionDetailPage({ slug, slices, onNavigate }: SolutionDetailPageProps) {
  const meta = SOLUTIONS_META.find((s) => s.slug === slug) ?? SOLUTIONS_META[0];
  const liveSlice = slices[meta.sliceIndex] ?? slices[0];
  const title = liveSlice?.title || meta.title;
  const icon = liveSlice?.icon || meta.icon;
  const relatedCases = DEFAULT_CASE_STUDIES.filter((c) => c.pillarSlug === meta.slug);

  return (
    <>
      <section className="page-hero">
        <div className="surface-block__head" style={{ marginBottom: 14 }}>
          <div className="surface-block__icon">
            <SliceIcon icon={icon} size={24} />
          </div>
          <span className="surface-block__num">
            Pillar {String(meta.sliceIndex + 1).padStart(2, '0')} of {String(slices.length).padStart(2, '0')}
          </span>
        </div>
        <h1 className="page-hero__title">{title}</h1>
        <p className="page-hero__lead">{meta.overview}</p>
        <div className="page-hero__actions">
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={() => onNavigate(`/contact?category=${encodeURIComponent(title)}`)}
          >
            Request Allocation & Quote
          </button>
          <button
            type="button"
            className="admin-btn"
            onClick={() => onNavigate('/solutions')}
          >
            All Solutions
          </button>
        </div>
      </section>

      {liveSlice && (
        <section className="page-section">
          <h2 className="page-section__heading">Core Capabilities</h2>
          <div className="editorial-rows">
            {liveSlice.items.map((item, idx) => (
              <div key={item.id} className="editorial-row">
                <span className="editorial-row__num">{String(idx + 1).padStart(2, '0')}</span>
                <h3 className="editorial-row__title">{item.title}</h3>
                <p className="editorial-row__body">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="page-section">
        <div className="content-grid content-grid--two">
          <div className="surface-block">
            <h2 className="surface-block__title">Engineering & Fulfillment Deliverables</h2>
            <ul className="check-list">
              {meta.deliverables.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="surface-block">
            <h2 className="surface-block__title">Primary Industries Served</h2>
            <p className="surface-block__text">
              Deployed across enterprise and regional channel projects in{' '}
              {meta.industries.join(', ')}.
            </p>
            <h3 className="surface-block__meta" style={{ marginTop: 12 }}>
              Target Engagement Models
            </h3>
            <p className="surface-block__text">{meta.businessScale.join(' · ')}</p>
          </div>
        </div>
      </section>

      {relatedCases.length > 0 && (
        <section className="page-section">
          <h2 className="page-section__heading">Related Deployment Example</h2>
          <div className="content-grid">
            {relatedCases.map((cs) => (
              <div key={cs.id} className="surface-block">
                <span className="surface-block__meta">{cs.industry}</span>
                <h3 className="surface-block__title">{cs.title}</h3>
                <p className="surface-block__text">{cs.summary}</p>
                <p className="surface-block__text">
                  <strong>Outcome:</strong> {cs.outcome}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
