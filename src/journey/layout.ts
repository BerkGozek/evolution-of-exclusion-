/** Viewport-derived layout shared by scene, canvas and vehicle. */
export interface Layout {
  W: number;
  H: number;
  unit: number; // px per track unit on the near layer
  anchorX: number; // screen x where the vehicle sits
  horizon: number; // y of water / ground surface
  groundBottom: number;
  axisY: number; // timeline axis
  bandTop: number; // threads band
  bandH: number;
  vehicleW: number;
  pad: number; // left padding inside layers so negative positions render
  compact: boolean;
}

export function computeLayout(): Layout {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const compact = W < 760;
  const unit = compact ? Math.max(380, W * 0.92) : Math.min(1250, Math.max(720, W * 0.74));
  const anchorX = compact ? W * 0.5 : W * 0.3;
  const horizon = Math.round(H * (compact ? 0.5 : 0.56));
  const groundBottom = Math.round(horizon + H * (compact ? 0.1 : 0.11));
  const axisY = groundBottom + 26;
  const bandTop = axisY + 48;
  const bandH = Math.max(36, Math.min(120, H - bandTop - (compact ? 92 : 84)));
  const vehicleW = compact ? Math.min(250, W * 0.62) : Math.min(360, Math.max(240, W * 0.24));
  return { W, H, unit, anchorX, horizon, groundBottom, axisY, bandTop, bandH, vehicleW, pad: W, compact };
}
