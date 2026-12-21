import { useCallback, useEffect, useRef, useState } from 'react';
import { SLICE_SLUGS } from '../data/sitePagesData';
import type { ResolvedTheme, ThemePreference } from '../hooks/useTheme';
import type { CmsContent } from '../types/cms';
import { ConnectivityBackdrop } from '../components/ConnectivityBackdrop';
import { LeftRail } from '../components/LeftRail';
import { MobileShowcase } from '../components/MobileShowcase';
import { NavDrawer } from '../components/NavDrawer';
import { ProjectionCone } from '../components/ProjectionCone';
import { RadialWheel } from '../components/RadialWheel';

interface LandingPageProps {
  content: CmsContent;
  themePreference: ThemePreference;
  systemTheme: ResolvedTheme;
  resolvedTheme: ResolvedTheme;
  onThemeChange: (next: ThemePreference) => void;
  onNavigate: (path: string) => void;
}

export function LandingPage({
  content,
  themePreference,
  systemTheme,
  resolvedTheme,
  onThemeChange,
  onNavigate,
}: LandingPageProps) {
  const { settings, slices, navLinks } = content;
  const sliceCount = Math.max(slices.length, 1);
  const stepDeg = 360 / sliceCount;

  const [activeIndex, setActiveIndex] = useState(0);
  const [cumulativeRotation, setCumulativeRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const wheelLockRef = useRef<number>(0);
  const rotationRef = useRef(0);

  useEffect(() => {
    rotationRef.current = cumulativeRotation;
  }, [cumulativeRotation]);

  // Clamp activeIndex if CMS reduces slice count
  useEffect(() => {
    if (activeIndex >= sliceCount) {
      setActiveIndex(0);
      setCumulativeRotation(0);
      rotationRef.current = 0;
    }
  }, [activeIndex, sliceCount]);

  const selectSlice = useCallback(
    (nextIndex: number) => {
      const normalizedNext = ((nextIndex % sliceCount) + sliceCount) % sliceCount;
      setActiveIndex((prevIndex) => {
        if (normalizedNext === prevIndex) {
          // Ensure snapped to exact detent angle
          const nearestDetent = Math.round(rotationRef.current / stepDeg) * stepDeg;
          setCumulativeRotation(nearestDetent);
          rotationRef.current = nearestDetent;
          return prevIndex;
        }
        let diff = normalizedNext - prevIndex;
        if (diff > sliceCount / 2) diff -= sliceCount;
        if (diff < -sliceCount / 2) diff += sliceCount;
        setCumulativeRotation((rot) => {
          const nextRot = rot - diff * stepDeg;
          rotationRef.current = nextRot;
          return nextRot;
        });
        return normalizedNext;
      });
    },
    [sliceCount, stepDeg],
  );

  const stepNext = useCallback(() => {
    selectSlice(activeIndex + 1);
  }, [activeIndex, selectSlice]);

  const stepPrev = useCallback(() => {
    selectSlice(activeIndex - 1);
  }, [activeIndex, selectSlice]);

  const handleDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleDragDelta = useCallback(
    (mainDeltaDeg: number) => {
      const nextRot = rotationRef.current + mainDeltaDeg;
      rotationRef.current = nextRot;
      setCumulativeRotation(nextRot);

      // Update active slice live as slices pass the active slot
      const rawStep = Math.round(-nextRot / stepDeg);
      const nextIdx = ((rawStep % sliceCount) + sliceCount) % sliceCount;
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    },
    [sliceCount, stepDeg],
  );

  const handleDragEnd = useCallback(
    (velocityDegPerMs: number, didDrag: boolean) => {
      setIsDragging(false);
      if (!didDrag) return;

      // Apply damped release inertia (capped to 2 slices) and snap cleanly to nearest detent
      const clampedVel = Math.max(-0.9, Math.min(0.9, velocityDegPerMs));
      const momentumDeg = clampedVel * 140;
      const projectedRot = rotationRef.current + momentumDeg;
      const targetStep = Math.round(-projectedRot / stepDeg);
      const snappedRot = -targetStep * stepDeg;
      const snappedIdx = ((targetStep % sliceCount) + sliceCount) % sliceCount;

      rotationRef.current = snappedRot;
      setCumulativeRotation(snappedRot);
      setActiveIndex(snappedIdx);
    },
    [sliceCount, stepDeg],
  );

  // Keyboard navigation (ArrowUp/Down/Left/Right)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (drawerOpen) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepNext();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, stepNext, stepPrev]);

  // Mouse wheel stepping on desktop stage
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (drawerOpen || isDragging || window.innerWidth < 960) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 480) return;
    if (Math.abs(e.deltaY) < 18) return;
    wheelLockRef.current = now;
    if (e.deltaY > 0) {
      stepNext();
    } else {
      stepPrev();
    }
  };

  const activeSlice = slices[activeIndex] ?? slices[0];
  const effectiveBackdropUrl =
    resolvedTheme === 'light' && settings.backdropUrl === '/assets/fpg-backdrop.jpg'
      ? '/assets/fpg-backdrop-light.jpg'
      : settings.backdropUrl;

  return (
    <div className="fpg-stage" onWheel={handleWheel}>
      {/* Full-bleed enterprise tech distribution backdrop */}
      <div
        className="fpg-stage__backdrop"
        style={{ backgroundImage: `url("${effectiveBackdropUrl}")` }}
        aria-hidden="true"
      />
      <div className="fpg-stage__scrim" aria-hidden="true" />
      <ConnectivityBackdrop resolvedTheme={resolvedTheme} />

      {/* Accessible Navigation Drawer (Modern Web Guidance <dialog> pattern) */}
      <NavDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        settings={settings}
        slices={slices}
        navLinks={navLinks}
        activeIndex={activeIndex}
        themePreference={themePreference}
        systemTheme={systemTheme}
        resolvedTheme={resolvedTheme}
        onThemeChange={onThemeChange}
        onSelectSlice={selectSlice}
        onNavigate={onNavigate}
      />

      {/* Desktop Full-Viewport Radial Presentation */}
      <div className="fpg-desktop">
        <LeftRail
          railLabel={settings.railLabel}
          activeIndex={activeIndex}
          totalSlices={sliceCount}
          isDrawerOpen={drawerOpen}
          onOpenDrawer={() => setDrawerOpen(true)}
          onPrev={stepPrev}
          onNext={stepNext}
        />

        <main className="fpg-canvas" aria-label={settings.companyName}>
          <div className="fpg-wheel-zone">
            <RadialWheel
              hubTitle={settings.hubTitle}
              slices={slices}
              activeIndex={activeIndex}
              cumulativeRotation={cumulativeRotation}
              isDragging={isDragging}
              onSelectSlice={selectSlice}
              onDragStart={handleDragStart}
              onDragDelta={handleDragDelta}
              onDragEnd={handleDragEnd}
            />
          </div>

          {activeSlice && (
            <ProjectionCone
              slice={activeSlice}
              sliceNumber={activeIndex + 1}
              onExplorePillar={() =>
                onNavigate(`/solutions/${SLICE_SLUGS[activeIndex] || SLICE_SLUGS[0]}`)
              }
            />
          )}
        </main>
      </div>

      {/* Responsive Mobile & Tablet Layout (< 960px) */}
      <MobileShowcase
        settings={settings}
        slices={slices}
        activeIndex={activeIndex}
        cumulativeRotation={cumulativeRotation}
        isDragging={isDragging}
        onSelectSlice={selectSlice}
        onDragStart={handleDragStart}
        onDragDelta={handleDragDelta}
        onDragEnd={handleDragEnd}
        onPrev={stepPrev}
        onNext={stepNext}
        onOpenDrawer={() => setDrawerOpen(true)}
        onExplorePillar={() =>
          onNavigate(`/solutions/${SLICE_SLUGS[activeIndex] || SLICE_SLUGS[0]}`)
        }
      />
    </div>
  );
}
