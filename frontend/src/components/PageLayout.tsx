import { useState } from 'react';
import type { ResolvedTheme, ThemePreference } from '../hooks/useTheme';
import type { SiteSettings } from '../types/cms';
import { FpgLogo } from './FpgLogo';
import { ThemeSwitcher } from './ThemeSwitcher';

interface PageLayoutProps {
  settings: SiteSettings;
  currentPath: string;
  themePreference: ThemePreference;
  systemTheme: ResolvedTheme;
  resolvedTheme: ResolvedTheme;
  onThemeChange: (next: ThemePreference) => void;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

const TOP_NAV_ITEMS = [
  { label: 'Solutions', path: '/solutions' },
  { label: 'Services', path: '/services' },
  { label: 'Brands', path: '/brands' },
  { label: 'Partners', path: '/partners' },
  { label: 'Resources', path: '/resources' },
  { label: 'About', path: '/about' },
];

export function PageLayout({
  settings,
  currentPath,
  themePreference,
  systemTheme,
  resolvedTheme,
  onThemeChange,
  onNavigate,
  children,
}: PageLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const effectiveBackdropUrl =
    resolvedTheme === 'light' && settings.backdropUrl === '/assets/fpg-backdrop.jpg'
      ? '/assets/fpg-backdrop-light.jpg'
      : settings.backdropUrl;

  const go = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div className="inner-shell">
      <div
        className="fpg-stage__backdrop inner-shell__backdrop"
        style={{ backgroundImage: `url("${effectiveBackdropUrl}")` }}
        aria-hidden="true"
      />
      <div className="inner-shell__scrim" aria-hidden="true" />

      <header className="site-header">
        <div className="site-header__inner">
          <button
            type="button"
            className="site-header__brand"
            onClick={() => go('/')}
            aria-label={`Return to ${settings.companyName} home`}
          >
            <FpgLogo
              variant={resolvedTheme === 'light' ? 'light' : 'dark'}
              title={settings.hubTitle}
              className="site-header__logo"
            />
          </button>

          <nav className="site-header__nav" aria-label="Main navigation">
            {TOP_NAV_ITEMS.map((item) => {
              const isActive =
                currentPath === item.path || currentPath.startsWith(`${item.path}/`);
              return (
                <button
                  key={item.path}
                  type="button"
                  className={`site-header__link ${isActive ? 'is-active' : ''}`}
                  onClick={() => go(item.path)}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="site-header__actions">
            <ThemeSwitcher
              preference={themePreference}
              systemTheme={systemTheme}
              onChange={onThemeChange}
              variant="compact"
            />
            <button
              type="button"
              className="admin-btn admin-btn--primary site-header__cta"
              onClick={() => go('/contact')}
            >
              {settings.ctaLabel}
            </button>
            <button
              type="button"
              className="site-header__mobile-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              <span className="left-rail__bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="site-header__mobile-menu" aria-label="Mobile navigation">
            <button type="button" className="site-header__mobile-link" onClick={() => go('/')}>
              Interactive Overview
            </button>
            {TOP_NAV_ITEMS.map((item) => (
              <button
                key={item.path}
                type="button"
                className={`site-header__mobile-link ${
                  currentPath === item.path || currentPath.startsWith(`${item.path}/`)
                    ? 'is-active'
                    : ''
                }`}
                onClick={() => go(item.path)}
              >
                {item.label}
              </button>
            ))}
            <button type="button" className="site-header__mobile-link" onClick={() => go('/esg')}>
              ESG & Governance
            </button>
            <button type="button" className="site-header__mobile-link" onClick={() => go('/careers')}>
              Careers
            </button>
            <button type="button" className="site-header__mobile-link" onClick={() => go('/contact')}>
              {settings.ctaLabel}
            </button>
          </nav>
        )}
      </header>

      <main className="inner-main">{children}</main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand-col">
            <FpgLogo
              variant={resolvedTheme === 'light' ? 'light' : 'dark'}
              title={settings.hubTitle}
              className="site-footer__logo"
            />
            <p className="site-footer__summary">
              {settings.companyName} supplies enterprise hardware, cloud and cybersecurity stacks,
              clean energy systems, and precision 3PL logistics for partners and enterprise buyers.
            </p>
            <div className="site-footer__direct">
              <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}>
                {settings.contactPhone}
              </a>
              <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
            </div>
          </div>

          <div className="site-footer__col">
            <h3>Solutions</h3>
            <ul>
              <li><button type="button" onClick={() => go('/solutions/enterprise-infrastructure')}>Enterprise Infrastructure</button></li>
              <li><button type="button" onClick={() => go('/solutions/cloud-and-ai')}>Cloud & AI</button></li>
              <li><button type="button" onClick={() => go('/solutions/cybersecurity')}>Cybersecurity</button></li>
              <li><button type="button" onClick={() => go('/solutions/endpoint-and-mobility')}>Endpoint & Mobility</button></li>
              <li><button type="button" onClick={() => go('/solutions/energy-and-renewables')}>Energy & Renewables</button></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3>Company</h3>
            <ul>
              <li><button type="button" onClick={() => go('/about')}>About FPG</button></li>
              <li><button type="button" onClick={() => go('/services')}>Value-Added Services</button></li>
              <li><button type="button" onClick={() => go('/brands')}>OEM Brands</button></li>
              <li><button type="button" onClick={() => go('/esg')}>ESG & Governance</button></li>
              <li><button type="button" onClick={() => go('/careers')}>Careers</button></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3>Partners & Legal</h3>
            <ul>
              <li><button type="button" onClick={() => go('/partners')}>Partner Ecosystem</button></li>
              <li><button type="button" onClick={() => go('/become-a-partner')}>Become a Partner</button></li>
              <li><button type="button" onClick={() => go('/resources')}>Case Studies & Brochures</button></li>
              <li><button type="button" onClick={() => go('/privacy-policy')}>Privacy Policy</button></li>
              <li><button type="button" onClick={() => go('/terms-and-conditions')}>Terms & Conditions</button></li>
              <li><button type="button" onClick={() => go('/quality-assurance-policy')}>Quality Assurance Policy</button></li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {settings.companyName}. All rights reserved.</span>
          <button type="button" className="site-footer__home-link" onClick={() => go('/')}>
            Interactive Radial View
          </button>
        </div>
      </footer>
    </div>
  );
}
