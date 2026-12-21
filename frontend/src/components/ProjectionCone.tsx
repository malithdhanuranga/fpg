import type { WheelSlice } from '../types/cms';
import { AnimatedItemIcon } from './AnimatedItemIcons';

interface ProjectionConeProps {
  slice: WheelSlice;
  sliceNumber: number;
  onExplorePillar?: () => void;
}

/**
 * Right-side spotlight projection cone with concentric dashed orbital arc,
 * numbered circular badges (01–05) locked to the arc curve, kinetic animated
 * icons, and crisp Linear/Apple-inspired interactive tracks that stay
 * cleanly inside the diagonal cone boundaries.
 */
export function ProjectionCone({ slice, sliceNumber, onExplorePillar }: ProjectionConeProps) {
  const items = slice.items;
  const itemCount = Math.max(items.length, 1);

  // Orbital arc coordinates matching the 5-row list height (viewBox 0 0 110 400)
  // Top row center sits near y=34, bottom row center near y=366.
  const arcCenterX = -260;
  const arcCenterY = 200;
  const arcRadius = 310;
  const minAngle = -31;
  const maxAngle = 31;

  const getArcPoint = (angleDeg: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: arcCenterX + arcRadius * Math.cos(rad),
      y: arcCenterY + arcRadius * Math.sin(rad),
    };
  };

  const startPt = getArcPoint(minAngle - 4);
  const endPt = getArcPoint(maxAngle + 4);
  const arcPathD = `M ${startPt.x.toFixed(1)} ${startPt.y.toFixed(1)} A ${arcRadius} ${arcRadius} 0 0 1 ${endPt.x.toFixed(1)} ${endPt.y.toFixed(1)}`;

  const nodePositions = items.map((_, idx) => {
    const ratio = itemCount === 1 ? 0.5 : idx / (itemCount - 1);
    const angle = minAngle + ratio * (maxAngle - minAngle);
    return getArcPoint(angle);
  });

  // Reference X at the middle of the arc (x = arcCenterX + arcRadius = 50)
  const midX = arcCenterX + arcRadius;

  return (
    <section
      key={slice.id}
      className="projection-cone"
      aria-label={`${String(sliceNumber).padStart(2, '0')} ${slice.title}`}
      role="tabpanel"
    >
      {/* Angled spotlight cone background radiating from the active wheel wedge */}
      <div className="projection-cone__beam" aria-hidden="true" />

      {/* Content stage strictly bounded inside the cone aperture */}
      <div className="projection-cone__stage">
        <div className="projection-cone__orbital-block">
          {/* Concentric dashed orbital arc locked to the exact height of the 5 items */}
          <svg
            className="projection-cone__arc-svg"
            viewBox="0 0 110 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={arcPathD} className="projection-cone__arc-track" />
            <path d={arcPathD} className="projection-cone__arc-dash" />
          </svg>

          {/* 5 compact, precision-aligned rows */}
          <ol className="projection-cone__list">
            {items.map((item, idx) => {
              const pt = nodePositions[idx];
              // Badge sits dead-center on the SVG orbital arc curve
              const curveShiftPx = Math.round(pt.x - midX);
              return (
                <li
                  key={item.id}
                  className="projection-cone__row"
                  style={
                    {
                      '--row-index': idx,
                      '--curve-offset': `${curveShiftPx}px`,
                    } as React.CSSProperties
                  }
                  onClick={onExplorePillar}
                >
                  <div className="projection-cone__badge" aria-hidden="true">
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                  </div>

                  <div className="projection-cone__row-track">
                    <div className="projection-cone__icon-slot">
                      <AnimatedItemIcon title={item.title} itemId={item.id} />
                    </div>

                    <h2 className="projection-cone__item-label">{item.title}</h2>

                    <span className="projection-cone__row-arrow" aria-hidden="true">
                      <svg
                        viewBox="0 0 20 20"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="4" y1="10" x2="16" y2="10" />
                        <polyline points="11 5 16 10 11 15" />
                      </svg>
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {onExplorePillar && (
          <div className="projection-cone__cta-wrap">
            <button
              type="button"
              className="projection-cone__explore"
              onClick={onExplorePillar}
            >
              <span>Explore {slice.title}</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
