interface AnimatedItemIconProps {
  title: string;
  itemId?: number;
}

/**
 * Multi-layered, kinetic animated SVG icons for all 35 FPG landing-page items
 * (plus keyword matching so CMS-edited items automatically receive an appropriate icon).
 * Every icon combines structural geometry with 2-3 choreographed kinetic layers
 * (energy beams, ripples, flowing packets, sweeps, or mechanical motion) that adapt
 * to Light & Dark modes and honor prefers-reduced-motion.
 */
export function AnimatedItemIcon({ title }: AnimatedItemIconProps) {
  const key = title.toLowerCase();

  const common = {
    viewBox: '0 0 48 48',
    width: 36,
    height: 36,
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
        <rect x="6" y="7" width="36" height="9.5" rx="2.2" className="anim-icon__fill anim-rack anim-rack--1" />
        <rect x="6" y="19.2" width="36" height="9.5" rx="2.2" className="anim-icon__fill anim-rack anim-rack--2" />
        <rect x="6" y="31.5" width="36" height="9.5" rx="2.2" className="anim-icon__fill anim-rack anim-rack--3" />
        <circle cx="12" cy="11.7" r="2" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
        <circle cx="12" cy="24" r="2" fill="currentColor" stroke="none" className="anim-led anim-led--2" />
        <circle cx="12" cy="36.2" r="2" fill="currentColor" stroke="none" className="anim-led anim-led--3" />
        <line x1="18" y1="11.7" x2="37" y2="11.7" className="anim-dash-flow anim-delay-1" />
        <line x1="18" y1="24" x2="37" y2="24" className="anim-dash-flow anim-delay-2" />
        <line x1="18" y1="36.2" x2="37" y2="36.2" className="anim-dash-flow anim-delay-3" />
      </svg>
    );
  }

  if (key.includes('storage') || key.includes('nvme')) {
    return (
      <svg {...common}>
        <ellipse cx="24" cy="11.5" rx="15" ry="5" className="anim-icon__fill anim-pulse-soft" />
        <path d="M9 11.5v25c0 2.8 6.7 5 15 5s15-2.2 15-5v-25" />
        <path d="M9 20c0 2.8 6.7 5 15 5s15-2.2 15-5" />
        <path d="M9 28.5c0 2.8 6.7 5 15 5s15-2.2 15-5" />
        <ellipse cx="24" cy="11.5" rx="8" ry="2.2" className="anim-glow-stroke anim-ripple" />
        <line x1="12" y1="14" x2="36" y2="14" className="anim-scan-beam" />
        <circle cx="24" cy="36" r="1.8" fill="currentColor" stroke="none" className="anim-packet-rise" />
      </svg>
    );
  }

  if (key.includes('network') || key.includes('sdn') || key.includes('switch')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="9" className="anim-ripple anim-glow-stroke" />
        <line x1="24" y1="13" x2="24" y2="20" className="anim-dash-flow" />
        <line x1="20.5" y1="26.5" x2="13" y2="33" className="anim-dash-flow anim-delay-2" />
        <line x1="27.5" y1="26.5" x2="35" y2="33" className="anim-dash-flow anim-delay-3" />
        <circle cx="24" cy="9.5" r="3.8" className="anim-icon__fill anim-led anim-led--1" />
        <circle cx="10" cy="36" r="3.8" className="anim-icon__fill anim-led anim-led--2" />
        <circle cx="38" cy="36" r="3.8" className="anim-icon__fill anim-led anim-led--3" />
        <circle cx="24" cy="24" r="4.2" className="anim-icon__fill anim-pulse-node" />
      </svg>
    );
  }

  if (key.includes('data center') || key.includes('cabinet')) {
    return (
      <svg {...common}>
        <rect x="6" y="6" width="15" height="36" rx="2.2" className="anim-icon__fill" />
        <rect x="27" y="6" width="15" height="36" rx="2.2" className="anim-icon__fill" />
        <line x1="10" y1="12" x2="17" y2="12" className="anim-dash-flow" />
        <line x1="10" y1="18" x2="17" y2="18" className="anim-dash-flow anim-delay-2" />
        <line x1="10" y1="24" x2="17" y2="24" className="anim-dash-flow anim-delay-3" />
        <line x1="31" y1="12" x2="38" y2="12" className="anim-dash-flow anim-delay-2" />
        <line x1="31" y1="18" x2="38" y2="18" className="anim-dash-flow anim-delay-3" />
        <line x1="31" y1="24" x2="38" y2="24" className="anim-dash-flow" />
        <polyline points="21.5,28 24,24.5 26.5,28" className="anim-rise-arrow anim-glow-stroke" />
        <polyline points="21.5,20 24,16.5 26.5,20" className="anim-rise-arrow anim-delay-2 anim-glow-stroke" />
        <circle cx="13.5" cy="35" r="2" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
        <circle cx="34.5" cy="35" r="2" fill="currentColor" stroke="none" className="anim-led anim-led--2" />
      </svg>
    );
  }

  if (key.includes('virtualization') || key.includes('operations')) {
    return (
      <svg {...common}>
        <polyline points="8,33 24,41 40,33" className="anim-float-bot" />
        <polyline points="8,24.5 24,32.5 40,24.5" className="anim-float-mid" />
        <polygon points="24,7 40,15 24,23 8,15" className="anim-icon__fill anim-float-top" />
        <line x1="24" y1="38" x2="24" y2="11" className="anim-dash-flow anim-glow-stroke" />
        <circle cx="24" cy="15" r="2.2" fill="currentColor" stroke="none" className="anim-pulse-node" />
      </svg>
    );
  }

  // --- PILLAR 2: CLOUD & AI ---
  if (key.includes('multi-cloud') || key.includes('aggregation')) {
    return (
      <svg {...common}>
        <path d="M12.5 32h22a7 7 0 0 0 1.4-13.8A10.2 10.2 0 0 0 16 15.2 6.6 6.6 0 0 0 12.5 32z" className="anim-icon__fill" />
        <circle cx="24" cy="23" r="6.5" strokeDasharray="5 4" className="anim-spin-fast anim-glow-stroke" />
        <circle cx="24" cy="23" r="3.5" strokeDasharray="3 3" className="anim-spin-reverse" />
        <circle cx="24" cy="23" r="1.8" fill="currentColor" stroke="none" className="anim-pulse-node" />
      </svg>
    );
  }

  if (key.includes('migration')) {
    return (
      <svg {...common}>
        <path d="M12.5 23h23a6 6 0 0 0 1-11.9A8.5 8.5 0 0 0 19.5 9a5.5 5.5 0 0 0-7 14z" className="anim-icon__fill anim-pulse-soft" />
        <rect x="13" y="34" width="22" height="7" rx="1.8" className="anim-icon__fill" />
        <g className="anim-rise-arrow anim-glow-stroke">
          <line x1="24" y1="33" x2="24" y2="17" />
          <polyline points="19,22 24,17 29,22" />
        </g>
        <line x1="17" y1="31" x2="17" y2="25" className="anim-dash-flow" />
        <line x1="31" y1="31" x2="31" y2="25" className="anim-dash-flow anim-delay-2" />
      </svg>
    );
  }

  if (key.includes('ai infrastructure') || key.includes('gpu')) {
    return (
      <svg {...common}>
        <rect x="13" y="13" width="22" height="22" rx="3.2" className="anim-icon__fill" />
        <rect x="18.5" y="18.5" width="11" height="11" rx="2" className="anim-pulse-node anim-glow-stroke" />
        <circle cx="24" cy="24" r="9" className="anim-ripple anim-glow-stroke" />
        <line x1="18" y1="6" x2="18" y2="13" className="anim-dash-flow" />
        <line x1="30" y1="6" x2="30" y2="13" className="anim-dash-flow anim-delay-2" />
        <line x1="18" y1="35" x2="18" y2="42" className="anim-dash-flow anim-delay-2" />
        <line x1="30" y1="35" x2="30" y2="42" className="anim-dash-flow" />
        <line x1="6" y1="18" x2="13" y2="18" className="anim-dash-flow anim-delay-3" />
        <line x1="6" y1="30" x2="13" y2="30" className="anim-dash-flow" />
        <line x1="35" y1="18" x2="42" y2="18" className="anim-dash-flow" />
        <line x1="35" y1="30" x2="42" y2="30" className="anim-dash-flow anim-delay-3" />
      </svg>
    );
  }

  if (key.includes('analytics') || key.includes('data &')) {
    return (
      <svg {...common}>
        <line x1="7" y1="40" x2="41" y2="40" />
        <rect x="10" y="25" width="6.5" height="15" rx="1.4" className="anim-icon__fill anim-bar anim-bar--1" />
        <rect x="20.7" y="17" width="6.5" height="23" rx="1.4" className="anim-icon__fill anim-bar anim-bar--2" />
        <rect x="31.5" y="11" width="6.5" height="29" rx="1.4" className="anim-icon__fill anim-bar anim-bar--3" />
        <polyline points="9,21 22,13 35,7.5" className="anim-dash-flow anim-glow-stroke" />
        <circle cx="35" cy="7.5" r="2.4" fill="currentColor" stroke="none" className="anim-pulse-node" />
      </svg>
    );
  }

  if (key.includes('finops') || key.includes('cost')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="16.5" className="anim-icon__fill" />
        <circle cx="24" cy="24" r="13.5" strokeDasharray="3 5" className="anim-spin-slow" />
        <path d="M13.5 29a11.2 11.2 0 0 1 21 0" className="anim-glow-stroke" />
        <line x1="24" y1="25" x2="32" y2="14" className="anim-gauge-needle anim-glow-stroke" />
        <circle cx="24" cy="25" r="2.6" fill="currentColor" stroke="none" className="anim-pulse-node" />
      </svg>
    );
  }

  // --- PILLAR 3: CYBERSECURITY ---
  if (key.includes('perimeter') || key.includes('firewall')) {
    return (
      <svg {...common}>
        <path d="M24 5.5l15.5 6.2v11.3c0 9.6-6.6 16.8-15.5 19.5C15.1 39.8 8.5 32.6 8.5 23V11.7L24 5.5z" className="anim-icon__fill" />
        <path d="M24 5.5l15.5 6.2v11.3c0 9.6-6.6 16.8-15.5 19.5C15.1 39.8 8.5 32.6 8.5 23V11.7L24 5.5z" className="anim-ripple anim-glow-stroke" />
        <line x1="13" y1="20" x2="35" y2="20" />
        <line x1="14" y1="27" x2="34" y2="27" />
        <line x1="24" y1="14" x2="24" y2="20" />
        <line x1="19" y1="20" x2="19" y2="27" />
        <line x1="29" y1="20" x2="29" y2="27" />
        <line x1="13" y1="13" x2="35" y2="13" className="anim-scan-beam" />
      </svg>
    );
  }

  if (key.includes('endpoint detection') || key.includes('edr')) {
    return (
      <svg {...common}>
        <rect x="7" y="10" width="34" height="22" rx="2.6" className="anim-icon__fill" />
        <line x1="4" y1="37" x2="44" y2="37" className="anim-dash-flow" />
        <circle cx="24" cy="21" r="7" strokeDasharray="5 3" className="anim-spin-fast anim-glow-stroke" />
        <polyline points="20.5,21 23.2,23.8 28,18.5" className="anim-pulse-node anim-glow-stroke" />
      </svg>
    );
  }

  if (key.includes('workload security') || key.includes('cloud & workload')) {
    return (
      <svg {...common}>
        <path d="M11.5 28h25a6.5 6.5 0 0 0 1-12.9A9 9 0 0 0 19 12.5 6 6 0 0 0 11.5 28z" className="anim-icon__fill" />
        <circle cx="24" cy="29.5" r="8.5" strokeDasharray="4 4" className="anim-spin-slow anim-glow-stroke" />
        <rect x="18.5" y="25" width="11" height="9.5" rx="2" className="anim-icon__fill anim-pulse-node" />
        <path d="M21.2 25v-2.8a2.8 2.8 0 0 1 5.6 0V25" />
      </svg>
    );
  }

  if (key.includes('identity') || key.includes('access')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="17" r="5.2" className="anim-icon__fill anim-pulse-soft" />
        <path d="M13.5 35.5c0-5.2 4.7-9 10.5-9s10.5 3.8 10.5 9" />
        <rect x="7" y="7" width="34" height="34" rx="5" strokeDasharray="7 5" className="anim-dash-flow" />
        <line x1="10" y1="12" x2="38" y2="12" className="anim-scan-beam" />
      </svg>
    );
  }

  if (key.includes('siem') || key.includes('soc') || key.includes('threat')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="16.5" className="anim-icon__fill" />
        <circle cx="24" cy="24" r="10.5" strokeDasharray="3 4" />
        <circle cx="24" cy="24" r="4.5" />
        <g className="anim-radar-sweep">
          <path d="M24 24 L24 7.5 A16.5 16.5 0 0 1 38 15 Z" className="anim-radar-wedge" stroke="none" />
          <line x1="24" y1="24" x2="24" y2="7.5" className="anim-glow-stroke" />
        </g>
        <circle cx="31.5" cy="17" r="2.2" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
        <circle cx="17" cy="29" r="1.8" fill="currentColor" stroke="none" className="anim-led anim-led--2" />
      </svg>
    );
  }

  // --- PILLAR 4: ENDPOINT & MOBILITY ---
  if (key.includes('pc') || key.includes('workstation')) {
    return (
      <svg {...common}>
        <rect x="7" y="9" width="34" height="23" rx="2.6" className="anim-icon__fill" />
        <path d="M4 36.5h40" />
        <polyline points="11,24 17,17 22.5,23 28.5,14.5 37,20" className="anim-dash-flow anim-glow-stroke" />
        <circle cx="37" cy="20" r="2" fill="currentColor" stroke="none" className="anim-pulse-node" />
      </svg>
    );
  }

  if (key.includes('smartphone') || key.includes('mobility')) {
    return (
      <svg {...common}>
        <rect x="11" y="7" width="18" height="34" rx="3.2" className="anim-icon__fill" />
        <line x1="17" y1="36" x2="23" y2="36" />
        <line x1="15" y1="15" x2="25" y2="15" className="anim-dash-flow" />
        <path d="M33 17a6.5 6.5 0 0 1 0 9" className="anim-wave anim-led--1 anim-glow-stroke" />
        <path d="M37 13a11.5 11.5 0 0 1 0 17" className="anim-wave anim-led--2 anim-glow-stroke" />
        <path d="M41 9.5a16 16 0 0 1 0 24" className="anim-wave anim-led--3 anim-glow-stroke" />
      </svg>
    );
  }

  if (key.includes('print') || key.includes('imaging')) {
    return (
      <svg {...common}>
        <path d="M14 16V8.5h20V16" />
        <rect x="6" y="16" width="36" height="14.5" rx="2.5" className="anim-icon__fill" />
        <g className="anim-paper-feed">
          <rect x="14" y="25" width="20" height="14" rx="1.2" className="anim-icon__fill" />
          <line x1="18" y1="30" x2="30" y2="30" className="anim-glow-stroke" />
          <line x1="18" y1="34" x2="27" y2="34" className="anim-glow-stroke" />
        </g>
        <circle cx="36" cy="21" r="1.8" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
      </svg>
    );
  }

  if (key.includes('collaboration') || key.includes('av')) {
    return (
      <svg {...common}>
        <rect x="6" y="8" width="36" height="24" rx="2.8" className="anim-icon__fill" />
        <line x1="16" y1="39" x2="32" y2="39" />
        <line x1="24" y1="32" x2="24" y2="39" />
        <line x1="14" y1="16" x2="14" y2="24" className="anim-bar anim-bar--1 anim-glow-stroke" />
        <line x1="19" y1="13" x2="19" y2="27" className="anim-bar anim-bar--2 anim-glow-stroke" />
        <line x1="24" y1="12" x2="24" y2="28" className="anim-bar anim-bar--3 anim-glow-stroke" />
        <line x1="29" y1="14" x2="29" y2="26" className="anim-bar anim-bar--1 anim-glow-stroke" />
        <line x1="34" y1="17" x2="34" y2="23" className="anim-bar anim-bar--2 anim-glow-stroke" />
      </svg>
    );
  }

  if (key.includes('lifecycle') || key.includes('mdm')) {
    return (
      <svg {...common}>
        <g className="anim-spin-fast anim-glow-stroke">
          <path d="M38.5 22a14.5 14.5 0 0 0-25.5-9" />
          <polyline points="12,7.5 13,13.5 19,12.5" />
          <path d="M9.5 26a14.5 14.5 0 0 0 25.5 9" />
          <polyline points="36,40.5 35,34.5 29,35.5" />
        </g>
        <rect x="18.5" y="17.5" width="11" height="13" rx="2" className="anim-icon__fill anim-pulse-soft" />
        <circle cx="24" cy="24" r="1.8" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
      </svg>
    );
  }

  // --- PILLAR 5: ENERGY & RENEWABLES ---
  if (key.includes('solar')) {
    return (
      <svg {...common}>
        <polygon points="9,17 37,17 41,35 5,35" className="anim-icon__fill" />
        <line x1="23" y1="17" x2="23" y2="35" />
        <line x1="15" y1="17" x2="13" y2="35" />
        <line x1="31" y1="17" x2="33" y2="35" />
        <line x1="7" y1="26" x2="39" y2="26" className="anim-dash-flow anim-glow-stroke" />
        <line x1="17" y1="41" x2="29" y2="41" />
        <line x1="23" y1="35" x2="23" y2="41" />
        <g className="anim-spin-slow anim-glow-stroke">
          <circle cx="38" cy="10" r="3.2" className="anim-pulse-node" />
          <line x1="38" y1="4.5" x2="38" y2="5.8" />
          <line x1="43.5" y1="10" x2="42.2" y2="10" />
          <line x1="32.5" y1="10" x2="33.8" y2="10" />
        </g>
      </svg>
    );
  }

  if (key.includes('inverter')) {
    return (
      <svg {...common}>
        <rect x="8" y="8" width="32" height="32" rx="3.2" className="anim-icon__fill" />
        <path d="M13 24c3-7.5 6.5-7.5 11 0s8 7.5 11 0" className="anim-dash-flow anim-glow-stroke" />
        <circle cx="15" cy="14" r="1.8" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
        <circle cx="21" cy="14" r="1.8" fill="currentColor" stroke="none" className="anim-led anim-led--2" />
        <circle cx="27" cy="14" r="1.8" fill="currentColor" stroke="none" className="anim-led anim-led--3" />
      </svg>
    );
  }

  if (key.includes('battery')) {
    return (
      <svg {...common}>
        <rect x="11" y="11" width="26" height="30" rx="3.2" className="anim-icon__fill" />
        <rect x="18.5" y="6.5" width="11" height="4.5" rx="1.2" />
        <rect x="15" y="32.5" width="18" height="4.5" rx="1.2" fill="currentColor" stroke="none" className="anim-charge anim-led--1" />
        <rect x="15" y="25" width="18" height="4.5" rx="1.2" fill="currentColor" stroke="none" className="anim-charge anim-led--2" />
        <rect x="15" y="17.5" width="18" height="4.5" rx="1.2" fill="currentColor" stroke="none" className="anim-charge anim-led--3" />
      </svg>
    );
  }

  if (key.includes('power distribution') || key.includes('protection')) {
    return (
      <svg {...common}>
        <rect x="7" y="7" width="34" height="34" rx="3.5" className="anim-icon__fill" />
        <rect x="11" y="11" width="26" height="26" rx="2" strokeDasharray="6 4" className="anim-dash-flow" />
        <polygon points="26,12 17.5,25 24,25 22,36 30.5,23 24,23" className="anim-pulse-node anim-glow-stroke" />
      </svg>
    );
  }

  if (key.includes('energy project') || key.includes('clean energy')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="25" r="15" strokeDasharray="5 5" className="anim-spin-slow" />
        <polygon points="24,8 40,36 8,36" className="anim-icon__fill" />
        <polygon points="25.5,16.5 19.5,26 24.5,26 23,33.5 29,24 24,24" className="anim-pulse-node anim-glow-stroke" />
      </svg>
    );
  }

  // --- PILLAR 6: SUPPLY CHAIN & LOGISTICS ---
  if (key.includes('3pl') || key.includes('fulfillment')) {
    return (
      <svg {...common}>
        <g className="anim-truck-glide">
          <rect x="6" y="13" width="23" height="17" rx="2.2" className="anim-icon__fill" />
          <path d="M29 18h7.5l5 6.5V30H29V18z" className="anim-icon__fill" />
          <circle cx="14.5" cy="33.5" r="3.6" strokeDasharray="4 3" className="anim-spin-fast" />
          <circle cx="35" cy="33.5" r="3.6" strokeDasharray="4 3" className="anim-spin-fast" />
        </g>
        <line x1="4" y1="40.5" x2="44" y2="40.5" className="anim-dash-flow anim-glow-stroke" />
      </svg>
    );
  }

  if (key.includes('warehouse') || key.includes('hub')) {
    return (
      <svg {...common}>
        <path d="M6 19L24 7.5 42 19v21.5H6V19z" className="anim-icon__fill" />
        <rect x="13" y="25" width="8.5" height="9" rx="1.2" className="anim-pulse-soft" />
        <rect x="26.5" y="25" width="8.5" height="9" rx="1.2" className="anim-pulse-soft anim-delay-2" />
        <line x1="10" y1="19" x2="38" y2="19" className="anim-scan-beam" />
      </svg>
    );
  }

  if (key.includes('staging') || key.includes('testing') || key.includes('burn-in')) {
    return (
      <svg {...common}>
        <rect x="6" y="9" width="36" height="30" rx="3.2" className="anim-icon__fill" />
        <polyline points="10,24 16,24 19.5,14.5 24.5,33 29,20 32.5,24 38,24" className="anim-dash-flow anim-glow-stroke" />
        <circle cx="13" cy="14" r="1.6" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
        <circle cx="19" cy="14" r="1.6" fill="currentColor" stroke="none" className="anim-led anim-led--2" />
      </svg>
    );
  }

  if (key.includes('freight') || key.includes('customs') || key.includes('global')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="15" className="anim-icon__fill" />
        <ellipse cx="24" cy="24" rx="7" ry="15" className="anim-pulse-soft" />
        <line x1="9" y1="24" x2="39" y2="24" className="anim-dash-flow" />
        <circle cx="24" cy="24" r="18" strokeDasharray="4 6" className="anim-spin-slow anim-glow-stroke" />
        <circle cx="24" cy="6" r="2.5" fill="currentColor" stroke="none" className="anim-orbit-dot" />
      </svg>
    );
  }

  if (key.includes('reverse') || key.includes('rma')) {
    return (
      <svg {...common}>
        <path d="M24 15.5l9.5 4.8v9.4L24 34.5l-9.5-4.8v-9.4L24 15.5z" className="anim-icon__fill anim-float-top" />
        <g className="anim-spin-fast anim-glow-stroke">
          <path d="M40 22a16 16 0 0 0-28.5-8.5" strokeDasharray="5 3" />
          <path d="M8 26a16 16 0 0 0 28.5 8.5" strokeDasharray="5 3" />
        </g>
      </svg>
    );
  }

  // --- PILLAR 7: PARTNER ECOSYSTEM ---
  if (key.includes('value-added') || key.includes('distribution')) {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="9.5" className="anim-ripple anim-glow-stroke" />
        <circle cx="24" cy="24" r="5.5" className="anim-icon__fill anim-pulse-node" />
        <circle cx="9.5" cy="11.5" r="3.2" className="anim-led anim-led--1" />
        <circle cx="38.5" cy="11.5" r="3.2" className="anim-led anim-led--2" />
        <circle cx="9.5" cy="36.5" r="3.2" className="anim-led anim-led--3" />
        <circle cx="38.5" cy="36.5" r="3.2" className="anim-led anim-led--1" />
        <line x1="19.5" y1="20" x2="12" y2="14" className="anim-dash-flow anim-glow-stroke" />
        <line x1="28.5" y1="20" x2="36" y2="14" className="anim-dash-flow anim-glow-stroke" />
        <line x1="19.5" y1="28" x2="12" y2="34" className="anim-dash-flow anim-glow-stroke" />
        <line x1="28.5" y1="28" x2="36" y2="34" className="anim-dash-flow anim-glow-stroke" />
      </svg>
    );
  }

  if (key.includes('portal') || key.includes('b2b')) {
    return (
      <svg {...common}>
        <rect x="6" y="8" width="36" height="32" rx="3.2" className="anim-icon__fill" />
        <line x1="6" y1="15.5" x2="42" y2="15.5" />
        <circle cx="11" cy="12" r="1.4" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
        <rect x="11" y="20" width="11" height="14" rx="1.6" className="anim-pulse-soft" />
        <line x1="26" y1="22.5" x2="37" y2="22.5" className="anim-dash-flow anim-glow-stroke" />
        <line x1="26" y1="27.5" x2="35" y2="27.5" className="anim-dash-flow anim-delay-2 anim-glow-stroke" />
        <line x1="26" y1="32.5" x2="37" y2="32.5" className="anim-dash-flow anim-delay-3 anim-glow-stroke" />
      </svg>
    );
  }

  if (key.includes('pre-sales') || key.includes('engineering')) {
    return (
      <svg {...common}>
        <polygon points="24,7 39,15.5 39,32.5 24,41 9,32.5 9,15.5" className="anim-icon__fill" />
        <circle cx="24" cy="24" r="8" strokeDasharray="4 3" className="anim-spin-fast anim-glow-stroke" />
        <circle cx="24" cy="24" r="4" strokeDasharray="3 3" className="anim-spin-reverse" />
        <circle cx="24" cy="24" r="1.8" fill="currentColor" stroke="none" className="anim-pulse-node" />
      </svg>
    );
  }

  if (key.includes('financ') || key.includes('credit')) {
    return (
      <svg {...common}>
        <rect x="6" y="12" width="36" height="24" rx="3.2" className="anim-icon__fill" />
        <line x1="6" y1="19.5" x2="42" y2="19.5" />
        <polyline points="12,31 18.5,25.5 25,28.5 35,21.5" className="anim-dash-flow anim-glow-stroke" />
        <polyline points="30.5,21.5 35,21.5 35,26" className="anim-pulse-node anim-glow-stroke" />
      </svg>
    );
  }

  if (key.includes('training') || key.includes('enablement')) {
    return (
      <svg {...common}>
        <polygon points="24,9 42,18 24,27 6,18" className="anim-icon__fill anim-float-top" />
        <path d="M14 22.5v9c0 3 4.5 5 10 5s10-2 10-5v-9" />
        <line x1="40" y1="19" x2="40" y2="33" className="anim-rise-arrow anim-glow-stroke" />
        <circle cx="40" cy="34" r="2" fill="currentColor" stroke="none" className="anim-led anim-led--1" />
      </svg>
    );
  }

  // Smart fallback icon for any custom CMS item
  return (
    <svg {...common}>
      <circle cx="24" cy="24" r="14.5" className="anim-icon__fill" />
      <circle cx="24" cy="24" r="9" strokeDasharray="4 4" className="anim-spin-fast anim-glow-stroke" />
      <circle cx="24" cy="24" r="2.4" fill="currentColor" stroke="none" className="anim-pulse-node" />
    </svg>
  );
}
