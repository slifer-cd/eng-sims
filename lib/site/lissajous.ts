/*
 * The Lissajous figure behind the home page: a scope in XY mode, x = sin(a·t + δ) and
 * y = sin(b·t). It holds each frequency ratio a:b for a while, then glides to the next, and the
 * phase δ keeps turning, so the figure seems to rotate in depth. Pure maths; the drawing is
 * in components/home/Lissajous.tsx.
 */

/** The ratios a:b in the order the figure shows them; it loops back to the first. */
export const RATIOS: readonly (readonly [number, number])[] = [
  [2, 3],
  [3, 4],
  [1, 2],
  [3, 5],
  [1, 3],
  [4, 5],
];

/** Seconds each ratio is held, then seconds spent gliding to the next one. */
export const HOLD = 8;
export const MORPH = 3;

/** How fast the phase δ turns, in radians per second. */
export const PHASE_SPEED = 0.35;

/** The ratio at a time in seconds: an exact pair while holding, a smooth blend while gliding. */
export function ratioAt(seconds: number): { a: number; b: number } {
  const cycle = HOLD + MORPH;
  const total = cycle * RATIOS.length;
  const t = ((seconds % total) + total) % total;
  const i = Math.floor(t / cycle);
  const [a0, b0] = RATIOS[i];
  const [a1, b1] = RATIOS[(i + 1) % RATIOS.length];
  const into = t - i * cycle - HOLD;
  if (into <= 0) return { a: a0, b: b0 };
  const p = into / MORPH;
  const ease = p * p * (3 - 2 * p);
  return { a: a0 + (a1 - a0) * ease, b: b0 + (b1 - b0) * ease };
}

/**
 * `samples` points of the figure over one turn of t (0 … 2π), as x0, y0, x1, y1, … in −1 … 1.
 * With whole-number a and b the curve closes; mid-glide it is left a little open.
 */
export function lissajousPoints(a: number, b: number, phase: number, samples: number): Float64Array {
  const out = new Float64Array(2 * (samples + 1));
  for (let k = 0; k <= samples; k++) {
    const t = (2 * Math.PI * k) / samples;
    out[2 * k] = Math.sin(a * t + phase);
    out[2 * k + 1] = Math.sin(b * t);
  }
  return out;
}

/**
 * Where the figure sits on a w × h screen: centre and half-size, in CSS pixels. On wide screens
 * it stands to the right, overlapping only the end of the headline and clear of the nav; on
 * narrow ones it is centred behind the headline (and drawn dimmer, see Lissajous.tsx).
 */
export function figureBox(w: number, h: number): { cx: number; cy: number; r: number } {
  if (w >= 1024) return { cx: w / 2 + Math.min(w * 0.21, 300), cy: Math.min(h * 0.4, 280), r: Math.min(195, h * 0.3) };
  return { cx: w / 2, cy: Math.min(h * 0.32, 230), r: Math.min(w * 0.36, 170) };
}
