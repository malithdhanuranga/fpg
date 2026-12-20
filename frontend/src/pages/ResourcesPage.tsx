import { useState } from 'react';
import {
  DEFAULT_BROCHURES,
  DEFAULT_CASE_STUDIES,
  DEFAULT_NEWS,
  type CaseStudyItem,
} from '../data/sitePagesData';

interface ResourcesPageProps {
  caseStudies?: CaseStudyItem[];
  onNavigate: (path: string) => void;
}

type ResourceTab = 'case-studies' | 'brochures' | 'news';

export function ResourcesPage({
  caseStudies = DEFAULT_CASE_STUDIES,
  onNavigate,
}: ResourcesPageProps) {
  const [tab, setTab] = useState<ResourceTab>('case-studies');

  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">Resources, Case Studies & Updates</h1>
        <p className="page-hero__lead">
          Real-world enterprise distribution case studies, capability profiles for procurement
          teams, and operational announcements from Flow Point Global Pvt Ltd.
        </p>
      </section>

      <div className="filter-bar">
        <div className="filter-tabs" role="tablist" aria-label="Resource categories">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'case-studies'}
            className={`filter-tabs__item ${tab === 'case-studies' ? 'is-active' : ''}`}
            onClick={() => setTab('case-studies')}
          >
            Case Studies
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'brochures'}
            className={`filter-tabs__item ${tab === 'brochures' ? 'is-active' : ''}`}
            onClick={() => setTab('brochures')}
          >
            Capability Brochures
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'news'}
            className={`filter-tabs__item ${tab === 'news' ? 'is-active' : ''}`}
            onClick={() => setTab('news')}
          >
            News & Announcements
          </button>
        </div>
      </div>

      {tab === 'case-studies' && (
        <div className="content-grid content-grid--two">
          {caseStudies.map((cs) => (
            <article key={cs.id} className="surface-block">
              <span className="surface-block__meta">
                {cs.industry} · {cs.publishedAt}
              </span>
              <h2 className="surface-block__title">{cs.title}</h2>
              <p className="surface-block__text">{cs.summary}</p>
              <p className="surface-block__text">
                <strong>Outcome:</strong> {cs.outcome}
              </p>
              <button
                type="button"
                className="surface-block__link"
                style={{ border: 0, background: 'transparent', padding: '8px 0 0', textAlign: 'left', cursor: 'pointer' }}
                onClick={() => onNavigate(`/solutions/${cs.pillarSlug}`)}
              >
                View related solution pillar →
              </button>
            </article>
          ))}
        </div>
      )}

      {tab === 'brochures' && (
        <div className="content-grid">
          {DEFAULT_BROCHURES.map((b) => (
            <article key={b.id} className="surface-block">
              <span className="surface-block__meta">{b.category}</span>
              <h2 className="surface-block__title">{b.title}</h2>
              <p className="surface-block__text">{b.summary}</p>
              <p className="surface-block__meta">{b.specs}</p>
              <button
                type="button"
                className="surface-block__link"
                style={{ border: 0, background: 'transparent', padding: '8px 0 0', textAlign: 'left', cursor: 'pointer' }}
                onClick={() =>
                  onNavigate(`/contact?category=${encodeURIComponent(`Brochure Request: ${b.title}`)}`)
                }
              >
                Request PDF copy →
              </button>
            </article>
          ))}
        </div>
      )}

      {tab === 'news' && (
        <div className="editorial-rows">
          {DEFAULT_NEWS.map((item, idx) => (
            <article key={item.id} className="editorial-row">
              <span className="editorial-row__num">{String(idx + 1).padStart(2, '0')}</span>
              <div>
                <span className="surface-block__meta">{item.date}</span>
                <h2 className="editorial-row__title" style={{ marginTop: 4 }}>
                  {item.title}
                </h2>
              </div>
              <p className="editorial-row__body">{item.summary}</p>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
