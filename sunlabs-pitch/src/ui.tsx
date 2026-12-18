import { useEffect, useState } from "react";
import type { ChangeEvent, ReactNode } from "react";
import { SRC } from "./data/sources";
import type { Source } from "./data/sources";

export const SITE_URL: string = "https://sunlabs-psi.vercel.app";

export function Tag(props: { children: ReactNode; tone?: "sun" | "muted" }): ReactNode {
  const tone: string = props.tone === "sun" ? "text-sun border-sun-dim" : "text-muted border-line";
  return (
    <span className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[11px] ${tone}`}>
      {props.children}
    </span>
  );
}

export function Kicker(props: { index: string; children: ReactNode }): ReactNode {
  return (
    <div className="flex items-center gap-3 font-mono text-xs text-muted">
      <span className="text-sun">{props.index}</span>
      <span className="h-px w-8 bg-line" />
      <span>{props.children}</span>
    </div>
  );
}

export function Title(props: { children: ReactNode; className?: string }): ReactNode {
  return (
    <h2 className={`font-display text-4xl font-semibold leading-[1.05] tracking-tight text-fg md:text-6xl md:[@media(max-height:920px)]:text-5xl ${props.className ?? ""}`}>
      {props.children}
    </h2>
  );
}

export function Panel(props: { children: ReactNode; className?: string; label?: string; purpose?: string }): ReactNode {
  if (props.purpose !== undefined) {
    return (
      <div className={`relative rounded-md border border-line bg-ink-900 ${props.className ?? ""}`}>
        <div className="mb-5 flex flex-col gap-1">
          <h3 className="font-display text-lg font-medium leading-snug text-fg">{props.purpose}</h3>
          {props.label !== undefined && <p className="font-mono text-[11px] text-dim">{props.label}</p>}
        </div>
        {props.children}
      </div>
    );
  }
  return (
    <div className={`relative rounded-md border border-line bg-ink-900 ${props.className ?? ""}`}>
      {props.label !== undefined && (
        <div className="flex items-center justify-between border-b border-line px-3 py-1.5 font-mono text-[11px] text-dim">
          <span>{props.label}</span>
          <span className="flex gap-1">
            <span className="size-1.5 rounded-full bg-line" />
            <span className="size-1.5 rounded-full bg-line" />
            <span className="size-1.5 rounded-full bg-line" />
          </span>
        </div>
      )}
      {props.purpose !== undefined && (
        <div className="border-b border-line px-3 py-1.5 font-mono text-[11px] text-muted">
          <span className="text-sun">purpose → </span>{props.purpose}
        </div>
      )}
      {props.children}
    </div>
  );
}

export function Cite(props: { href: string; children: ReactNode }): ReactNode {
  return (
    <a
      href={props.href}
      target="_blank"
      rel="noreferrer"
      className="font-mono text-[11px] text-dim underline decoration-dotted underline-offset-2 hover:text-sun"
    >
      [{props.children}]
    </a>
  );
}

export function Segmented(props: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}): ReactNode {
  return (
    <div role="radiogroup" className="inline-flex rounded-md border border-line bg-ink-950 p-0.5 font-mono text-xs">
      {props.options.map(function (o: string): ReactNode {
        const active: boolean = o === props.value;
        return (
          <button
            key={o}
            role="radio"
            aria-checked={active}
            onClick={function (): void { props.onChange(o); }}
            className={`flex items-center gap-1.5 rounded px-2.5 py-1 transition-colors ${active ? "bg-ink-700 text-sun ring-1 ring-sun-dim" : "text-muted hover:bg-ink-800 hover:text-fg"}`}
          >
            <span className={`size-1.5 rounded-full transition-colors ${active ? "bg-sun" : "bg-dim"}`} />
            {o}
          </button>
        );
      })}
    </div>
  );
}

export function BarChart(props: {
  data: { option: string; count: number }[];
  total: number;
  highlight?: string;
}): ReactNode {
  const max: number = Math.max(1, ...props.data.map(function (d: { count: number }): number { return d.count; }));
  return (
    <div className="flex flex-col gap-2.5">
      {props.data.map(function (d: { option: string; count: number }, i: number): ReactNode {
        const pct: number = props.total === 0 ? 0 : Math.round((d.count / props.total) * 100);
        const isTop: boolean = d.count === max && d.count > 0;
        return (
          <div key={d.option} className="group grid grid-cols-[9rem_1fr_4.5rem] items-center gap-3 font-mono text-xs">
            <span className={`leading-tight ${isTop ? "text-fg" : "text-muted"}`}>{d.option}</span>
            <div className="h-5 overflow-hidden rounded-sm bg-ink-800">
              <div
                className={`h-full rounded-sm transition-[width] duration-700 ease-out ${isTop ? "bg-sun" : "bg-sage/40"}`}
                style={{ width: `${(d.count / max) * 100}%`, transitionDelay: `${i * 60}ms` }}
              />
            </div>
            <span className={`text-right tabular-nums ${isTop ? "text-sun" : "text-muted"}`}>
              {pct}% <span className="text-dim">({d.count})</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function Typewriter(props: { text: string; speed?: number; className?: string }): ReactNode {
  const [n, setN] = useState<number>(0);
  useEffect(function (): () => void {
    setN(0);
    const id: number = window.setInterval(function (): void {
      setN(function (v: number): number {
        if (v >= props.text.length) {
          window.clearInterval(id);
          return v;
        }
        return v + 1;
      });
    }, props.speed ?? 28);
    return function (): void { window.clearInterval(id); };
  }, [props.text, props.speed]);
  return (
    <span className={props.className}>
      {props.text.slice(0, n)}
      <span className="animate-blink text-sun">▍</span>
    </span>
  );
}

export function useCountUp(target: number, duration: number = 900): number {
  const [v, setV] = useState<number>(0);
  useEffect(function (): () => void {
    let raf: number = 0;
    const start: number = performance.now();
    function tick(now: number): void {
      const t: number = Math.min(1, (now - start) / duration);
      const eased: number = 1 - Math.pow(1 - t, 3);
      setV(Math.round(target * eased));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    }
    raf = requestAnimationFrame(tick);
    return function (): void { cancelAnimationFrame(raf); };
  }, [target, duration]);
  return v;
}

export function Slider(props: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
}): ReactNode {
  const pct: number = props.max === props.min ? 0 : ((props.value - props.min) / (props.max - props.min)) * 100;
  return (
    <label className="flex flex-col gap-2.5 font-mono text-xs">
      <span className="flex items-baseline justify-between">
        <span className="text-muted">{props.label}</span>
        <span className="text-sm font-semibold tabular-nums text-fg">{props.format(props.value)}</span>
      </span>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step ?? 1}
        value={props.value}
        onChange={function (e: ChangeEvent<HTMLInputElement>): void { props.onChange(Number(e.target.value)); }}
        style={{ background: `linear-gradient(to right, var(--color-sun) ${pct}%, var(--color-line) ${pct}%)` }}
        className="h-1 w-full cursor-grab appearance-none rounded-full outline-none active:cursor-grabbing [&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-sun [&::-webkit-slider-thumb]:size-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-sun [&::-webkit-slider-thumb]:transition-shadow hover:[&::-webkit-slider-thumb]:ring-4 hover:[&::-webkit-slider-thumb]:ring-sun/20 focus-visible:[&::-moz-range-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-sun/40 focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-sun/40"
      />
    </label>
  );
}

export function Hint(props: { children: ReactNode; className?: string }): ReactNode {
  return (
    <span className={`flex items-center gap-2 font-mono text-[11px] text-dim ${props.className ?? ""}`}>
      <span className="relative flex size-1.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-sun/60" />
        <span className="relative size-1.5 rounded-full bg-sun" />
      </span>
      {props.children}
    </span>
  );
}

export function money(v: number): string {
  return `$${v.toLocaleString("en-CA")}`;
}

export function Src(props: { id: string }): ReactNode {
  const s: Source | undefined = SRC[props.id];
  if (s === undefined) {
    return null;
  }
  if (s.url === "") {
    return <span className="font-mono text-[11px] text-dim">[{s.key}]</span>;
  }
  return <Cite href={s.url}>{s.key}</Cite>;
}
