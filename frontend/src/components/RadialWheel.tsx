import { useEffect, useMemo, useRef, useState } from 'react';
import type { WheelSlice } from '../types/cms';
import {
  DESKTOP_COMPACT_SPECS,
  DESKTOP_WIDE_SPECS,
  getViewportTier,
  MOBILE_DIAL_SPECS,
  polarToCartesian,
  solveGearTrain,
  type ViewportTier,
} from '../utils/gearPhysics';
import { FpgLogo } from './FpgLogo';
import { SliceIcon } from './SliceIcons';

interface RadialWheelProps {
  hubTitle: string;
  slices: WheelSlice[];
  activeIndex: number;
  cumulativeRotation: number;
  /** Additional continuous rotation (e.g. mobile scroll physics) applied to the gear train */
  gearScrollOffset?: number;
  isScrollAnimating?: boolean;
  isDragging: boolean;
  onSelectSlice: (index: number) => void;
  onDragStart: () => void;
  onDragDelta: (mainDeltaDeg: number) => void;
  onDragEnd: (velocityDegPerMs: number, didDrag: boolean) => void;
  orientation?: 'horizontal' | 'vertical';
}

const CX = 300;
const CY = 300;
const INNER_R = 108;
const OUTER_R = 242;
const ACTIVE_INNER_R = 100;
const ACTIVE_OUTER_R = 272;

function describeWedge(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number,
): string {
  const p1 = polarToCartesian(cx, cy, outerR, startDeg);
  const p2 = polarToCartesian(cx, cy, outerR, endDeg);
  const p3 = polarToCartesian(cx, cy, innerR, endDeg);
  const p4 = polarToCartesian(cx, cy, innerR, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

function splitTitleLines(title: string): string[] {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) return [title];
  if (words.length === 2) return words;
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
}

function normalizeDeltaDeg(delta: number): number {
  let d = delta;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}

interface ActiveDrag {
  pointerId: number;
  /** Center of the specific gear wheel the user grabbed (in SVG viewBox units) */
  gearCx: number;
  gearCy: number;
  /** Velocity ratio of the grabbed gear relative to the main dial gear */
  ratio: number;
  startClientX: number;
  startClientY: number;
  lastAngleDeg: number;
  lastTime: number;
  velocityDegPerMs: number;
  totalAbsMainDelta: number;
  hasCaptured: boolean;
  hasDragged: boolean;
  grabbedGearId: string;
  clickedSliceIndex: number | null;
}

export function RadialWheel({
  hubTitle,
  slices,
  activeIndex,
  cumulativeRotation,
  gearScrollOffset = 0,
  isScrollAnimating = false,
  isDragging,
  onSelectSlice,
  onDragStart,
  onDragDelta,
  onDragEnd,
  orientation = 'horizontal',
}: RadialWheelProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<ActiveDrag | null>(null);
  const suppressClickRef = useRef(false);
  const [grabbedId, setGrabbedId] = useState<string | null>(null);

  const [tier, setTier] = useState<ViewportTier>(() =>
    typeof window !== 'undefined' ? getViewportTier(window.innerWidth) : 'wide',
  );

  useEffect(() => {
    const onResize = () => setTier(getViewportTier(window.innerWidth));
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const count = Math.max(slices.length, 1);
  const stepDeg = 360 / count;
  const halfStep = stepDeg / 2;
  const isVertical = orientation === 'vertical';
  const baseAngleDeg = isVertical ? 90 : 0;

  // Solve exact interlocking gear train for current viewport tier & orientation
  const { mainGear, satellites } = useMemo(() => {
    const specs = isVertical
      ? MOBILE_DIAL_SPECS
      : tier === 'wide'
        ? DESKTOP_WIDE_SPECS
        : DESKTOP_COMPACT_SPECS;
    return solveGearTrain({ cx: CX, cy: CY, teeth: 24, pitchR: 262, phaseDeg: 0 }, specs);
  }, [isVertical, tier]);

  // Convert client pointer coordinates to exact SVG viewBox coordinates
  const clientToSvgPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: CX, y: CY };
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: CX, y: CY };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const transformed = pt.matrixTransform(ctm.inverse());
    return { x: transformed.x, y: transformed.y };
  };

  const beginGearDrag = (
    e: React.PointerEvent<SVGGElement>,
    gearId: string,
    gearCx: number,
    gearCy: number,
    ratio: number,
    clickedSliceIndex: number | null = null,
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.stopPropagation();

    const pt = clientToSvgPoint(e.clientX, e.clientY);
    const angleDeg = (Math.atan2(pt.y - gearCy, pt.x - gearCx) * 180) / Math.PI;

    dragRef.current = {
      pointerId: e.pointerId,
      gearCx,
      gearCy,
      ratio,
      startClientX: e.clientX,
      startClientY: e.clientY,
      lastAngleDeg: angleDeg,
      lastTime: performance.now(),
      velocityDegPerMs: 0,
      totalAbsMainDelta: 0,
      hasCaptured: false,
      hasDragged: false,
      grabbedGearId: gearId,
      clickedSliceIndex,
    };
    suppressClickRef.current = false;
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const moveDist = Math.hypot(e.clientX - drag.startClientX, e.clientY - drag.startClientY);
    if (!drag.hasDragged) {
      // Wait for small movement threshold so taps/clicks stay crisp and never lose click target
      if (moveDist < 5) return;
      drag.hasDragged = true;
      suppressClickRef.current = true;
      setGrabbedId(drag.grabbedGearId);
      onDragStart();
      if (!drag.hasCaptured) {
        drag.hasCaptured = true;
        try {
          svgRef.current?.setPointerCapture(e.pointerId);
        } catch {
          // Ignore capture errors on synthetic events
        }
      }
      // Re-anchor angle at threshold crossing to avoid an initial jump
      const anchorPt = clientToSvgPoint(e.clientX, e.clientY);
      drag.lastAngleDeg = (Math.atan2(anchorPt.y - drag.gearCy, anchorPt.x - drag.gearCx) * 180) / Math.PI;
      drag.lastTime = performance.now();
      return;
    }

    const pt = clientToSvgPoint(e.clientX, e.clientY);
    const angleDeg = (Math.atan2(pt.y - drag.gearCy, pt.x - drag.gearCx) * 180) / Math.PI;
    const gearDelta = normalizeDeltaDeg(angleDeg - drag.lastAngleDeg);

    // Real mechanical coupling: turning gear G by dTheta_G drives main gear by dTheta_G / ratio_G
    const mainDelta = gearDelta / drag.ratio;
    const now = performance.now();
    const dt = Math.max(now - drag.lastTime, 1);

    // Exponentially smoothed angular velocity for realistic release momentum
    const instVel = mainDelta / dt;
    drag.velocityDegPerMs = drag.velocityDegPerMs * 0.65 + instVel * 0.35;
    drag.lastAngleDeg = angleDeg;
    drag.lastTime = now;
    drag.totalAbsMainDelta += Math.abs(mainDelta);

    if (Math.abs(mainDelta) > 0.001) {
      onDragDelta(mainDelta);
    }
  };

  const finishGearDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const didDrag = drag.hasDragged;
    const velocity = didDrag ? drag.velocityDegPerMs : 0;
    const tappedSlice = !didDrag ? drag.clickedSliceIndex : null;

    dragRef.current = null;
    setGrabbedId(null);

    if (drag.hasCaptured) {
      try {
        if (svgRef.current?.hasPointerCapture(e.pointerId)) {
          svgRef.current.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }
    }

    if (didDrag) {
      onDragEnd(velocity, true);
    } else if (tappedSlice !== null) {
      suppressClickRef.current = true;
      onSelectSlice(tappedSlice);
    }
  };

  // Main gear & all satellites stay 100% phase-locked across both dial rotation & scroll offset
  const mainGearAngle = cumulativeRotation + gearScrollOffset;
  const gradId = isVertical ? 'fpg-inactive-wedge-mob' : 'fpg-inactive-wedge';
  const shadowId = isVertical ? 'fpg-active-shadow-mob' : 'fpg-active-shadow';
  const isScrollLive = isScrollAnimating;

  return (
    <div
      className={`radial-wheel ${isVertical ? 'radial-wheel--vertical' : ''} ${isDragging ? 'is-dragging' : ''}`}
      role="tablist"
      aria-label="Distribution capabilities dial"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 600 600"
        className="radial-wheel__svg"
        aria-hidden="false"
        onPointerMove={handleSvgPointerMove}
        onPointerUp={finishGearDrag}
        onPointerCancel={finishGearDrag}
      >
        <defs>
          <radialGradient id={gradId} cx="50%" cy="50%" r="55%">
            <stop offset="0%" style={{ stopColor: 'var(--wedge-inactive-inner)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--wedge-inactive-outer)' }} />
          </radialGradient>
          <filter id={shadowId} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#091413" floodOpacity="0.32" />
          </filter>
        </defs>

        {/* Adjoining mathematically-meshed translucent satellite gears — every gear is grabbable */}
        <g className="radial-wheel__satellites">
          {satellites.map((gear) => {
            const angle = mainGearAngle * gear.ratio + gear.phaseDeg;
            const rimR = Math.max(gear.hubR + 6, gear.innerR - Math.min(12, gear.innerR * 0.14));
            const isGrabbed = grabbedId === gear.id;
            return (
              <g
                key={gear.id}
                className={`radial-wheel__satellite-gear radial-wheel__satellite-gear--${gear.depth} ${isGrabbed ? 'is-grabbed' : ''} ${isScrollLive ? 'is-scroll-driven' : ''}`}
                style={{
                  transform: `rotate(${angle.toFixed(3)}deg)`,
                  transformOrigin: `${gear.cx.toFixed(2)}px ${gear.cy.toFixed(2)}px`,
                }}
                onPointerDown={(e) => beginGearDrag(e, gear.id, gear.cx, gear.cy, gear.ratio)}
              >
                <path d={gear.path} className="radial-wheel__satellite-path" />
                <circle
                  cx={gear.cx}
                  cy={gear.cy}
                  r={rimR}
                  className="radial-wheel__satellite-ring"
                />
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
                <circle
                  cx={gear.cx}
                  cy={gear.cy}
                  r={gear.hubR}
                  className="radial-wheel__satellite-hub"
                />
                <circle
                  cx={gear.cx}
                  cy={gear.cy}
                  r={Math.max(4, gear.hubR * 0.4)}
                  className="radial-wheel__satellite-ring"
                />
              </g>
            );
          })}
        </g>

        {/* Outer rotating main 24-tooth mechanical gear — grabbable */}
        <g
          className={`radial-wheel__gear ${grabbedId === 'main' ? 'is-grabbed' : ''} ${isScrollLive ? 'is-scroll-driven' : ''}`}
          style={{
            transform: `rotate(${mainGearAngle.toFixed(3)}deg)`,
            transformOrigin: '300px 300px',
          }}
          onPointerDown={(e) => beginGearDrag(e, 'main', CX, CY, 1)}
        >
          <path d={mainGear.path} className="radial-wheel__gear-path" />
          <circle cx={CX} cy={CY} r={mainGear.innerR - 2} className="radial-wheel__gear-ring" />
        </g>

        {/* Rotating slices assembly — press & hold to turn, or tap to jump */}
        <g
          className="radial-wheel__rotor"
          style={{
            transform: `rotate(${cumulativeRotation.toFixed(3)}deg)`,
            transformOrigin: '300px 300px',
          }}
          onPointerDown={(e) => beginGearDrag(e, 'main', CX, CY, 1)}
        >
          {slices.map((slice, idx) => {
            const isActive = idx === activeIndex;
            const centerAngle = baseAngleDeg + idx * stepDeg;
            const startAngle = centerAngle - halfStep + 0.5;
            const endAngle = centerAngle + halfStep - 0.5;

            const pathD = describeWedge(
              CX,
              CY,
              isActive ? ACTIVE_INNER_R : INNER_R,
              isActive ? ACTIVE_OUTER_R : OUTER_R,
              startAngle,
              endAngle,
            );

            const labelR = isActive ? (isVertical ? 204 : 198) : 178;
            const labelPos = polarToCartesian(CX, CY, labelR, centerAngle);
            const indexPos = polarToCartesian(CX, CY, isVertical ? 128 : 130, centerAngle);
            const lines = splitTitleLines(slice.title);
            const localRotation = isActive ? -cumulativeRotation : centerAngle;

            return (
              <g
                key={slice.id}
                role="tab"
                tabIndex={isActive ? 0 : -1}
                aria-selected={isActive}
                aria-label={`${String(idx + 1).padStart(2, '0')} ${slice.title}`}
                className={`radial-wheel__slice ${isActive ? 'is-active' : ''}`}
                filter={isActive ? `url(#${shadowId})` : undefined}
                onPointerDown={(e) => beginGearDrag(e, 'main', CX, CY, 1, idx)}
                onClick={() => {
                  if (suppressClickRef.current) {
                    suppressClickRef.current = false;
                    return;
                  }
                  onSelectSlice(idx);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSlice(idx);
                  }
                }}
              >
                <path
                  d={pathD}
                  className="radial-wheel__wedge-path"
                  style={isActive ? undefined : { fill: `url(#${gradId})` }}
                />

                {isActive && (
                  <g
                    transform={`translate(${indexPos.x.toFixed(2)}, ${indexPos.y.toFixed(2)}) rotate(${(-cumulativeRotation).toFixed(2)})`}
                  >
                    <text
                      x="0"
                      y="6"
                      textAnchor="middle"
                      className="radial-wheel__active-num"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </text>
                  </g>
                )}

                <g
                  transform={`translate(${labelPos.x.toFixed(2)}, ${labelPos.y.toFixed(2)}) rotate(${localRotation.toFixed(2)})`}
                  className="radial-wheel__slice-content"
                >
                  <g transform="translate(-13, -34)">
                    <SliceIcon
                      icon={slice.icon}
                      size={26}
                      className={isActive ? 'slice-icon--active' : 'slice-icon--inactive'}
                    />
                  </g>
                  <text
                    x="0"
                    y="10"
                    textAnchor="middle"
                    className={isActive ? 'radial-wheel__label--active' : 'radial-wheel__label--inactive'}
                  >
                    {lines.map((line, lineIdx) => (
                      <tspan key={lineIdx} x="0" dy={lineIdx === 0 ? 0 : 18}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              </g>
            );
          })}
        </g>

        {/* Center hub ring & solid light circle */}
        <circle cx={CX} cy={CY} r={104} className="radial-wheel__hub-gap" />
        <circle cx={CX} cy={CY} r={95} className="radial-wheel__hub-circle" />
      </svg>

      {/* Crisp FPG Logo centered inside the hub */}
      <div className="radial-wheel__hub-logo" aria-hidden="true">
        <FpgLogo variant="light" title={hubTitle} />
      </div>
    </div>
  );
}
