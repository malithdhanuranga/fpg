import { useEffect, useRef, useState } from 'react';
import type { SiteSettings, WheelSlice } from '../types/cms';
import { AnimatedItemIcon } from './AnimatedItemIcons';
import { RadialWheel } from './RadialWheel';

interface MobileShowcaseProps {
  settings: SiteSettings;
  slices: WheelSlice[];
  activeIndex: number;
  cumulativeRotation: number;
  autoRollOffset?: number;
  isAutoRolling?: boolean;
  isDragging: boolean;
  onSelectSlice: (index: number) => void;
  onDragStart: () => void;
  onDragDelta: (mainDeltaDeg: number) => void;
  onDragEnd: (velocityDegPerMs: number, didDrag: boolean) => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenDrawer: () => void;
  onExplorePillar?: () => void;
}

function renderSliceList(slice: WheelSlice, onExplorePillar?: () => void) {
  return (
    <ol className="mobile-items">
      {slice.items.map((item, idx) => (
        <li
          key={item.id}
          className="mobile-items__row"
          onClick={onExplorePillar}
        >
          <div className="mobile-items__badge" aria-hidden="true">
            {String(idx + 1).padStart(2, '0')}
          </div>
          <div className="mobile-items__icon" aria-hidden="true">
            <AnimatedItemIcon title={item.title} itemId={item.id} />
          </div>
          <h2 className="mobile-items__title">{item.title}</h2>
        </li>
      ))}
    </ol>
  );
}

/**
 * Portrait Mobile & Tablet (< 960px) presentation:
 * - Interactive 7-slice radial dial (active slice locked at 6 o'clock)
 * - Press-and-hold drag on ANY gear wheel (main or satellite) with real gear ratios
 * - Conveyor-belt vertical item physics coupled directly to wheel rotation direction
 * - Smooth spring-damped gear-train rotation coupled to vertical page scroll
 */
export function MobileShowcase({
  settings,
  slices,
  activeIndex,
  cumulativeRotation,
  autoRollOffset = 0,
  isAutoRolling = false,
  isDragging,
  onSelectSlice,
  onDragStart,
  onDragDelta,
  onDragEnd,
  onPrev,
  onNext,
  onOpenDrawer,
  onExplorePillar,
}: MobileShowcaseProps) {
  const sliceCount = Math.max(slices.length, 1);
  const stepDeg = 360 / sliceCount;

  const [scrollGearOffset, setScrollGearOffset] = useState(0);
  const [isScrollAnimating, setIsScrollAnimating] = useState(false);

  // Conveyor-belt transition state for discrete slice changes (clicks / steppers / snap)
  const [conveyorDir, setConveyorDir] = useState<'up' | 'down'>('up');
  const [outgoing, setOutgoing] = useState<{ slice: WheelSlice; dir: 'up' | 'down'; key: number } | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);

  const prevSliceRef = useRef<WheelSlice | null>(slices[activeIndex] ?? slices[0] ?? null);
  const prevRotRef = useRef(cumulativeRotation);
  const exitTimerRef = useRef<number | null>(null);

  const activeSlice = slices[activeIndex] ?? slices[0];

  // Detect chapter change & rotation direction to drive conveyor-belt slide up/down
  useEffect(() => {
    const prevSlice = prevSliceRef.current;
    const rotDelta = cumulativeRotation - prevRotRef.current;
    prevRotRef.current = cumulativeRotation;

    if (!activeSlice || !prevSlice || prevSlice.id === activeSlice.id) {
      prevSliceRef.current = activeSlice ?? null;
      return;
    }

    // Counterclockwise wheel turn (rotDelta < 0, advancing) -> conveyor slides UP
    // Clockwise wheel turn (rotDelta > 0, reversing) -> conveyor slides DOWN
    const dir: 'up' | 'down' = rotDelta <= 0 ? 'up' : 'down';
    setConveyorDir(dir);

    if (!isDragging) {
      const nextKey = Date.now();
      setOutgoing({ slice: prevSlice, dir, key: nextKey });
      setTransitionKey(nextKey);

      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      exitTimerRef.current = window.setTimeout(() => {
        setOutgoing(null);
        exitTimerRef.current = null;
      }, 680);
    } else {
      setOutgoing(null);
    }

    prevSliceRef.current = activeSlice;
  }, [activeSlice, cumulativeRotation, isDragging]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Smoothly couple vertical scroll on mobile/tablet to the interlocking gear train
  useEffect(() => {
    let targetAngle = 0;
    let currentAngle = 0;
    let rafId: number | null = null;

    const tick = () => {
      const diff = targetAngle - currentAngle;
      if (Math.abs(diff) < 0.04) {
        currentAngle = targetAngle;
        setScrollGearOffset(currentAngle);
        setIsScrollAnimating(false);
        rafId = null;
        return;
      }
      currentAngle += diff * 0.16;
      setScrollGearOffset(currentAngle);
      rafId = requestAnimationFrame(tick);
    };

    const readScroll = () => {
      const stage = document.querySelector<HTMLElement>('.fpg-stage');
      const scrollY = (stage?.scrollTop || 0) + (window.scrollY || 0);
      targetAngle = scrollY * 0.28;
      if (rafId === null) {
        setIsScrollAnimating(true);
        rafId = requestAnimationFrame(tick);
      }
    };

    const stage = document.querySelector<HTMLElement>('.fpg-stage');
    stage?.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('scroll', readScroll, { passive: true });

    return () => {
      stage?.removeEventListener('scroll', readScroll);
      window.removeEventListener('scroll', readScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Live rack-and-pinion conveyor offset while dragging any wheel:
  // p = -cumulativeRotation / stepDeg; frac in [-0.5, 0.5]
  const continuousStep = -cumulativeRotation / stepDeg;
  const centerStep = Math.round(continuousStep);
  const dragFrac = isDragging ? continuousStep - centerStep : 0;

  const prevIdx = (((activeIndex - 1) % sliceCount) + sliceCount) % sliceCount;
  const nextIdx = (activeIndex + 1) % sliceCount;
  const prevNeighbor = slices[prevIdx];
  const nextNeighbor = slices[nextIdx];

  return (
    <div className="mobile-showcase">
      <header className="mobile-header">
        <button
          type="button"
          className="mobile-header__menu"
          onClick={onOpenDrawer}
          aria-label="Open navigation menu"
        >
          <span className="left-rail__bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <span className="mobile-header__rail-label">{settings.railLabel}</span>

        <div className="mobile-header__controls" aria-label="Chapter controls">
          <button
            type="button"
            className="mobile-header__step"
            onClick={onPrev}
            aria-label="Previous capability"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <polyline points="10 3.5 5.5 8 10 12.5" />
            </svg>
          </button>
          <span className="mobile-header__index">
            {String(activeIndex + 1).padStart(2, '0')}/{String(slices.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="mobile-header__step"
            onClick={onNext}
            aria-label="Next capability"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <polyline points="6 3.5 10.5 8 6 12.5" />
            </svg>
          </button>
        </div>
      </header>

      {/* Portrait Mechanical Radial Dial Stage (Active Wedge at 6 o'clock) */}
      <div className="mobile-wheel-stage">
        <RadialWheel
          hubTitle={settings.hubTitle}
          slices={slices}
          activeIndex={activeIndex}
          cumulativeRotation={cumulativeRotation}
          gearScrollOffset={scrollGearOffset + autoRollOffset}
          isScrollAnimating={isScrollAnimating || isAutoRolling}
          isDragging={isDragging}
          onSelectSlice={onSelectSlice}
          onDragStart={onDragStart}
          onDragDelta={onDragDelta}
          onDragEnd={onDragEnd}
          orientation="vertical"
        />
      </div>

      {/* Downward Translucent Spotlight Projection Cone + Conveyor-Belt Item Track */}
      {activeSlice && (
        <main className="mobile-cone" role="tabpanel" aria-label={activeSlice.title}>
          <div className="mobile-cone__beam" aria-hidden="true" />

          {/* Curved top dashed orbital arc hugging the bottom of the active 6 o'clock wedge */}
          <svg
            key={`arc-${activeSlice.id}`}
            className="mobile-cone__arc-svg"
            viewBox="0 0 400 54"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M 32 8 Q 200 46 368 8" className="projection-cone__arc-track" />
            <path d="M 32 8 Q 200 46 368 8" className="mobile-cone__arc-dash" />
          </svg>

          {/* Vertical Conveyor-Belt Viewport */}
          <div className="mobile-conveyor">
            {isDragging ? (
              /* Live continuous 3-panel conveyor coupled directly to wheel rotation angle */
              <div
                className="mobile-conveyor__live-track"
                style={{
                  transform: `translate3d(0, ${(-dragFrac * 100).toFixed(2)}%, 0)`,
                }}
              >
                {prevNeighbor && (
                  <div
                    className="mobile-conveyor__slot mobile-conveyor__slot--prev"
                    style={{ opacity: Math.max(0.15, Math.min(1, -dragFrac * 1.4)) }}
                    aria-hidden="true"
                  >
                    {renderSliceList(prevNeighbor)}
                  </div>
                )}

                <div
                  className="mobile-conveyor__slot mobile-conveyor__slot--current"
                  style={{ opacity: Math.max(0.35, 1 - Math.abs(dragFrac) * 0.85) }}
                >
                  {renderSliceList(activeSlice, onExplorePillar)}
                </div>

                {nextNeighbor && (
                  <div
                    className="mobile-conveyor__slot mobile-conveyor__slot--next"
                    style={{ opacity: Math.max(0.15, Math.min(1, dragFrac * 1.4)) }}
                    aria-hidden="true"
                  >
                    {renderSliceList(nextNeighbor)}
                  </div>
                )}
              </div>
            ) : (
              /* Smooth directional conveyor slide on slice click / arrow step / detent snap */
              <>
                {outgoing && (
                  <div
                    key={`out-${outgoing.key}`}
                    className={`mobile-conveyor__panel mobile-conveyor__panel--exit-${outgoing.dir}`}
                    aria-hidden="true"
                  >
                    {renderSliceList(outgoing.slice)}
                  </div>
                )}
                <div
                  key={`in-${activeSlice.id}-${transitionKey}`}
                  className={`mobile-conveyor__panel ${
                    transitionKey > 0 ? `mobile-conveyor__panel--enter-${conveyorDir}` : ''
                  }`}
                >
                  {renderSliceList(activeSlice, onExplorePillar)}
                </div>
              </>
            )}
          </div>

          {onExplorePillar && (
            <div className="mobile-cone__cta">
              <button
                type="button"
                className="projection-cone__explore"
                onClick={onExplorePillar}
              >
                Explore {activeSlice.title} &rarr;
              </button>
            </div>
          )}
        </main>
      )}
    </div>
  );
}
