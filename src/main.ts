import '@fontsource/im-fell-english/400.css';
import '@fontsource/im-fell-english/400-italic.css';
import '@fontsource/oswald/400.css';
import '@fontsource/oswald/600.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/600.css';
import '@fontsource/inter-tight/400.css';
import '@fontsource/inter-tight/600.css';
import '@fontsource-variable/source-serif-4/index.css';
import '@fontsource-variable/source-serif-4/wght-italic.css';
import './styles/base.css';
import './styles/scene.css';
import './styles/ui.css';

import { ERAS } from './data/eras';
import { IMAGES } from './data/sources';
import { CATEGORY_LABEL, glyphSvg } from './journey/glyphs';
import { computeLayout, type Layout } from './journey/layout';
import { Motion } from './journey/motion';
import { createOcean } from './journey/ocean';
import { applyPalette } from './journey/palette';
import { FACTORS, buildScenery, type LayerId } from './journey/scenery';
import { buildThreads } from './journey/threads';
import { SEGMENTS, TRACK, TRACK_END, TRACK_START, byId, dominantEra, vehicleAt, yearAt } from './journey/track';
import { VEHICLE_SVG, createVehicle } from './journey/vehicles';
import { renderCited } from './ui/cited';
import { renderFinale } from './ui/finale';
import { renderPanel } from './ui/panel';

const $ = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector(sel) as T;
const root = document.documentElement;

/* ───────────── preferences ───────────── */

const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
const stored = localStorage.getItem('ej-motion');
let reduced = stored ? stored === 'reduced' : mq.matches;
const isReduced = () => reduced;
let lensesOn = true;
let threadsAll = false;
let lastInputKeyboard = false;

function setReduced(v: boolean) {
  reduced = v;
  root.classList.toggle('reduced', v);
  const b = $('#btn-motion');
  b.setAttribute('aria-pressed', String(v));
  b.querySelector('span')!.textContent = v ? 'Motion: reduced' : 'Motion: full';
}

/* ───────────── DOM ───────────── */

const world = $('#world');
const layerEls: Partial<Record<LayerId | 'threads', SVGSVGElement>> = {};
const canvas = $('#ocean') as unknown as HTMLCanvasElement;
const ocean = createOcean(canvas);
const vehicleMount = $('#vehicle');
const vehicle = createVehicle(vehicleMount, isReduced);
const panel = $('#panel');
const panelBody = $('#panel-body');
const live = $('#live');
const yearEl = $('#hud-year');
const eraEl = $('#hud-era');
const spanEl = $('#hud-span');
const progEl = $('#hud-progress');
const vehEl = $('#hud-vehicle');
const minimap = $('#minimap');

let L: Layout = computeLayout();
const motion = new Motion(() => L.unit, isReduced);

/* ───────────── build world ───────────── */

const SVGNS = 'http://www.w3.org/2000/svg';
const ORDER: (LayerId | 'threads')[] = ['far', 'mid', 'threads', 'near', 'fore'];

function buildWorld() {
  L = computeLayout();
  root.classList.toggle('compact', L.compact);
  root.style.setProperty('--horizon', `${L.horizon}px`);
  root.style.setProperty('--vehicle-w', `${L.vehicleW}px`);
  const parts = buildScenery(L);
  // the visitor's liner, left waiting at the halt line
  const sc = L.vehicleW / 320;
  const px = L.pad + (SEGMENTS.haltAt - 0.005) * L.unit - L.vehicleW / 2;
  parts.near.push(
    `<g class="parked" transform="translate(${px.toFixed(1)} ${(L.horizon - 128 * sc).toFixed(1)}) scale(${sc.toFixed(4)})"><g class="vehicle v-liner">${VEHICLE_SVG.liner}</g></g>`,
  );

  ORDER.forEach((id) => {
    let svg = layerEls[id];
    if (!svg) {
      svg = document.createElementNS(SVGNS, 'svg') as SVGSVGElement;
      svg.setAttribute('class', `layer layer-${id}`);
      svg.setAttribute('aria-hidden', 'true');
      if (id === 'fore') world.appendChild(svg);
      else world.insertBefore(svg, id === 'near' || id === 'threads' ? vehicleMount : canvas);
      layerEls[id] = svg;
    }
    const f = id === 'threads' ? 1 : FACTORS[id];
    const width = L.pad * 2 + (TRACK_END + 2) * L.unit * f;
    svg.setAttribute('width', String(Math.ceil(width)));
    svg.setAttribute('height', String(L.H));
    svg.innerHTML = id === 'threads' ? buildThreads(L) : parts[id].join('');
  });
  ocean.resize(L);
  vehicleMount.style.width = `${L.vehicleW}px`;
  litStop(motion.arrivedIndex);
  frame(motion.s, 0, 0);
}

/* ───────────── minimap ───────────── */

function buildMinimap() {
  const list = $('#minimap-list');
  const span = TRACK_END - TRACK_START;
  list.innerHTML = TRACK.map((t) => {
    const pct = ((t.u - TRACK_START) / span) * 100;
    const s = t.stop;
    return `<li style="left:${pct.toFixed(2)}%"><button class="mm-stop cat-${s.category}${s.context ? ' is-context' : ''}" data-goto="${t.index}"
      aria-label="${s.dateLabel}: ${s.title}${s.context ? ' (context, not in the essay)' : ''}. ${CATEGORY_LABEL[s.category]}.">
      ${glyphSvg(s.category, s.context ? 14 : 18, s.context)}<span class="mm-label"><b>${s.category === 'synthesis' ? '★' : s.year}</b> ${s.short}</span></button></li>`;
  }).join('');
  // era bands under the minimap
  const bands = $('#minimap-eras');
  const eras: [string, number, number][] = [
    ['gilded', TRACK_START, (byId('wong-kim-ark').u + byId('quotas-1924').u) / 2],
    ['quota', (byId('wong-kim-ark').u + byId('quotas-1924').u) / 2, SEGMENTS.haltAt],
    ['wartime', SEGMENTS.haltAt, SEGMENTS.resumeAt],
    ['coldwar', SEGMENTS.resumeAt, (byId('ina-1965').u + byId('eo-13769').u) / 2],
    ['contemporary', (byId('ina-1965').u + byId('eo-13769').u) / 2, TRACK_END],
  ];
  bands.innerHTML = eras
    .map(([e, a, b]) => `<span class="era-band era-${e}" style="left:${(((a - TRACK_START) / span) * 100).toFixed(2)}%;width:${(((b - a) / span) * 100).toFixed(2)}%" title="${ERAS[e as keyof typeof ERAS].name}"></span>`)
    .join('');
}

/* ───────────── per-frame render ───────────── */

let lastYear = -1;
let lastVehicle = '';
let time = 0;

function planeAltitude(s: number) {
  const cruise = Math.min(L.H * 0.17, L.horizon - 190);
  const ground = [SEGMENTS.resumeAt, byId('eo-13769').u];
  const d = Math.min(...ground.map((g) => Math.abs(s - g)));
  const t = Math.min(1, d / 0.9);
  const e = t * t * (3 - 2 * t);
  return Math.max(0, cruise * e);
}

function frame(s: number, velocity: number, dt: number) {
  time += dt;
  // layers
  ORDER.forEach((id) => {
    const f = id === 'threads' ? 1 : FACTORS[id];
    const el = layerEls[id];
    if (el) el.style.transform = `translate3d(${(L.anchorX - L.pad - s * L.unit * f).toFixed(2)}px,0,0)`;
  });

  const { ink } = applyPalette(s, root);

  // vehicle
  const vid = vehicleAt(s);
  if (vid !== lastVehicle) {
    lastVehicle = vid;
    vehicle.set(vid);
    vehEl.textContent = vehicle.svg.getAttribute('aria-label') ?? '';
    root.classList.toggle('is-halted', vid === 'halted');
    root.classList.toggle('past-halt', s >= SEGMENTS.haltAt);
  }
  root.classList.toggle('past-halt', s >= SEGMENTS.haltAt);
  const sc = L.vehicleW / 320;
  let top: number;
  let rot = 0;
  const isShip = vid === 'steamship' || vid === 'liner';
  if (isShip) {
    const bob = reduced ? 0 : Math.sin(time * 1.7) * 2.2;
    rot = reduced ? 0 : Math.sin(time * 1.1) * 0.7 - Math.max(-2, Math.min(2, velocity * 0.6));
    top = L.horizon - 128 * sc + bob;
  } else if (vid === 'halted') {
    top = L.horizon - 126 * sc;
  } else {
    const alt = planeAltitude(s);
    const ahead = planeAltitude(s + 0.02 * Math.sign(velocity || 1));
    rot = reduced ? 0 : Math.max(-9, Math.min(9, (alt - ahead) * 0.9 * Math.min(1, Math.abs(velocity) * 2)));
    top = L.horizon - 122 * sc - alt + (reduced ? 0 : Math.sin(time * 1.3) * 1.2 * Math.min(1, alt / 40));
  }
  vehicleMount.style.transform = `translate3d(${(L.anchorX - L.vehicleW / 2).toFixed(1)}px, ${top.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;

  // ocean
  ocean.draw(s, time, ink, velocity, isShip, reduced);

  // HUD
  const y = Math.floor(yearAt(s) + 1e-6);
  if (y !== lastYear) {
    lastYear = y;
    yearEl.textContent = String(y);
    const era = ERAS[dominantEra(s)];
    eraEl.textContent = era.name;
    spanEl.textContent = era.span;
  }
  const p = (s - TRACK_START) / (TRACK_END - TRACK_START);
  progEl.style.setProperty('--p', String(Math.max(0, Math.min(1, p))));
  minimap.style.setProperty('--p', String(Math.max(0, Math.min(1, p))));
}

/* ───────────── arrival / departure ───────────── */

function litStop(index: number | null) {
  document.querySelectorAll('.meridian.is-lit, .mm-stop.is-current').forEach((el) => el.classList.remove('is-lit', 'is-current'));
  document.querySelectorAll('.thread').forEach((el) => el.classList.remove('is-lit'));
  if (index === null) return;
  document.querySelector(`.meridian[data-stop="${index}"]`)?.classList.add('is-lit');
  document.querySelector(`.mm-stop[data-goto="${index}"]`)?.classList.add('is-current');
  const id = TRACK[index].stop.id;
  document.querySelectorAll(`.thread[data-from="${id}"], .thread[data-to="${id}"]`).forEach((el) => el.classList.add('is-lit'));
}

function openPanel(index: number) {
  const stop = TRACK[index].stop;
  panelBody.innerHTML = renderPanel(stop, lensesOn);
  panelBody.scrollTop = 0;
  panel.classList.add('is-open');
  panel.removeAttribute('inert');
  root.classList.add('panel-open');
  if (lastInputKeyboard) ($('#placard-title') as HTMLElement | null)?.focus({ preventScroll: true });
}

function closePanel() {
  panel.classList.remove('is-open');
  panel.setAttribute('inert', '');
  root.classList.remove('panel-open');
}

motion.onArrive((index) => {
  const stop = TRACK[index].stop;
  root.classList.add('at-stop');
  litStop(index);
  live.textContent = `Arrived: ${stop.dateLabel}. ${stop.title}.${stop.context ? ' Context stop, not discussed in the essay.' : ''}`;
  history.replaceState(null, '', `#${stop.id}`);
  if (stop.category === 'synthesis') {
    closePanel();
    openDialog('#finale');
  } else openPanel(index);
});

motion.onDepart(() => {
  root.classList.remove('at-stop');
  litStop(null);
  closePanel();
});

/* ───────────── dialogs ───────────── */

function openDialog(sel: string) {
  const d = $(sel) as HTMLDialogElement;
  if (d.open) return;
  motion.setLocked(true);
  d.showModal();
  ((d.querySelector('[autofocus]') ?? d.querySelector('[tabindex="-1"], h2')) as HTMLElement | null)?.focus({ preventScroll: true });
}

document.querySelectorAll('dialog').forEach((d) =>
  d.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) motion.setLocked(false);
  }),
);

/* ───────────── input ───────────── */

const stage = $('#stage');

stage.addEventListener(
  'wheel',
  (e) => {
    if (motion.isLocked) return;
    e.preventDefault();
    lastInputKeyboard = false;
    const k = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? L.H : 1;
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    motion.nudge((d * k) / (L.unit * 0.6));
  },
  { passive: false },
);

let drag: { x: number; t: number; v: number; id: number } | null = null;
stage.addEventListener('pointerdown', (e) => {
  if (motion.isLocked || (e.target as HTMLElement).closest('button, a')) return;
  drag = { x: e.clientX, t: performance.now(), v: 0, id: e.pointerId };
  try {
    stage.setPointerCapture(e.pointerId);
  } catch {
    /* synthetic or already-released pointer */
  }
  root.classList.add('dragging');
  lastInputKeyboard = false;
});
stage.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x;
  const now = performance.now();
  const dtt = Math.max(1, now - drag.t);
  drag.v = 0.8 * drag.v + 0.2 * (-dx / L.unit / (dtt / 1000));
  drag.x = e.clientX;
  drag.t = now;
  motion.nudgePx(-dx);
});
const endDrag = (e: PointerEvent) => {
  if (!drag || e.pointerId !== drag.id) return;
  if (performance.now() - drag.t < 90) motion.fling(drag.v);
  drag = null;
  root.classList.remove('dragging');
};
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);

window.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return; // dialogs handle their own keys (Esc closes)
  const inPanel = (e.target as HTMLElement).closest?.('#panel');
  const tag = (e.target as HTMLElement).tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const go = (fn: () => void) => {
    e.preventDefault();
    lastInputKeyboard = true;
    fn();
  };
  switch (e.key) {
    case 'ArrowRight':
      return go(() => motion.next());
    case 'ArrowLeft':
      return go(() => motion.prev());
    case 'ArrowDown':
    case 'PageDown':
      if (!inPanel) go(() => motion.next());
      return;
    case 'ArrowUp':
    case 'PageUp':
      if (!inPanel) go(() => motion.prev());
      return;
    case 'Home':
      if (!inPanel) go(() => motion.travelTo(0));
      return;
    case 'End':
      if (!inPanel) go(() => motion.travelTo(TRACK.length - 1));
      return;
    case 'Enter':
      if (!inPanel && motion.arrivedIndex !== null && !(e.target as HTMLElement).closest('button, a')) {
        go(() => {
          openPanel(motion.arrivedIndex!);
          ($('#placard-title') as HTMLElement | null)?.focus();
        });
      }
      return;
    case 'Escape':
      if (panel.classList.contains('is-open')) go(() => {
        closePanel();
        $('#btn-next').focus();
      });
      return;
    case 't':
    case 'T':
      return go(toggleThreads);
  }
});

function toggleThreads() {
  threadsAll = !threadsAll;
  root.classList.toggle('threads-all', threadsAll);
  $('#btn-threads').setAttribute('aria-pressed', String(threadsAll));
}

document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const goto = t.closest<HTMLElement>('[data-goto]');
  if (goto) {
    const i = Number(goto.dataset.goto);
    const d = goto.closest('dialog') as HTMLDialogElement | null;
    if (d) d.close();
    lastInputKeyboard = e.detail === 0;
    motion.travelTo(i);
    return;
  }
  const zoom = t.closest<HTMLElement>('[data-zoom]');
  if (zoom) {
    const im = IMAGES[zoom.dataset.zoom!];
    $('#lightbox-body').innerHTML = `<img src="${im.file}" alt="${im.alt}"/><p class="cap">${im.caption}</p><p class="credit">${im.credit}. ${im.license}.</p>`;
    openDialog('#lightbox');
    return;
  }
  const act = t.closest<HTMLElement>('[data-action]')?.dataset.action;
  if (!act) return;
  switch (act) {
    case 'next':
      motion.next();
      break;
    case 'prev':
      motion.prev();
      break;
    case 'threads':
      (t.closest('dialog') as HTMLDialogElement | null)?.close();
      toggleThreads();
      break;
    case 'lenses':
      lensesOn = !lensesOn;
      $('#btn-lenses').setAttribute('aria-pressed', String(lensesOn));
      document.querySelectorAll('.lenses').forEach((el) => el.classList.toggle('is-collapsed', !lensesOn));
      break;
    case 'motion':
      setReduced(!reduced);
      localStorage.setItem('ej-motion', reduced ? 'reduced' : 'full');
      break;
    case 'cited':
      (t.closest('dialog') as HTMLDialogElement | null)?.close();
      openDialog('#cited');
      break;
    case 'close-panel':
      closePanel();
      break;
    case 'open-panel':
      if (motion.arrivedIndex !== null) {
        if (TRACK[motion.arrivedIndex].stop.category === 'synthesis') openDialog('#finale');
        else openPanel(motion.arrivedIndex);
      }
      break;
    case 'close-dialog':
      (t.closest('dialog') as HTMLDialogElement).close();
      break;
    case 'close-finale':
      ($('#finale') as HTMLDialogElement).close();
      motion.travelTo(byId('trump-v-hawaii').index);
      break;
    case 'begin':
      ($('#intro') as HTMLDialogElement).close();
      break;
  }
});

// dismiss light-dismiss dialogs on backdrop click
document.querySelectorAll<HTMLDialogElement>('dialog.light').forEach((d) =>
  d.addEventListener('click', (e) => {
    if (e.target === d) d.close();
  }),
);

/* ───────────── boot ───────────── */

$('#finale-body').innerHTML = renderFinale();
$('#intro-ship').innerHTML = `<svg viewBox="0 0 320 160" aria-hidden="true"><g class="vehicle v-steamship">${VEHICLE_SVG.steamship}</g><path class="ink hairline" d="M0 128 L320 128 M20 136 L300 136 M60 144 L260 144" opacity=".5"/></svg>`;
$('#cited-body').innerHTML = renderCited();
buildMinimap();
setReduced(reduced);
mq.addEventListener('change', (e) => {
  if (!localStorage.getItem('ej-motion')) setReduced(e.matches);
});
buildWorld();
motion.onFrame(frame);

let rt = 0;
window.addEventListener('resize', () => {
  clearTimeout(rt);
  rt = window.setTimeout(buildWorld, 150);
});

window.addEventListener('hashchange', () => {
  const t = TRACK.find((tt) => tt.stop.id === location.hash.slice(1));
  if (t && motion.arrivedIndex !== t.index) {
    document.querySelectorAll<HTMLDialogElement>('dialog[open]').forEach((d) => d.close());
    motion.travelTo(t.index);
  }
});

const hash = location.hash.slice(1);
const deep = TRACK.find((t) => t.stop.id === hash);
if (deep) {
  motion.jump(deep.index);
  motion.start();
} else {
  motion.place(TRACK_START - 0.12); // start just before 1882; Begin travels in
  motion.start();
  const intro = $('#intro') as HTMLDialogElement;
  intro.addEventListener('close', () => {
    if (motion.s < TRACK_START) motion.travelTo(0);
  });
  openDialog('#intro');
}
