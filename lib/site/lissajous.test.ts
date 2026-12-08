import { describe, expect, it } from "vitest";
import { HOLD, MORPH, RATIOS, figureBox, lissajousPoints, ratioAt } from "./lissajous";

describe("ratioAt", () => {
  it("holds each ratio exactly, in order, and loops", () => {
    RATIOS.forEach(([a, b], i) => {
      expect(ratioAt(i * (HOLD + MORPH) + HOLD / 2)).toEqual({ a, b });
    });
    expect(ratioAt(RATIOS.length * (HOLD + MORPH))).toEqual({ a: RATIOS[0][0], b: RATIOS[0][1] });
  });

  it("glides without jumps between one ratio and the next", () => {
    let last = ratioAt(0);
    for (let s = 0.05; s < RATIOS.length * (HOLD + MORPH); s += 0.05) {
      const now = ratioAt(s);
      expect(Math.abs(now.a - last.a)).toBeLessThan(0.1);
      expect(Math.abs(now.b - last.b)).toBeLessThan(0.1);
      last = now;
    }
  });
});

describe("lissajousPoints", () => {
  it("stays inside the unit square and closes for whole-number ratios", () => {
    const p = lissajousPoints(3, 4, 0.7, 400);
    expect(p.length).toBe(802);
    for (const v of p) expect(Math.abs(v)).toBeLessThanOrEqual(1);
    expect(p[0]).toBeCloseTo(p[800]);
    expect(p[1]).toBeCloseTo(p[801]);
  });
});

describe("figureBox", () => {
  it("fits the figure on the screen", () => {
    for (const [w, h] of [[360, 700], [768, 736], [1440, 736], [2560, 736]]) {
      const { cx, cy, r } = figureBox(w, h);
      expect(cx - r).toBeGreaterThanOrEqual(0);
      expect(cx + r).toBeLessThanOrEqual(w);
      expect(cy - r).toBeGreaterThanOrEqual(0);
      expect(cy + r).toBeLessThanOrEqual(h);
    }
  });
});
