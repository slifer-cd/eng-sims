import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { BitsPreview } from "@/components/home/BitsPreview";
import { FourierPreview } from "@/components/home/FourierPreview";
import { Lissajous } from "@/components/home/Lissajous";
import { LogicPreview } from "@/components/home/LogicPreview";
import { BUTTON_PRIMARY, Graticule, Logo, PANEL } from "@/components/site/Bench";

export const metadata: Metadata = {
  title: "Eng Sims · Simulators for engineers",
  description:
    "A digital logic simulator, a signals & systems calculator and bits & logic tools that show their work. Free, in your browser, no account.",
};

/** The tools as scope channels, in the order of the cards; each takes its channel's colour. */
const CHANNELS = [
  { channel: 1, href: "/dls", nav: "Logic", short: "Logic" },
  { channel: 2, href: "/calc", nav: "Bits & Logic", short: "Bits" },
  { channel: 3, href: "/sss", nav: "Signals", short: "Signals" },
] as const;

type Channel = (typeof CHANNELS)[number]["channel"];

export default function Home() {
  return (
    <div className="scope relative isolate flex min-h-full flex-1 flex-col overflow-hidden">
      <Graticule grid={false} />
      <Lissajous />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 pt-5 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="flex gap-0.5 sm:gap-1">
          {CHANNELS.map((c) => (
            <ChannelLink key={c.href} {...c} />
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
        <section className="max-w-4xl pt-16 pb-12 sm:pt-24 sm:pb-16">
          <p className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-muted uppercase">
            <span className="size-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" aria-hidden />
            Run · 3 channels · no account
          </p>
          <h1 className="scope-glow mt-5 font-mono text-2xl leading-[1.1] font-semibold tracking-tight text-accent uppercase sm:text-5xl lg:text-6xl">
            Engineering simulators
            <br />
            <span className="scope-cursor">that show their work</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted">
            Wire up digital logic and watch every signal, or type a signal and get the exact transform, step by step. Free,
            in your browser, no account.
          </p>
        </section>

        <section aria-label="Tools" className="mb-16 grid gap-4 lg:grid-cols-2">
          <ToolPanel
            channel={1}
            name="Digital logic simulator"
            route="/dls"
            blurb="Build circuits from gates, run them live, and save designs as blocks to use inside bigger ones."
            facts={["0, 1, Z and X signals", "Buses up to 32 bits", "LEDs, digits and screens"]}
            action="Open the logic simulator"
            preview={<LogicPreview />}
          />
          <ToolPanel
            channel={2}
            name="Bits & Logic"
            route="/calc"
            blurb="Number bases, two's complement and floating point bits, truth tables and K-maps, each with the working."
            facts={["Bases and IEEE-754", "Truth tables", "K-maps and Quine–McCluskey"]}
            action="Open bits & logic"
            preview={<BitsPreview />}
          />
          <ToolPanel
            channel={3}
            wide
            name="Signals & systems"
            route="/sss"
            blurb="Type a signal and get exact formulas with worked steps, from Fourier series to convolution."
            facts={["Fourier, Laplace and z-transforms", "LTI systems", "Discrete time"]}
            action="Open signals & systems"
            preview={<FourierPreview />}
          />
        </section>
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto w-full max-w-6xl px-4 py-6 font-mono text-xs tracking-[0.08em] text-muted uppercase sm:px-6">
          Runs in your browser. Your designs and inputs stay on this device.
        </p>
      </footer>
    </div>
  );
}

/** Points the accent (and a high logic level) at a channel's colour, for everything inside. */
function channelColours(channel: Channel): CSSProperties {
  return { "--accent": `var(--ch${channel})`, "--sig-1": `var(--ch${channel})` } as CSSProperties;
}

function ChannelLink({ channel, href, nav, short }: { channel: Channel; href: string; nav: string; short: string }) {
  return (
    <Link
      href={href}
      style={channelColours(channel)}
      className="flex items-center gap-2 rounded-sm px-2 py-1.5 font-mono text-xs tracking-[0.04em] whitespace-nowrap text-muted uppercase sm:px-2.5 sm:tracking-[0.1em] transition-colors hover:bg-hover hover:text-accent"
    >
      <span className="size-2 rounded-full bg-accent shadow-[0_0_6px_var(--accent)]" aria-hidden />
      <span className="hidden text-[10px] opacity-70 md:inline">CH{channel}</span>
      <span className="sm:hidden">{short}</span>
      <span className="hidden sm:inline">{nav}</span>
    </Link>
  );
}

function ToolPanel(props: {
  channel: Channel;
  /** Spans both columns on wide screens, with the preview beside the text. */
  wide?: boolean;
  name: string;
  route: string;
  blurb: string;
  facts: string[];
  action: string;
  preview: ReactNode;
}) {
  const wide = props.wide ? "lg:col-span-2 lg:grid lg:grid-cols-2" : "";
  return (
    <article style={channelColours(props.channel)} className={`${PANEL} flex min-w-0 flex-col border-accent/25 ${wide}`}>
      <header className={`flex items-center gap-3 border-b border-line px-5 py-3 ${props.wide ? "lg:col-span-2" : ""}`}>
        <span className="rounded-sm bg-accent px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.1em] text-canvas">
          CH{props.channel}
        </span>
        <h2 className="font-mono text-sm font-semibold tracking-[0.08em] uppercase">
          <Link href={props.route} className="hover:text-accent">
            {props.name}
          </Link>
        </h2>
        <code className="ml-auto font-mono text-xs text-muted">{props.route}</code>
      </header>
      <div
        className={`border-b border-line bg-plot-surface px-5 py-6 shadow-[inset_0_0_40px_rgb(0_0_0/0.6)] ${
          props.wide ? "lg:border-r lg:border-b-0" : ""
        }`}
        style={{
          backgroundImage:
            "linear-gradient(var(--plot-grid) 1px, transparent 1px), linear-gradient(90deg, var(--plot-grid) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          backgroundPosition: "center",
        }}
      >
        {props.preview}
      </div>
      <div className="flex flex-1 flex-col px-5 py-5">
        <p className="text-pretty">{props.blurb}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {props.facts.map((fact) => (
            <li key={fact} className="rounded-sm border border-line px-2 py-0.5 font-mono text-[11px] tracking-[0.04em] text-muted uppercase">
              <span className="text-accent">▸ </span>
              {fact}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <Link href={props.route} className={BUTTON_PRIMARY}>
            {props.action}
          </Link>
        </div>
      </div>
    </article>
  );
}
