import { useMemo, useState } from 'react';
import { DEFAULT_BRANDS, type BrandPartner } from '../data/sitePagesData';

interface BrandsPageProps {
  brands?: BrandPartner[];
  onNavigate: (path: string) => void;
}

const CATEGORIES = [
  'All Categories',
  'Compute & Storage',
  'Networking & Security',
  'Cloud & AI',
  'Endpoints & Print',
  'Clean Energy',
] as const;

export function BrandsPage({ brands = DEFAULT_BRANDS, onNavigate }: BrandsPageProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All Categories');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return brands.filter((b) => {
      const catOk = category === 'All Categories' || b.category === category;
      const qOk =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.focus.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [brands, category, query]);

  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">OEM Brand & Technology Portfolio</h1>
        <p className="page-hero__lead">
          Direct sourcing across tier-one enterprise compute, storage, networking, cybersecurity,
          cloud, commercial endpoint, and clean energy channels with verified factory warranties.
        </p>
      </section>

      <div className="filter-bar">
        <div className="filter-tabs" role="tablist" aria-label="Filter OEM categories">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              className={`filter-tabs__item ${category === c ? 'is-active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <input
          type="search"
          aria-label="Search brands or product categories"
          className="filter-search"
          placeholder="Search OEM category or hardware..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="content-grid">
        {filtered.map((brand) => (
          <article key={brand.id} className="surface-block">
            <span className="surface-block__meta">
              {brand.category} · {brand.tier}
            </span>
            <h2 className="surface-block__title">{brand.name}</h2>
            <p className="surface-block__text">{brand.focus}</p>
            <button
              type="button"
              className="surface-block__link"
              style={{ border: 0, background: 'transparent', padding: '8px 0 0', textAlign: 'left', cursor: 'pointer' }}
              onClick={() =>
                onNavigate(`/contact?category=${encodeURIComponent(brand.name)}`)
              }
            >
              Request OEM allocation →
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
