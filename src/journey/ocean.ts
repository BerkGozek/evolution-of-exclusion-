/**
 * Canvas ocean: engraved, animated wave lines for the sea crossing
 * (1882–1941), plus the ship's wake. Drawn only where the world is sea.
 */
import type { Layout } from './layout';
import { SEGMENTS } from './track';

export function createOcean(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  let L: Layout;
  let dpr = 1;

  function resize(layout: Layout) {
    L = layout;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(L.W * dpr);
    canvas.height = Math.round(L.H * dpr);
    canvas.style.width = `${L.W}px`;
    canvas.style.height = `${L.H}px`;
  }

  function draw(s: number, time: number, ink: string, speed: number, isShip: boolean, still: boolean) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, L.W, L.H);
    const seaEnd = SEGMENTS.haltAt; // track units
    // screen x where the sea ends
    const endX = L.anchorX + (seaEnd - s) * L.unit;
    if (endX <= 0) return;
    const maxX = Math.min(L.W, endX);
    const hz = L.horizon;
    const depth = L.groundBottom - hz;
    const n = L.compact ? 10 : 14;
    const t = still ? 0 : time;
    ctx.strokeStyle = ink;
    ctx.lineCap = 'round';

    for (let i = 1; i <= n; i++) {
      const f = i / n;
      const y0 = hz + depth * Math.pow(f, 1.35);
      const amp = 0.6 + f * 2.6;
      const k = 0.018 / (0.4 + f);
      ctx.globalAlpha = 0.18 + f * 0.42;
      ctx.lineWidth = 0.6 + f * 0.7;
      ctx.beginPath();
      // broken engraved strokes rather than one continuous line
      const worldOff = s * L.unit * (0.55 + f * 0.45);
      let pen = false;
      for (let x = 0; x <= maxX; x += 5) {
        const wx = x + worldOff;
        const gap = Math.sin(wx * 0.011 + i * 1.7) + Math.sin(wx * 0.0037 + i);
        const y = y0 + Math.sin(wx * k + t * (0.9 + f) + i) * amp;
        if (gap > -0.9) {
          if (!pen) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          pen = true;
        } else pen = false;
      }
      ctx.stroke();
    }

    // wake behind the ship
    if (isShip && L.anchorX < maxX) {
      const sp = Math.min(1, Math.abs(speed) * 0.9);
      const tailX = L.anchorX - L.vehicleW * 0.42;
      ctx.globalAlpha = 0.25 + sp * 0.5;
      ctx.lineWidth = 1;
      for (let j = 0; j < 5; j++) {
        const len = 30 + sp * 160 + j * 14;
        const dy = 3 + j * 3.2;
        ctx.beginPath();
        for (let x = 0; x < len; x += 4) {
          const yy = hz + 2 + dy * (x / len) + Math.sin((x + t * 60) * 0.12 + j) * 0.8;
          if (x === 0) ctx.moveTo(tailX - x, yy);
          else ctx.lineTo(tailX - x, yy);
        }
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  return { resize, draw };
}
