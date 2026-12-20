import { useState } from 'react';
import { DEFAULT_JOBS, type JobOpening } from '../data/sitePagesData';
import type { SiteSettings } from '../types/cms';

interface CareersPageProps {
  settings: SiteSettings;
  jobs?: JobOpening[];
}

export function CareersPage({ settings, jobs = DEFAULT_JOBS }: CareersPageProps) {
  const [department, setDepartment] = useState('All Departments');
  const departments = [
    'All Departments',
    ...Array.from(new Set(jobs.map((j) => j.department))),
  ];

  const filtered =
    department === 'All Departments'
      ? jobs
      : jobs.filter((j) => j.department === department);

  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">Careers at {settings.companyName}</h1>
        <p className="page-hero__lead">
          Join the solutions architects, supply-chain specialists, staging engineers, and channel
          account managers powering enterprise technology distribution.
        </p>
      </section>

      <div className="filter-bar">
        <div className="filter-tabs" role="tablist" aria-label="Filter open roles by department">
          {departments.map((d) => (
            <button
              key={d}
              type="button"
              role="tab"
              aria-selected={department === d}
              className={`filter-tabs__item ${department === d ? 'is-active' : ''}`}
              onClick={() => setDepartment(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <section className="page-section">
        <div className="editorial-rows">
          {filtered.map((job, idx) => (
            <article key={job.id} className="editorial-row">
              <span className="editorial-row__num">{String(idx + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="editorial-row__title">{job.title}</h2>
                <p className="surface-block__meta" style={{ marginTop: 6 }}>
                  {job.department} · {job.location} · {job.type}
                </p>
              </div>
              <div>
                <p className="editorial-row__body">{job.summary}</p>
                <div style={{ marginTop: 12 }}>
                  <a
                    className="admin-btn"
                    href={`mailto:${settings.contactEmail}?subject=${encodeURIComponent(
                      `[FPG Careers] Application: ${job.title}`,
                    )}`}
                  >
                    Apply via Email
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
