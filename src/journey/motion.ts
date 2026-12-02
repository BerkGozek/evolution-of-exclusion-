/**
 * Motion engine: owns the visitor's track position `s` and turns wheel,
 * drag, keyboard and button input into smooth travel with magnetic snapping
 * to stops. Pure state + rAF loop; rendering subscribes via onFrame.
 */
import { TRACK, TRACK_END, TRACK_START, nearestStop } from './track';

type FrameFn = (s: number, velocity: number, dt: number) => void;
type StopFn = (index: number) => void;

const MAGNET = 0.5; // track units within which an idle visitor snaps to a stop
const ARRIVE_EPS = 0.006;
const DEPART_EPS = 0.06;
const IDLE_MS = 170;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export class Motion {
  s = TRACK_START;
  private target = TRACK_START;
  private prevS = TRACK_START;
  private velocity = 0;
  private lastInput = 0;
  private tween: { from: number; to: number; start: number; dur: number } | null = null;
  private arrived: number | null = null;
  private frameFns: FrameFn[] = [];
  private arriveFns: StopFn[] = [];
  private departFns: StopFn[] = [];
  private raf = 0;
  private lastT = 0;
  private locked = false;

  constructor(
    private unitPx: () => number,
    public reducedMotion: () => boolean,
  ) {}

  onFrame(fn: FrameFn) { this.frameFns.push(fn); }
  onArrive(fn: StopFn) { this.arriveFns.push(fn); }
  onDepart(fn: StopFn) { this.departFns.push(fn); }

  get arrivedIndex() { return this.arrived; }

  /** Freeze input (e.g. while the intro or finale overlay is open). */
  setLocked(v: boolean) { this.locked = v; }
  get isLocked() { return this.locked; }

  start() {
    this.lastT = performance.now();
    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - this.lastT) / 1000);
      this.lastT = t;
      this.step(t, dt);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() { cancelAnimationFrame(this.raf); }

  private clamp(v: number) {
    return Math.min(TRACK_END, Math.max(TRACK_START - 0.12, v));
  }

  /* ───────────── input ───────────── */

  /** Relative nudge in track units (wheel, drag). */
  nudge(du: number) {
    if (this.locked) return;
    this.tween = null;
    this.target = this.clamp(this.target + du);
    this.lastInput = performance.now();
    if (this.reducedMotion()) this.s = this.target;
  }

  /** Nudge in screen pixels (drag) */
  nudgePx(dx: number) {
    this.nudge(dx / this.unitPx());
  }

  /** Release with a fling velocity (units / second). */
  fling(v: number) {
    if (this.locked || this.reducedMotion()) return;
    this.target = this.clamp(this.target + v * 0.28);
    this.lastInput = performance.now();
  }

  /** Smooth eased travel to a stop. */
  travelTo(index: number) {
    const i = Math.max(0, Math.min(TRACK.length - 1, index));
    const to = TRACK[i].u;
    if (this.reducedMotion()) {
      this.tween = null;
      this.s = this.target = to;
      return;
    }
    const dist = Math.abs(to - this.s);
    const dur = Math.min(3.4, 0.85 + dist * 0.42);
    this.tween = { from: this.s, to, start: performance.now(), dur: dur * 1000 };
    this.target = to;
  }

  next() {
    const { index, dist } = nearestStop(this.s);
    const cur = this.tween ? TRACK.findIndex((t) => t.u === this.tween!.to) : index;
    const base = this.tween ? cur : dist < -ARRIVE_EPS ? index - 1 : index;
    this.travelTo(base + 1);
  }

  prev() {
    const { index, dist } = nearestStop(this.s);
    const cur = this.tween ? TRACK.findIndex((t) => t.u === this.tween!.to) : index;
    const base = this.tween ? cur : dist > ARRIVE_EPS ? index + 1 : index;
    this.travelTo(base - 1);
  }

  /** Place at an arbitrary track position without animation. */
  place(v: number) {
    this.tween = null;
    this.s = this.target = v;
  }

  /** Jump without animation (used on load / deep links). */
  jump(index: number) {
    this.tween = null;
    this.s = this.target = TRACK[index].u;
  }

  /* ───────────── loop ───────────── */

  private step(now: number, dt: number) {
    if (this.tween) {
      const t = Math.min(1, (now - this.tween.start) / this.tween.dur);
      this.s = this.tween.from + (this.tween.to - this.tween.from) * easeInOut(t);
      if (t >= 1) {
        this.s = this.tween.to;
        this.tween = null;
      }
    } else {
      // magnetic snap once input goes idle
      if (!this.locked && now - this.lastInput > IDLE_MS) {
        const { index, dist } = nearestStop(this.target);
        if (Math.abs(dist) < MAGNET && Math.abs(dist) > 1e-5) this.target = TRACK[index].u;
      }
      // critically-damped follow
      const k = 1 - Math.exp(-dt * 7.5);
      this.s += (this.target - this.s) * k;
      if (Math.abs(this.target - this.s) < 0.0004) this.s = this.target;
    }

    this.velocity = dt > 0 ? (this.s - this.prevS) / dt : 0;
    this.prevS = this.s;

    // arrival / departure
    const { index, dist } = nearestStop(this.s);
    const settled = Math.abs(dist) < ARRIVE_EPS && Math.abs(this.velocity) < 0.05;
    if (this.arrived === null && settled) {
      this.arrived = index;
      this.arriveFns.forEach((f) => f(index));
    } else if (this.arrived !== null && Math.abs(this.s - TRACK[this.arrived].u) > DEPART_EPS) {
      const was = this.arrived;
      this.arrived = null;
      this.departFns.forEach((f) => f(was));
    }

    this.frameFns.forEach((f) => f(this.s, this.velocity, dt));
  }
}
