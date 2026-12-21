import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  bornAt: number;
}

export interface ShapeWavesProps {
  cellSize?: number;
  backgroundColor?: string;
  baseColor?: [number, number, number];
  crestColor?: [number, number, number];
  accentColor?: [number, number, number];
  speed?: number;
  className?: string;
}

const DEFAULT_BASE_COLOR: [number, number, number] = [72, 114, 106];
const DEFAULT_CREST_COLOR: [number, number, number] = [196, 222, 214];
const DEFAULT_ACCENT_COLOR: [number, number, number] = [242, 218, 120];
const MIN_FRAME_MS = 33;

function shapeKindAt(col: number, row: number): 0 | 1 | 2 {
  const hash = (col * 37 + row * 17 + col * row * 3) & 255;
  return (hash % 3) as 0 | 1 | 2;
}

function drawShape(
  ctx: CanvasRenderingContext2D,
  kind: 0 | 1 | 2,
  cx: number,
  cy: number,
  radius: number,
) {
  if (kind === 0) {
    // Circle
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 1) {
    // Square
    const side = radius * 1.72;
    const half = side * 0.5;
    ctx.fillRect(cx - half, cy - half, side, side);
  } else {
    // Equilateral triangle
    const h = radius * 1.05;
    ctx.beginPath();
    ctx.moveTo(cx, cy - h * 1.15);
    ctx.lineTo(cx + h * 1.08, cy + h * 0.85);
    ctx.lineTo(cx - h * 1.08, cy + h * 0.85);
    ctx.closePath();
    ctx.fill();
  }
}

export function ShapeWaves({
  cellSize = 46,
  backgroundColor = '#132623',
  baseColor = DEFAULT_BASE_COLOR,
  crestColor = DEFAULT_CREST_COLOR,
  accentColor = DEFAULT_ACCENT_COLOR,
  speed = 1,
  className = '',
}: ShapeWavesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderFrame = (timeMs: number) => {
      const t = (timeMs * 0.001) * speed;

      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      // Clean expired ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        if (timeMs - ripples[i].bornAt > 2600) {
          ripples.splice(i, 1);
        }
      }

      const cols = Math.ceil(width / cellSize) + 1;
      const rows = Math.ceil(height / cellSize) + 1;
      const offsetX = (width - (cols - 1) * cellSize) * 0.5;
      const offsetY = (height - (rows - 1) * cellSize) * 0.5;
      const minR = cellSize * 0.1;
      const maxR = cellSize * 0.31;

      for (let row = 0; row < rows; row += 1) {
        const y = offsetY + row * cellSize;
        for (let col = 0; col < cols; col += 1) {
          const x = offsetX + col * cellSize;

          // Layered organic rolling waves
          const w1 = Math.sin(col * 0.28 + row * 0.16 - t * 1.15);
          const w2 = Math.cos(col * 0.14 - row * 0.31 + t * 0.78);
          const w3 = Math.sin((col + row) * 0.11 + t * 0.52);
          let intensity = (w1 * 0.45 + w2 * 0.35 + w3 * 0.2 + 1) * 0.5;

          // Gentle sharpening so crests pop calmly over quiet troughs
          intensity = Math.pow(Math.max(0, Math.min(1, intensity)), 1.6);

          let rippleBoost = 0;
          if (pointer.active) {
            const pdx = x - pointer.x;
            const pdy = y - pointer.y;
            const pDist = Math.hypot(pdx, pdy);
            if (pDist < 180) {
              const pFalloff = 1 - pDist / 180;
              rippleBoost = Math.max(rippleBoost, pFalloff * pFalloff * 0.65);
            }
          }

          for (let r = 0; r < ripples.length; r += 1) {
            const ripple = ripples[r];
            const age = (timeMs - ripple.bornAt) * 0.001;
            const dist = Math.hypot(x - ripple.x, y - ripple.y);
            const ringRadius = age * 280;
            const band = Math.abs(dist - ringRadius);
            if (band < 70) {
              const life = Math.max(0, 1 - age / 2.6);
              const wave = (1 - band / 70) * life;
              rippleBoost = Math.max(rippleBoost, wave * 0.9);
            }
          }

          const combined = Math.min(1, intensity + rippleBoost * 0.8);
          const radius = minR + (maxR - minR) * combined;

          // Blend base -> crest -> subtle warm gold on active ripples
          const tCrest = Math.min(1, intensity * 1.05);
          const tAccent = Math.min(1, rippleBoost * 0.75);

          let red = baseColor[0] + (crestColor[0] - baseColor[0]) * tCrest;
          let green = baseColor[1] + (crestColor[1] - baseColor[1]) * tCrest;
          let blue = baseColor[2] + (crestColor[2] - baseColor[2]) * tCrest;

          if (tAccent > 0.01) {
            red = red + (accentColor[0] - red) * tAccent;
            green = green + (accentColor[1] - green) * tAccent;
            blue = blue + (accentColor[2] - blue) * tAccent;
          }

          const alpha = 0.14 + combined * 0.42;
          ctx.fillStyle = `rgba(${Math.round(red)}, ${Math.round(green)}, ${Math.round(blue)}, ${alpha.toFixed(3)})`;

          drawShape(ctx, shapeKindAt(col, row), x, y, radius);
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, bornAt: performance.now() });
      if (ripples.length > 6) {
        ripples.shift();
      }
    };

    resize();
    renderFrame(performance.now());

    window.addEventListener('resize', resize);

    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave);
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });

      let lastFrameMs = 0;
      const loop = (now: number) => {
        if (!document.hidden && now - lastFrameMs >= MIN_FRAME_MS) {
          lastFrameMs = now;
          renderFrame(now);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [cellSize, backgroundColor, baseColor, crestColor, accentColor, speed]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="shape-waves-canvas"
      aria-hidden="true"
      className={`no-print pointer-events-none fixed inset-0 z-0 h-full w-full ${className}`}
    />
  );
}
