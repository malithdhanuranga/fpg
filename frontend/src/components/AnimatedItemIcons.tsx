interface AnimatedItemIconProps {
  title: string;
  itemId?: number;
}

/**
 * Bespoke, recognizable animated SVG icons for all 35 FPG landing-page items
 * (plus keyword matching so CMS-edited items automatically receive an appropriate icon).
 * Adapts seamlessly to Light & Dark themes via CSS custom properties and honors
 * prefers-reduced-motion.
 */
export function AnimatedItemIcon({ title }: AnimatedItemIconProps) {
  const key = title.toLowerCase();

  const common = {
    viewBox: '0 0 48 48',
    width: 44,
    height: 44,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'anim-icon',
    'aria-hidden': true,
  };

  // --- PILLAR 1: ENTERPRISE INFRASTRUCTURE ---
  if (key.includes('server') || key.includes('compute')) {
    return (
      <svg {...common}>
        <rect x="7" y="7" width="34" height="10" rx="2" className="anim-icon__fill" />
        <rect x="7" y="19" width="34" height="10" rx="2" className="anim-icon__fill" />
        <rect x="7" y="31" width="34" height="10" rx="2" className="anim-icon__fill" />
        <circle cx="13" cy="12" r="1.6" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
        <circle cx="13" cy="24" r="1.6" fill="currentColor" stroke="none" className="anim-led anim-led--2" />
        <circle cx="13" cy="36" r="1.6" fill="currentColor" stroke="none" className="anim-led anim-led--3" />
        <line x1="22" y1="12" x2="35" y2="12" />
        <line x1="22" y1="24" x2="35" y2="24" />
        <line x1="22" y1="36" x2="35" y2="36" />
      </svg>
    );
  }

  if (key.includes('storage') || key.includes('nvme')) {
    return (
      <svg {...common}>
        <ellipse cx="24" cy="12" rx="15" ry="5" className="anim-icon__fill" />
        <path d="M9 12v24c0 2.8 6.7 5 15 5s15-2.2 15-5V12" />
        <path d="M9 20c0 2.8 6.7 5 15 5s15-2.2 15-5" />
        <path d="M9 28c0 2.8 6.7 5 15 5s15-2.2 15-5" />
        <line x1="15" y1="12" x2="33" y2="12" className="anim-scan-h" />
      </svg>
    );
  }

  if (key.includes('network') || key.includes('sdn') || key.includes('switch')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="10" r="4" className="anim-icon__fill" />
        <circle cx="10" cy="36" r="4" className="anim-icon__fill" />
        <circle cx="38" cy="36" r="4" className="anim-icon__fill" />
        <circle cx="24" cy="24" r="3.5" className="anim-pulse-node" />
        <line x1="24" y1="14" x2="24" y2="20.5" className="anim-dash-flow" />
        <line x1="21" y1="26.5" x2="13" y2="33" className="anim-dash-flow" />
        <line x1="27" y1="26.5" x2="35" y2="33" className="anim-dash-flow" />
      </svg>
    );
  }

  if (key.includes('data center') || key.includes('cabinet')) {
    return (
      <svg {...common}>
        <rect x="8" y="6" width="14" height="36" rx="2" className="anim-icon__fill" />
        <rect x="26" y="6" width="14" height="36" rx="2" className="anim-icon__fill" />
        <line x1="12" y1="13" x2="18" y2="13" />
        <line x1="12" y1="19" x2="18" y2="19" />
        <line x1="12" y1="25" x2="18" y2="25" />
        <line x1="30" y1="13" x2="36" y2="13" />
        <line x1="30" y1="19" x2="36" y2="19" />
        <line x1="30" y1="25" x2="36" y2="25" />
        <circle cx="15" cy="35" r="1.8" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
        <circle cx="33" cy="35" r="1.8" fill="currentColor" stroke="none" className="anim-led anim-led--2" />
      </svg>
    );
  }

  if (key.includes('virtualization') || key.includes('operations')) {
    return (
      <svg {...common}>
        <polygon points="24,7 40,15 24,23 8,15" className="anim-icon__fill anim-float-top" />
        <polyline points="8,24 24,32 40,24" className="anim-float-mid" />
        <polyline points="8,32 24,40 40,32" className="anim-float-bot" />
      </svg>
    );
  }

  // --- PILLAR 2: CLOUD & AI ---
  if (key.includes('multi-cloud') || key.includes('aggregation')) {
    return (
      <svg {...common}>
        <path d="M13 31h21a7 7 0 0 0 1.4-13.8A10 10 0 0 0 16 14.5 6.5 6.5 0 0 0 13 31z" className="anim-icon__fill" />
        <circle cx="24" cy="22" r="5" className="anim-spin-slow" strokeDasharray="4 4" />
        <circle cx="24" cy="22" r="1.8" fill="currentColor" stroke="none" className="anim-pulse-node" />
      </svg>
    );
  }

  if (key.includes('migration')) {
    return (
      <svg {...common}>
        <path d="M13 24h22a6 6 0 0 0 1-11.9A8.5 8.5 0 0 0 19.5 10a5.5 5.5 0 0 0-6.5 14z" className="anim-icon__fill" />
        <rect x="14" y="34" width="20" height="7" rx="1.5" />
        <g className="anim-rise-arrow">
          <line x1="24" y1="32" x2="24" y2="18" />
          <polyline points="19.5,22.5 24,18 28.5,22.5" />
        </g>
      </svg>
    );
  }

  if (key.includes('ai infrastructure') || key.includes('gpu')) {
    return (
      <svg {...common}>
        <rect x="14" y="14" width="20" height="20" rx="3" className="anim-icon__fill" />
        <rect x="19" y="19" width="10" height="10" rx="1.5" className="anim-pulse-node" />
        <line x1="19" y1="7" x2="19" y2="14" />
        <line x1="29" y1="7" x2="29" y2="14" />
        <line x1="19" y1="34" x2="19" y2="41" />
        <line x1="29" y1="34" x2="29" y2="41" />
        <line x1="7" y1="19" x2="14" y2="19" />
        <line x1="7" y1="29" x2="14" y2="29" />
        <line x1="34" y1="19" x2="41" y2="19" />
        <line x1="34" y1="29" x2="41" y2="29" />
      </svg>
    );
  }

  if (key.includes('analytics') || key.includes('data &')) {
    return (
      <svg {...common}>
        <line x1="8" y1="39" x2="40" y2="39" />
        <rect x="11" y="25" width="6" height="14" rx="1" className="anim-icon__fill anim-bar anim-bar--1" />
        <rect x="21" y="17" width="6" height="22" rx="1" className="anim-icon__fill anim-bar anim-bar--2" />
        <rect x="31" y="11" width="6" height="28" rx="1" className="anim-icon__fill anim-bar anim-bar--3" />
        <polyline points="10,20 22,13 34,8" className="anim-dash-flow" />
      </svg>
    );
  }

  if (key.includes('finops') || key.includes('cost')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="16" className="anim-icon__fill" />
        <path d="M14 29a11 11 0 0 1 20 0" strokeDasharray="3 3" />
        <line x1="24" y1="25" x2="31" y2="15" className="anim-gauge-needle" />
        <circle cx="24" cy="25" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  // --- PILLAR 3: CYBERSECURITY ---
  if (key.includes('perimeter') || key.includes('firewall')) {
    return (
      <svg {...common}>
        <path d="M24 6l15 6v11c0 9.4-6.4 16.4-15 19-8.6-2.6-15-9.6-15-19V12l15-6z" className="anim-icon__fill" />
        <line x1="13" y1="20" x2="35" y2="20" />
        <line x1="14" y1="27" x2="34" y2="27" />
        <line x1="24" y1="14" x2="24" y2="20" />
        <line x1="19" y1="20" x2="19" y2="27" />
        <line x1="29" y1="20" x2="29" y2="27" />
        <line x1="15" y1="16" x2="33" y2="16" className="anim-scan-v" />
      </svg>
    );
  }

  if (key.includes('endpoint detection') || key.includes('edr')) {
    return (
      <svg {...common}>
        <rect x="8" y="11" width="32" height="21" rx="2.5" className="anim-icon__fill" />
        <line x1="5" y1="37" x2="43" y2="37" />
        <circle cx="24" cy="21.5" r="6" strokeDasharray="4 3" className="anim-spin-slow" />
        <polyline points="21,21.5 23.2,23.8 27.5,19.2" />
      </svg>
    );
  }

  if (key.includes('workload security') || key.includes('cloud & workload')) {
    return (
      <svg {...common}>
        <path d="M12 29h24a6.5 6.5 0 0 0 1-12.9A9 9 0 0 0 19 13.5 6 6 0 0 0 12 29z" className="anim-icon__fill" />
        <rect x="19" y="25" width="10" height="9" rx="1.8" className="anim-pulse-node" />
        <path d="M21.5 25v-2.5a2.5 2.5 0 0 1 5 0V25" />
      </svg>
    );
  }

  if (key.includes('identity') || key.includes('access')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="17" r="5.5" className="anim-icon__fill" />
        <path d="M13 36c0-5.5 4.9-9.5 11-9.5s11 4 11 9.5" />
        <rect x="8" y="8" width="32" height="32" rx="4" strokeDasharray="6 4" />
        <line x1="11" y1="22" x2="37" y2="22" className="anim-scan-v" />
      </svg>
    );
  }

  if (key.includes('siem') || key.includes('soc') || key.includes('threat')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="16" className="anim-icon__fill" />
        <circle cx="24" cy="24" r="10" strokeDasharray="3 4" />
        <circle cx="24" cy="24" r="4" />
        <line x1="24" y1="24" x2="36" y2="14" className="anim-radar-sweep" />
        <circle cx="31" cy="18" r="2" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
      </svg>
    );
  }

  // --- PILLAR 4: ENDPOINT & MOBILITY ---
  if (key.includes('pc') || key.includes('workstation')) {
    return (
      <svg {...common}>
        <rect x="8" y="10" width="32" height="22" rx="2.5" className="anim-icon__fill" />
        <path d="M4 36h40" />
        <polyline points="14,24 19,18 24,23 29,16 34,20" className="anim-dash-flow" />
      </svg>
    );
  }

  if (key.includes('smartphone') || key.includes('mobility')) {
    return (
      <svg {...common}>
        <rect x="14" y="7" width="18" height="34" rx="3" className="anim-icon__fill" />
        <line x1="20" y1="36" x2="26" y2="36" />
        <path d="M35 16a7 7 0 0 1 0 10" className="anim-led anim-led--1" />
        <path d="M39 12a12 12 0 0 1 0 18" className="anim-led anim-led--2" />
      </svg>
    );
  }

  if (key.includes('print') || key.includes('imaging')) {
    return (
      <svg {...common}>
        <path d="M14 17V9h20v8" />
        <rect x="7" y="17" width="34" height="14" rx="2.5" className="anim-icon__fill" />
        <rect x="14" y="26" width="20" height="13" rx="1" className="anim-paper-feed" />
        <circle cx="35" cy="22" r="1.4" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
      </svg>
    );
  }

  if (key.includes('collaboration') || key.includes('av')) {
    return (
      <svg {...common}>
        <rect x="6" y="9" width="36" height="24" rx="2.5" className="anim-icon__fill" />
        <line x1="17" y1="39" x2="31" y2="39" />
        <line x1="24" y1="33" x2="24" y2="39" />
        <line x1="16" y1="18" x2="16" y2="24" className="anim-bar anim-bar--1" />
        <line x1="21" y1="15" x2="21" y2="27" className="anim-bar anim-bar--2" />
        <line x1="26" y1="17" x2="26" y2="25" className="anim-bar anim-bar--3" />
        <line x1="31" y1="19" x2="31" y2="23" className="anim-bar anim-bar--1" />
      </svg>
    );
  }

  if (key.includes('lifecycle') || key.includes('mdm')) {
    return (
      <svg {...common}>
        <g className="anim-spin-slow">
          <path d="M38 22a14 14 0 0 0-24.8-8.6" />
          <polyline points="12,8 12.8,14 18.8,13.2" />
          <path d="M10 26a14 14 0 0 0 24.8 8.6" />
          <polyline points="36,40 35.2,34 29.2,34.8" />
        </g>
        <rect x="19" y="18" width="10" height="12" rx="1.5" className="anim-icon__fill" />
      </svg>
    );
  }

  // --- PILLAR 5: ENERGY & RENEWABLES ---
  if (key.includes('solar')) {
    return (
      <svg {...common}>
        <polygon points="10,16 38,16 42,34 6,34" className="anim-icon__fill" />
        <line x1="24" y1="16" x2="24" y2="34" />
        <line x1="16" y1="16" x2="14" y2="34" />
        <line x1="32" y1="16" x2="34" y2="34" />
        <line x1="8" y1="25" x2="40" y2="25" />
        <line x1="18" y1="40" x2="30" y2="40" />
        <line x1="24" y1="34" x2="24" y2="40" />
        <circle cx="38" cy="9" r="3" className="anim-pulse-node" />
      </svg>
    );
  }

  if (key.includes('inverter')) {
    return (
      <svg {...common}>
        <rect x="9" y="8" width="30" height="32" rx="3" className="anim-icon__fill" />
        <path d="M15 24c2.5-6 5.5-6 9 0s6.5 6 9 0" className="anim-dash-flow" />
        <circle cx="15" cy="14" r="1.4" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
        <circle cx="21" cy="14" r="1.4" fill="currentColor" stroke="none" className="anim-led anim-led--2" />
      </svg>
    );
  }

  if (key.includes('battery')) {
    return (
      <svg {...common}>
        <rect x="12" y="11" width="24" height="30" rx="3" className="anim-icon__fill" />
        <rect x="19" y="7" width="10" height="4" rx="1" />
        <rect x="16" y="32" width="16" height="4" rx="1" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
        <rect x="16" y="25" width="16" height="4" rx="1" fill="currentColor" stroke="none" className="anim-led anim-led--2" />
        <rect x="16" y="18" width="16" height="4" rx="1" fill="currentColor" stroke="none" className="anim-led anim-led--3" />
      </svg>
    );
  }

  if (key.includes('power distribution') || key.includes('protection')) {
    return (
      <svg {...common}>
        <rect x="8" y="8" width="32" height="32" rx="3" className="anim-icon__fill" />
        <polygon points="26,13 18,25 24,25 22,35 30,23 24,23" className="anim-pulse-node" />
      </svg>
    );
  }

  if (key.includes('energy project') || key.includes('clean energy')) {
    return (
      <svg {...common}>
        <polygon points="24,8 40,36 8,36" className="anim-icon__fill" strokeDasharray="5 3" />
        <polygon points="25.5,17 20,26 24.5,26 23,33 28.5,24 24,24" className="anim-pulse-node" />
      </svg>
    );
  }

  // --- PILLAR 6: SUPPLY CHAIN & LOGISTICS ---
  if (key.includes('3pl') || key.includes('fulfillment')) {
    return (
      <svg {...common}>
        <g className="anim-truck-glide">
          <rect x="6" y="14" width="23" height="17" rx="2" className="anim-icon__fill" />
          <path d="M29 19h7l5 6v6H29V19z" className="anim-icon__fill" />
          <circle cx="15" cy="34" r="3.5" />
          <circle cx="35" cy="34" r="3.5" />
        </g>
        <line x1="4" y1="40" x2="44" y2="40" strokeDasharray="5 4" className="anim-dash-flow" />
      </svg>
    );
  }

  if (key.includes('warehouse') || key.includes('hub')) {
    return (
      <svg {...common}>
        <path d="M6 19L24 8l18 11v21H6V19z" className="anim-icon__fill" />
        <rect x="14" y="25" width="8" height="8" rx="1" />
        <rect x="26" y="25" width="8" height="8" rx="1" />
        <line x1="11" y1="21" x2="37" y2="21" className="anim-scan-v" />
      </svg>
    );
  }

  if (key.includes('staging') || key.includes('testing') || key.includes('burn-in')) {
    return (
      <svg {...common}>
        <rect x="7" y="10" width="34" height="28" rx="3" className="anim-icon__fill" />
        <polyline points="11,24 17,24 20,16 25,31 29,21 32,24 37,24" className="anim-dash-flow" />
      </svg>
    );
  }

  if (key.includes('freight') || key.includes('customs') || key.includes('global')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="15" className="anim-icon__fill" />
        <ellipse cx="24" cy="24" rx="7" ry="15" />
        <line x1="9" y1="24" x2="39" y2="24" />
        <circle cx="24" cy="9" r="2.2" fill="currentColor" stroke="none" className="anim-orbit-dot" />
      </svg>
    );
  }

  if (key.includes('reverse') || key.includes('rma')) {
    return (
      <svg {...common}>
        <path d="M24 16l9 4.5v9L24 34l-9-4.5v-9L24 16z" className="anim-icon__fill" />
        <g className="anim-spin-slow">
          <path d="M39 22a15 15 0 0 0-27-8" strokeDasharray="4 3" />
          <path d="M9 26a15 15 0 0 0 27 8" strokeDasharray="4 3" />
        </g>
      </svg>
    );
  }

  // --- PILLAR 7: PARTNER ECOSYSTEM ---
  if (key.includes('value-added') || key.includes('distribution')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="5.5" className="anim-icon__fill anim-pulse-node" />
        <circle cx="10" cy="12" r="3" />
        <circle cx="38" cy="12" r="3" />
        <circle cx="10" cy="36" r="3" />
        <circle cx="38" cy="36" r="3" />
        <line x1="19.5" y1="20" x2="12.5" y2="14" className="anim-dash-flow" />
        <line x1="28.5" y1="20" x2="35.5" y2="14" className="anim-dash-flow" />
        <line x1="19.5" y1="28" x2="12.5" y2="34" className="anim-dash-flow" />
        <line x1="28.5" y1="28" x2="35.5" y2="34" className="anim-dash-flow" />
      </svg>
    );
  }

  if (key.includes('portal') || key.includes('b2b')) {
    return (
      <svg {...common}>
        <rect x="7" y="9" width="34" height="30" rx="3" className="anim-icon__fill" />
        <line x1="7" y1="16" x2="41" y2="16" />
        <rect x="12" y="21" width="10" height="12" rx="1.5" />
        <line x1="26" y1="23" x2="36" y2="23" className="anim-led anim-led--1" />
        <line x1="26" y1="28" x2="34" y2="28" className="anim-led anim-led--2" />
        <line x1="26" y1="33" x2="36" y2="33" className="anim-led anim-led--3" />
      </svg>
    );
  }

  if (key.includes('pre-sales') || key.includes('engineering')) {
    return (
      <svg {...common}>
        <polygon points="24,8 38,16 38,32 24,40 10,32 10,16" className="anim-icon__fill" />
        <circle cx="24" cy="24" r="5" className="anim-spin-slow" strokeDasharray="3 3" />
        <circle cx="24" cy="24" r="1.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (key.includes('financ') || key.includes('credit')) {
    return (
      <svg {...common}>
        <rect x="7" y="13" width="34" height="22" rx="3" className="anim-icon__fill" />
        <line x1="7" y1="20" x2="41" y2="20" />
        <polyline points="13,30 19,25 25,28 34,22" className="anim-dash-flow" />
        <polyline points="30,22 34,22 34,26" />
      </svg>
    );
  }

  if (key.includes('training') || key.includes('enablement')) {
    return (
      <svg {...common}>
        <polygon points="24,10 42,19 24,28 6,19" className="anim-icon__fill" />
        <path d="M14 23v9c0 3 4.5 5 10 5s10-2 10-5v-9" />
        <line x1="40" y1="20" x2="40" y2="32" className="anim-pulse-node" />
      </svg>
    );
  }

  // Smart fallback icon for any custom CMS item
  return (
    <svg {...common}>
      <circle cx="24" cy="24" r="14" className="anim-icon__fill" />
      <circle cx="24" cy="24" r="8" strokeDasharray="4 4" className="anim-spin-slow" />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" stroke="none" className="anim-pulse-node" />
    </svg>
  );
}
