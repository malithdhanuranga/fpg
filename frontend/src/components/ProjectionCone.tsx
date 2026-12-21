import type { WheelSlice } from '../types/cms';
import { AnimatedItemIcon } from './AnimatedItemIcons';

interface ProjectionConeProps {
  slice: WheelSlice;
  sliceNumber: number;
  onExplorePillar?: () => void;
}

/**
 * Right-side dark spotlight projection cone with concentric dashed orbital arc,
 * numbered circular badges (01–05), and two-column structured rows.
 */
export function ProjectionCone({ slice, sliceNumber, onExplorePillar }: ProjectionConeProps) {
  const items = slice.items;
  const itemCount = Math.max(items.length, 1);

  // Curved orbital arc geometry matching the active wedge outer curve
  const arcCenterX = -220;
  const arcCenterY = 260;
  const arcRadius = 310;
  const minAngle = -34;
  const maxAngle = 34;

  const getArcPoint = (angleDeg: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: arcCenterX + arcRadius * Math.cos(rad),
      y: arcCenterY + arcRadius * Math.sin(rad),
    };
  };

  const startPt = getArcPoint(minAngle - 5);
  const endPt = getArcPoint(maxAngle + 5);
  const arcPathD = `M ${startPt.x.toFixed(1)} ${startPt.y.toFixed(1)} A ${arcRadius} ${arcRadius} 0 0 1 ${endPt.x.toFixed(1)} ${endPt.y.toFixed(1)}`;

  const nodePositions = items.map((_, idx) => {
    const ratio = itemCount === 1 ? 0.5 : idx / (itemCount - 1);
    const angle = minAngle + ratio * (maxAngle - minAngle);
    return getArcPoint(angle);
  });

  return (
    <section
      key={slice.id}
      className="projection-cone"
      aria-label={`${String(sliceNumber).padStart(2, '0')} ${slice.title}`}
      role="tabpanel"
    >
      {/* Dramatic trapezoidal dark spotlight cone background */}
      <div className="projection-cone__beam" aria-hidden="true" />

      {/* Content stage inside the cone */}
      <div className="projection-cone__stage">
        {/* Concentric dashed orbital arc SVG */}
        <svg
          className="projection-cone__arc-svg"
          viewBox="0 0 140 520"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={arcPathD} className="projection-cone__arc-track" />
          <path d={arcPathD} className="projection-cone__arc-dash" />
        </svg>

        {/* Staggered 5-item rows aligned along the orbital curve */}
        <ol className="projection-cone__list">
          {items.map((item, idx) => {
            const pt = nodePositions[idx];
            // Offset each badge horizontally to follow the subtle arc curve
            const curveShiftPx = Math.round((pt.x - 42) * 0.72);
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
                    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="4" y1="10" x2="16" y2="10" />
                      <polyline points="11 5 16 10 11 15" />
                    </svg>
                  </span>
                </div>
              </li>
            );
          })}
          {onExplorePillar && (
            <li
              className="projection-cone__row projection-cone__row--cta"
              style={
                {
                  '--row-index': items.length,
                  '--curve-offset': '0px',
                } as React.CSSProperties
              }
            >
              <span aria-hidden="true" />
              <div className="projection-cone__cta-wrap">
                <button
                  type="button"
                  className="projection-cone__explore"
                  onClick={onExplorePillar}
                >
                  <span>Explore {slice.title}</span>
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="4" y1="10" x2="16" y2="10" />
                    <polyline points="11 5 16 10 11 15" />
                  </svg>
                </button>
              </div>
            </li>
          )}
        </ol>
      </div>
    </section>
  );
}
