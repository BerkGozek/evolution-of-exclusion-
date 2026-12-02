/**
 * Hand-drawn SVG vehicles (side elevation, facing right / forward in time).
 * All share a 320×160 viewBox. Ships sit on a waterline at y=128;
 * aircraft are drawn around a centreline at y=84 and given altitude by the
 * scene. Strokes use `currentColor` (the era's ink) so the vehicles re-ink
 * themselves as the palette shifts.
 *
 * The 'steamship' is modelled on photographs of the SS Belgic (one funnel,
 * four masts with yards) that carried Chae Chan Ping in 1888.
 */
import gsap from 'gsap';
import type { VehicleId } from '../data/types';

export const VEHICLE_LABEL: Record<VehicleId, string> = {
  steamship: 'Trans-Pacific steamship, 1880s',
  liner: 'Ocean liner, early twentieth century',
  halted: 'Journey halted',
  propliner: 'Four-engine propeller airliner, 1940s–50s',
  jet: 'Jet airliner, 1960s',
  widebody: 'Wide-body twin-engine jet, 2010s',
};

const steamship = `
<g class="v-body">
  <!-- smoke -->
  <g class="smoke">
    <circle class="puff p1" cx="104" cy="44" r="7"/>
    <circle class="puff p2" cx="96" cy="34" r="9"/>
    <circle class="puff p3" cx="84" cy="24" r="11"/>
  </g>
  <!-- rigging -->
  <path class="ink thin" d="M56 128 L56 30 M140 96 L140 14 M216 96 L216 20 M262 96 L262 40
     M56 34 L18 104 M56 34 L140 18 M140 18 L216 24 M216 24 L262 44 L300 98 M140 18 L104 92 M216 24 L250 92"/>
  <path class="ink" d="M120 30 L160 30 M118 44 L162 44 M122 58 L158 58 M198 34 L234 34 M196 48 L236 48 M200 62 L232 62 M46 46 L66 46"/>
  <!-- funnel -->
  <path class="fill-ink ink" d="M92 96 L92 56 L106 56 L106 96 Z"/>
  <path class="fill-paper ink" d="M92 64 L106 64 L106 70 L92 70 Z"/>
  <!-- deckhouses -->
  <path class="fill-paper ink" d="M70 96 L70 86 L182 86 L182 96 M196 96 L196 88 L232 88 L232 96"/>
  <!-- hull -->
  <path class="fill-ink ink" d="M14 98 Q12 112 24 124 L40 128 L292 128 Q302 112 308 94 L304 94 Q300 96 296 96 L22 96 Q14 96 14 98 Z"/>
  <path class="paper-line" d="M22 104 L300 104"/>
  <path class="ink thin" d="M296 96 L318 84"/>
</g>`;

const liner = `
<g class="v-body">
  <g class="smoke">
    <circle class="puff p1" cx="132" cy="18" r="8"/>
    <circle class="puff p2" cx="122" cy="8" r="10"/>
    <circle class="puff p3" cx="186" cy="16" r="8"/>
  </g>
  <path class="ink thin" d="M34 92 L40 18 M268 92 L274 22 M40 22 L134 28 M274 26 L190 28"/>
  <!-- funnels (raked) -->
  <path class="fill-paper ink" d="M120 72 L126 28 L146 28 L142 72 Z"/>
  <path class="fill-ink ink" d="M125 34 L146 34 L146 28 L126 28 Z"/>
  <path class="fill-paper ink" d="M174 72 L180 28 L200 28 L196 72 Z"/>
  <path class="fill-ink ink" d="M179 34 L200 34 L200 28 L180 28 Z"/>
  <!-- superstructure -->
  <path class="fill-paper ink" d="M70 92 L70 72 L248 72 L248 92 M90 72 L90 60 L226 60 L226 72"/>
  <path class="ink thin" d="M78 82 L240 82"/>
  <g class="ink windows">
    ${Array.from({ length: 14 }, (_, i) => `<path d="M${96 + i * 9} 66 l4 0"/>`).join('')}
  </g>
  <g class="fill-ink lifeboats">
    ${[98, 118, 156, 204].map((x) => `<rect x="${x}" y="68" width="12" height="4" rx="2"/>`).join('')}
  </g>
  <!-- hull -->
  <path class="fill-ink ink" d="M8 92 Q10 116 28 128 L298 128 Q308 108 314 88 L8 92 Z"/>
  <path class="paper-line" d="M20 100 L306 98"/>
  <g class="portholes">
    ${Array.from({ length: 22 }, (_, i) => `<circle cx="${34 + i * 12}" cy="${108}" r="1.6"/>`).join('')}
  </g>
</g>`;

const propliner = `
<g class="v-body">
  <!-- triple tail -->
  <path class="fill-paper ink" d="M30 80 L18 44 L32 44 L58 78"/>
  <path class="fill-paper ink" d="M22 74 L12 58 L22 58 L36 76"/>
  <path class="fill-paper ink" d="M20 84 L46 86 L44 92 L22 90 Z"/>
  <!-- fuselage: gentle 'dolphin' curve -->
  <path class="fill-paper ink" d="M24 82 Q60 70 140 70 Q240 68 286 78 Q304 84 298 92 Q280 98 160 98 Q60 98 24 90 Z"/>
  <g class="ink windows">
    ${Array.from({ length: 12 }, (_, i) => `<path d="M${118 + i * 12} 79 l5 0"/>`).join('')}
  </g>
  <path class="ink thin" d="M272 80 Q284 80 290 86"/>
  <!-- wing + nacelles -->
  <path class="fill-ink ink" d="M120 92 L214 92 L206 100 L128 100 Z"/>
  <path class="fill-paper ink" d="M150 90 L182 90 Q190 92 182 96 L150 96 Z"/>
  <path class="fill-paper ink" d="M196 90 L222 90 Q228 92 222 96 L196 96 Z"/>
  <g class="props">
    <ellipse class="prop" cx="185" cy="93" rx="2.5" ry="14"/>
    <ellipse class="prop" cx="225" cy="93" rx="2.5" ry="14"/>
  </g>
  <g class="gear ink thin"><path d="M168 98 L168 116 M250 96 L254 116"/><circle cx="168" cy="119" r="4"/><circle cx="254" cy="119" r="3"/></g>
</g>`;

const jet = `
<g class="v-body">
  <path class="fill-paper ink" d="M26 78 L8 36 L28 36 L64 76"/>
  <path class="fill-paper ink" d="M18 84 L48 86 L46 90 L20 90 Z"/>
  <path class="fill-paper ink" d="M18 78 Q40 72 120 72 L270 72 Q300 74 306 84 Q300 94 270 96 L60 96 Q30 94 18 84 Z"/>
  <path class="ink thin" d="M60 84 L280 84" />
  <g class="ink windows">
    ${Array.from({ length: 18 }, (_, i) => `<path d="M${84 + i * 10} 79 l4 0"/>`).join('')}
  </g>
  <path class="ink thin" d="M284 76 Q296 77 300 82"/>
  <!-- swept wing -->
  <path class="fill-ink ink" d="M118 92 L196 92 L150 104 L120 100 Z"/>
  <path class="fill-paper ink" d="M150 100 L180 100 Q186 104 180 108 L150 108 Z"/>
  <path class="ink thin" d="M164 96 L170 100"/>
  <g class="gear ink thin"><path d="M150 96 L150 116 M262 96 L262 116"/><circle cx="150" cy="119" r="4"/><circle cx="262" cy="119" r="3"/></g>
</g>`;

const widebody = `
<g class="v-body">
  <path class="fill-paper ink" d="M30 74 L10 26 L34 26 L76 72"/>
  <path class="fill-paper ink" d="M14 82 L50 84 L48 90 L16 90 Z"/>
  <path class="fill-paper ink" d="M14 80 Q40 66 120 66 L262 66 Q302 68 312 84 Q304 100 262 102 L70 102 Q34 100 14 86 Z"/>
  <path class="ink thin" d="M70 86 L288 86"/>
  <g class="ink windows">
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${74 + i * 9} 76 l4 0"/>`).join('')}
  </g>
  <path class="ink thin" d="M290 72 Q304 74 308 80"/>
  <path class="fill-ink ink" d="M112 96 L206 96 L160 110 L116 106 Z"/>
  <path class="ink" d="M206 96 L212 86"/>
  <path class="fill-paper ink" d="M142 104 Q140 96 152 96 L184 96 Q192 104 184 114 L152 114 Q142 114 142 104 Z"/>
  <path class="ink thin" d="M150 98 L150 112"/>
  <g class="gear ink thin"><path d="M150 102 L150 118 M266 100 L266 118"/><circle cx="146" cy="121" r="4"/><circle cx="154" cy="121" r="4"/><circle cx="266" cy="121" r="3"/></g>
</g>`;

const halted = `
<g class="v-body observer" aria-hidden="true">
  <circle class="ink thin" cx="160" cy="112" r="14"/>
  <circle class="fill-ink" cx="160" cy="112" r="3.5"/>
  <path class="ink thin" d="M160 92 L160 98 M160 126 L160 132 M140 112 L146 112 M174 112 L180 112"/>
</g>`;

export const VEHICLE_SVG: Record<VehicleId, string> = {
  steamship,
  liner,
  propliner,
  jet,
  widebody,
  halted,
};

/** Builds the vehicle mount and returns a controller for morph transitions. */
export function createVehicle(mount: HTMLElement, reduced: () => boolean) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 320 160');
  svg.setAttribute('class', 'vehicle-svg');
  svg.setAttribute('role', 'img');
  mount.appendChild(svg);

  let current: VehicleId | null = null;
  let currentG: SVGGElement | null = null;

  const build = (id: VehicleId) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', `vehicle v-${id}`);
    g.innerHTML = VEHICLE_SVG[id];
    svg.appendChild(g);
    return g;
  };

  const strokes = (g: SVGGElement) =>
    Array.from(g.querySelectorAll<SVGGeometryElement>('.ink path, path.ink, .ink circle, circle.ink, path.paper-line'));

  function set(id: VehicleId) {
    if (id === current) return;
    const prevG = currentG;
    current = id;
    svg.setAttribute('aria-label', VEHICLE_LABEL[id]);
    const g = build(id);
    currentG = g;

    if (reduced() || !prevG) {
      prevG?.remove();
      return;
    }

    // Ink transformation: old vehicle un-draws and dissolves while the new
    // one is drawn line-by-line, then its fills wash in.
    const out = strokes(prevG);
    out.forEach((p) => {
      const len = p.getTotalLength?.() ?? 200;
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = '0';
    });
    const inn = strokes(g);
    inn.forEach((p) => {
      const len = p.getTotalLength?.() ?? 200;
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });
    const fills = g.querySelectorAll('.fill-ink, .fill-paper, .portholes, .props, .smoke');

    gsap.killTweensOf([prevG, g]);
    const tl = gsap.timeline({
      onComplete: () => {
        prevG.remove();
        inn.forEach((p) => {
          p.style.strokeDasharray = '';
          p.style.strokeDashoffset = '';
        });
      },
    });
    tl.to(prevG.querySelectorAll('.fill-ink, .fill-paper, .portholes, .props, .smoke'), { fillOpacity: 0, duration: 0.3 }, 0)
      .to(out, { strokeDashoffset: (_i: number, el: SVGGeometryElement) => -(el.getTotalLength?.() ?? 200), duration: 0.55, ease: 'power2.in', stagger: 0.004 }, 0)
      .to(prevG, { opacity: 0, filter: 'blur(1.5px)', duration: 0.45 }, 0.25)
      .set(fills, { fillOpacity: 0 }, 0)
      .fromTo(g, { opacity: 1, scale: 0.96, transformOrigin: '50% 80%' }, { scale: 1, duration: 1.2, ease: 'power3.out' }, 0.2)
      .to(inn, { strokeDashoffset: 0, duration: 0.95, ease: 'power2.out', stagger: 0.006 }, 0.25)
      .to(fills, { fillOpacity: 1, duration: 0.5, stagger: 0.02, onComplete: () => fills.forEach((f) => ((f as SVGElement).style.fillOpacity = '')) }, 0.9);
  }

  return { set, get current() { return current; }, svg };
}
