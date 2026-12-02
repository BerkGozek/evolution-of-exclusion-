/**
 * Procedural, hand-inked scenery. Everything is generated as SVG markup in
 * world coordinates so it can be rebuilt crisply at any viewport size.
 *
 * Four parallax layers (far → fore). A feature placed at track position u
 * on any layer is centred under the vehicle when the visitor is at u.
 */
import { TRACK, TRACK_END, byId, SEGMENTS, uAtYear } from './track';
import type { Layout } from './layout';
import { glyph } from './glyphs';

export type LayerId = 'far' | 'mid' | 'near' | 'fore';
export const FACTORS: Record<LayerId, number> = { far: 0.2, mid: 0.5, near: 1, fore: 1.45 };

/* ───────────── utilities ───────────── */

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const U = (id: string) => byId(id).u;
const f1 = (n: number) => n.toFixed(1);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export interface SceneParts {
  far: string[];
  mid: string[];
  near: string[];
  fore: string[];
}

export function buildScenery(L: Layout): SceneParts {
  const P: SceneParts = { far: [], mid: [], near: [], fore: [] };
  const x = (u: number, layer: LayerId) => L.pad + u * L.unit * FACTORS[layer];
  const R = rng(1882);
  const hz = L.horizon;
  const gb = L.groundBottom;
  const H = L.H;
  const G = SEGMENTS;

  const label = (layer: LayerId, u: number, y: number, text: string, cls = 'scene-label') =>
    P[layer].push(`<text class="${cls}" x="${f1(x(u, layer))}" y="${f1(y)}" text-anchor="middle">${esc(text)}</text>`);

  /* ───────────── sky: engraved clouds across the whole journey ───────────── */
  const cloud = (cx: number, cy: number, w: number) => {
    const lines = 2 + Math.floor(R() * 3);
    let d = '';
    for (let i = 0; i < lines; i++) {
      const lw = w * (1 - i * 0.22) * (0.8 + R() * 0.3);
      const ox = (R() - 0.5) * w * 0.25;
      d += `M${f1(cx - lw / 2 + ox)} ${f1(cy + i * 5)} l${f1(lw)} 0 `;
    }
    return `<path class="cloud" d="${d}"/>`;
  };
  for (let u = -1.2; u < TRACK_END + 1.5; u += 0.35 + R() * 0.5) {
    const airy = u > G.resumeAt - 0.3 ? 1 : 0;
    if (R() < 0.55 + airy * 0.3) P.far.push(cloud(x(u, 'far'), H * (0.17 + R() * 0.22), 50 + R() * 90));
    if (airy && R() < 0.5) P.mid.push(cloud(x(u, 'mid'), H * (0.22 + R() * 0.26), 80 + R() * 140));
  }

  /* ───────────── SEA: 1882 → 1941 ───────────── */
  // horizon line across the sea
  P.near.push(`<path class="ink hairline" d="M${f1(x(-1.6, 'near'))} ${hz} L${f1(x(G.haltAt + 0.05, 'near'))} ${hz}"/>`);
  P.far.push(`<path class="ink hairline faint" d="M${f1(x(-6, 'far'))} ${hz - 2} L${f1(x(G.haltAt + 2, 'far'))} ${hz - 2}"/>`);

  // Hong Kong: Victoria Peak & harbour junks (Chae Chan Ping sailed from Hong Kong)
  {
    const u0 = U('exclusion-act') - 0.55;
    const bx = x(u0, 'far');
    const w = L.unit * 0.55;
    P.far.push(
      `<path class="hill" d="M${f1(bx - w * 0.6)} ${hz - 2} C${f1(bx - w * 0.3)} ${hz - 30} ${f1(bx - w * 0.15)} ${hz - 95} ${f1(bx)} ${hz - 110} C${f1(bx + w * 0.12)} ${hz - 98} ${f1(bx + w * 0.2)} ${hz - 70} ${f1(bx + w * 0.35)} ${hz - 64} C${f1(bx + w * 0.5)} ${hz - 58} ${f1(bx + w * 0.6)} ${hz - 22} ${f1(bx + w * 0.9)} ${hz - 2} Z"/>`,
    );
    const mx = x(u0, 'mid');
    let houses = '';
    for (let i = 0; i < 16; i++) {
      const hx = mx - 180 + i * 22 + R() * 6;
      const hh = 10 + R() * 18;
      houses += `M${f1(hx)} ${hz - 3} l0 ${f1(-hh)} l16 0 l0 ${f1(hh)} `;
    }
    P.mid.push(`<path class="ink thin fill-paper" d="${houses}"/>`);
    // junks
    [-0.25, 0.05, 0.3].forEach((o, i) => {
      const jx = x(u0 + o, 'mid');
      const s = 0.8 + i * 0.12;
      P.mid.push(
        `<g transform="translate(${f1(jx)} ${hz - 2}) scale(${s})"><path class="ink fill-ink" d="M-26 0 Q-24 -9 -14 -8 L18 -8 Q26 -10 30 -16 L28 -2 Q14 4 -20 3 Z"/><path class="ink fill-paper" d="M-4 -9 L-8 -48 Q6 -44 12 -40 L8 -9 Z M14 -10 L18 -36 Q26 -32 28 -28 L22 -10 Z"/><path class="ink thin" d="M-6 -16 L10 -16 M-7 -24 L11 -24 M-7 -32 L11 -32 M-7 -40 L11 -40"/></g>`,
      );
    });
    label('mid', u0, hz + 16, 'Victoria Harbour, Hong Kong — departure port for steamers to San Francisco');
  }

  // San Francisco waterfront & hills (1888–1898)
  {
    const a = U('scott-act') - 0.45;
    const b = U('wong-kim-ark') + 0.75;
    // far hills
    let d = `M${f1(x(a - 0.6, 'far'))} ${hz - 2}`;
    for (let u = a - 0.6; u <= b + 0.6; u += 0.12) {
      d += ` Q${f1(x(u + 0.06, 'far'))} ${f1(hz - 40 - R() * 55)} ${f1(x(u + 0.12, 'far'))} ${f1(hz - 20 - R() * 35)}`;
    }
    d += ` L${f1(x(b + 0.72, 'far'))} ${hz - 2} Z`;
    P.far.push(`<path class="hill" d="${d}"/>`);
    // city on the hills (mid): houses sit on the slope, a few spires
    let city = '';
    let roofs = '';
    const cx0 = x(U('chae-chan-ping') - 0.6, 'mid');
    const cx1 = x(U('wong-kim-ark') + 0.5, 'mid');
    const hillY = (px: number) => {
      const t = (px - cx0) / (cx1 - cx0);
      return hz - 4 - Math.max(0, Math.sin(t * Math.PI * 2.2) * 26 + 24) * Math.min(1, t * 6, (1 - t) * 6);
    };
    let hillD = `M${f1(cx0 - 20)} ${hz}`;
    for (let px = cx0 - 20; px <= cx1 + 20; px += 12) hillD += ` L${f1(px)} ${f1(hillY(Math.min(cx1, Math.max(cx0, px))))}`;
    hillD += ` L${f1(cx1 + 20)} ${hz} Z`;
    for (let px = cx0; px < cx1; px += 13 + R() * 9) {
      const hh = 9 + R() * 11;
      const base = Math.max(hillY(px), hillY(px + 11)) + 1;
      city += `M${f1(px)} ${f1(base)} L${f1(px)} ${f1(base - hh)} L${f1(px + 11)} ${f1(base - hh)} L${f1(px + 11)} ${f1(base)} Z `;
      roofs += `M${f1(px - 1)} ${f1(base - hh)} L${f1(px + 5.5)} ${f1(base - hh - 6)} L${f1(px + 12)} ${f1(base - hh)} `;
      if (R() < 0.05) roofs += `M${f1(px + 5.5)} ${f1(base - hh - 6)} l0 -16 `;
    }
    P.mid.push(`<path class="hill" d="${hillD}"/><path class="ink thin fill-paper" d="${city}"/><path class="ink thin" d="${roofs}"/>`);
    // tall ships at the wharves (mid)
    [U('scott-act') - 0.1, U('chae-chan-ping') + 0.25, U('wong-kim-ark') - 0.3, U('wong-kim-ark') + 0.35].forEach((u) => {
      const sx = x(u, 'mid');
      P.mid.push(
        `<g transform="translate(${f1(sx)} ${hz - 2})"><path class="ink fill-ink" d="M-34 -8 L36 -8 Q32 0 26 2 L-28 2 Z"/><path class="ink thin" d="M-18 -8 L-18 -78 M4 -8 L4 -86 M24 -8 L24 -66 M-30 -60 L-6 -60 M-28 -44 L-8 -44 M-8 -70 L16 -70 M-6 -52 L14 -52 M16 -52 L32 -52 M-18 -78 L36 -8"/></g>`,
      );
    });
    // wharf pilings (near)
    let pil = '';
    for (let u = U('chae-chan-ping') - 0.62; u < U('chae-chan-ping') - 0.18; u += 0.025) {
      const px = x(u, 'near');
      pil += `M${f1(px)} ${hz - 14} L${f1(px)} ${hz + 18} `;
    }
    P.near.push(`<path class="ink" d="${pil}"/><path class="ink fill-paper" d="M${f1(x(U('chae-chan-ping') - 0.64, 'near'))} ${hz - 18} L${f1(x(U('chae-chan-ping') - 0.16, 'near'))} ${hz - 18} L${f1(x(U('chae-chan-ping') - 0.16, 'near'))} ${hz - 12} L${f1(x(U('chae-chan-ping') - 0.64, 'near'))} ${hz - 12} Z"/>`);
    label('mid', U('chae-chan-ping'), hz + 16, 'San Francisco Bay — where Chae Chan Ping was refused permission to land, October 1888');
  }

  // Liner-era coastline & lighthouse (1924)
  {
    const u0 = U('quotas-1924') + 0.35;
    const mx = x(u0, 'mid');
    P.mid.push(
      `<path class="hill" d="M${f1(mx - 260)} ${hz - 1} Q${f1(mx - 120)} ${hz - 26} ${f1(mx - 10)} ${hz - 22} Q${f1(mx + 120)} ${hz - 14} ${f1(mx + 260)} ${hz - 1} Z"/>
       <g transform="translate(${f1(mx - 40)} ${hz - 22})"><path class="ink fill-paper" d="M-6 0 L-4 -44 L4 -44 L6 0 Z"/><path class="ink fill-ink" d="M-6 -44 L6 -44 L6 -52 L-6 -52 Z M-7 -52 L0 -58 L7 -52 Z"/><path class="ink thin" d="M-5 -14 L5 -14 M-4.6 -28 L4.6 -28"/></g>`,
    );
    // distant steamers
    [U('wong-kim-ark') + 1.0, U('quotas-1924') - 0.6, U('pearl-harbor') - 0.9].forEach((u) => {
      const fx = x(u, 'far');
      P.far.push(`<g transform="translate(${f1(fx)} ${hz - 3})"><path class="fill-ink" d="M-14 0 L14 0 L11 -4 L-12 -4 Z M-3 -4 L-3 -10 L1 -10 L1 -4 Z"/><path class="smoke-line" d="M-1 -11 q-8 -4 -18 -3"/></g>`);
    });
  }

  // Pearl Harbor: pier where the voyage ends
  {
    const a = U('pearl-harbor') - 0.2;
    const b = G.haltAt + 0.35;
    let pil = '';
    for (let u = a; u < b; u += 0.03) pil += `M${f1(x(u, 'near'))} ${hz - 10} L${f1(x(u, 'near'))} ${hz + 26} `;
    P.near.push(`<path class="ink" d="${pil}"/><rect class="ink fill-paper" x="${f1(x(a, 'near'))}" y="${hz - 14}" width="${f1(x(b, 'near') - x(a, 'near'))}" height="6"/>`);
    const fx = x(U('pearl-harbor'), 'far');
    P.far.push(`<path class="hill" d="M${f1(fx - 200)} ${hz - 1} Q${f1(fx - 60)} ${hz - 50} ${f1(fx + 40)} ${hz - 38} Q${f1(fx + 140)} ${hz - 30} ${f1(fx + 230)} ${hz - 1} Z"/>`);
  }

  /* ───────────── LAND: forced removal, 1942–1944 ───────────── */
  const la = G.haltAt;
  const lb = G.resumeAt + 0.25;
  const road = hz + (gb - hz) * 0.32;
  const rail = hz + (gb - hz) * 0.74;
  {
    // ground
    P.near.push(`<rect class="ground" x="${f1(x(la - 0.02, 'near'))}" y="${hz}" width="${f1(x(lb, 'near') - x(la - 0.02, 'near'))}" height="${gb - hz}"/>`);
    P.near.push(`<path class="ink hairline" d="M${f1(x(la - 0.02, 'near'))} ${hz} L${f1(x(lb, 'near'))} ${hz}"/>`);
    // road (the separate track the removal buses use)
    P.near.push(`<path class="road" d="M${f1(x(la + 0.08, 'near'))} ${f1(road)} L${f1(x(lb, 'near'))} ${f1(road)}"/>`);
    // railway (from the valley onward)
    const ra = U('exclusion-order') + 0.3;
    let ties = '';
    for (let u = ra; u < lb; u += 0.012) ties += `M${f1(x(u, 'near'))} ${f1(rail - 4)} l-3 8 `;
    P.near.push(`<path class="ink hairline" d="M${f1(x(ra, 'near'))} ${f1(rail - 2)} L${f1(x(lb, 'near'))} ${f1(rail - 2)} M${f1(x(ra, 'near'))} ${f1(rail + 2)} L${f1(x(lb, 'near'))} ${f1(rail + 2)}"/><path class="ink hairline faint" d="${ties}"/>`);
  }

  // The halt line — the visitor's vehicle waits here
  {
    const hx = x(G.haltAt + 0.07, 'near');
    P.near.push(
      `<g class="halt" transform="translate(${f1(hx)} ${hz})">
        <path class="ink" d="M-40 0 L-40 -58 M40 0 L40 -58"/>
        <path class="halt-bar" d="M-46 -50 L46 -50 L46 -40 L-46 -40 Z"/>
        <text class="halt-text" x="0" y="-70" text-anchor="middle">THE JOURNEY HALTS</text>
        <text class="halt-sub" x="0" y="-86" text-anchor="middle">What follows was not migration</text>
      </g>`,
    );
  }

  // City: San Francisco, spring 1942 — walls carrying posted orders
  {
    const a = U('eo-9066') - 0.45;
    const b = U('exclusion-order') + 0.55;
    let blocks = '';
    let wins = '';
    for (let px = x(a, 'mid'); px < x(b, 'mid'); px += 34 + R() * 26) {
      const w = 28 + R() * 30;
      const h = 40 + R() * 90;
      blocks += `M${f1(px)} ${hz} L${f1(px)} ${f1(hz - h)} L${f1(px + w)} ${f1(hz - h)} L${f1(px + w)} ${hz} `;
      for (let wy = hz - h + 8; wy < hz - 10; wy += 11) wins += `M${f1(px + 5)} ${f1(wy)} l${f1(w - 10)} 0 `;
    }
    P.mid.push(`<path class="ink thin fill-paper" d="${blocks}"/><path class="ink hairline faint" d="${wins}"/>`);
    // wall with notices at the April 1942 stop (near)
    const wx = x(U('exclusion-order') - 0.16, 'near');
    P.near.push(
      `<g transform="translate(${f1(wx)} ${hz})"><rect class="ink fill-brick" x="-150" y="-118" width="300" height="118"/>
        ${[-120, -38, 44].map((ox, i) => `<g transform="translate(${ox} -100) rotate(${(i - 1) * 1.2})"><rect class="notice" width="70" height="88"/><path class="ink hairline" d="M8 10 l54 0 M14 18 l42 0 M10 30 l50 0 M18 40 l34 0 M8 52 l54 0 M8 58 l54 0 M8 64 l54 0 M8 70 l40 0"/><path class="ink" d="M12 26 l46 0" stroke-width="3"/></g>`).join('')}
      </g>`,
    );
    label('mid', U('eo-9066') + 0.1, hz + 16, 'San Francisco, spring 1942');
  }

  // Farmland: the valleys where families were taken to trains and buses
  {
    const a = U('exclusion-order') + 0.55;
    const b = U('repeal-1943') - 0.2;
    let hills = `M${f1(x(a - 0.3, 'far'))} ${hz - 1}`;
    for (let u = a - 0.3; u < b + 0.4; u += 0.2) hills += ` Q${f1(x(u + 0.1, 'far'))} ${f1(hz - 20 - R() * 26)} ${f1(x(u + 0.2, 'far'))} ${f1(hz - 8 - R() * 10)}`;
    hills += ` L${f1(x(b + 0.4, 'far'))} ${hz - 1} Z`;
    P.far.push(`<path class="hill" d="${hills}"/>`);
    // barns, silo, water tower
    [a + 0.15, a + 0.6, b - 0.25].forEach((u, i) => {
      const bx = x(u, 'mid');
      P.mid.push(
        i === 1
          ? `<g transform="translate(${f1(bx)} ${hz})"><path class="ink thin" d="M-14 0 L-10 -46 M14 0 L10 -46 M-12 -22 L12 -22 M-11 -34 L11 -34"/><path class="ink fill-paper" d="M-18 -46 L18 -46 L18 -66 L-18 -66 Z M-20 -66 L0 -76 L20 -66"/></g>`
          : `<g transform="translate(${f1(bx)} ${hz})"><path class="ink fill-paper" d="M-30 0 L-30 -26 L0 -44 L30 -26 L30 0 Z"/><path class="ink thin" d="M-10 0 L-10 -18 L10 -18 L10 0 M-10 -18 L10 0 M10 -18 L-10 0"/><path class="ink fill-paper" d="M34 0 L34 -48 Q42 -56 50 -48 L50 0 Z"/></g>`,
      );
    });
    // furrows in the ground band
    let furrows = '';
    for (let u = a; u < b; u += 0.03) furrows += `M${f1(x(u, 'near'))} ${f1(road + 8)} l26 ${f1(rail - road - 16)} `;
    P.near.push(`<path class="ink hairline faint" d="${furrows}"/>`);
    // telephone poles along the road
    let poles = '';
    for (let u = a; u < b + 0.5; u += 0.18) {
      const px = x(u, 'near');
      poles += `M${f1(px)} ${f1(road - 6)} L${f1(px)} ${f1(road - 62)} M${f1(px - 9)} ${f1(road - 56)} L${f1(px + 9)} ${f1(road - 56)} `;
    }
    P.near.push(`<path class="ink thin" d="${poles}"/>`);
    label('mid', a + 0.4, hz + 16, 'California farming communities — Centerville, Woodland');
  }

  // Owens Valley: Manzanar beneath the Sierra Nevada
  {
    const a = U('repeal-1943') - 0.2;
    const b = G.resumeAt + 0.2;
    // jagged Sierra (far)
    let d = `M${f1(x(a - 0.5, 'far'))} ${hz - 1}`;
    let px = x(a - 0.5, 'far');
    while (px < x(b - 0.2, 'far')) {
      px += 14 + R() * 26;
      d += ` L${f1(px)} ${f1(hz - 60 - R() * 70)}`;
      px += 10 + R() * 18;
      d += ` L${f1(px)} ${f1(hz - 40 - R() * 40)}`;
    }
    d += ` L${f1(px)} ${hz - 1} Z`;
    P.far.push(`<path class="sierra" d="${d}"/>`);
    // barracks rows (mid)
    let bar = '';
    for (let u = a + 0.25; u < b - 0.1; u += 0.06) {
      const bx = x(u, 'mid');
      bar += `M${f1(bx)} ${hz - 2} L${f1(bx)} ${hz - 12} L${f1(bx + 22)} ${hz - 12} L${f1(bx + 22)} ${hz - 2} M${f1(bx - 1)} ${hz - 12} L${f1(bx + 11)} ${hz - 17} L${f1(bx + 23)} ${hz - 12} `;
    }
    P.mid.push(`<path class="ink thin fill-paper" d="${bar}"/>`);
    // guard tower (mid)
    const gx = x(a + 0.18, 'mid');
    P.mid.push(`<g transform="translate(${f1(gx)} ${hz - 2})"><path class="ink thin" d="M-10 0 L-6 -50 M10 0 L6 -50 M-8 -16 L8 -30 M8 -16 L-8 -30"/><path class="ink fill-paper" d="M-12 -50 L12 -50 L12 -62 L-12 -62 Z M-15 -62 L0 -72 L15 -62 Z"/></g>`);
    // barbed-wire fence (fore)
    let fence = '';
    let wire = '';
    const fa = x(a + 0.1, 'fore');
    const fb = x(b - 0.05, 'fore');
    const fy = gb + 6;
    for (let fx = fa; fx < fb; fx += 120) fence += `M${f1(fx)} ${fy} L${f1(fx)} ${fy - 74} `;
    [fy - 66, fy - 48, fy - 30].forEach((wy) => {
      wire += `M${f1(fa)} ${wy} L${f1(fb)} ${wy} `;
    });
    let barbs = '';
    for (let bx = fa; bx < fb; bx += 18) [fy - 66, fy - 48, fy - 30].forEach((wy) => (barbs += `M${f1(bx - 3)} ${wy - 3} l6 6 M${f1(bx + 3)} ${wy - 3} l-6 6 `));
    P.fore.push(`<path class="ink fence" d="${fence}"/><path class="ink hairline" d="${wire}"/><path class="ink hairline" d="${barbs}"/>`);
    label('mid', U('repeal-1943') + 0.35, hz + 16, 'Manzanar, Owens Valley, California — a War Relocation Authority camp');
  }

  // Removal buses and trains — on their own track, passing the observer
  {
    const bus = (cls: string) =>
      `<g class="${cls}"><path class="ink fill-grey" d="M0 0 L0 -26 Q0 -32 8 -32 L70 -32 Q82 -30 86 -18 L88 0 Z"/><path class="ink hairline" d="M8 -26 l12 0 l0 10 l-12 0 Z M24 -26 l12 0 l0 10 l-12 0 Z M40 -26 l12 0 l0 10 l-12 0 Z M56 -26 l12 0 l0 10 l-12 0 Z M72 -26 l8 0 l3 10 l-11 0 Z"/><circle class="ink fill-ink" cx="18" cy="1" r="6"/><circle class="ink fill-ink" cx="70" cy="1" r="6"/></g>`;
    const groups: [number, number][] = [
      [U('eo-9066') + 0.15, U('exclusion-order') - 0.3],
      [U('exclusion-order') + 0.4, U('exclusion-order') + 0.9],
      [U('korematsu') - 0.75, U('korematsu') - 0.35],
    ];
    groups.forEach(([ua, ub], gi) => {
      const span = x(ub, 'near') - x(ua, 'near');
      P.near.push(
        `<g transform="translate(${f1(x(ua, 'near'))} ${f1(road)})"><g class="convoy" style="--span:${f1(span)}px; --delay:${gi * -7}s">${bus('bus')}<g transform="translate(-130 0)">${bus('bus')}</g></g></g>`,
      );
    });
    // train through the valley
    const ta = U('exclusion-order') + 0.6;
    const tb = U('repeal-1943') - 0.2;
    const tspan = x(tb, 'near') - x(ta, 'near');
    const coach = (ox: number) =>
      `<g transform="translate(${ox} 0)"><path class="ink fill-grey" d="M0 -2 L0 -30 Q0 -34 6 -34 L88 -34 Q94 -34 94 -30 L94 -2 Z"/><path class="ink hairline" d="${Array.from({ length: 8 }, (_, i) => `M${8 + i * 10} -26 l6 0 l0 8 l-6 0 Z`).join(' ')}"/><circle class="ink fill-ink" cx="14" cy="0" r="4"/><circle class="ink fill-ink" cx="80" cy="0" r="4"/></g>`;
    P.near.push(
      `<g transform="translate(${f1(x(ta, 'near'))} ${f1(rail - 4)})"><g class="convoy train" style="--span:${f1(tspan)}px; --delay:-3s">
        <g transform="translate(400 0)"><path class="ink fill-ink" d="M0 -2 L0 -28 L40 -28 L40 -42 L62 -42 L62 -28 L78 -28 Q90 -24 92 -2 Z"/><path class="ink fill-ink" d="M66 -28 L66 -46 L74 -46 L74 -28 Z"/><circle class="ink fill-paper" cx="22" cy="-2" r="9"/><circle class="ink fill-paper" cx="54" cy="-2" r="9"/><path class="smoke-line" d="M70 -48 q-20 -10 -50 -6"/></g>
        ${coach(300)}${coach(200)}${coach(100)}${coach(0)}
      </g></g>`,
    );
  }

  /* ───────────── AIR: 1944 → 2018 ───────────── */
  {
    // airfield where the journey resumes
    const a = G.resumeAt - 0.08;
    const b = G.resumeAt + 1.0;
    P.near.push(`<rect class="ground" x="${f1(x(lb - 0.02, 'near'))}" y="${hz}" width="${f1(x(b, 'near') - x(lb - 0.02, 'near'))}" height="${gb - hz}"/>`);
    let dash = '';
    for (let u = a; u < b; u += 0.04) dash += `M${f1(x(u, 'near'))} ${hz + 12} l${f1(L.unit * 0.018)} 0 `;
    P.near.push(`<path class="ink hairline" d="M${f1(x(a, 'near'))} ${hz} L${f1(x(b, 'near'))} ${hz}"/><path class="ink" d="${dash}"/>`);
    const hx = x(G.resumeAt + 0.4, 'mid');
    P.mid.push(`<g transform="translate(${f1(hx)} ${hz})"><path class="ink fill-paper" d="M-70 0 Q-70 -48 0 -48 Q70 -48 70 0 Z"/><path class="ink hairline" d="M-50 0 Q-50 -36 0 -36 Q50 -36 50 0 M-30 0 L-30 -20 L30 -20 L30 0"/></g>`);
    const wx = x(G.resumeAt + 0.3, 'near');
    P.near.push(`<g transform="translate(${f1(wx)} ${hz})"><path class="ink" d="M0 0 L0 -60"/><path class="ink fill-accent" d="M0 -60 L30 -56 L30 -50 L0 -48 Z"/></g>`);
    label('mid', G.resumeAt + 0.4, hz + 16, 'The journey resumes — by air');
  }

  // aerial landscape (ground far below) from the airfield to the end
  {
    const a = G.resumeAt + 1.0;
    const b = TRACK_END + 1.5;
    P.near.push(`<rect class="ground aerial" x="${f1(x(a - 0.02, 'near'))}" y="${hz + (gb - hz) * 0.45}" width="${f1(x(b, 'near') - x(a, 'near'))}" height="${f1((gb - hz) * 0.55)}"/>`);
    let parcels = '';
    for (let u = a; u < b; u += 0.05 + R() * 0.06) {
      const px = x(u, 'near');
      parcels += `M${f1(px)} ${f1(hz + (gb - hz) * 0.45)} l${f1(-10 - R() * 30)} ${f1((gb - hz) * 0.55)} `;
    }
    P.near.push(`<path class="ink hairline faint" d="${parcels}"/>`);
    P.far.push(`<path class="ink hairline faint" d="M${f1(x(a - 1, 'far'))} ${hz + 6} L${f1(x(b + 2, 'far'))} ${hz + 6}"/>`);
  }

  // 1965: Liberty Island and the Manhattan skyline
  {
    const u0 = U('ina-1965');
    const fx = x(u0 + 0.2, 'far');
    let sky = '';
    const towers = [
      [-140, 40], [-126, 58], [-110, 46], [-96, 84], [-80, 62], [-64, 120], [-52, 70], [-40, 96], [-26, 54], [-12, 74], [2, 60], [14, 102], [28, 66], [42, 50], [56, 80], [70, 44], [84, 58], [98, 36],
    ];
    towers.forEach(([ox, h]) => (sky += `M${f1(fx + ox)} ${hz} L${f1(fx + ox)} ${f1(hz - h)} L${f1(fx + ox + 12)} ${f1(hz - h)} L${f1(fx + ox + 12)} ${hz} `));
    // Empire State spire & Chrysler crown
    sky += `M${f1(fx - 64 + 6)} ${hz - 120} l0 -26 M${f1(fx + 14 + 3)} ${hz - 102} l3 -10 l3 10 M${f1(fx + 14 + 6)} ${hz - 112} l0 -14`;
    P.far.push(`<path class="skyline" d="${sky}"/>`);
    const mx = x(u0 - 0.05, 'mid');
    P.mid.push(
      `<g transform="translate(${f1(mx)} ${hz})">
        <path class="ink fill-paper" d="M-90 0 Q-60 -10 0 -10 Q60 -10 90 0 Z"/>
        <path class="ink fill-paper" d="M-18 -10 L-14 -34 L14 -34 L18 -10 Z M-10 -34 L-8 -58 L8 -58 L10 -34 Z"/>
        <path class="ink fill-accent-soft" d="M-6 -58 Q-8 -80 -4 -96 L4 -96 Q8 -80 6 -58 Z"/>
        <path class="ink thin" d="M-4 -96 Q0 -104 4 -96 M-2 -100 L-8 -106 M0 -102 L0 -110 M2 -100 L8 -106"/>
        <path class="ink" d="M4 -94 L10 -112 M8 -116 l4 0 l1 4 l-6 0 Z"/>
      </g>`,
    );
    // harbour water lines
    let water = '';
    for (let i = 0; i < 9; i++) {
      const y = hz + 6 + i * ((gb - hz) * 0.45 - 8) / 9;
      water += `M${f1(x(u0 - 0.9, 'near'))} ${f1(y)} L${f1(x(u0 + 0.9, 'near'))} ${f1(y)} `;
    }
    P.near.push(`<path class="ink hairline faint water-lines" d="${water}"/>`);
    label('mid', u0 - 0.05, hz + 16, 'Liberty Island, New York Harbor — where the Act was signed');
  }

  // 2017: a contemporary international airport
  {
    const a = U('eo-13769') - 0.55;
    const b = U('proclamation-9645') + 0.35;
    P.near.push(`<rect class="ground tarmac" x="${f1(x(a, 'near'))}" y="${hz}" width="${f1(x(b, 'near') - x(a, 'near'))}" height="${f1((gb - hz) * 0.45)}"/>`);
    let marks = '';
    for (let u = a; u < b; u += 0.06) marks += `M${f1(x(u, 'near'))} ${hz + 10} l${f1(L.unit * 0.03)} 0 `;
    P.near.push(`<path class="ink hairline" d="M${f1(x(a, 'near'))} ${hz} L${f1(x(b, 'near'))} ${hz}"/><path class="ink" d="${marks}"/>`);
    // terminal (mid)
    const tx0 = x(U('eo-13769') - 0.5, 'mid');
    const tx1 = x(U('proclamation-9645') + 0.25, 'mid');
    let grid = '';
    for (let gx = tx0 + 10; gx < tx1 - 10; gx += 14) grid += `M${f1(gx)} ${hz - 4} L${f1(gx)} ${hz - 34} `;
    P.mid.push(
      `<path class="ink fill-paper" d="M${f1(tx0)} ${hz} L${f1(tx0)} ${hz - 34} Q${f1((tx0 + tx1) / 2)} ${hz - 58} ${f1(tx1)} ${hz - 34} L${f1(tx1)} ${hz} Z"/><path class="ink hairline faint" d="${grid} M${f1(tx0)} ${hz - 20} L${f1(tx1)} ${hz - 20}"/>`,
    );
    const ctx = x(U('eo-13769') + 0.28, 'mid');
    P.mid.push(`<g transform="translate(${f1(ctx)} ${hz})"><path class="ink fill-paper" d="M-5 0 L-4 -92 L4 -92 L5 0 Z"/><path class="ink fill-ink" d="M-14 -92 L14 -92 L10 -106 L-10 -106 Z"/><path class="ink thin" d="M0 -106 L0 -118"/></g>`);
    // contemporary skyline (far)
    const fx = x(U('proclamation-9645'), 'far');
    let sky = '';
    for (let i = 0; i < 16; i++) {
      const ox = -150 + i * 19 + R() * 5;
      const h = 30 + R() * 90;
      sky += `M${f1(fx + ox)} ${hz} L${f1(fx + ox)} ${f1(hz - h)} L${f1(fx + ox + 14)} ${f1(hz - h - (R() < 0.3 ? 10 : 0))} L${f1(fx + ox + 14)} ${hz} `;
    }
    P.far.push(`<path class="skyline" d="${sky}"/>`);
    label('mid', U('eo-13769') - 0.1, hz + 16, 'An international airport, 2017');
  }

  // 2018: the Supreme Court of the United States
  {
    const mx = x(U('trump-v-hawaii') + 0.08, 'mid');
    let cols = '';
    for (let i = 0; i < 8; i++) cols += `M${f1(-56 + i * 16)} -14 L${f1(-56 + i * 16)} -62 `;
    P.mid.push(
      `<g transform="translate(${f1(mx)} ${hz - 2})">
        <path class="ink fill-paper" d="M-80 0 L80 0 L80 -6 L-80 -6 Z M-72 -6 L72 -6 L72 -14 L-72 -14 Z"/>
        <path class="ink thin" d="${cols}"/>
        <path class="ink fill-paper" d="M-66 -62 L66 -62 L66 -70 L-66 -70 Z M-70 -70 L0 -92 L70 -70 Z"/>
      </g>`,
    );
    label('mid', U('trump-v-hawaii') + 0.08, hz + 16, 'Supreme Court of the United States, Washington, D.C.');
  }

  /* ───────────── TIMELINE AXIS, ticks and station meridians (near) ───────────── */
  {
    const ax = L.axisY;
    P.near.push(`<path class="axis" d="M${f1(x(-1.2, 'near'))} ${ax} L${f1(x(TRACK_END + 0.6, 'near'))} ${ax}"/>`);
    let minor = '';
    let major = '';
    let labels = '';
    for (let yr = 1880; yr <= 2018; yr++) {
      const u = uAtYear(yr);
      const px = x(u, 'near');
      if (yr % 10 === 0) {
        major += `M${f1(px)} ${ax - 7} l0 14 `;
        if (!TRACK.some((t) => Math.abs(t.u - u) < 0.2)) labels += `<text class="tick-label" x="${f1(px)}" y="${ax + 22}" text-anchor="middle">${yr}</text>`;
      } else {
        minor += `M${f1(px)} ${ax - 3} l0 6 `;
      }
    }
    P.near.push(`<path class="tick" d="${minor}"/><path class="tick major" d="${major}"/>${labels}`);

    TRACK.forEach((t) => {
      const px = x(t.u, 'near');
      const top = L.compact ? L.horizon - 150 : Math.max(L.H * 0.2, 150);
      const s = t.stop;
      P.near.push(
        `<g class="meridian${s.context ? ' is-context' : ''}" data-stop="${t.index}">
          <path class="meridian-line" d="M${f1(px)} ${f1(top + 26)} L${f1(px)} ${ax - 12}"/>
          <g class="station-glyph cat-${s.category}" transform="translate(${f1(px)} ${ax})">${glyph(s.category, s.context ? 7 : 9.5, !!s.context)}</g>
          <text class="plaque-date" x="${f1(px)}" y="${f1(top + 6)}" text-anchor="middle">${esc(s.dateLabel)}</text>
          <text class="plaque-title" x="${f1(px)}" y="${f1(top + 22)}" text-anchor="middle">${esc(s.short)}${s.context ? ' · context' : ''}</text>
        </g>`,
      );
    });
  }

  /* ───────────── foreground details (sea foam, posts) ───────────── */
  for (let u = -1; u < G.haltAt; u += 0.4 + R() * 0.5) {
    const px = x(u, 'fore');
    P.fore.push(`<path class="ink hairline foam" d="M${f1(px)} ${gb + 2} q12 -6 24 0 q12 6 24 0"/>`);
  }

  return P;
}
