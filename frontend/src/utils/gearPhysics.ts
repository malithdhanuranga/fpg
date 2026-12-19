export type GearDepth = 'far' | 'mid' | 'near';

export interface GearNodeSpec {
  id: string;
  /** ID of the gear this wheel meshes with ('main' for the central dial gear) */
  parentId: string;
  /** Number of teeth (must be integer >= 6); size is derived from common module */
  teeth: number;
  /** Bearing angle in degrees from parent center to this gear's center (0 = 3 o'clock, +CW) */
  bearingDeg: number;
  spokeCount: number;
  depth: GearDepth;
}

export interface ComputedGear {
  id: string;
  parentId: string | null;
  cx: number;
  cy: number;
  teeth: number;
  pitchR: number;
  innerR: number;
  outerR: number;
  hubR: number;
  /** Exact angular velocity multiplier relative to main gear (+1 = same dir, - = counter-rotate) */
  ratio: number;
  /** Exact initial phase offset in degrees so teeth mesh cleanly into parent valleys */
  phaseDeg: number;
  depth: GearDepth;
  path: string;
  spokes: { x1: number; y1: number; x2: number; y2: number }[];
}

export function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

/**
 * Generates an SVG gear path where:
 * - Valley centers sit at k * (360 / teeth)  [0 deg mod step]
 * - Tooth tip centers sit at (k + 0.5) * (360 / teeth)
 * Tooth width at pitch circle is ~42% of circular pitch (~8% backlash clearance).
 */
export function buildGearPath(
  cx: number,
  cy: number,
  teeth: number,
  innerR: number,
  outerR: number,
): string {
  const step = 360 / teeth;
  const points: string[] = [];

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.25;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.75;

    const p0 = polarToCartesian(cx, cy, innerR, a0);
    const p1 = polarToCartesian(cx, cy, innerR, a1);
    const p2 = polarToCartesian(cx, cy, outerR, a2);
    const p3 = polarToCartesian(cx, cy, outerR, a3);
    const p4 = polarToCartesian(cx, cy, innerR, a4);

    points.push(`${i === 0 ? 'M' : 'L'} ${p0.x.toFixed(2)} ${p0.y.toFixed(2)}`);
    points.push(`L ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`);
    points.push(`L ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`);
    points.push(`L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`);
    points.push(`L ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`);
  }

  points.push('Z');
  return points.join(' ');
}

/**
 * Exact gear-train kinematics solver.
 * All gears share one common module m = (2 * mainPitchR) / mainTeeth so circular
 * pitch is identical across every wheel, center distance = R_parent + R_child + backlash,
 * angular velocity ratio = -parent.ratio * (parent.teeth / child.teeth),
 * and phase offset satisfies tooth-into-valley alignment at all rotation angles.
 */
export function solveGearTrain(
  main: { cx: number; cy: number; teeth: number; pitchR: number; phaseDeg?: number },
  specs: GearNodeSpec[],
): { mainGear: ComputedGear; satellites: ComputedGear[] } {
  const modulePx = (2 * main.pitchR) / main.teeth;
  const addendum = modulePx * 0.42;
  const dedendum = modulePx * 0.52;
  const radialBacklash = 0.6;

  const mainInnerR = main.pitchR - dedendum;
  const mainOuterR = main.pitchR + addendum;

  const mainGear: ComputedGear = {
    id: 'main',
    parentId: null,
    cx: main.cx,
    cy: main.cy,
    teeth: main.teeth,
    pitchR: main.pitchR,
    innerR: mainInnerR,
    outerR: mainOuterR,
    hubR: mainInnerR * 0.4,
    ratio: 1,
    phaseDeg: main.phaseDeg ?? 0,
    depth: 'near',
    path: buildGearPath(main.cx, main.cy, main.teeth, mainInnerR, mainOuterR),
    spokes: [],
  };

  const registry = new Map<string, ComputedGear>([['main', mainGear]]);
  const satellites: ComputedGear[] = [];

  for (const spec of specs) {
    const parent = registry.get(spec.parentId);
    if (!parent) continue;

    const pitchR = (modulePx * spec.teeth) / 2;
    const innerR = Math.max(12, pitchR - dedendum);
    const outerR = pitchR + addendum;
    const centerDist = parent.pitchR + pitchR + radialBacklash;

    const pos = polarToCartesian(parent.cx, parent.cy, centerDist, spec.bearingDeg);

    // Exact external-mesh velocity ratio (opposite rotation direction)
    const ratio = -parent.ratio * (parent.teeth / spec.teeth);

    // Exact tooth-to-valley phase alignment at contact bearing:
    // u_parent(0) + u_child(0) = 0.5 (mod 1)
    const alpha = spec.bearingDeg;
    const phaseDeg =
      alpha +
      180 +
      (parent.teeth / spec.teeth) * (alpha - parent.phaseDeg) -
      180 / spec.teeth;

    const hubR = Math.max(10, innerR * 0.34);
    const rimInnerR = Math.max(hubR + 6, innerR - Math.min(12, innerR * 0.14));

    const spokes = Array.from({ length: spec.spokeCount }, (_, i) => {
      const a = (i * 360) / spec.spokeCount;
      const p1 = polarToCartesian(pos.x, pos.y, hubR, a);
      const p2 = polarToCartesian(pos.x, pos.y, rimInnerR, a);
      return { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y };
    });

    const computed: ComputedGear = {
      id: spec.id,
      parentId: spec.parentId,
      cx: pos.x,
      cy: pos.y,
      teeth: spec.teeth,
      pitchR,
      innerR,
      outerR,
      hubR,
      ratio,
      phaseDeg,
      depth: spec.depth,
      path: buildGearPath(pos.x, pos.y, spec.teeth, innerR, outerR),
      spokes,
    };

    registry.set(computed.id, computed);
    satellites.push(computed);
  }

  return { mainGear, satellites };
}

export type ViewportTier = 'wide' | 'compact' | 'mobile';

export function getViewportTier(width: number): ViewportTier {
  if (width >= 1280) return 'wide';
  if (width >= 960) return 'compact';
  return 'mobile';
}

/**
 * Responsive gear-train arrangements per viewport tier.
 * Every wheel meshes physically with its parent via solveGearTrain().
 */
export const DESKTOP_WIDE_SPECS: GearNodeSpec[] = [
  // Giant upper-left anchor wheel (34T -> slow weighty -0.71x counter-rotation)
  { id: 'w-giant-ul', parentId: 'main', teeth: 34, bearingDeg: -136, spokeCount: 8, depth: 'far' },
  // Top crown medium-small gear (13T -> -1.85x)
  { id: 'w-top-crown', parentId: 'main', teeth: 13, bearingDeg: -72, spokeCount: 6, depth: 'mid' },
  // Fast micro-pinion driven by top crown (7T -> +3.43x same direction as main!)
  { id: 'w-top-micro', parentId: 'w-top-crown', teeth: 7, bearingDeg: -18, spokeCount: 4, depth: 'near' },
  // Compact left-flank pinion (9T -> -2.67x)
  { id: 'w-left-pinion', parentId: 'main', teeth: 9, bearingDeg: 158, spokeCount: 5, depth: 'near' },
  // Medium-large lower-left wheel driven by left pinion (19T -> +1.26x same dir)
  { id: 'w-ll-drive', parentId: 'w-left-pinion', teeth: 19, bearingDeg: 136, spokeCount: 6, depth: 'mid' },
  // Bottom medium gear meshed to main (15T -> -1.60x)
  { id: 'w-bot-mid', parentId: 'main', teeth: 15, bearingDeg: 96, spokeCount: 6, depth: 'mid' },
  // Tiny high-speed lower-right pinion driven by bottom gear (8T -> +3.0x same dir)
  { id: 'w-bot-micro', parentId: 'w-bot-mid', teeth: 8, bearingDeg: 22, spokeCount: 4, depth: 'far' },
];

export const DESKTOP_COMPACT_SPECS: GearNodeSpec[] = [
  // Tighter arrangement for 960px–1279px laptops so gears stay framed cleanly
  { id: 'c-large-ul', parentId: 'main', teeth: 28, bearingDeg: -136, spokeCount: 7, depth: 'far' },
  { id: 'c-top-pinion', parentId: 'main', teeth: 11, bearingDeg: -74, spokeCount: 5, depth: 'mid' },
  { id: 'c-top-micro', parentId: 'c-top-pinion', teeth: 7, bearingDeg: -18, spokeCount: 4, depth: 'near' },
  { id: 'c-left-micro', parentId: 'main', teeth: 9, bearingDeg: 162, spokeCount: 5, depth: 'near' },
  { id: 'c-bot-gear', parentId: 'main', teeth: 16, bearingDeg: 112, spokeCount: 6, depth: 'mid' },
];

export const MOBILE_DIAL_SPECS: GearNodeSpec[] = [
  // Portrait radial dial gear train (<960px): active wedge points DOWN (6 o'clock / 90 deg),
  // so 5 varied-size gears flank the top, upper-left, and upper-right cleanly with zero overlap.
  { id: 'mob-ul-large', parentId: 'main', teeth: 20, bearingDeg: -148, spokeCount: 6, depth: 'far' },
  { id: 'mob-ul-micro', parentId: 'mob-ul-large', teeth: 8, bearingDeg: 160, spokeCount: 4, depth: 'near' },
  { id: 'mob-top-mid', parentId: 'main', teeth: 12, bearingDeg: -90, spokeCount: 5, depth: 'mid' },
  { id: 'mob-ur-large', parentId: 'main', teeth: 22, bearingDeg: -30, spokeCount: 6, depth: 'far' },
  { id: 'mob-ur-micro', parentId: 'mob-ur-large', teeth: 9, bearingDeg: 28, spokeCount: 4, depth: 'near' },
];
