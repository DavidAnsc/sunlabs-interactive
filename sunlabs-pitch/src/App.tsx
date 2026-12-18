import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode, TouchEvent } from "react";
import { CompetitionSlide, CustomerSlide, FeasibilitySlide, LineupSlide, ProblemSlide, TitleSlide } from "./slides/intro";
import { AidaSlide, AskSlide, FindingsSlide, FlawsSlide, FourPsSlide, InterviewsSlide, PriceSlide, ResearchPlanSlide, SourcesSlide, VoicesSlide } from "./slides/research";

type SlideDef = {
  title: string;
  section: string;
  notes: string;
  View: () => ReactNode;
};

const slides: SlideDef[] = [
  { title: "SUNLABS", section: "intro", View: TitleSlide, notes: "Hi investors. I'm pitching SUNLABS: solar-powered outdoor products. Everything you'll see is backed by my survey, six interviews and secondary research." },
  { title: "The problem", section: "part 1", View: ProblemSlide, notes: "Many Ontario Parks campsites have no electrical service, and some are generator-free. Drag the slider: by day three the phone is dead. Toggle gas vs Lumon." },
  { title: "Business concept", section: "part 1", View: LineupSlide, notes: "Lumon: portable solar generator. Flora: solar umbrella with the battery in its base. Toggle Deployed / Packed. Corea stays in development." },
  { title: "Launch plan", section: "part 1", View: FeasibilitySlide, notes: "Kickstarter only collects pledges if we hit the goal, so a student can launch without buying stock first. First 100 backers get $249." },
  { title: "Customers", section: "part 2", View: CustomerSlide, notes: "Four segmentation categories, each backed by Statistics Canada, KOA or market reports." },
  { title: "Competitors", section: "part 2", View: CompetitionSlide, notes: "Direct: EcoFlow, from $998. Indirect: Home Depot portable generators. We're cheaper than EcoFlow and cleaner than gas." },
  { title: "Research plan", section: "part 3", View: ResearchPlanSlide, notes: "Four research questions, one per P. Two methods: interviews and surveys, each with 2 pros and 2 cons." },
  { title: "Interviews", section: "part 4", View: InterviewsSlide, notes: "Six interviews. Click a person to read their answers, click a row to focus one question across the conversation." },
  { title: "Survey findings", section: "part 5", View: FindingsSlide, notes: "Click through each question. Filter by age to show that most respondents were under 18." },
  { title: "Voice of customer", section: "part 5", View: VoicesSlide, notes: "The open-ended question. 5 of 9 answers mention reviews, which shapes our promotion plan." },
  { title: "Findings & fixes", section: "part 5", View: FlawsSlide, notes: "Each P: the finding, whether it supports or reveals a flaw, and the concrete fix. Right side: the fixes already applied." },
  { title: "4 Ps", section: "part 5", View: FourPsSlide, notes: "Product, Place and Promotion, each tied back to a finding and a source." },
  { title: "Price", section: "part 5", View: PriceSlide, notes: "$300 regular, $249 for the first 100 backers. Penetration pricing short-term, value-based long-term. Use the profit calculator." },
  { title: "Sample ad", section: "part 5", View: AidaSlide, notes: "Build the ad step by step: Attention, Interest, Desire, Action." },
  { title: "The ask", section: "close", View: AskSlide, notes: "We're asking for $15,000 to test a smaller Lumon, get honest reviews and fund the first run. Thank you." },
  { title: "Sources", section: "appendix", View: SourcesSlide, notes: "Full APA source list, filterable by primary and secondary." },
];

function readHash(): number {
  const n: number = Number(window.location.hash.replace("#/", ""));
  return Number.isFinite(n) && n >= 1 && n <= slides.length ? n - 1 : 0;
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export default function App(): ReactNode {
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState<number>(readHash);
  const [grid, setGrid] = useState<boolean>(false);
  const [notes, setNotes] = useState<boolean>(false);
  const [elapsed, setElapsed] = useState<number>(0);

  const go = useCallback(function (to: number): void {
    setIndex(Math.max(0, Math.min(slides.length - 1, to)));
  }, []);

  useEffect(function (): void {
    window.history.replaceState(null, "", `#/${index + 1}`);
  }, [index]);

  useEffect(function (): () => void {
    function onHash(): void { setIndex(readHash()); }
    window.addEventListener("hashchange", onHash);
    return function (): void { window.removeEventListener("hashchange", onHash); };
  }, []);

  useEffect(function (): () => void {
    const id: number = window.setInterval(function (): void { setElapsed(function (v: number): number { return v + 1; }); }, 1000);
    return function (): void { window.clearInterval(id); };
  }, []);

  useEffect(function (): () => void {
    function onKey(e: KeyboardEvent): void {
      const target: HTMLElement | null = e.target as HTMLElement | null;
      if (target !== null && target.tagName === "INPUT") {
        return;
      }
      const k: string = e.key.toLowerCase();
      if (k === "arrowright" || k === "pagedown" || k === " ") {
        e.preventDefault();
        go(index + 1);
      } else if (k === "arrowleft" || k === "pageup") {
        e.preventDefault();
        go(index - 1);
      } else if (k === "home") {
        go(0);
      } else if (k === "end") {
        go(slides.length - 1);
      } else if (k === "g" || (k === "escape" && grid)) {
        setGrid(function (v: boolean): boolean { return k === "escape" ? false : !v; });
      } else if (k === "n") {
        setNotes(function (v: boolean): boolean { return !v; });
      } else if (k === "f") {
        if (document.fullscreenElement === null) {
          void document.documentElement.requestFullscreen();
        } else {
          void document.exitFullscreen();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return function (): void { window.removeEventListener("keydown", onKey); };
  }, [index, grid, go]);

  const s: SlideDef = slides[index];
  const View: () => ReactNode = s.View;
  const progress: number = ((index + 1) / slides.length) * 100;
  const clock: string = `${pad(Math.floor(elapsed / 60))}:${pad(elapsed % 60)}`;

  return (
    <div
      className="relative flex h-dvh flex-col overflow-hidden bg-ink-950 font-display text-fg selection:bg-sun/30"
      onTouchStart={function (e: TouchEvent<HTMLDivElement>): void { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={function (e: TouchEvent<HTMLDivElement>): void {
        if (touchX.current === null) {
          return;
        }
        const dx: number = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 60) {
          go(index + (dx < 0 ? 1 : -1));
        }
        touchX.current = null;
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(#1e272155_1px,transparent_1px),linear-gradient(90deg,#1e272155_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,#c8cb6b0d,transparent_60%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-sun/[0.025] to-transparent" />

      <header className="relative z-10 flex items-center justify-between border-b border-line px-6 py-3 font-mono text-xs">
        <button onClick={function (): void { go(0); }} className="flex items-center gap-2 text-fg">
          <svg viewBox="0 0 40 28" className="h-4 w-6 text-sun" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M2 24h36M12 24a8 8 0 0 1 16 0M20 4v5M8 10l3 3M32 10l-3 3" />
          </svg>
          <span className="font-display font-semibold tracking-[0.2em]">SUNLABS</span>
          <span className="text-dim">/ pitch</span>
        </button>
        <div className="hidden items-center gap-2 text-muted md:flex">
          <span className="text-dim">{s.section}</span>
          <span className="text-dim">›</span>
          <span className="text-fg">{s.title.toLowerCase()}</span>
        </div>
        <div className="flex items-center gap-4 text-muted">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 animate-pulse rounded-full bg-sun" />
            <span className="tabular-nums">{clock}</span>
          </span>
          <button onClick={function (): void { setNotes(!notes); }} className={notes ? "text-sun" : "hover:text-fg"}>notes</button>
          <button onClick={function (): void { setGrid(true); }} className="hover:text-fg">grid</button>
          <span className="tabular-nums text-fg">{pad(index + 1)}<span className="text-dim">/{pad(slides.length)}</span></span>
        </div>
      </header>

      <div className="relative z-10 flex min-h-0 flex-1">
        <nav className="hidden w-12 flex-col items-center justify-center gap-1.5 border-r border-line lg:flex">
          {slides.map(function (x: SlideDef, i: number): ReactNode {
            const on: boolean = i === index;
            return (
              <button key={x.title} onClick={function (): void { go(i); }} className="group relative flex h-4 w-full items-center justify-center">
                <span className={`h-px transition-all ${on ? "w-6 bg-sun" : i < index ? "w-3 bg-muted" : "w-3 bg-dim group-hover:w-5 group-hover:bg-fg"}`} />
                <span className="pointer-events-none absolute left-11 z-20 whitespace-nowrap rounded border border-line bg-ink-800 px-2 py-1 font-mono text-[11px] text-fg opacity-0 transition-opacity group-hover:opacity-100">
                  {pad(i + 1)} {x.title}
                </span>
              </button>
            );
          })}
        </nav>

        <main className="relative min-h-0 flex-1 overflow-y-auto">
          <div
            key={index}
            className="animate-rise mx-auto grid min-h-full max-w-7xl px-6 py-8 md:px-12 md:py-10"
          >
            <View />
          </div>
        </main>
      </div>

      {notes && (
        <div className="animate-rise relative z-10 border-t border-line bg-ink-900/95 px-6 py-3 font-mono text-xs leading-relaxed text-muted backdrop-blur">
          <span className="text-sun">speaker notes › </span>{s.notes}
        </div>
      )}

      <footer className="relative z-10 flex items-center gap-4 border-t border-line px-6 py-2.5 font-mono text-xs">
        <button
          onClick={function (): void { go(index - 1); }}
          disabled={index === 0}
          className="rounded border border-line px-2.5 py-1 text-muted transition-colors hover:border-dim hover:text-fg disabled:opacity-30"
        >
          ← prev
        </button>
        <div className="relative h-px flex-1 bg-line">
          <div className="absolute inset-y-0 left-0 bg-sun transition-all duration-500" style={{ width: `${progress}%` }} />
          <div className="absolute -top-[3px] size-[7px] rounded-full bg-sun transition-all duration-500" style={{ left: `calc(${progress}% - 3px)` }} />
        </div>
        <span className="hidden text-dim sm:inline">{index < slides.length - 1 ? `next: ${slides[index + 1].title.toLowerCase()}` : "end of deck"}</span>
        <button
          onClick={function (): void { go(index + 1); }}
          disabled={index === slides.length - 1}
          className="rounded border border-sun-dim px-2.5 py-1 text-sun transition-colors hover:bg-sun hover:text-ink-950 disabled:opacity-30"
        >
          next →
        </button>
      </footer>

      {grid && (
        <div className="absolute inset-0 z-30 overflow-y-auto bg-ink-950/95 p-8 backdrop-blur" onClick={function (): void { setGrid(false); }}>
          <div className="mx-auto flex max-w-6xl flex-col gap-6">
            <div className="flex items-center justify-between font-mono text-xs text-muted">
              <span>index · {slides.length} slides</span>
              <span>esc to close</span>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
              {slides.map(function (x: SlideDef, i: number): ReactNode {
                const on: boolean = i === index;
                return (
                  <button
                    key={x.title}
                    onClick={function (e: MouseEvent<HTMLButtonElement>): void { e.stopPropagation(); go(i); setGrid(false); }}
                    style={{ animationDelay: `${i * 25}ms` }}
                    className={`animate-rise flex aspect-video flex-col justify-between rounded-md border p-3 text-left transition-colors ${on ? "border-sun bg-ink-800" : "border-line bg-ink-900 hover:border-dim"}`}
                  >
                    <span className="flex justify-between font-mono text-[11px]">
                      <span className={on ? "text-sun" : "text-dim"}>{pad(i + 1)}</span>
                      <span className="text-dim">{x.section}</span>
                    </span>
                    <span className="font-display text-lg leading-tight text-fg">{x.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
