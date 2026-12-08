"use client";

import { useEffect, useRef } from "react";
import { PHASE_SPEED, figureBox, lissajousPoints, ratioAt } from "@/lib/site/lissajous";

/** Points per frame: plenty for the densest ratio (4:5). */
const SAMPLES = 720;
/** How much of the last frame fades each frame: lower keeps a longer afterglow. */
const FADE = 0.1;
/** Divisions along each centre axis, as on a scope's graticule. */
const DIVISIONS = 8;

/**
 * The home page's background: a scope in XY mode drawing a slowly turning Lissajous figure
 * that glides between frequency ratios (maths in lib/site/lissajous.ts). Each frame fades the
 * last one a little instead of clearing it, which leaves a phosphor afterglow. Colours come
 * from the `.scope` tokens. Under `prefers-reduced-motion` it draws one still figure.
 */
export function Lissajous() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const style = getComputedStyle(canvas);
    const beam = style.getPropertyValue("--accent").trim() || "#4dff9a";
    const grid = style.getPropertyValue("--grid").trim() || "#183524";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    const draw = (seconds: number, fade: boolean) => {
      if (fade) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = `rgb(0 0 0 / ${FADE})`;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
      } else {
        ctx.clearRect(0, 0, w, h);
      }
      const { cx, cy, r } = figureBox(w, h);

      // Centre axes with division ticks, a little wider than the figure.
      const reach = r * 1.15;
      const tick = reach / (DIVISIONS / 2);
      ctx.strokeStyle = grid;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - reach, cy);
      ctx.lineTo(cx + reach, cy);
      ctx.moveTo(cx, cy - reach);
      ctx.lineTo(cx, cy + reach);
      for (let i = -DIVISIONS / 2; i <= DIVISIONS / 2; i++) {
        ctx.moveTo(cx + i * tick, cy - 4);
        ctx.lineTo(cx + i * tick, cy + 4);
        ctx.moveTo(cx - 4, cy + i * tick);
        ctx.lineTo(cx + 4, cy + i * tick);
      }
      ctx.stroke();

      const { a, b } = ratioAt(seconds);
      const p = lissajousPoints(a, b, PHASE_SPEED * seconds, SAMPLES);
      ctx.beginPath();
      ctx.moveTo(cx + p[0] * r, cy - p[1] * r);
      for (let k = 2; k < p.length; k += 2) ctx.lineTo(cx + p[k] * r, cy - p[k + 1] * r);
      ctx.strokeStyle = beam;
      ctx.lineJoin = "round";
      // A wide faint stroke for the glow, then the beam itself.
      ctx.globalAlpha = 0.06;
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    let start = performance.now();
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(4, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    if (reduced) return () => observer.disconnect();

    let frame = requestAnimationFrame(function loop(now) {
      draw((now - start) / 1000, true);
      frame = requestAnimationFrame(loop);
    });
    // Back from a hidden tab, carry on from where it was rather than jumping ahead.
    let hiddenAt = 0;
    const onVisibility = () => {
      if (document.hidden) hiddenAt = performance.now();
      else if (hiddenAt) start += performance.now() - hiddenAt;
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      // Dimmer on narrow screens, where the figure sits behind the text.
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem] w-full opacity-45 lg:opacity-100"
      style={{ maskImage: "linear-gradient(to bottom, black, black 60%, transparent)" }}
    />
  );
}
