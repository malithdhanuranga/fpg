import { useEffect, useMemo, useState } from 'react';
import { polarToCartesian, solveGearTrain, type GearNodeSpec } from '../utils/gearPhysics';
import { FpgLogo } from './FpgLogo';

export interface GearNavRoute {
  path: string;
  label: string;
  shortLabel: string;
  code: string;
}

export const GEAR_NAV_ROUTES: GearNavRoute[] = [
  { path: '/', label: 'Overview', shortLabel: 'Home', code: '00' },
  { path: '/solutions', label: 'Solutions', shortLabel: 'Solutions', code: '01' },
  { path: '/services', label: 'Services', shortLabel: 'Services', code: '02' },
  { path: '/brands', label: 'Brands', shortLabel: 'Brands', code: '03' },
  { path: '/partners', label: 'Partners', shortLabel: 'Partners', code: '04' },
  { path: '/resources', label: 'Resources', shortLabel: 'Resources', code: '05' },
  { path: '/about', label: 'About FPG', shortLabel: 'About', code: '06' },
  { path: '/contact', label: 'Contact Us', shortLabel: 'Contact', code: '07' },
];

interface GearNavDialProps {
  hubTitle: string;
  currentPath: string;
  onNavigate: (path: string) => void;
}

const DIAL_CX = 40;
const DIAL_CY = 320;
const DIAL_PITCH_R = 178;
const DIAL_TEETH = 24;

// Three varied-size meshing translucent satellite gears anchored cleanly along the
// left mechanical turret (top, bottom, and upper-right crown) with exact pitch lock.
const TURRET_SATELLITES: GearNodeSpec[] = [
  { id: 'nav-sat-top', parentId: 'main', teeth: 14, bearingDeg: -72, spokeCount: 6, depth: 'mid' },
  { id: 'nav-sat-top-micro', parentId: 'nav-sat-top', teeth: 8, bearingDeg: -14, spokeCount: 4, depth: 'near' },
  { id: 'nav-sat-bot', parentId: 'main', teeth: 18, bearingDeg: 74, spokeCount: 6, depth: 'far' },
];

export function matchRouteIndex(pathname: string): number {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const exact = GEAR_NAV_ROUTES.findIndex((r) => r.path === clean);
  if (exact >= 0) return exact;
  if (clean.startsWith('/solutions/')) return 1;
  if (clean === '/become-a-partner') return 4;
  if (clean === '/esg' || clean === '/careers' || clean.includes('policy') || clean.includes('terms')) {
    return 6;
  }
  return 1;
}

/**
 * Revolutionary Left-Docked Semi-Circular Mechanical Gear Navigator for inner pages.
 * Shares FPG's exact involute gear-train physics (solveGearTrain) while forming a
 * distinct 180-degree optical turret that rotates on route selection and page scroll.
 */
export function GearNavDial({ hubTitle, currentPath, onNavigate }: GearNavDialProps) {
  const activeIdx = matchRouteIndex(currentPath);
  const [scrollAngle, setScrollAngle] = useState(0);
  const [autoAngle, setAutoAngle] = useState(0);
  const [isScrollSpinning, setIsScrollSpinning] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Continuous slow mechanical rotation for the inner-page gear turret
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    let lastTime = performance.now();
    const SPEED_DEG_PER_SEC = 4.6;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!document.hidden) {
        setAutoAngle((prev) => prev + SPEED_DEG_PER_SEC * dt);
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const { mainGear, satellites } = useMemo(
    () =>
      solveGearTrain(
        { cx: DIAL_CX, cy: DIAL_CY, teeth: DIAL_TEETH, pitchR: DIAL_PITCH_R, phaseDeg: 0 },
        TURRET_SATELLITES,
      ),
    [],
  );

  // Smoothly couple inner-page vertical scroll to the gear train with damped inertia
  useEffect(() => {
    let target = 0;
    let current = 0;
    let rafId: number | null = null;

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.05) {
        current = target;
        setScrollAngle(current);
        setIsScrollSpinning(false);
        rafId = null;
        return;
      }
      current += diff * 0.14;
      setScrollAngle(current);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = window.scrollY * 0.12;
      if (rafId === null) {
        setIsScrollSpinning(true);
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Route-driven base angle + continuous scroll coupling + slow mechanical auto-roll
  const baseGearAngle = -activeIdx * 22.5 + scrollAngle + autoAngle;
  const isLiveSpin = isScrollSpinning || !reducedMotion;

  // Place the 8 navigation nodes cleanly along the visible right-hand orbital arc (-66° to +66°)
  const minArc = -64;
  const maxArc = 64;
  const nodeRadius = 216;

  return (
    <aside className="gear-turret" aria-label="Mechanical page navigator">
      <div className="gear-turret__sticky">
        <svg
          viewBox="0 0 320 640"
          className="gear-turret__svg"
          aria-hidden="true"
        >
          {/* Meshing translucent satellite gears */}
          <g>
            {satellites.map((gear) => {
              const angle = baseGearAngle * gear.ratio + gear.phaseDeg;
              const rimR = Math.max(gear.hubR + 5, gear.innerR - Math.min(10, gear.innerR * 0.14));
              return (
                <g
                  key={gear.id}
                  className={`gear-turret__gear radial-wheel__satellite-gear--${gear.depth} ${
                    isLiveSpin ? 'is-scroll-driven' : ''
                  }`}
                  style={{
                    transform: `rotate(${angle.toFixed(3)}deg)`,
                    transformOrigin: `${gear.cx.toFixed(2)}px ${gear.cy.toFixed(2)}px`,
                  }}
                >
                  <path d={gear.path} className="radial-wheel__satellite-path" />
                  <circle cx={gear.cx} cy={gear.cy} r={rimR} className="radial-wheel__satellite-ring" />
                  {gear.spokes.map((s, idx) => (
                    <line
                      key={idx}
                      x1={s.x1.toFixed(2)}
                      y1={s.y1.toFixed(2)}
                      x2={s.x2.toFixed(2)}
                      y2={s.y2.toFixed(2)}
                      className="radial-wheel__satellite-spoke"
                    />
                  ))}
                  <circle cx={gear.cx} cy={gear.cy} r={gear.hubR} className="radial-wheel__satellite-hub" />
                </g>
              );
            })}
          </g>

          {/* Main left-docked 24-tooth mechanical gear wheel */}
          <g
            className={`gear-turret__gear ${isLiveSpin ? 'is-scroll-driven' : ''}`}
            style={{
              transform: `rotate(${baseGearAngle.toFixed(3)}deg)`,
              transformOrigin: `${DIAL_CX}px ${DIAL_CY}px`,
            }}
          >
            <path d={mainGear.path} className="radial-wheel__gear-path" />
            <circle cx={DIAL_CX} cy={DIAL_CY} r={mainGear.innerR - 4} className="radial-wheel__gear-ring" />
            <circle cx={DIAL_CX} cy={DIAL_CY} r={116} className="gear-turret__inner-ring" />
          </g>

          {/* Concentric dashed orbital rail holding the 8 navigation nodes */}
          <path
            d={`M ${polarToCartesian(DIAL_CX, DIAL_CY, nodeRadius, minArc - 6).x.toFixed(1)} ${polarToCartesian(DIAL_CX, DIAL_CY, nodeRadius, minArc - 6).y.toFixed(1)} A ${nodeRadius} ${nodeRadius} 0 0 1 ${polarToCartesian(DIAL_CX, DIAL_CY, nodeRadius, maxArc + 6).x.toFixed(1)} ${polarToCartesian(DIAL_CX, DIAL_CY, nodeRadius, maxArc + 6).y.toFixed(1)}`}
            className="gear-turret__orbital-arc"
          />

          {/* Semi-hub light medallion anchored on the left edge */}
          <circle cx={DIAL_CX} cy={DIAL_CY} r={88} className="radial-wheel__hub-gap" />
          <circle cx={DIAL_CX} cy={DIAL_CY} r={80} className="radial-wheel__hub-circle" />
        </svg>

        {/* Clickable FPG Hub Button returning to full Radial Landing Page */}
        <button
          type="button"
          className="gear-turret__hub-btn"
          onClick={() => onNavigate('/')}
          title="Return to FPG Interactive Radial Wheel"
          aria-label="Return to FPG Home"
        >
          <FpgLogo variant="light" title={hubTitle} className="gear-turret__logo" />
        </button>

        {/* 8 Interactive Orbital Gear-Notch Route Buttons positioned along the arc */}
        <nav className="gear-turret__nodes" aria-label="Site sections">
          {GEAR_NAV_ROUTES.map((route, idx) => {
            const ratio = idx / (GEAR_NAV_ROUTES.length - 1);
            const angle = minArc + ratio * (maxArc - minArc);
            const pt = polarToCartesian(DIAL_CX, DIAL_CY, nodeRadius, angle);
            const isActive = idx === activeIdx;

            return (
              <button
                key={route.path}
                type="button"
                className={`gear-turret__node ${isActive ? 'is-active' : ''}`}
                style={{
                  left: `${(pt.x / 320) * 100}%`,
                  top: `${(pt.y / 640) * 100}%`,
                }}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(route.path)}
              >
                <span className="gear-turret__dot">{route.code}</span>
                <span className="gear-turret__label">{route.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
