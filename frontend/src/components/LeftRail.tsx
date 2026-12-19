interface LeftRailProps {
  railLabel: string;
  activeIndex: number;
  totalSlices: number;
  isDrawerOpen: boolean;
  onOpenDrawer: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LeftRail({
  railLabel,
  activeIndex,
  totalSlices,
  isDrawerOpen,
  onOpenDrawer,
  onPrev,
  onNext,
}: LeftRailProps) {
  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlices).padStart(2, '0');

  return (
    <aside
      className="left-rail"
      aria-label="Primary navigation rail"
      onClick={onOpenDrawer}
    >
      <button
        type="button"
        id="drawer-open"
        className="left-rail__menu-btn"
        aria-label="Open navigation menu"
        aria-expanded={isDrawerOpen}
        aria-controls="fpg-nav-drawer"
        onClick={(e) => {
          e.stopPropagation();
          onOpenDrawer();
        }}
      >
        <span className="left-rail__bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div className="left-rail__spine" aria-live="polite">
        <span className="left-rail__index">{formattedIndex}</span>
        <span className="left-rail__rule" aria-hidden="true" />
        <span className="left-rail__title">{railLabel}</span>
      </div>

      <div
        className="left-rail__steppers"
        aria-label="Chapter navigation"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="left-rail__step-btn"
          onClick={onPrev}
          aria-label="Previous capability"
          title="Previous (Up Arrow)"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <polyline points="3.5 10 8 5.5 12.5 10" />
          </svg>
        </button>
        <span className="left-rail__counter" aria-label={`Section ${formattedIndex} of ${formattedTotal}`}>
          {formattedIndex}/{formattedTotal}
        </span>
        <button
          type="button"
          className="left-rail__step-btn"
          onClick={onNext}
          aria-label="Next capability"
          title="Next (Down Arrow)"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <polyline points="3.5 6 8 10.5 12.5 6" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
