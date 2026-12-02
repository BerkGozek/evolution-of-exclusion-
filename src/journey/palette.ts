/** Interpolates era palettes into CSS custom properties as the visitor moves. */
import { ERAS } from '../data/eras';
import { dominantEra, eraMix } from './track';

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const A = hex(a);
  const B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};

let lastKey = '';
let lastEra = '';

export function applyPalette(s: number, root: HTMLElement): { ink: string; era: string } {
  const { a, b, t } = eraMix(s);
  const A = ERAS[a];
  const B = ERAS[b];
  const tt = Math.round(t * 200) / 200; // avoid style churn on sub-pixel moves
  const key = `${a}${b}${tt}`;
  const ink = mix(A.ink, B.ink, tt);
  if (key !== lastKey) {
    lastKey = key;
    root.style.setProperty('--paper', mix(A.paper, B.paper, tt));
    root.style.setProperty('--ink', ink);
    root.style.setProperty('--muted', mix(A.muted, B.muted, tt));
    root.style.setProperty('--accent', mix(A.accent, B.accent, tt));
    // archival grain fades as the journey reaches the present
    const age = { gilded: 1, quota: 0.85, wartime: 0.65, coldwar: 0.35, contemporary: 0.08 };
    root.style.setProperty('--grain', String(age[a] + (age[b] - age[a]) * tt));
  }
  const era = dominantEra(s);
  if (era !== lastEra) {
    lastEra = era;
    root.dataset.era = era;
    root.style.setProperty('--display', ERAS[era].display);
  }
  return { ink, era };
}
