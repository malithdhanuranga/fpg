import { useMemo, useState } from 'react';
import { SLICE_SLUGS } from '../data/sitePagesData';
import type { ResolvedTheme, ThemePreference } from '../hooks/useTheme';
import type { NavLink, SiteSettings, WheelSlice } from '../types/cms';
import { solveGearTrain, type GearNodeSpec } from '../utils/gearPhysics';
import { FpgLogo } from './FpgLogo';
import { GEAR_NAV_ROUTES, GearNavDial, matchRouteIndex } from './GearNavDial';
import { LeftRail } from './LeftRail';
import { NavDrawer } from './NavDrawer';
import { ThemeSwitcher } from './ThemeSwitcher';

interface PageLayoutProps {
  settings: SiteSettings;
  slices: WheelSlice[];
  navLinks: NavLink[];
  currentPath: string;
  themePreference: ThemePreference;
  systemTheme: ResolvedTheme;
  resolvedTheme: ResolvedTheme;
  onThemeChange: (next: ThemePreference) => void;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

const MOBILE_RIBBON_GEARS: GearNodeSpec[] = [
  { id: 'mr-1', parentId: 'main', teeth: 10, bearingDeg: 10, spokeCount: 5, depth: 'near' },
  { id: 'mr-2', parentId: 'mr-1', teeth: 16, bearingDeg: -14, spokeCount: 6, depth: 'mid' },
  { id: 'mr-3', parentId: 'main', teeth: 12, bearingDeg: 170, spokeCount: 5, depth: 'mid' },
];

export function PageLayout({
  settings,
  slices,
  navLinks,
  currentPath,
  themePreference,
  systemTheme,
  resolvedTheme,
  onThemeChange,
  onNavigate,
  children,
}: PageLayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const routeIdx = matchRouteIndex(currentPath);
  const currentRoute = GEAR_NAV_ROUTES[routeIdx] ?? GEAR_NAV_ROUTES[1];

  const effectiveBackdropUrl =
    resolvedTheme === 'light' && settings.backdropUrl === '/assets/fpg-backdrop.jpg'
      ? '/assets/fpg-backdrop-light.jpg'
      : settings.backdropUrl;

  const stepPage = (delta: number) => {
    const len = GEAR_NAV_ROUTES.length;
    const nextIdx = (((routeIdx + delta) % len) + len) % len;
    onNavigate(GEAR_NAV_ROUTES[nextIdx].path);
  };

  // Compact interlocking gear ribbon for mobile inner-page header
  const mobileRibbon = useMemo(
    () =>
      solveGearTrain(
        { cx: 190, cy: 12, teeth: 18, pitchR: 46, phaseDeg: 0 },
        MOBILE_RIBBON_GEARS,
      ),
    [],
  );
  const mobileRibbonAngle = -routeIdx * 28;
  const mobileAllGears = [mobileRibbon.mainGear, ...mobileRibbon.satellites];

  return (
    <div className="inner-shell">
      {/* Full-bleed dark/daylight FPG enterprise hardware backdrop */}
      <div
        className="fpg-stage__backdrop inner-shell__backdrop"
        style={{ backgroundImage: `url("${effectiveBackdropUrl}")` }}
        aria-hidden="true"
      />
      <div className="inner-shell__scrim" aria-hidden="true" />

      {/* Universal Slide-Out Side Navigation Drawer (available on EVERY page) */}
      <NavDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        settings={settings}
        slices={slices}
        navLinks={navLinks}
        activeIndex={0}
        themePreference={themePreference}
        systemTheme={systemTheme}
        resolvedTheme={resolvedTheme}
        onThemeChange={onThemeChange}
        onSelectSlice={(idx) => {
          const slug = SLICE_SLUGS[idx] || SLICE_SLUGS[0];
          onNavigate(`/solutions/${slug}`);
        }}
        onNavigate={onNavigate}
      />

      {/* Desktop Mechanical Layout: Fixed LeftRail + Left-Docked GearNavDial + Translucent Projection Stage */}
      <div className="inner-desktop-rail">
        <LeftRail
          railLabel={`${settings.railLabel} · ${currentRoute.shortLabel}`}
          activeIndex={routeIdx}
          totalSlices={GEAR_NAV_ROUTES.length}
          isDrawerOpen={drawerOpen}
          onOpenDrawer={() => setDrawerOpen(true)}
          onPrev={() => stepPage(-1)}
          onNext={() => stepPage(1)}
        />
      </div>

      {/* Mobile & Tablet Sticky Mechanical Bar (< 960px) */}
      <header className="inner-mobile-bar">
        <div className="inner-mobile-bar__top">
          <button
            type="button"
            className="mobile-header__menu"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
          >
            <span className="left-rail__bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <button
            type="button"
            className="site-header__brand"
            onClick={() => onNavigate('/')}
            aria-label={`Return to ${settings.companyName} home`}
          >
            <FpgLogo
              variant={resolvedTheme === 'light' ? 'light' : 'dark'}
              title={settings.hubTitle}
              className="inner-mobile-bar__logo"
            />
          </button>

          <ThemeSwitcher
            preference={themePreference}
            systemTheme={systemTheme}
            onChange={onThemeChange}
            variant="compact"
          />
        </div>

        {/* Peeking mechanical gear ribbon + orbital notch strip */}
        <div className="inner-mobile-gear-strip">
          <svg
            viewBox="0 0 380 56"
            className="inner-mobile-gear-strip__svg"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {mobileAllGears.map((gear) => {
              const angle = mobileRibbonAngle * gear.ratio + gear.phaseDeg;
              return (
                <g
                  key={gear.id}
                  className={`gear-turret__gear radial-wheel__satellite-gear--${gear.depth}`}
                  style={{
                    transform: `rotate(${angle.toFixed(2)}deg)`,
                    transformOrigin: `${gear.cx.toFixed(2)}px ${gear.cy.toFixed(2)}px`,
                  }}
                >
                  <path d={gear.path} className="radial-wheel__satellite-path" />
                  <circle cx={gear.cx} cy={gear.cy} r={gear.hubR} className="radial-wheel__satellite-hub" />
                </g>
              );
            })}
          </svg>

          <nav className="inner-mobile-notches" aria-label="Site sections">
            {GEAR_NAV_ROUTES.map((route, idx) => {
              const isActive = idx === routeIdx;
              return (
                <button
                  key={route.path}
                  type="button"
                  className={`inner-mobile-notch ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(route.path)}
                >
                  <span className="inner-mobile-notch__code">{route.code}</span>
                  <span>{route.shortLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Mechanical Workspace: Left-Docked Gear Turret + Translucent Frosted Content Beam */}
      <div className="inner-workspace">
        <GearNavDial
          hubTitle={settings.hubTitle}
          currentPath={currentPath}
          onNavigate={onNavigate}
        />

        <div className="inner-beam-stage">
          <div className="inner-beam-stage__cone" aria-hidden="true" />

          {/* Subtle top utility bar inside the frosted stage */}
          <div className="inner-stage-util">
            <div className="inner-stage-util__crumb">
              <button type="button" onClick={() => onNavigate('/')}>
                FPG Dial
              </button>
              <span aria-hidden="true">/</span>
              <span>{currentRoute.label}</span>
            </div>

            <div className="inner-stage-util__right">
              <ThemeSwitcher
                preference={themePreference}
                systemTheme={systemTheme}
                onChange={onThemeChange}
                variant="compact"
              />
              <button
                type="button"
                className="admin-btn admin-btn--primary"
                onClick={() => onNavigate('/contact')}
              >
                {settings.ctaLabel}
              </button>
            </div>
          </div>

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
                  {settings.companyName} — Value-added technology distribution, cloud and security
                  stacks, clean energy systems, and precision 3PL staging.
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
                  <li><button type="button" onClick={() => onNavigate('/solutions/enterprise-infrastructure')}>Enterprise Infrastructure</button></li>
                  <li><button type="button" onClick={() => onNavigate('/solutions/cloud-and-ai')}>Cloud & AI</button></li>
                  <li><button type="button" onClick={() => onNavigate('/solutions/cybersecurity')}>Cybersecurity</button></li>
                  <li><button type="button" onClick={() => onNavigate('/solutions/endpoint-and-mobility')}>Endpoint & Mobility</button></li>
                  <li><button type="button" onClick={() => onNavigate('/solutions/energy-and-renewables')}>Energy & Renewables</button></li>
                </ul>
              </div>

              <div className="site-footer__col">
                <h3>Company</h3>
                <ul>
                  <li><button type="button" onClick={() => onNavigate('/about')}>About FPG</button></li>
                  <li><button type="button" onClick={() => onNavigate('/services')}>Services</button></li>
                  <li><button type="button" onClick={() => onNavigate('/brands')}>OEM Brands</button></li>
                  <li><button type="button" onClick={() => onNavigate('/esg')}>ESG & Governance</button></li>
                  <li><button type="button" onClick={() => onNavigate('/careers')}>Careers</button></li>
                </ul>
              </div>

              <div className="site-footer__col">
                <h3>Partners & Legal</h3>
                <ul>
                  <li><button type="button" onClick={() => onNavigate('/partners')}>Partner Ecosystem</button></li>
                  <li><button type="button" onClick={() => onNavigate('/become-a-partner')}>Become a Partner</button></li>
                  <li><button type="button" onClick={() => onNavigate('/resources')}>Resources</button></li>
                  <li><button type="button" onClick={() => onNavigate('/privacy-policy')}>Privacy Policy</button></li>
                  <li><button type="button" onClick={() => onNavigate('/terms-and-conditions')}>Terms & Conditions</button></li>
                  <li><button type="button" onClick={() => onNavigate('/quality-assurance-policy')}>Quality Assurance</button></li>
                </ul>
              </div>
            </div>

            <div className="site-footer__bottom">
              <span>© {new Date().getFullYear()} {settings.companyName}. All rights reserved.</span>
              <button type="button" className="site-footer__home-link" onClick={() => onNavigate('/')}>
                Return to Interactive Radial Wheel
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
