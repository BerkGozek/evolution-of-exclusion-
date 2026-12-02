/**
 * Theme threads: arcs beneath the timeline connecting stops that share legal
 * reasoning or political motivation, even decades apart. Built from each
 * stop's `echoes`. The arcs run in world space (near-layer factor), so a
 * thread from 1889 visibly stretches off toward 2018.
 */
import { STOPS } from '../data/stops';
import { THEMES } from '../data/eras';
import type { ThemeId } from '../data/types';
import { byId } from './track';
import type { Layout } from './layout';

export interface ThreadArc {
  key: string;
  from: string;
  to: string;
  theme: ThemeId;
  note: string;
}

export const ARCS: ThreadArc[] = (() => {
  const seen = new Set<string>();
  const out: ThreadArc[] = [];
  STOPS.forEach((s) =>
    s.echoes?.forEach((e) => {
      const [a, b] = byId(s.id).u < byId(e.to).u ? [s.id, e.to] : [e.to, s.id];
      const key = `${a}|${b}|${e.theme}`;
      if (seen.has(key)) return;
      seen.add(key);
      out.push({ key, from: a, to: b, theme: e.theme, note: e.note });
    }),
  );
  return out;
})();

const tag = (s: { short: string; year: number; category: string }) =>
  s.category === 'synthesis' || /\d{4}/.test(s.short) ? s.short : `${s.short}, ${s.year}`;

export function buildThreads(L: Layout): string {
  const x = (u: number) => L.pad + u * L.unit;
  const top = L.bandTop;
  const parts: string[] = [];
  // per-endpoint counters so labels at the same stop stack instead of colliding
  const slots = new Map<string, number>();
  const slot = (id: string) => {
    const n = slots.get(id) ?? 0;
    slots.set(id, n + 1);
    return n;
  };
  const lineH = 13.5;
  ARCS.forEach((a, i) => {
    const ua = byId(a.from).u;
    const ub = byId(a.to).u;
    const xa = x(ua);
    const xb = x(ub);
    // a bracket: drops steeply at each end, runs level below — legible across any span
    const depth = Math.min(L.bandH - 4, 18 + (i % 4) * ((L.bandH - 22) / 4));
    const r = Math.min(46, (xb - xa) / 3);
    const y = top + depth;
    const d = `M${xa.toFixed(1)} ${top} C${xa.toFixed(1)} ${(y - 4).toFixed(1)} ${(xa + 4).toFixed(1)} ${y.toFixed(1)} ${(xa + r).toFixed(1)} ${y.toFixed(1)} L${(xb - r).toFixed(1)} ${y.toFixed(1)} C${(xb - 4).toFixed(1)} ${y.toFixed(1)} ${xb.toFixed(1)} ${(y - 4).toFixed(1)} ${xb.toFixed(1)} ${top}`;
    const fromStop = byId(a.from).stop;
    const toStop = byId(a.to).stop;
    const theme = THEMES[a.theme];
    const ya = top + 12 + slot(a.from) * lineH;
    const yb = top + 12 + slot(a.to) * lineH;
    parts.push(
      `<g class="thread" data-from="${a.from}" data-to="${a.to}" data-theme="${a.theme}" style="--c: var(${theme.colorVar})">
        <path class="thread-path" d="${d}"><title>${theme.name}: ${fromStop.short} → ${toStop.short}. ${a.note}</title></path>
        <text class="thread-end" x="${(xa + 8).toFixed(1)}" y="${ya.toFixed(1)}">→ ${tag(toStop)} · ${theme.name.toLowerCase()}</text>
        <text class="thread-end" x="${(xb - 8).toFixed(1)}" y="${yb.toFixed(1)}" text-anchor="end">${theme.name.toLowerCase()} · ${tag(fromStop)} ←</text>
      </g>`,
    );
  });
  return `<path class="band-edge" d="M${x(-1.2).toFixed(1)} ${top} L${(L.pad * 2 + 40 * L.unit).toFixed(1)} ${top}"/>${parts.join('')}`;
}
