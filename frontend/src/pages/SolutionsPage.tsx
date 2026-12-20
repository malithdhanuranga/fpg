import { useMemo, useState } from 'react';
import { SliceIcon } from '../components/SliceIcons';
import { SOLUTIONS_META } from '../data/sitePagesData';
import type { WheelSlice } from '../types/cms';

interface SolutionsPageProps {
  slices: WheelSlice[];
  onNavigate: (path: string) => void;
}

const INDUSTRIES = [
  'All Industries',
  'Banking & Finance',
  'Telecom',
  'Healthcare',
  'Manufacturing',
  'Retail & Logistics',
  'Public Sector',
];

const SCALES = ['All Scales', 'Enterprise', 'Mid-Market', 'System Integrators'] as const;

export function SolutionsPage({ slices, onNavigate }: SolutionsPageProps) {
  const [industry, setIndustry] = useState('All Industries');
  const [scale, setScale] = useState<(typeof SCALES)[number]>('All Scales');

  const filtered = useMemo(() => {
    return SOLUTIONS_META.filter((sol) => {
      const matchIndustry =
        industry === 'All Industries' || sol.industries.includes(industry);
      const matchScale =
        scale === 'All Scales' || sol.businessScale.includes(scale);
      return matchIndustry && matchScale;
    });
  }, [industry, scale]);

  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">Technology & Distribution Solutions</h1>
        <p className="page-hero__lead">
          Seven specialized distribution verticals spanning enterprise infrastructure, cloud and AI,
          cybersecurity, mobility, clean energy, 3PL logistics, and channel enablement.
        </p>
      </section>

      <div className="filter-bar" aria-label="Filter solutions">
        <div className="filter-tabs" role="tablist" aria-label="Filter by business scale">
          {SCALES.map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={scale === s}
              className={`filter-tabs__item ${scale === s ? 'is-active' : ''}`}
              onClick={() => setScale(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter by industry"
          className="filter-search"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
        >
          {INDUSTRIES.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>
      </div>

      <div className="content-grid">
        {filtered.map((sol) => {
          const liveSlice = slices[sol.sliceIndex];
          const title = liveSlice?.title || sol.title;
          const icon = liveSlice?.icon || sol.icon;
          const count = liveSlice?.items.length ?? 5;

          return (
            <button
              key={sol.slug}
              type="button"
              className="surface-block surface-block--interactive"
              onClick={() => onNavigate(`/solutions/${sol.slug}`)}
            >
              <div className="surface-block__head">
                <div className="surface-block__icon">
                  <SliceIcon icon={icon} size={22} />
                </div>
                <div>
                  <span className="surface-block__num">
                    {String(sol.sliceIndex + 1).padStart(2, '0')}
                  </span>
                  <h2 className="surface-block__title">{title}</h2>
                </div>
              </div>
              <p className="surface-block__text">{sol.tagline}</p>
              <span className="surface-block__link">
                Explore {count} capabilities →
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
