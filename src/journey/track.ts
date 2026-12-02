/**
 * Track model: maps the list of stops onto a continuous 1-D "track" measured
 * in abstract units (u). Spacing grows logarithmically with the number of
 * years between stops, so long gaps feel long without becoming tedious.
 *
 * Everything else (scenery, vehicle, year counter) is a pure function of the
 * visitor's current track position `s`.
 */
import { STOPS } from '../data/stops';
import type { EraId, Stop, VehicleId } from '../data/types';

export const decimalYear = (s: Stop) => s.year + ((s.month ?? 6) - 0.5) / 12;

const gapUnits = (years: number) => 0.95 + 0.34 * Math.log2(1 + Math.max(0, years));

export interface TrackStop {
  stop: Stop;
  index: number;
  u: number;
  y: number; // decimal year
}

export const TRACK: TrackStop[] = (() => {
  const out: TrackStop[] = [];
  let u = 0;
  STOPS.forEach((stop, index) => {
    const y = decimalYear(stop);
    if (index > 0) {
      const prev = out[index - 1];
      // the conclusion sits a fixed distance past the last decision
      u += stop.category === 'synthesis' ? 1.5 : gapUnits(y - prev.y);
    }
    out.push({ stop, index, u, y });
  });
  return out;
})();

export const TRACK_START = TRACK[0].u;
export const TRACK_END = TRACK[TRACK.length - 1].u;

export const byId = (id: string) => TRACK.find((t) => t.stop.id === id)!;

/** Decimal year at track position s (piecewise linear between stops). */
export function yearAt(s: number): number {
  if (s <= TRACK_START) return TRACK[0].y;
  for (let i = 1; i < TRACK.length; i++) {
    const a = TRACK[i - 1];
    const b = TRACK[i];
    if (s <= b.u) {
      const t = (s - a.u) / (b.u - a.u);
      return a.y + (b.y - a.y) * t;
    }
  }
  return TRACK[TRACK.length - 1].y;
}

/** Inverse of yearAt — track position for a decimal year (used for axis ticks). */
export function uAtYear(y: number): number {
  if (y <= TRACK[0].y) return TRACK_START;
  for (let i = 1; i < TRACK.length; i++) {
    const a = TRACK[i - 1];
    const b = TRACK[i];
    if (y <= b.y && b.y > a.y) return a.u + ((y - a.y) / (b.y - a.y)) * (b.u - a.u);
  }
  return TRACK_END;
}

/** Index of the nearest stop and the signed distance to it. */
export function nearestStop(s: number): { index: number; dist: number } {
  let best = 0;
  let bestD = Infinity;
  TRACK.forEach((t, i) => {
    const d = Math.abs(t.u - s);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  });
  return { index: best, dist: s - TRACK[best].u };
}

/* ───────────── Journey segments: era, medium & vehicle ───────────── */

export type Medium = 'sea' | 'land' | 'air';

const u = (id: string) => byId(id).u;

/** Boundaries (track units) where the visitor's vehicle changes. */
export const SEGMENTS = (() => {
  const steamToLiner = (u('wong-kim-ark') + u('quotas-1924')) / 2;
  const haltAt = u('pearl-harbor') + 0.42; // the halt line
  const resumeAt = u('korematsu') + 0.45; // journey resumes by air
  const propToJet = u('ina-1965') - 0.75;
  const jetToWide = (u('ina-1965') + u('eo-13769')) / 2;
  return { steamToLiner, haltAt, resumeAt, propToJet, jetToWide };
})();

export function vehicleAt(s: number): VehicleId {
  const g = SEGMENTS;
  if (s < g.steamToLiner) return 'steamship';
  if (s < g.haltAt) return 'liner';
  if (s < g.resumeAt) return 'halted';
  if (s < g.propToJet) return 'propliner';
  if (s < g.jetToWide) return 'jet';
  return 'widebody';
}

export function mediumAt(s: number): Medium {
  const g = SEGMENTS;
  if (s < g.haltAt) return 'sea';
  if (s < g.resumeAt) return 'land';
  return 'air';
}

/** Era boundaries for palette interpolation: [u, era] anchors. */
export const ERA_ANCHORS: { u: number; era: EraId }[] = [
  { u: u('exclusion-act'), era: 'gilded' },
  { u: u('wong-kim-ark') + 0.4, era: 'gilded' },
  { u: u('quotas-1924'), era: 'quota' },
  { u: u('quotas-1924') + 0.9, era: 'quota' },
  { u: u('pearl-harbor'), era: 'wartime' },
  { u: u('korematsu') + 0.2, era: 'wartime' },
  { u: u('korematsu') + 1.4, era: 'coldwar' },
  { u: u('ina-1965') + 0.4, era: 'coldwar' },
  { u: u('eo-13769') - 0.5, era: 'contemporary' },
  { u: TRACK_END, era: 'contemporary' },
];

/** Returns two eras and a 0..1 mix at s. */
export function eraMix(s: number): { a: EraId; b: EraId; t: number } {
  const A = ERA_ANCHORS;
  if (s <= A[0].u) return { a: A[0].era, b: A[0].era, t: 0 };
  for (let i = 1; i < A.length; i++) {
    if (s <= A[i].u) {
      const t = (s - A[i - 1].u) / Math.max(1e-6, A[i].u - A[i - 1].u);
      return { a: A[i - 1].era, b: A[i].era, t: Math.min(1, Math.max(0, t)) };
    }
  }
  const last = A[A.length - 1].era;
  return { a: last, b: last, t: 0 };
}

export const dominantEra = (s: number): EraId => {
  const m = eraMix(s);
  return m.t < 0.5 ? m.a : m.b;
};
