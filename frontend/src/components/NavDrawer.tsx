import { useEffect, useMemo, useRef } from 'react';
import type { ResolvedTheme, ThemePreference } from '../hooks/useTheme';
import type { NavLink, SiteSettings, WheelSlice } from '../types/cms';
import { solveGearTrain } from '../utils/gearPhysics';
import { FpgLogo } from './FpgLogo';
import { ThemeSwitcher } from './ThemeSwitcher';

interface NavDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  settings: SiteSettings;
  slices: WheelSlice[];
  navLinks: NavLink[];
  activeIndex: number;
  themePreference: ThemePreference;
  systemTheme: ResolvedTheme;
  resolvedTheme: ResolvedTheme;
  onThemeChange: (next: ThemePreference) => void;
  onSelectSlice: (index: number) => void;
  onNavigate: (path: string) => void;
}

/**
 * Accessible navigation drawer following Modern Web Guidance:
 * native modal <dialog> + horizontal scroll-snap + IntersectionObserver
 * + scroll-driven backdrop fade with progressive JS fallback.
 */
export function NavDrawer({
  open,
  onOpenChange,
  settings,
  slices,
  navLinks,
  activeIndex,
  themePreference,
  systemTheme,
  resolvedTheme,
  onThemeChange,
  onSelectSlice,
  onNavigate,
}: NavDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isClosingRef = useRef(false);

  // Exact mathematically meshed gear watermark via solveGearTrain (tooth-into-valley phase lock)
  const drawerGears = useMemo(() => {
    const { mainGear, satellites } = solveGearTrain(
      { cx: 210, cy: 205, teeth: 20, pitchR: 108, phaseDeg: 0 },
      [
        {
          id: 'drawer-sat-1',
          parentId: 'main',
          teeth: 12,
          bearingDeg: 138,
          spokeCount: 6,
          depth: 'mid',
        },
      ],
    );
    return { g1: mainGear, g2: satellites[0] };
  }, []);

  const slideClose = () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!scroller || !dialog) {
      dialog?.close();
      onOpenChange(false);
      return;
    }
    isClosingRef.current = true;
    scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'auto' });
    // Safety net for reduced-motion or synthetic clicks where scroll settle fires immediately
    window.setTimeout(() => {
      if (dialog.open && isClosingRef.current) {
        isClosingRef.current = false;
        dialog.close();
        onOpenChange(false);
      }
    }, 420);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && dialog.open) {
          isClosingRef.current = false;
          dialog.close();
          onOpenChange(false);
        }
      },
      { root: dialog, threshold: [visibleThreshold, 1] },
    );
    observer.observe(sheet);

    const handleScrollFallback = () => {
      const width = sheet.offsetWidth || 1;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
      dialog.style.setProperty('--drawer-backdrop', String(ratio));
    };

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');
    if (!supportsScrollTimeline) {
      scroller.addEventListener('scroll', handleScrollFallback, { passive: true });
    }

    const handleCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        slideClose();
      }
    };
    dialog.addEventListener('cancel', handleCancel);

    return () => {
      observer.disconnect();
      if (!supportsScrollTimeline) {
        scroller.removeEventListener('scroll', handleScrollFallback);
      }
      dialog.removeEventListener('cancel', handleCancel);
    };
  }, [onOpenChange]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    if (open && !dialog.open) {
      isClosingRef.current = false;
      dialog.showModal();

      const supportsInitialTarget =
        typeof CSS !== 'undefined' && CSS.supports('scroll-initial-target', 'nearest');

      if (!supportsInitialTarget) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' as ScrollBehavior });
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scroller.scrollTo({ left: 0, behavior: 'auto' });
            closeBtnRef.current?.focus({ preventScroll: true });
          });
        });
      } else {
        scroller.scrollTo({ left: 0, behavior: 'auto' });
        closeBtnRef.current?.focus({ preventScroll: true });
      }
    } else if (!open && dialog.open && !isClosingRef.current) {
      slideClose();
    }
  }, [open]);

  const goRoute = (path: string) => {
    slideClose();
    window.setTimeout(() => onNavigate(path), 160);
  };

  const handleLinkClick = (link: NavLink) => {
    const sliceMatch = link.href.match(/^#slice-(\d+)$/);
    if (sliceMatch) {
      const idx = Number(sliceMatch[1]);
      if (idx >= 0 && idx < slices.length) {
        onSelectSlice(idx);
      }
      slideClose();
      return;
    }
    if (link.href.startsWith('/')) {
      goRoute(link.href);
      return;
    }
    slideClose();
    window.open(link.href, '_blank', 'noopener,noreferrer');
  };

  return (
    <dialog
      ref={dialogRef}
      id="fpg-nav-drawer"
      className="Drawer"
      aria-label={`${settings.companyName} navigation`}
      onClick={(e) => {
        if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
          slideClose();
        }
      }}
    >
      <div ref={scrollerRef} className="Drawer-scroller">
        <nav ref={sheetRef} className="Drawer-sheet">
          {/* Mechanical meshed gear-wheel watermark framing the slide-out drawer */}
          <svg
            className="drawer-gear-bg"
            viewBox="0 0 260 360"
            aria-hidden="true"
          >
            <g
              className="drawer-gear-bg__wheel drawer-gear-bg__wheel--primary"
              style={{ transformOrigin: `${drawerGears.g1.cx.toFixed(2)}px ${drawerGears.g1.cy.toFixed(2)}px` }}
            >
              <path d={drawerGears.g1.path} className="drawer-gear-bg__path" />
              <circle cx={drawerGears.g1.cx} cy={drawerGears.g1.cy} r={drawerGears.g1.innerR - 10} className="drawer-gear-bg__ring" />
              <circle cx={drawerGears.g1.cx} cy={drawerGears.g1.cy} r={drawerGears.g1.hubR} className="drawer-gear-bg__ring" />
            </g>
            {drawerGears.g2 && (
              <g
                transform={`rotate(${drawerGears.g2.phaseDeg.toFixed(3)} ${drawerGears.g2.cx.toFixed(2)} ${drawerGears.g2.cy.toFixed(2)})`}
              >
                <g
                  className="drawer-gear-bg__wheel drawer-gear-bg__wheel--secondary"
                  style={{ transformOrigin: `${drawerGears.g2.cx.toFixed(2)}px ${drawerGears.g2.cy.toFixed(2)}px` }}
                >
                  <path d={drawerGears.g2.path} className="drawer-gear-bg__path" />
                  <circle cx={drawerGears.g2.cx} cy={drawerGears.g2.cy} r={drawerGears.g2.innerR - 7} className="drawer-gear-bg__ring" />
                  {drawerGears.g2.spokes.map((s, idx) => (
                    <line
                      key={idx}
                      x1={s.x1.toFixed(2)}
                      y1={s.y1.toFixed(2)}
                      x2={s.x2.toFixed(2)}
                      y2={s.y2.toFixed(2)}
                      className="drawer-gear-bg__ring"
                    />
                  ))}
                  <circle cx={drawerGears.g2.cx} cy={drawerGears.g2.cy} r={drawerGears.g2.hubR} className="drawer-gear-bg__ring" />
                </g>
              </g>
            )}
          </svg>

          <div className="drawer-header">
            <FpgLogo
              variant={resolvedTheme === 'light' ? 'light' : 'dark'}
              title={settings.hubTitle}
              className="drawer-logo"
            />
            <div className="drawer-header__actions">
              <ThemeSwitcher
                preference={themePreference}
                systemTheme={systemTheme}
                onChange={onThemeChange}
                variant="mini"
              />
              <button
                ref={closeBtnRef}
                type="button"
                id="drawer-close"
                className="drawer-close-btn"
                aria-label="Close menu"
                onClick={slideClose}
              >
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <line x1="4" y1="4" x2="16" y2="16" />
                  <line x1="16" y1="4" x2="4" y2="16" />
                </svg>
              </button>
            </div>
          </div>

          <div className="drawer-body">
            <p className="drawer-company">{settings.companyName}</p>

            <div className="drawer-section">
              <h2 className="drawer-section__heading">
                <span className="drawer-section__cog" aria-hidden="true" />
                <span>Distribution Pillars</span>
              </h2>
              <ul className="drawer-slice-list drawer-slice-list--orbital">
                {slices.map((slice, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <li key={slice.id}>
                      <button
                        type="button"
                        className={`drawer-slice-btn ${isActive ? 'is-active' : ''}`}
                        onClick={() => {
                          onSelectSlice(idx);
                          slideClose();
                        }}
                      >
                        <span className="drawer-slice-btn__badge">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="drawer-slice-btn__title">{slice.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="drawer-section">
              <h2 className="drawer-section__heading">
                <span className="drawer-section__cog" aria-hidden="true" />
                <span>Explore FPG</span>
              </h2>
              <ul className="drawer-slice-list drawer-explore-list">
                <li><button type="button" className="drawer-explore-btn" onClick={() => goRoute('/solutions')}><span className="drawer-explore-btn__dot" aria-hidden="true" />Solutions Hub</button></li>
                <li><button type="button" className="drawer-explore-btn" onClick={() => goRoute('/services')}><span className="drawer-explore-btn__dot" aria-hidden="true" />Value-Added Services</button></li>
                <li><button type="button" className="drawer-explore-btn" onClick={() => goRoute('/brands')}><span className="drawer-explore-btn__dot" aria-hidden="true" />OEM Brand Portfolio</button></li>
                <li><button type="button" className="drawer-explore-btn" onClick={() => goRoute('/partners')}><span className="drawer-explore-btn__dot" aria-hidden="true" />Partner Ecosystem</button></li>
                <li><button type="button" className="drawer-explore-btn" onClick={() => goRoute('/resources')}><span className="drawer-explore-btn__dot" aria-hidden="true" />Case Studies &amp; Brochures</button></li>
                <li><button type="button" className="drawer-explore-btn" onClick={() => goRoute('/about')}><span className="drawer-explore-btn__dot" aria-hidden="true" />About Us</button></li>
                <li><button type="button" className="drawer-explore-btn" onClick={() => goRoute('/esg')}><span className="drawer-explore-btn__dot" aria-hidden="true" />ESG &amp; Governance</button></li>
                <li><button type="button" className="drawer-explore-btn" onClick={() => goRoute('/careers')}><span className="drawer-explore-btn__dot" aria-hidden="true" />Careers</button></li>
              </ul>
            </div>

            {navLinks.length > 0 && (
              <div className="drawer-section">
                <h2 className="drawer-section__heading">
                  <span className="drawer-section__cog" aria-hidden="true" />
                  <span>Quick Access</span>
                </h2>
                <ul className="drawer-nav-list">
                  {navLinks.map((link) => (
                    <li key={link.id}>
                      <button
                        type="button"
                        className="drawer-nav-link"
                        onClick={() => handleLinkClick(link)}
                      >
                        <span className="drawer-nav-link__label">{link.label}</span>
                        {link.description && (
                          <span className="drawer-nav-link__desc">{link.description}</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="drawer-footer">
              <div className="drawer-contact">
                <p>{settings.headquarters}</p>
                <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
                <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}>
                  {settings.contactPhone}
                </a>
              </div>
              {settings.ctaHref.startsWith('/') ? (
                <button
                  type="button"
                  className="drawer-cta"
                  onClick={() => goRoute(settings.ctaHref)}
                >
                  {settings.ctaLabel}
                </button>
              ) : (
                <a href={settings.ctaHref} className="drawer-cta">
                  {settings.ctaLabel}
                </a>
              )}
            </div>
          </div>
        </nav>
      </div>
    </dialog>
  );
}
