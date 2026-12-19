interface FpgLogoProps {
  variant?: 'light' | 'dark';
  title?: string;
  className?: string;
}

/**
 * Exact flat geometric FPG wordmark + two-tone slanted horizontal flow bar
 * matching the official FPG (FlowPoint Global Pvt Ltd) brand identity.
 */
export function FpgLogo({ variant = 'light', title = 'FPG', className = '' }: FpgLogoProps) {
  const isLightSurface = variant === 'light';
  const wordColor = isLightSurface ? '#285A48' : '#B0E4CC';
  const barTopColor = isLightSurface ? '#285A48' : '#B0E4CC';
  const barBottomColor = '#408A71';

  return (
    <div className={`fpg-logo ${className}`.trim()} aria-label={title}>
      <svg
        viewBox="0 0 180 76"
        role="img"
        aria-label={title}
        className="fpg-logo__svg"
      >
        <text
          x="90"
          y="50"
          textAnchor="middle"
          fill={wordColor}
          fontFamily="Inter, system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="54"
          letterSpacing="3"
        >
          {title}
        </text>
        {/* Single slanted horizontal flow bar with two-tone split */}
        <g transform="translate(18, 59)">
          <path
            d="M 6 0 L 144 0 L 140 5.5 L 2 5.5 Z"
            fill={barTopColor}
          />
          <path
            d="M 2 5.5 L 140 5.5 L 136 10.5 L -2 10.5 Z"
            fill={barBottomColor}
          />
        </g>
      </svg>
    </div>
  );
}
