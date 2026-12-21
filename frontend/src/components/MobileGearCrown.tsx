import { useEffect, useMemo, useState } from 'react';
import { polarToCartesian, solveGearTrain, type GearNodeSpec } from '../utils/gearPhysics';
import { FpgLogo } from './FpgLogo';
import { GEAR_NAV_ROUTES, matchRouteIndex } from './GearNavDial';

interface MobileGearCrownProps {
  hubTitle: string;
  currentPath: string;
  onNavigate: (path: string) => void;
  onStepPage: (delta: number) => void;
}

const CX = 210;
const CY = 12;
const PITCH_R = 112;
const TEETH = 24;

// Four varied-size meshing translucent satellite gears flanking the portrait crown
const MOBILE_CROWN_SATELLITES: GearNodeSpec[] = [
  { id: 'mc-l-big', parentId: 'main', teeth: 16, bearingDeg: 156, spokeCount: 6, depth: 'mid' },
  { id: 'mc-l-micro', parentId: 'mc-l-big', teeth: 8, bearingDeg: 92, spokeCount: 4, depth: 'near' },
  { id: 'mc-r-big', parentId: 'main', teeth: 14, bearingDeg: 22, spokeCount: 6, depth: 'mid' },
  { id: 'mc-r-micro', parentId: 'mc-r-big', teeth: 9, bearingDeg: 88, spokeCount: 4, depth: 'near' },
];

/**
 * Prominent Portrait Top-Mounted Mechanical Gear Crown for Mobile & Tablet (< 960px).
 * Brings FPG's signature clockwork dial, meshed satellite gears, FPG hub medallion,
 * and curved orbital route selector right to the top of every inner page.
 */
export function MobileGearCrown({
  hubTitle,
  currentPath,
  onNavigate,
  onStepPage,
}: MobileGearCrownProps) {
  const activeIdx = matchRouteIndex(currentPath);
  const currentRoute = GEAR_NAV_ROUTES[activeIdx] ?? GEAR_NAV_ROUTES[1];

  const [scrollAngle, setScrollAngle] = useState(0);
  const [autoAngle, setAutoAngle] = useState(0);
  const [isScrollSpinning, setIsScrollSpinning] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Continuous slow mechanical rotation for the mobile/tablet inner-page gear crown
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
        { cx: CX, cy: CY, teeth: TEETH, pitchR: PITCH_R, phaseDeg: 0 },
        MOBILE_CROWN_SATELLITES,
      ),
    [],
  );

  // Smoothly couple vertical scroll on mobile inner pages to the crown gear train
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
      target = window.scrollY * 0.16;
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

  const baseAngle = -activeIdx * 24 + scrollAngle + autoAngle;
  const isLiveSpin = isScrollSpinning || !reducedMotion;

  // Semicircular orbital route arc under the gear crown (from 164° left to 16° right)
  const arcR = 148;
  const startDeg = 160;
  const endDeg = 20;
  const arcStart = polarToCartesian(CX, CY, arcR, startDeg + 4);
  const arcEnd = polarToCartesian(CX, CY, arcR, endDeg - 4);
  const arcD = `M ${arcStart.x.toFixed(1)} ${arcStart.y.toFixed(1)} A ${arcR} ${arcR} 0 0 0 ${arcEnd.x.toFixed(1)} ${arcEnd.y.toFixed(1)}`;

  return (
    <section className="mobile-crown" aria-label="Mechanical page navigation">
      <div className="mobile-crown__stage">
        <svg viewBox="0 0 420 198" className="mobile-crown__svg" aria-hidden="true">
          {/* 4 Meshing translucent satellite gears */}
          <g>
            {satellites.map((gear) => {
              const angle = baseAngle * gear.ratio + gear.phaseDeg;
              const rimR = Math.max(gear.hubR + 4, gear.innerR - Math.min(8, gear.innerR * 0.14));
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

          {/* Main 24-tooth top-mounted gear wheel */}
          <g
            className={`gear-turret__gear ${isLiveSpin ? 'is-scroll-driven' : ''}`}
            style={{
              transform: `rotate(${baseAngle.toFixed(3)}deg)`,
              transformOrigin: `${CX}px ${CY}px`,
            }}
          >
            <path d={mainGear.path} className="radial-wheel__gear-path" />
            <circle cx={CX} cy={CY} r={mainGear.innerR - 3} className="radial-wheel__gear-ring" />
            <circle cx={CX} cy={CY} r={74} className="gear-turret__inner-ring" />
          </g>

          {/* Active 6 o'clock glowing wedge indicator */}
          <path
            d={`M ${(CX - 34).toFixed(1)} ${(CY + 56).toFixed(1)} L ${(CX - 48).toFixed(1)} ${(CY + 124).toFixed(1)} A 128 128 0 0 0 ${(CX + 48).toFixed(1)} ${(CY + 124).toFixed(1)} L ${(CX + 34).toFixed(1)} ${(CY + 56).toFixed(1)} Z`}
            className="mobile-crown__active-wedge"
          />

          {/* Semicircular dashed orbital arc */}
          <path d={arcD} className="gear-turret__orbital-arc" />

          {/* Center FPG light medallion hub */}
          <circle cx={CX} cy={CY} r={58} className="radial-wheel__hub-gap" />
          <circle cx={CX} cy={CY} r={52} className="radial-wheel__hub-circle" />
        </svg>

        {/* Clickable FPG Hub Button returning to full Radial Wheel Home */}
        <button
          type="button"
          className="mobile-crown__hub-btn"
          onClick={() => onNavigate('/')}
          aria-label="Return to FPG Interactive Radial Home"
        >
          <FpgLogo variant="light" title={hubTitle} className="mobile-crown__logo" />
        </button>

        {/* 8 Tappable Orbital Route Nodes around the semicircular arc */}
        <nav className="mobile-crown__nodes" aria-label="Orbital page selector">
          {GEAR_NAV_ROUTES.map((route, idx) => {
            const ratio = idx / (GEAR_NAV_ROUTES.length - 1);
            const deg = startDeg + ratio * (endDeg - startDeg);
            const pt = polarToCartesian(CX, CY, arcR, deg);
            const isActive = idx === activeIdx;
            return (
              <button
                key={route.path}
                type="button"
                className={`mobile-crown__dot ${isActive ? 'is-active' : ''}`}
                style={{
                  left: `${(pt.x / 420) * 100}%`,
                  top: `${(pt.y / 198) * 100}%`,
                }}
                aria-label={route.label}
                aria-current={isActive ? 'page' : undefined}
                title={route.label}
                onClick={() => onNavigate(route.path)}
              >
                {route.code}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Active Route Stepper Bar right beneath the 6 o'clock crown wedge */}
      <div className="mobile-crown__bar">
        <button
          type="button"
          className="mobile-crown__step"
          onClick={() => onStepPage(-1)}
          aria-label="Previous section"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <polyline points="10 3.5 5.5 8 10 12.5" />
          </svg>
        </button>

        <div className="mobile-crown__current">
          <span className="mobile-crown__current-code">{currentRoute.code}</span>
          <span className="mobile-crown__current-label">{currentRoute.label}</span>
        </div>

        <button
          type="button"
          className="mobile-crown__step"
          onClick={() => onStepPage(1)}
          aria-label="Next section"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <polyline points="6 3.5 10.5 8 6 12.5" />
          </svg>
        </button>
      </div>
    </section>
  );
}
