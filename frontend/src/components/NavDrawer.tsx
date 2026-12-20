import { useEffect, useRef } from 'react';
import type { ResolvedTheme, ThemePreference } from '../hooks/useTheme';
import type { NavLink, SiteSettings, WheelSlice } from '../types/cms';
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
          <div className="drawer-header">
            <FpgLogo
              variant={resolvedTheme === 'light' ? 'light' : 'dark'}
              title={settings.hubTitle}
              className="drawer-logo"
            />
            <button
              ref={closeBtnRef}
              type="button"
              id="drawer-close"
              className="drawer-close-btn"
              aria-label="Close menu"
              onClick={slideClose}
            >
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <line x1="4" y1="4" x2="16" y2="16" />
                <line x1="16" y1="4" x2="4" y2="16" />
              </svg>
            </button>
          </div>

          <div className="drawer-body">
            <p className="drawer-company">{settings.companyName}</p>

            <div className="drawer-section">
              <h2 className="drawer-section__heading">Distribution Pillars</h2>
              <ul className="drawer-slice-list">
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
                        <span className="drawer-slice-btn__num">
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
              <h2 className="drawer-section__heading">Explore FPG</h2>
              <ul className="drawer-slice-list">
                <li><button type="button" className="drawer-slice-btn" onClick={() => goRoute('/solutions')}>Solutions Hub</button></li>
                <li><button type="button" className="drawer-slice-btn" onClick={() => goRoute('/services')}>Value-Added Services</button></li>
                <li><button type="button" className="drawer-slice-btn" onClick={() => goRoute('/brands')}>OEM Brand Portfolio</button></li>
                <li><button type="button" className="drawer-slice-btn" onClick={() => goRoute('/partners')}>Partner Ecosystem</button></li>
                <li><button type="button" className="drawer-slice-btn" onClick={() => goRoute('/resources')}>Case Studies & Brochures</button></li>
                <li><button type="button" className="drawer-slice-btn" onClick={() => goRoute('/about')}>About Us</button></li>
                <li><button type="button" className="drawer-slice-btn" onClick={() => goRoute('/esg')}>ESG & Governance</button></li>
                <li><button type="button" className="drawer-slice-btn" onClick={() => goRoute('/careers')}>Careers</button></li>
              </ul>
            </div>

            {navLinks.length > 0 && (
              <div className="drawer-section">
                <h2 className="drawer-section__heading">Quick Access</h2>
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

            <div className="drawer-section">
              <h2 className="drawer-section__heading">Appearance</h2>
              <ThemeSwitcher
                preference={themePreference}
                systemTheme={systemTheme}
                onChange={onThemeChange}
                variant="segmented"
              />
            </div>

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
