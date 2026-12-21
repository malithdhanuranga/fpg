import { useEffect, useRef } from 'react';
import type { ResolvedTheme } from '../hooks/useTheme';

interface ConnectivityBackdropProps {
  resolvedTheme: ResolvedTheme;
}

interface Point {
  x: number;
  y: number;
}

interface TracePath {
  points: Point[];
  segLengths: number[];
  totalLength: number;
  hubIndices: number[];
}

interface BusPacket {
  traceIdx: number;
  dist: number;
  speed: number;
  direction: 1 | -1;
  tailLen: number;
  accent: boolean;
}

interface MeshNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isHub: boolean;
  phase: number;
}

interface PulseRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface MeshPacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
}

/**
 * Responsive, theme-aware high-DPI canvas layer behind the foreground UI.
 * Represents three interconnected FPG themes:
 *  1. Automation — orthogonal PCB/bus circuit traces with 45° chamfers & pulsing junction hubs
 *  2. Connectivity — dynamic floating mesh constellation with proximity links & sync ripples
 *  3. Dataflow — luminous high-velocity data packets with tapered comet tails routing across traces & mesh
 *
 * Automatically adapts density, orientation (landscape vs portrait), and scale across
 * PC, Tablet, and Mobile viewports, pauses when hidden, and honors prefers-reduced-motion.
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
    let traces: TracePath[] = [];
    let busPackets: BusPacket[] = [];
    let nodes: MeshNode[] = [];
    let meshPackets: MeshPacket[] = [];
    let pulses: PulseRing[] = [];
    let linkDist = 170;

    const buildScene = (w: number, h: number) => {
      width = w;
      height = h;
      const isPortrait = h > w;
      const isMobile = w < 640;
      const isTablet = w >= 640 && w < 1024;

      // 1. Build responsive orthogonal automation circuit traces (with 45° chamfers)
      traces = [];
      const traceCount = isMobile ? 5 : isTablet ? 7 : 10;

      for (let i = 0; i < traceCount; i++) {
        const ratio = (i + 0.65) / (traceCount + 0.3);
        const pts: Point[] = [];
        const hubIndices: number[] = [];

        if (isPortrait) {
          // Vertical dataflow buses for portrait mobile & tablet
          const baseX = w * (0.08 + ratio * 0.84);
          const jog = (i % 2 === 0 ? 1 : -1) * Math.min(w * 0.11, 46);
          const y1 = h * (0.2 + ((i * 19) % 24) / 100);
          const y2 = y1 + Math.abs(jog);
          const y3 = h * (0.62 + ((i * 17) % 20) / 100);
          const y4 = y3 + Math.abs(jog);

          pts.push({ x: baseX, y: -12 });
          pts.push({ x: baseX, y: y1 });
          pts.push({ x: baseX + jog, y: y2 });
          pts.push({ x: baseX + jog, y: y3 });
          pts.push({ x: baseX, y: y4 });
          pts.push({ x: baseX, y: h + 12 });
          hubIndices.push(1, 2, 3, 4);
        } else {
          // Horizontal dataflow buses for desktop & landscape tablet
          const baseY = h * (0.08 + ratio * 0.84);
          const jog = (i % 2 === 0 ? 1 : -1) * Math.min(h * 0.085, 58);
          const x1 = w * (0.14 + ((i * 13) % 22) / 100);
          const x2 = x1 + Math.abs(jog);
          const x3 = w * (0.56 + ((i * 17) % 24) / 100);
          const x4 = x3 + Math.abs(jog);

          pts.push({ x: -12, y: baseY });
          pts.push({ x: x1, y: baseY });
          pts.push({ x: x2, y: baseY + jog });
          pts.push({ x: x3, y: baseY + jog });
          pts.push({ x: x4, y: baseY });
          pts.push({ x: w + 12, y: baseY });
          hubIndices.push(1, 2, 3, 4);
        }

        const segLengths: number[] = [];
        let totalLength = 0;
        for (let s = 0; s < pts.length - 1; s++) {
          const len = Math.hypot(pts[s + 1].x - pts[s].x, pts[s + 1].y - pts[s].y);
          segLengths.push(len);
          totalLength += len;
        }
        traces.push({ points: pts, segLengths, totalLength, hubIndices });
      }

      // 2. Seed luminous dataflow packets along the automation traces
      busPackets = [];
      const packetsPerTrace = isMobile ? 1 : 2;
      traces.forEach((tr, traceIdx) => {
        for (let p = 0; p < packetsPerTrace; p++) {
          const dir: 1 | -1 = (traceIdx + p) % 2 === 0 ? 1 : -1;
          busPackets.push({
            traceIdx,
            dist: ((traceIdx * 0.23 + p * 0.48) % 1) * tr.totalLength,
            speed: (isMobile ? 54 : 78) + ((traceIdx * 19 + p * 31) % 52),
            direction: dir,
            tailLen: isMobile ? 48 : 78,
            accent: (traceIdx + p) % 3 === 0,
          });
        }
      });

      // 3. Seed responsive floating mesh connectivity nodes
      const nodeCount = isMobile ? 15 : isTablet ? 24 : 36;
      linkDist = isMobile ? Math.min(w * 0.36, 130) : isTablet ? 160 : 195;
      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        const angle = (i * 2.39996) % (Math.PI * 2);
        const speed = (isMobile ? 8 : 12) + ((i * 7) % 14);
        nodes.push({
          x: (((i * 73 + 17) % 94) + 3) * (w / 100),
          y: (((i * 41 + 29) % 94) + 3) * (h / 100),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: i % 5 === 0 ? (isMobile ? 3.2 : 3.8) : isMobile ? 1.8 : 2.3,
          isHub: i % 5 === 0,
          phase: i * 0.9,
        });
      }

      // 4. Seed mesh-hopping packets & clear pulses
      meshPackets = [];
      pulses = [];
    };

    const sampleTrace = (tr: TracePath, dist: number): Point => {
      let remaining = Math.max(0, Math.min(tr.totalLength, dist));
      for (let s = 0; s < tr.segLengths.length; s++) {
        const segLen = tr.segLengths[s];
        if (remaining <= segLen || s === tr.segLengths.length - 1) {
          const t = segLen > 0 ? remaining / segLen : 0;
          const a = tr.points[s];
          const b = tr.points[s + 1];
          return {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t,
          };
        }
        remaining -= segLen;
      }
      return tr.points[0];
    };

    const spawnPulse = (x: number, y: number, maxRadius = 26) => {
      if (pulses.length > 22) return;
      pulses.push({ x, y, radius: 3, maxRadius, alpha: 0.72 });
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

      // Theme-tuned palette (FPG Obsidian / Pine / Emerald / Mint)
      const traceStroke = isDark ? 'rgba(176, 228, 204, 0.11)' : 'rgba(40, 90, 72, 0.13)';
      const hubFill = isDark ? 'rgba(176, 228, 204, 0.32)' : 'rgba(40, 90, 72, 0.34)';
      const hubRing = isDark ? 'rgba(64, 138, 113, 0.45)' : 'rgba(40, 90, 72, 0.32)';
      const linkRgb = isDark ? '176, 228, 204' : '40, 90, 72';
      const packetPrimary = isDark ? '#B0E4CC' : '#285A48';
      const packetAccent = isDark ? '#4EE6B0' : '#1E8262';
      const glowColor = isDark ? 'rgba(110, 231, 183, 0.85)' : 'rgba(40, 90, 72, 0.48)';

      // --- LAYER 1: ORTHOGONAL AUTOMATION CIRCUIT TRACES ---
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = traceStroke;

      for (const tr of traces) {
        ctx.beginPath();
        ctx.moveTo(tr.points[0].x, tr.points[0].y);
        for (let i = 1; i < tr.points.length; i++) {
          ctx.lineTo(tr.points[i].x, tr.points[i].y);
        }
        ctx.stroke();

        // Precision automation junction nodes
        for (const hIdx of tr.hubIndices) {
          const pt = tr.points[hIdx];
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.3, 0, Math.PI * 2);
          ctx.fillStyle = hubFill;
          ctx.fill();
        }
      }
      ctx.restore();

      // --- LAYER 2: DYNAMIC CONNECTIVITY MESH & PROXIMITY LINKS ---
      if (!reducedMotion) {
        for (const n of nodes) {
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          if (n.x < -16) n.x = width + 16;
          if (n.x > width + 16) n.x = -16;
          if (n.y < -16) n.y = height + 16;
          if (n.y > height + 16) n.y = -16;
        }
      }

      const maxMeshPackets = width < 640 ? 4 : 9;
      ctx.save();
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const strength = 1 - dist / linkDist;
            const alpha = strength * (isDark ? 0.22 : 0.18);
            ctx.strokeStyle = `rgba(${linkRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // Opportunistically dispatch a data packet across active mesh links
            if (
              !reducedMotion &&
              meshPackets.length < maxMeshPackets &&
              strength > 0.35 &&
              Math.random() < 0.004
            ) {
              meshPackets.push({
                fromIdx: i,
                toIdx: j,
                progress: 0,
                speed: 0.55 + Math.random() * 0.65,
              });
            }
          }
        }
      }
      ctx.restore();

      // Draw mesh nodes & rotating automation hub rings
      const tSec = now * 0.001;
      for (const n of nodes) {
        const breathe = 0.72 + 0.28 * Math.sin(tSec * 2.1 + n.phase);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isHub
          ? isDark
            ? `rgba(176, 228, 204, ${(0.55 * breathe).toFixed(3)})`
            : `rgba(40, 90, 72, ${(0.52 * breathe).toFixed(3)})`
          : hubFill;
        ctx.fill();

        if (n.isHub) {
          ctx.save();
          ctx.strokeStyle = hubRing;
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + 5.5, tSec * 0.6 + n.phase, tSec * 0.6 + n.phase + Math.PI * 1.65);
          ctx.stroke();
          ctx.restore();
        }
      }

      // --- LAYER 3: LUMINOUS DATAFLOW COMETS ALONG CIRCUIT TRACES ---
      for (const pkt of busPackets) {
        const tr = traces[pkt.traceIdx];
        if (!tr) continue;

        if (!reducedMotion) {
          const prevDist = pkt.dist;
          pkt.dist += pkt.speed * pkt.direction * dt;

          // Trigger a soft automation ignition ring when crossing a trace junction
          let acc = 0;
          for (let s = 0; s < tr.segLengths.length - 1; s++) {
            acc += tr.segLengths[s];
            const crossed =
              pkt.direction === 1
                ? prevDist < acc && pkt.dist >= acc
                : prevDist > acc && pkt.dist <= acc;
            if (crossed) {
              const jPt = tr.points[s + 1];
              spawnPulse(jPt.x, jPt.y, width < 640 ? 18 : 26);
            }
          }

          if (pkt.dist > tr.totalLength + pkt.tailLen) {
            pkt.dist = -pkt.tailLen * 0.4;
          } else if (pkt.dist < -pkt.tailLen) {
            pkt.dist = tr.totalLength + pkt.tailLen * 0.4;
          }
        }

        const head = sampleTrace(tr, pkt.dist);
        const tailDist = pkt.dist - pkt.direction * pkt.tailLen;
        const tail = sampleTrace(tr, tailDist);
        const color = pkt.accent ? packetAccent : packetPrimary;

        // Tapered luminous comet tail
        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, 'rgba(64, 138, 113, 0)');
        grad.addColorStop(0.65, isDark ? 'rgba(64, 138, 113, 0.48)' : 'rgba(40, 90, 72, 0.32)');
        grad.addColorStop(1, color);

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = pkt.accent ? 2.2 : 1.7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        // Sample 5 points along the tail so comet bends cleanly around 45° chamfers
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
          const d = tailDist + ((pkt.dist - tailDist) * k) / steps;
          const p = sampleTrace(tr, d);
          if (k === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Bright glowing packet head
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = isDark ? 10 : 5;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(head.x, head.y, pkt.accent ? 2.6 : 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // --- LAYER 4: MESH-HOPPING DATA PACKETS ---
      for (let i = meshPackets.length - 1; i >= 0; i--) {
        const mp = meshPackets[i];
        const a = nodes[mp.fromIdx];
        const b = nodes[mp.toIdx];
        if (!a || !b || Math.hypot(a.x - b.x, a.y - b.y) > linkDist * 1.15) {
          meshPackets.splice(i, 1);
          continue;
        }

        if (!reducedMotion) {
          mp.progress += mp.speed * dt;
        }

        if (mp.progress >= 1) {
          if (b.isHub) spawnPulse(b.x, b.y, 24);
          meshPackets.splice(i, 1);
          continue;
        }

        const x = a.x + (b.x - a.x) * mp.progress;
        const y = a.y + (b.y - a.y) * mp.progress;
        const tx = a.x + (b.x - a.x) * Math.max(0, mp.progress - 0.18);
        const ty = a.y + (b.y - a.y) * Math.max(0, mp.progress - 0.18);

        ctx.save();
        const grad = ctx.createLinearGradient(tx, ty, x, y);
        grad.addColorStop(0, 'rgba(64, 138, 113, 0)');
        grad.addColorStop(1, packetAccent);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.shadowColor = glowColor;
        ctx.shadowBlur = isDark ? 8 : 4;
        ctx.fillStyle = packetPrimary;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // --- LAYER 5: AUTOMATION SYNC RIPPLES ---
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        if (!reducedMotion) {
          p.radius += 34 * dt;
          p.alpha = Math.max(0, (1 - p.radius / p.maxRadius) * (isDark ? 0.52 : 0.4));
        }
        if (p.radius >= p.maxRadius || p.alpha <= 0.01) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = `rgba(${linkRgb}, ${p.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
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
