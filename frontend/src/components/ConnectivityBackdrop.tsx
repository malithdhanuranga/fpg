import { useEffect, useRef } from 'react';
import type { ResolvedTheme } from '../hooks/useTheme';

interface ConnectivityBackdropProps {
  resolvedTheme: ResolvedTheme;
}

interface Point {
  x: number;
  y: number;
}

interface BgGear {
  id: number;
  x: number;
  y: number;
  pitchRadius: number;
  teeth: number;
  module: number;
  angle: number;
  omega: number; // rad/s (signed for CW/CCW meshing)
  spokes: number;
  isPrimary: boolean;
  highlight: number; // 0..1 brief glow when a data packet arrives
}

interface ConduitPath {
  fromGear: number;
  toGear: number;
  points: Point[];
  segLengths: number[];
  totalLength: number;
}

interface ConduitPacket {
  conduitIdx: number;
  dist: number;
  speed: number;
  direction: 1 | -1;
  tailLen: number;
  accent: boolean;
}

interface OrbitPacket {
  gearIdx: number;
  angle: number;
  speedMul: number;
  arcLen: number;
  accent: boolean;
}

interface SyncRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

/**
 * Draws a precision involute-style technical gear with spokes, bearing rings,
 * and subtle telemetry ticks on the 2D canvas.
 */
function drawTechnicalGear(
  ctx: CanvasRenderingContext2D,
  gear: BgGear,
  strokeColor: string,
  fillColor: string,
  accentColor: string,
  isDark: boolean,
) {
  const { x, y, pitchRadius, teeth, module: m, angle, spokes, isPrimary, highlight } = gear;
  const addendum = m * 0.85;
  const dedendum = m * 1.05;
  const outerR = pitchRadius + addendum;
  const rootR = Math.max(8, pitchRadius - dedendum);
  const innerRimR = rootR * 0.78;
  const hubR = rootR * 0.34;
  const boreR = hubR * 0.48;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // 1. Gear tooth profile path (trapezoidal involute approximation)
  const step = (Math.PI * 2) / teeth;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.16;
    const a2 = a0 + step * 0.28;
    const a3 = a0 + step * 0.56;
    const a4 = a0 + step * 0.68;

    const p0x = Math.cos(a0) * rootR;
    const p0y = Math.sin(a0) * rootR;
    if (i === 0) ctx.moveTo(p0x, p0y);
    else ctx.lineTo(p0x, p0y);

    ctx.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
    ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    ctx.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    ctx.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
  }
  ctx.closePath();

  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.lineWidth = isPrimary ? 1.25 : 1.0;
  ctx.strokeStyle = strokeColor;
  ctx.stroke();

  // 2. Pitch circle (dashed engineering reference)
  ctx.save();
  ctx.setLineDash([3, 5]);
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = strokeColor;
  ctx.beginPath();
  ctx.arc(0, 0, pitchRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 3. Inner structural rim & spokes
  ctx.beginPath();
  ctx.arc(0, 0, innerRimR, 0, Math.PI * 2);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  if (spokes > 0) {
    ctx.beginPath();
    for (let s = 0; s < spokes; s++) {
      const sa = (s * Math.PI * 2) / spokes;
      ctx.moveTo(Math.cos(sa) * hubR, Math.sin(sa) * hubR);
      ctx.lineTo(Math.cos(sa) * innerRimR, Math.sin(sa) * innerRimR);
    }
    ctx.strokeStyle = highlight > 0.05 ? accentColor : strokeColor;
    ctx.lineWidth = highlight > 0.05 ? 1.4 : 1;
    ctx.stroke();
  }

  // 4. Center automation bearing hub + bore
  ctx.beginPath();
  ctx.arc(0, 0, hubR, 0, Math.PI * 2);
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = highlight > 0.05 ? accentColor : strokeColor;
  ctx.lineWidth = 1.15;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, boreR, 0, Math.PI * 2);
  ctx.fillStyle =
    highlight > 0.05
      ? accentColor
      : isDark
        ? 'rgba(176, 228, 204, 0.28)'
        : 'rgba(40, 90, 72, 0.28)';
  ctx.fill();

  ctx.restore();

  // 5. Outer rotating dashed telemetry halo for primary automation gears
  if (isPrimary) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-angle * 1.4);
    ctx.setLineDash([6, 8]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.34 + highlight * 0.45;
    ctx.beginPath();
    ctx.arc(0, 0, outerR + 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

/**
 * Computes a clean orthogonal/45-degree chamfered conduit path connecting
 * the outer perimeter of gear A to the outer perimeter of gear B.
 */
function buildConduit(a: BgGear, b: BgGear): ConduitPath {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / dist;
  const uy = dy / dist;

  const startR = a.pitchRadius + a.module * 1.15;
  const endR = b.pitchRadius + b.module * 1.15;

  const p0: Point = { x: a.x + ux * startR, y: a.y + uy * startR };
  const p3: Point = { x: b.x - ux * endR, y: b.y - uy * endR };

  // Create a sleek 45°-chamfered circuit elbow between p0 and p3
  const spanX = p3.x - p0.x;
  const spanY = p3.y - p0.y;
  const pts: Point[] = [p0];

  if (Math.abs(spanX) > Math.abs(spanY)) {
    const diag = Math.min(Math.abs(spanY), Math.abs(spanX) * 0.45);
    const midX = p0.x + spanX * 0.5;
    const signX = Math.sign(spanX) || 1;
    pts.push({ x: midX - signX * diag * 0.5, y: p0.y });
    pts.push({ x: midX + signX * diag * 0.5, y: p3.y });
  } else {
    const diag = Math.min(Math.abs(spanX), Math.abs(spanY) * 0.45);
    const midY = p0.y + spanY * 0.5;
    const signY = Math.sign(spanY) || 1;
    pts.push({ x: p0.x, y: midY - signY * diag * 0.5 });
    pts.push({ x: p3.x, y: midY + signY * diag * 0.5 });
  }
  pts.push(p3);

  const segLengths: number[] = [];
  let totalLength = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    segLengths.push(len);
    totalLength += len;
  }

  return {
    fromGear: a.id,
    toGear: b.id,
    points: pts,
    segLengths,
    totalLength,
  };
}

function sampleConduit(c: ConduitPath, dist: number): Point {
  let rem = Math.max(0, Math.min(c.totalLength, dist));
  for (let i = 0; i < c.segLengths.length; i++) {
    const len = c.segLengths[i];
    if (rem <= len || i === c.segLengths.length - 1) {
      const t = len > 0 ? rem / len : 0;
      const a = c.points[i];
      const b = c.points[i + 1];
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
    rem -= len;
  }
  return c.points[0];
}

/**
 * Responsive, theme-aware high-DPI background canvas fusing FPG's signature
 * mechanical gear-wheel identity with connectivity, dataflow, and automation:
 *  - True mathematically meshed gear clusters (exact module & velocity ratios)
 *  - 45°-chamfered optical-fiber conduits linking gear clusters into a live network
 *  - Luminous dataflow comets orbiting gear rims and streaming across conduits
 *  - Sync ripples & hub illumination on packet handoff
 */
export function ConnectivityBackdrop({ resolvedTheme }: ConnectivityBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ResolvedTheme>(resolvedTheme);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let gears: BgGear[] = [];
    let conduits: ConduitPath[] = [];
    let conduitPackets: ConduitPacket[] = [];
    let orbitPackets: OrbitPacket[] = [];
    let ripples: SyncRipple[] = [];

    const addMeshedChild = (
      parent: BgGear,
      teeth: number,
      bearingDeg: number,
      spokes: number,
      isPrimary = false,
    ): BgGear => {
      const m = parent.module;
      const rChild = (teeth * m) / 2;
      const dist = parent.pitchRadius + rChild;
      const rad = (bearingDeg * Math.PI) / 180;
      const cx = parent.x + Math.cos(rad) * dist;
      const cy = parent.y + Math.sin(rad) * dist;
      // Exact phase alignment so child tooth seats cleanly into parent valley
      const contactAngle = rad + Math.PI;
      const parentToothPhase = (rad - parent.angle) * parent.teeth;
      const childAngle = contactAngle + (parentToothPhase + Math.PI) / teeth;

      const child: BgGear = {
        id: gears.length,
        x: cx,
        y: cy,
        pitchRadius: rChild,
        teeth,
        module: m,
        angle: childAngle,
        omega: -parent.omega * (parent.teeth / teeth),
        spokes,
        isPrimary,
        highlight: 0,
      };
      gears.push(child);
      return child;
    };

    /**
     * Collect bounding circles of any visible foreground gear elements
     * (RadialWheel, GearNavDial, MobileGearCrown) so background clusters
     * never overlap them on any viewport aspect ratio.
     */
    const getForegroundGearObstacles = (): Array<{ x: number; y: number; r: number }> => {
      const obstacles: Array<{ x: number; y: number; r: number }> = [];
      const els = document.querySelectorAll<SVGGraphicsElement>(
        '.radial-wheel__gear, .radial-wheel__satellite-gear, .gear-nav-dial__svg, .mobile-gear-crown__svg',
      );
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;
        obstacles.push({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          r: Math.max(rect.width, rect.height) * 0.5 + 18,
        });
      });
      return obstacles;
    };

    /**
     * Nudges a cluster anchor away from any foreground gear obstacle until clear.
     */
    const resolveClearAnchor = (
      x: number,
      y: number,
      clusterRadius: number,
      obstacles: Array<{ x: number; y: number; r: number }>,
      isPortrait: boolean,
      w: number,
      h: number,
    ): Point => {
      let cx = x;
      let cy = y;
      for (let attempt = 0; attempt < 8; attempt++) {
        let collided = false;
        for (const obs of obstacles) {
          const dist = Math.hypot(cx - obs.x, cy - obs.y);
          const minDist = clusterRadius + obs.r;
          if (dist < minDist) {
            collided = true;
            const push = minDist - dist + 14;
            if (isPortrait) {
              // Push downward into the lower half away from top wheel/crown
              cy = Math.min(h * 0.93, cy + push);
            } else {
              // Push rightward away from left hero wheel/turret
              cx = Math.min(w * 0.94, cx + push);
            }
          }
        }
        if (!collided) break;
      }
      return { x: cx, y: cy };
    };

    const buildScene = (w: number, h: number) => {
      width = w;
      height = h;
      gears = [];
      conduits = [];
      conduitPackets = [];
      orbitPackets = [];
      ripples = [];

      const isPortrait = h > w || w < 960;
      const isMobile = w < 640;
      const isTablet = w >= 640 && w < 1024;
      const baseM = isMobile ? 3.8 : isTablet ? 4.8 : 6.0;
      const obstacles = getForegroundGearObstacles();

      if (isPortrait) {
        // --- PORTRAIT MOBILE & TABLET LAYOUT (< 960px or h > w) ---
        // Top 45% is reserved for the hero 6-o'clock RadialWheel & MobileGearCrown.
        // Place all background meshed gear clusters cleanly in the lower flanks & corners.
        const rA = (16 * baseM) / 2;
        const pA = resolveClearAnchor(w * 0.07, h * 0.57, rA + 16, obstacles, true, w, h);
        const g0: BgGear = {
          id: 0,
          x: pA.x,
          y: pA.y,
          pitchRadius: rA,
          teeth: 16,
          module: baseM,
          angle: 0.2,
          omega: 0.22,
          spokes: 5,
          isPrimary: true,
          highlight: 0,
        };
        gears.push(g0);
        const g1 = addMeshedChild(g0, 10, 74, 4);

        const rB = (16 * baseM) / 2;
        const pB = resolveClearAnchor(w * 0.93, h * 0.59, rB + 16, obstacles, true, w, h);
        const g2: BgGear = {
          id: gears.length,
          x: pB.x,
          y: pB.y,
          pitchRadius: rB,
          teeth: 16,
          module: baseM,
          angle: 0.5,
          omega: -0.22,
          spokes: 5,
          isPrimary: true,
          highlight: 0,
        };
        gears.push(g2);
        const g3 = addMeshedChild(g2, 10, 108, 4);

        const rC = (18 * baseM) / 2;
        const pC = resolveClearAnchor(w * 0.11, h * 0.91, rC + 14, obstacles, true, w, h);
        const g4: BgGear = {
          id: gears.length,
          x: pC.x,
          y: pC.y,
          pitchRadius: rC,
          teeth: 18,
          module: baseM,
          angle: 0.1,
          omega: -0.2,
          spokes: 6,
          isPrimary: false,
          highlight: 0,
        };
        gears.push(g4);
        const g5 = addMeshedChild(g4, 10, -24, 4);

        const rD = (18 * baseM) / 2;
        const pD = resolveClearAnchor(w * 0.89, h * 0.90, rD + 14, obstacles, true, w, h);
        const g6: BgGear = {
          id: gears.length,
          x: pD.x,
          y: pD.y,
          pitchRadius: rD,
          teeth: 18,
          module: baseM,
          angle: 0.35,
          omega: 0.2,
          spokes: 6,
          isPrimary: true,
          highlight: 0,
        };
        gears.push(g6);
        const g7 = addMeshedChild(g6, 10, 204, 4);

        // Connect lower flank & corner gear clusters with optical conduits
        conduits.push(buildConduit(g0, g2));
        conduits.push(buildConduit(g1, g4));
        conduits.push(buildConduit(g3, g6));
        conduits.push(buildConduit(g5, g7));
      } else {
        // --- DESKTOP / LANDSCAPE LAYOUT (>= 960px) ---
        // Left half (x < 0.56w) is reserved for RadialWheel + meshed satellites & GearNavDial.
        // All background meshed gear clusters live cleanly in x >= 0.62w with children
        // angled away from the hero gear train.
        const rA = (16 * baseM) / 2;
        const pA = resolveClearAnchor(w * 0.65, h * 0.11, rA + 16, obstacles, false, w, h);
        const g0: BgGear = {
          id: 0,
          x: pA.x,
          y: pA.y,
          pitchRadius: rA,
          teeth: 16,
          module: baseM,
          angle: 0.25,
          omega: 0.22,
          spokes: 5,
          isPrimary: true,
          highlight: 0,
        };
        gears.push(g0);
        // Child extends RIGHT (+22°), away from the hero wheel on the left
        const g1 = addMeshedChild(g0, 10, 22, 4);

        const rB = (20 * baseM) / 2;
        const pB = resolveClearAnchor(w * 0.91, h * 0.16, rB + 16, obstacles, false, w, h);
        const g2: BgGear = {
          id: gears.length,
          x: pB.x,
          y: pB.y,
          pitchRadius: rB,
          teeth: 20,
          module: baseM,
          angle: 0.15,
          omega: -0.18,
          spokes: 6,
          isPrimary: true,
          highlight: 0,
        };
        gears.push(g2);
        const g3 = addMeshedChild(g2, 12, 136, 4);
        const g4 = addMeshedChild(g3, 8, 86, 3);

        const rC = (20 * baseM) / 2;
        const pC = resolveClearAnchor(w * 0.90, h * 0.85, rC + 16, obstacles, false, w, h);
        const g5: BgGear = {
          id: gears.length,
          x: pC.x,
          y: pC.y,
          pitchRadius: rC,
          teeth: 20,
          module: baseM,
          angle: 0.4,
          omega: 0.19,
          spokes: 6,
          isPrimary: true,
          highlight: 0,
        };
        gears.push(g5);
        const g6 = addMeshedChild(g5, 11, 206, 4);

        const rD = (15 * baseM) / 2;
        const pD = resolveClearAnchor(w * 0.66, h * 0.91, rD + 16, obstacles, false, w, h);
        const g7: BgGear = {
          id: gears.length,
          x: pD.x,
          y: pD.y,
          pitchRadius: rD,
          teeth: 15,
          module: baseM,
          angle: 0.6,
          omega: -0.23,
          spokes: 5,
          isPrimary: false,
          highlight: 0,
        };
        gears.push(g7);
        // Child extends RIGHT (-18°), away from the hero wheel on the left
        const g8 = addMeshedChild(g7, 9, -18, 3);

        // Optical conduits bridging all 4 right-side gear clusters into one automated network
        conduits.push(buildConduit(g1, g2));
        conduits.push(buildConduit(g4, g5));
        conduits.push(buildConduit(g8, g6));
        conduits.push(buildConduit(g0, g7));
        conduits.push(buildConduit(g1, g6));
      }

      // Seed glowing dataflow comets along every optical conduit
      const perConduit = isMobile ? 1 : 2;
      conduits.forEach((c, idx) => {
        for (let p = 0; p < perConduit; p++) {
          conduitPackets.push({
            conduitIdx: idx,
            dist: ((idx * 0.27 + p * 0.5) % 1) * c.totalLength,
            speed: (isMobile ? 64 : 92) + ((idx * 23 + p * 37) % 54),
            direction: (idx + p) % 2 === 0 ? 1 : -1,
            tailLen: isMobile ? 44 : 74,
            accent: (idx + p) % 2 === 0,
          });
        }
      });

      // Seed luminous orbital data arcs riding around each primary gear's rim
      gears.forEach((g, idx) => {
        if (!g.isPrimary) return;
        orbitPackets.push({
          gearIdx: idx,
          angle: idx * 1.7,
          speedMul: 2.8,
          arcLen: 0.72,
          accent: true,
        });
        orbitPackets.push({
          gearIdx: idx,
          angle: idx * 1.7 + Math.PI,
          speedMul: 2.8,
          arcLen: 0.55,
          accent: false,
        });
      });
    };

    const spawnRipple = (x: number, y: number, maxRadius: number) => {
      if (ripples.length > 18) return;
      ripples.push({ x, y, radius: 5, maxRadius, alpha: 0.65 });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width || window.innerWidth));
      const h = Math.max(1, Math.round(rect.height || window.innerHeight));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene(w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const isDark = themeRef.current === 'dark';

      ctx.clearRect(0, 0, width, height);

      // Theme-tuned FPG palette
      const gearStroke = isDark ? 'rgba(176, 228, 204, 0.16)' : 'rgba(40, 90, 72, 0.18)';
      const gearFill = isDark ? 'rgba(40, 90, 72, 0.08)' : 'rgba(64, 138, 113, 0.065)';
      const conduitStroke = isDark ? 'rgba(176, 228, 204, 0.14)' : 'rgba(40, 90, 72, 0.16)';
      const nodeFill = isDark ? 'rgba(176, 228, 204, 0.42)' : 'rgba(40, 90, 72, 0.42)';
      const packetPrimary = isDark ? '#B0E4CC' : '#285A48';
      const packetAccent = isDark ? '#4EE6B0' : '#1E8262';
      const glowColor = isDark ? 'rgba(110, 231, 183, 0.88)' : 'rgba(40, 90, 72, 0.48)';
      const rippleRgb = isDark ? '176, 228, 204' : '40, 90, 72';

      // 1. Update gear rotations & decay hub highlights
      for (const g of gears) {
        if (!reducedMotion) {
          g.angle += g.omega * dt;
          if (g.highlight > 0) g.highlight = Math.max(0, g.highlight - dt * 1.4);
        }
      }

      // 2. Draw optical-fiber conduits linking the gear clusters
      ctx.save();
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = conduitStroke;
      for (const c of conduits) {
        ctx.beginPath();
        ctx.moveTo(c.points[0].x, c.points[0].y);
        for (let i = 1; i < c.points.length; i++) {
          ctx.lineTo(c.points[i].x, c.points[i].y);
        }
        ctx.stroke();

        // Docking port nodes at both ends + elbow waypoints
        for (let i = 0; i < c.points.length; i++) {
          const pt = c.points[i];
          const isEndpoint = i === 0 || i === c.points.length - 1;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, isEndpoint ? 2.8 : 1.9, 0, Math.PI * 2);
          ctx.fillStyle = nodeFill;
          ctx.fill();
        }
      }
      ctx.restore();

      // 3. Draw interlocking meshed gear clusters
      for (const g of gears) {
        drawTechnicalGear(ctx, g, gearStroke, gearFill, packetAccent, isDark);
      }

      // 4. Draw glowing orbital data arcs riding around primary gear perimeters
      for (const op of orbitPackets) {
        const g = gears[op.gearIdx];
        if (!g) continue;
        if (!reducedMotion) {
          op.angle += g.omega * op.speedMul * dt;
        }
        const orbitR = g.pitchRadius + g.module * 0.9 + 8;
        const startA = op.angle - Math.sign(g.omega) * op.arcLen;
        const endA = op.angle;
        const ccw = g.omega < 0;

        ctx.save();
        ctx.strokeStyle = op.accent ? packetAccent : packetPrimary;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.globalAlpha = isDark ? 0.65 : 0.5;
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = isDark ? 8 : 4;
        ctx.beginPath();
        ctx.arc(g.x, g.y, orbitR, startA, endA, ccw);
        ctx.stroke();

        // Bright head dot
        const hx = g.x + Math.cos(endA) * orbitR;
        const hy = g.y + Math.sin(endA) * orbitR;
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = op.accent ? packetAccent : packetPrimary;
        ctx.beginPath();
        ctx.arc(hx, hy, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Draw luminous dataflow comets streaming across the optical conduits
      for (const pkt of conduitPackets) {
        const c = conduits[pkt.conduitIdx];
        if (!c || c.totalLength < 10) continue;

        if (!reducedMotion) {
          pkt.dist += pkt.speed * pkt.direction * dt;

          // On arrival at either gear docking port, trigger hub glow + sync ripple
          if (pkt.direction === 1 && pkt.dist >= c.totalLength) {
            const targetGear = gears[c.toGear];
            if (targetGear) {
              targetGear.highlight = 1;
              spawnRipple(targetGear.x, targetGear.y, targetGear.pitchRadius * 0.9);
            }
            pkt.dist = 0;
          } else if (pkt.direction === -1 && pkt.dist <= 0) {
            const targetGear = gears[c.fromGear];
            if (targetGear) {
              targetGear.highlight = 1;
              spawnRipple(targetGear.x, targetGear.y, targetGear.pitchRadius * 0.9);
            }
            pkt.dist = c.totalLength;
          }
        }

        const head = sampleConduit(c, pkt.dist);
        const tailDist = Math.max(0, Math.min(c.totalLength, pkt.dist - pkt.direction * pkt.tailLen));
        const tail = sampleConduit(c, tailDist);
        const color = pkt.accent ? packetAccent : packetPrimary;

        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, 'rgba(64, 138, 113, 0)');
        grad.addColorStop(0.6, isDark ? 'rgba(64, 138, 113, 0.5)' : 'rgba(40, 90, 72, 0.35)');
        grad.addColorStop(1, color);

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = pkt.accent ? 2.2 : 1.75;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
          const d = tailDist + ((pkt.dist - tailDist) * k) / steps;
          const p = sampleConduit(c, d);
          if (k === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        ctx.shadowColor = glowColor;
        ctx.shadowBlur = isDark ? 10 : 5;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(head.x, head.y, pkt.accent ? 2.7 : 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 6. Expanding automation sync ripples emitted by receiving gears
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        if (!reducedMotion) {
          r.radius += 42 * dt;
          r.alpha = Math.max(0, (1 - r.radius / r.maxRadius) * (isDark ? 0.48 : 0.38));
        }
        if (r.radius >= r.maxRadius || r.alpha <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = `rgba(${rippleRgb}, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const handleVisibility = () => {
      if (reducedMotion) return;
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        lastTime = performance.now();
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="fpg-connectivity-canvas" aria-hidden="true" />;
}
