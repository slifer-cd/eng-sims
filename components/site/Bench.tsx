import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/*
 * The site's oscilloscope look: an always-dark scope screen with a graticule, phosphor glow and
 * scanlines, built by re-pointing the shared theme tokens under `.scope` (see globals.css). Shared
 * by the home page and the status pages (404, errors, loading). Phosphor green is the accent,
 * each tool has a channel colour (--ch1 … --ch3), and red is for errors.
 */

/** A flat sheet on the screen. */
export const PANEL = "rounded-md border border-line bg-panel";

const BUTTON =
  "scope-button inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
/** Main action, in the accent (a tool card's channel colour). */
export const BUTTON_PRIMARY = `${BUTTON} bg-accent text-canvas hover:brightness-110`;
/** Retrying after an error. */
export const BUTTON_RED = `${BUTTON} bg-red-400 text-canvas [--glow:var(--color-red-400)] hover:brightness-110`;
/** Everything else. */
export const BUTTON_OUTLINE = `${BUTTON} border border-line bg-panel text-foreground hover:border-accent/60 hover:text-accent`;

/**
 * The scope screen behind a page: graticule lines every 60px with dots every 12px, a phosphor
 * bloom at the top, scanlines and darker edges. The graticule fades out towards the bottom so it
 * frames the top of the page without crowding the text further down. Without `grid` it is the
 * bare screen (the home page draws its own axes with the Lissajous figure).
 */
export function Graticule({ grid = true }: { grid?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-canvas">
      {grid && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              "linear-gradient(var(--grid) 1px, transparent 1px)",
              "linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
              "radial-gradient(circle, var(--grid) 1px, transparent 1.5px)",
            ].join(","),
            backgroundSize: "60px 60px, 60px 60px, 12px 12px",
            backgroundPosition: "-1px -1px, -1px -1px, -7px -7px",
            maskImage: "linear-gradient(to bottom, black, black 40rem, rgb(0 0 0 / 0.25))",
          }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 45% at 50% 0%, color-mix(in oklab, var(--accent) 9%, transparent), transparent 70%)" }}
      />
      <div className="scope-scanlines absolute inset-0" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 40%, transparent 55%, rgb(0 0 0 / 0.55))" }} />
    </div>
  );
}

/** The mark is one period of a square wave: a clock pulse, common to the tools. */
export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5 font-mono text-sm font-semibold tracking-[0.16em] whitespace-nowrap uppercase">
      <span className="grid size-7 place-items-center rounded-sm border border-accent/50 bg-accent/10 text-accent">
        <svg viewBox="0 0 16 16" className="scope-trace size-4" aria-hidden>
          <path d="M1.5 11.5h3v-7h4v7h4v-7h2" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinejoin="round" />
        </svg>
      </span>
      Eng Sims
    </Link>
  );
}

/** A full-page message on the graph paper: 404s, errors and the like. */
export function StatusPage(props: {
  icon: LucideIcon;
  /** Small label above the title, e.g. "404". */
  code: string;
  title: string;
  children: ReactNode;
  /** Buttons under the message. */
  actions: ReactNode;
  /** Red for errors, blue otherwise. */
  tone?: "blue" | "red";
}) {
  const Icon = props.icon;
  const red = props.tone === "red";
  const tone = red ? "text-red-400" : "text-accent";
  return (
    <div className="scope relative isolate flex min-h-dvh flex-1 flex-col overflow-hidden">
      <Graticule />
      <header className="mx-auto w-full max-w-6xl px-4 pt-5 sm:px-6">
        <Logo />
      </header>
      <main className="grid flex-1 place-items-center px-4 py-12">
        <div className={`${PANEL} w-full max-w-lg p-8 sm:p-10`}>
          <div className="flex items-center gap-3">
            <span
              className={`grid size-10 place-items-center rounded-sm border ${
                red ? "border-red-400/40 bg-red-400/10" : "border-accent/40 bg-accent/10"
              } ${tone}`}
            >
              <Icon size={20} aria-hidden />
            </span>
            <p className={`scope-glow font-mono text-xs font-semibold tracking-[0.18em] uppercase ${tone}`}>{props.code}</p>
          </div>
          <h1 className="mt-5 font-mono text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{props.title}</h1>
          <div className="mt-3 text-pretty text-muted">{props.children}</div>
          <div className="mt-8 flex flex-wrap gap-3">{props.actions}</div>
        </div>
      </main>
    </div>
  );
}
