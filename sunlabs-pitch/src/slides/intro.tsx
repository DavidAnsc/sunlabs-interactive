import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Panel, SITE_URL, Segmented, Slider, Src, Tag, Title, Typewriter, money } from "../ui";

const bootLines: string[] = [
  "> mount /sunlabs/pitch ............ ok",
  "> load survey_responses.csv ....... n=19",
  "> load interview_log.md ........... 6 people",
  "> competitors indexed ............. 2",
  "> 4p_strategy ..................... compiled",
  "> status: ready for investors",
];

function SiteLink({ label }: { label: string }): ReactNode {
  return (
    <a
      href={SITE_URL}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex w-fit items-center gap-3 rounded-md bg-sun px-5 py-3 font-mono text-sm font-medium text-ink-950 transition-colors hover:bg-cream"
    >
      <span>{label}</span>
      <span className="text-xs opacity-70">{SITE_URL.replace("https://", "")}</span>
      <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
    </a>
  );
}

export function TitleSlide(): ReactNode {
  const [lines, setLines] = useState<number>(0);
  useEffect(function (): () => void {
    const id: number = window.setInterval(function (): void {
      setLines(function (v: number): number { return Math.min(bootLines.length, v + 1); });
    }, 260);
    return function (): void { window.clearInterval(id); };
  }, []);
  return (
    <div className="grid min-h-full grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 40 28" className="h-10 w-14 text-sun" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M2 24h36M12 24a8 8 0 0 1 16 0M20 4v5M8 10l3 3M32 10l-3 3" />
          </svg>
          <span className="font-display text-3xl font-semibold tracking-[0.2em] text-fg">SUNLABS</span>
        </div>
        <h1 className="font-display text-6xl font-semibold leading-[0.95] tracking-tight text-fg xl:text-7xl 2xl:text-8xl">
          The sunny side<br />of <span className="text-sun">power.</span>
        </h1>
        <p className="max-w-lg font-mono text-sm leading-relaxed text-muted">
          <Typewriter text="Solar-powered outdoor gear: Lumon, a portable solar generator, and Flora, a solar umbrella. Backed by a survey and six interviews." />
        </p>
        <SiteLink label="visit our website" />
        <div className="flex flex-wrap gap-2">
          <Tag tone="sun">→ / space to advance</Tag>
          <Tag>G grid</Tag>
          <Tag>F fullscreen</Tag>
        </div>
      </div>
      <Panel label="boot.log" className="font-mono text-xs">
        <div className="flex min-h-64 flex-col gap-1.5 p-4">
          {bootLines.slice(0, lines).map(function (l: string, i: number): ReactNode {
            return (
              <div key={l} className={`${i === bootLines.length - 1 ? "text-sun" : "text-muted"}`}>
                {l}
              </div>
            );
          })}
          {lines < bootLines.length && <span className="animate-blink text-sun">▍</span>}
        </div>
      </Panel>
    </div>
  );
}

export function ProblemSlide(): ReactNode {
  const [day, setDay] = useState<number>(2);
  const [source, setSource] = useState<string>("Gas generator");
  const phone: number = Math.max(0, 100 - day * 38);
  const isGas: boolean = source === "Gas generator";
  return (
    <div className="grid min-h-full grid-cols-1 gap-10 lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-6">
        <Title>No outlet at<br />the campsite.</Title>
        <p className="max-w-md text-lg leading-relaxed text-muted">
          Getting electricity while camping, at the beach and in other outdoor places with no power outlets is hard. Many Ontario Parks campsites
          have no electrical service, and some campgrounds are generator-free <Src id="opCamp" />.
        </p>
        <p className="max-w-md leading-relaxed text-muted">
          Ontario Parks itself suggests solar as a quieter option for campers <Src id="opGen" />. That's where SUNLABS comes in.
        </p>
      </div>
      <div className="flex flex-col justify-center gap-4">
        <Panel label="drag the slider" purpose="How fast does a phone die with nowhere to charge?" className="p-5">
          <div className="flex flex-col gap-5">
            <Slider label="days off-grid" value={day} min={0} max={3} format={function (v: number): string { return `day ${v}`; }} onChange={setDay} />
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs text-muted">battery left</span>
                <span className={`font-display text-4xl font-semibold tabular-nums ${phone < 25 ? "text-rust" : "text-fg"}`}>{phone}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-ink-800">
                <div className={`h-full rounded-full transition-all duration-500 ${phone < 25 ? "bg-rust" : "bg-sage"}`} style={{ width: `${phone}%` }} />
              </div>
              {phone === 0 && <p className="font-mono text-xs text-rust">Phone dead: no maps, no camera, no calls.</p>}
            </div>
          </div>
        </Panel>
        <Panel label="switch the power source" purpose="Gas generator or Lumon at the same campsite?" className="p-5">
          <div className="flex flex-col gap-4">
            <Segmented options={["Gas generator", "Lumon"]} value={source} onChange={setSource} />
            <dl className="flex flex-col divide-y divide-line font-mono text-xs">
              {[["noise", isGas ? "loud engine" : "silent"], ["fumes", isGas ? "carbon monoxide" : "none"], ["fuel", isGas ? "carry gas" : "sunlight"]].map(function (r: string[]): ReactNode {
                return (
                  <div key={r[0]} className="flex justify-between py-2">
                    <dt className="text-muted">{r[0]}</dt>
                    <dd className={isGas ? "text-rust" : "text-sage"}>{r[1]}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </Panel>
        <p className="font-mono text-[11px] text-dim">
          Illustrative simulation. Gas generators can't run inside a tent or camper because of carbon monoxide <Src id="health" />.
        </p>
      </div>
    </div>
  );
}

type Product = {
  name: string;
  role: string;
  status: string;
  desc: string;
  open: string;
  packed: string;
  specs: [string, string][];
  src: string;
};

const products: Product[] = [
  {
    name: "Lumon",
    role: "portable solar generator",
    status: "launching",
    desc: "A retractable solar array and a battery in one compact body. The 60 cm array rises on a short mast at camp and retracts into the body for travel.",
    open: `${SITE_URL}/assets/lumon-open.png`,
    packed: `${SITE_URL}/assets/lumon-packed.png`,
    specs: [["body", "35 × 35 × 50 cm"], ["solar array", "Ø 60 cm · retractable"], ["usb-c output", "140 W"], ["enclosure", "brushed aluminium"], ["display", "front-mounted"], ["battery", "to be confirmed"], ["price", "$300 CAD"]],
    src: "lumon",
  },
  {
    name: "Flora",
    role: "solar umbrella",
    status: "launching",
    desc: "Shade and power in one product. Eight sliding shells open into a 2.2 m canopy, with the battery in the weighted base.",
    open: `${SITE_URL}/assets/flora-open.png`,
    packed: `${SITE_URL}/assets/flora-packed.png`,
    specs: [["canopy", "Ø 2.2 m · 8 shells × 3"], ["height", "2.4 m → 1.1 m packed"], ["pole", "3-stage metal"], ["outlets", "USB-C + AC · IP67 flap"], ["battery", "in weighted base"], ["price", "$300 CAD"]],
    src: "flora",
  },
  {
    name: "Corea",
    role: "solar cooler",
    status: "in development",
    desc: "Our third concept. It stays in development until we test demand for it.",
    open: "",
    packed: "",
    specs: [["form", "cooler"], ["power", "solar + battery"], ["status", "in development"]],
    src: "",
  },
];

export function LineupSlide(): ReactNode {
  const [active, setActive] = useState<string>("Lumon");
  const [packed, setPacked] = useState<boolean>(false);
  const p: Product = products.find(function (x: Product): boolean { return x.name === active; }) ?? products[0];
  return (
    <div className="grid min-h-full grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr]">
      <div className="flex flex-col justify-center gap-6">
        <Title>Solar power<br />you can carry.</Title>
        <div className="flex flex-col gap-2">
          {products.map(function (x: Product, i: number): ReactNode {
            const on: boolean = x.name === active;
            return (
              <button
                key={x.name}
                onClick={function (): void { setActive(x.name); setPacked(false); }}
                className={`group flex items-center justify-between rounded-md border px-4 py-3 text-left transition-all ${on ? "border-sun-dim bg-ink-800" : "border-line hover:border-dim hover:bg-ink-800/50"}`}
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-dim">0{i + 1}</span>
                  <span className={`font-display text-xl ${on ? "text-fg" : "text-muted"}`}>{x.name}</span>
                  <span className="font-mono text-xs text-muted">{x.role}</span>
                </span>
                <Tag tone={on ? "sun" : "muted"}>{x.status}</Tag>
              </button>
            );
          })}
        </div>
        <p className="max-w-md leading-relaxed text-muted">{p.desc}</p>
        <SiteLink label="see the products live" />
      </div>
      <div className="flex flex-col justify-center gap-4">
        <Panel label={`spec_sheet/${p.name.toLowerCase()}.json`} className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr]">
            <div className="relative flex min-h-80 items-center justify-center bg-[radial-gradient(circle_at_50%_45%,#2c362f,#121813_70%)]">
              {p.open !== "" ? (
                <img
                  key={`${p.name}-${packed ? "p" : "o"}`}
                  src={packed ? p.packed : p.open}
                  alt={`${p.name} ${packed ? "packed" : "deployed"}`}
                  className="max-h-80 object-contain p-4 drop-shadow-[0_20px_30px_#000000aa]"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 font-mono text-xs text-dim">
                  <svg viewBox="0 0 80 80" className="size-24 text-dim" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 30 H66 V66 H14 Z M14 30 L20 20 H60 L66 30 M30 44 H50" />
                  </svg>
                  <span>render pending</span>
                </div>
              )}
              <div className="absolute left-3 top-2 font-mono text-[10px] text-dim">concept render</div>
            </div>
            <div className="flex flex-col gap-1 p-4 font-mono text-xs">
              <span className="text-dim">{"{"}</span>
              {p.specs.map(function (s: [string, string]): ReactNode {
                return (
                  <div key={s[0]} className="flex flex-col py-0.5 pl-3">
                    <span className="text-sage">"{s[0]}":</span>
                    <span className="pl-3 text-fg">"{s[1]}",</span>
                  </div>
                );
              })}
              <span className="text-dim">{"}"}</span>
            </div>
          </div>
        </Panel>
        {p.open !== "" && (
          <div className="flex items-center justify-between">
            <Segmented options={["Deployed", "Packed"]} value={packed ? "Packed" : "Deployed"} onChange={function (v: string): void { setPacked(v === "Packed"); }} />
            <Src id={p.src} />
          </div>
        )}
      </div>
    </div>
  );
}

export function FeasibilitySlide(): ReactNode {
  const [backers, setBackers] = useState<number>(150);
  const [goal, setGoal] = useState<number>(30000);
  const early: number = Math.min(100, backers);
  const regular: number = Math.max(0, backers - 100);
  const pledged: number = early * 249 + regular * 300;
  const fees: number = Math.round(pledged * 0.09);
  const net: number = pledged - fees;
  const funded: boolean = pledged >= goal;
  const pct: number = Math.min(100, Math.round((pledged / goal) * 100));
  const steps: [string, string][] = [
    ["discover", "customers explore Lumon and Flora on the SUNLABS website"],
    ["back", "they pledge on Kickstarter at a reward tier to pre-order"],
    ["fund", "pledges are only collected if the goal is reached"],
    ["ship", "SUNLABS delivers the orders directly"],
  ];
  return (
    <div className="grid min-h-full grid-cols-1 gap-10 lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-6">
        <Title>Pre-orders fund<br />the first run.</Title>
        <p className="max-w-md leading-relaxed text-muted">
          A Kickstarter campaign lets SUNLABS raise funds completely online, without location limits. Kickstarter only collects pledges if a
          campaign reaches its goal <Src id="ksWhat" />, so we never build stock nobody paid for.
        </p>
        <ol className="flex flex-col">
          {steps.map(function (s: [string, string], i: number): ReactNode {
            return (
              <li key={s[0]} className="flex items-center gap-4 border-l border-line py-2 pl-4 font-mono text-xs">
                <span className="-ml-[21px] size-2.5 rounded-full border border-sun bg-ink-950" />
                <span className="w-24 shrink-0 text-sun">0{i + 1} {s[0]}</span>
                <span className="text-muted">{s[1]}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="flex flex-col justify-center">
        <Panel label="drag the sliders" purpose="Does the campaign get funded, and what do we keep?" className="p-6">
          <div className="flex flex-col gap-6">
            <Slider label="backers" value={backers} min={20} max={300} step={5} format={function (v: number): string { return `${v}`; }} onChange={setBackers} />
            <Slider label="campaign goal" value={goal} min={10000} max={60000} step={1000} format={money} onChange={setGoal} />
            <div className="flex flex-col gap-2 border-t border-line pt-5">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-5xl font-semibold tabular-nums text-fg">{money(pledged)}</span>
                <span className={`font-mono text-sm ${funded ? "text-sun" : "text-muted"}`}>{pct}% of goal</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-ink-800">
                <div className={`h-full rounded-full transition-all duration-300 ${funded ? "bg-sun" : "bg-sage"}`} style={{ width: `${pct}%` }} />
              </div>
              <p className={`font-mono text-xs ${funded ? "text-sun" : "text-muted"}`}>
                {funded ? "Funded: pledges are collected and production starts." : "Not funded: no pledges are collected, nobody is charged."}
              </p>
            </div>
            <dl className="flex flex-col divide-y divide-line font-mono text-xs">
              <div className="flex justify-between py-1.5"><dt className="text-dim">early-bird backers at $249</dt><dd className="tabular-nums text-muted">{early} / 100</dd></div>
              <div className="flex justify-between py-1.5"><dt className="text-dim">regular backers at $300</dt><dd className="tabular-nums text-muted">{regular}</dd></div>
              <div className="flex justify-between py-1.5"><dt className="text-dim">fees (5% + ~4% card) <Src id="ksFees" /></dt><dd className="tabular-nums text-muted">−{money(fees)}</dd></div>
              <div className="flex justify-between py-1.5"><dt className="text-muted">net to SUNLABS</dt><dd className={`tabular-nums ${funded ? "text-sun" : "text-dim"}`}>{funded ? money(net) : "$0"}</dd></div>
            </dl>
          </div>
        </Panel>
      </div>
    </div>
  );
}

type Segment = {
  name: string;
  point: string;
  evidence: ReactNode;
};

const segments: Segment[] = [
  {
    name: "Demographic",
    point: "Age about 20–50 with a fine income, who may not be able to buy a high-end power station.",
    evidence: (
      <>
        78% of Canadian households did outdoor activities close to home in 2021 <Src id="scOutdoor" />, and 65% of Canada's households camp, with 44% of campers under 35 <Src id="koa" />. It's not just high-income people.
      </>
    ),
  },
  {
    name: "Geographic",
    point: "B.C. and Northern Ontario: outdoor people, pre-existing demand, and lower shipping fees in our plan.",
    evidence: (
      <>
        B.C. had the highest outdoor participation of any province, at 82% of households <Src id="scOutdoor" />. In Ontario, many provincial park campsites have no electrical service <Src id="opCamp" />.
      </>
    ),
  },
  {
    name: "Behavioural",
    point: "People who love camping and long outdoor trips, and want a cheaper, better power station.",
    evidence: (
      <>
        Portable power stations are used on road trips, in RVs and while camping; the market reached USD 4.2 billion in 2025, and North America held 40.8% of revenue <Src id="sns" />. Off-grid camping and overlanding also drive demand <Src id="pmr" />.
      </>
    ),
  },
  {
    name: "Psychographic",
    point: "Value price-performance and well-designed function: a product that works out of the box at a reasonable price.",
    evidence: (
      <>
        In 2022, 47% of Canadians bought cheaper alternatives, brands or items because of rising prices <Src id="scPrices" />.
      </>
    ),
  },
];

export function CustomerSlide(): ReactNode {
  const [i, setI] = useState<number>(0);
  const s: Segment = segments[i];
  return (
    <div className="flex min-h-full flex-col justify-center gap-8">
      <div className="flex flex-col gap-4">
        <Title>Who buys SUNLABS?</Title>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {segments.map(function (x: Segment, k: number): ReactNode {
          const on: boolean = k === i;
          return (
            <button
              key={x.name}
              onClick={function (): void { setI(k); }}
              onMouseEnter={function (): void { setI(k); }}
              className={`flex flex-col gap-1 rounded-md border p-4 text-left transition-all ${on ? "border-sun-dim bg-ink-800" : "border-line hover:border-dim hover:bg-ink-800/50"}`}
            >
              <span className="font-mono text-[11px] text-dim">seg.0{k + 1}</span>
              <span className={`font-display text-xl ${on ? "text-sun" : "text-fg"}`}>{x.name}</span>
            </button>
          );
        })}
      </div>
      <Panel key={s.name} label={`segment/${s.name.toLowerCase()}`} >
        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs text-dim">who</span>
            <p className="font-display text-2xl leading-snug text-fg">{s.point}</p>
          </div>
          <div className="flex flex-col gap-2 border-l border-line pl-6">
            <span className="font-mono text-xs text-dim">evidence</span>
            <p className="leading-relaxed text-muted">{s.evidence}</p>
          </div>
        </div>
      </Panel>
      <p className="font-mono text-xs text-dim">behavioural = what people do · psychographic = why they do it</p>
    </div>
  );
}

type Competitor = {
  name: string;
  type: string;
  price: ReactNode;
  strengths: ReactNode[];
  weaknesses: ReactNode[];
};

const competitors: Competitor[] = [
  {
    name: "EcoFlow solar generators",
    type: "direct competitor",
    price: <>$998–$2,897 on sale, up to $5,698 regular <Src id="ecoflow" /></>,
    strengths: [<>Reliable and well known: a leading portable power station maker <Src id="mm" /></>],
    weaknesses: [<>High price: the cheapest solar bundle is $998 on sale <Src id="ecoflow" /></>],
  },
  {
    name: "Home Depot portable generators",
    type: "indirect competitor",
    price: <>$92 small battery station → $1,858 gas inverter <Src id="hdGen" /></>,
    strengths: [<>Known store, easy to reach: 182 stores in all ten provinces <Src id="hdHistory" /></>],
    weaknesses: [<>Gas models give off carbon monoxide, so they can't run in a tent or camper <Src id="health" /></>],
  },
  {
    name: "SUNLABS Lumon",
    type: "us",
    price: <>$300 · $249 early-bird <Src id="lumon" /></>,
    strengths: ["Battery and solar: no fumes, no engine noise", "Less than a third of EcoFlow's cheapest bundle"],
    weaknesses: ["New brand with no reviews yet", "Battery capacity still to be confirmed"],
  },
];

export function CompetitionSlide(): ReactNode {
  const [hover, setHover] = useState<number>(2);
  const rows: { label: string; render: (c: Competitor) => ReactNode }[] = [
    { label: "type", render: function (c: Competitor): ReactNode { return <span className="font-mono text-xs">{c.type}</span>; } },
    { label: "price (CAD)", render: function (c: Competitor): ReactNode { return <span className="text-sm text-fg">{c.price}</span>; } },
    {
      label: "strengths",
      render: function (c: Competitor): ReactNode {
        return c.strengths.map(function (s: ReactNode, k: number): ReactNode { return <div key={k} className="text-sm"><span className="text-sage">+ </span>{s}</div>; });
      },
    },
    {
      label: "weaknesses",
      render: function (c: Competitor): ReactNode {
        return c.weaknesses.map(function (s: ReactNode, k: number): ReactNode { return <div key={k} className="text-sm"><span className="text-rust">− </span>{s}</div>; });
      },
    },
  ];
  return (
    <div className="flex min-h-full min-w-0 flex-col justify-center gap-8 md:[@media(max-height:920px)]:gap-4">
      <div className="flex flex-col gap-4 md:[@media(max-height:920px)]:gap-3">
        <Title className="md:[@media(max-height:920px)]:text-4xl!">Cleaner than gas.<br />A third of EcoFlow.</Title>
      </div>
      <Panel label="compare --direct --indirect" className="shrink-0 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr>
              <th className="w-32 md:[@media(max-height:920px)]:w-24" />
              {competitors.map(function (c: Competitor, i: number): ReactNode {
                return (
                  <th
                    key={c.name}
                    onMouseEnter={function (): void { setHover(i); }}
                    className={`cursor-crosshair border-l border-line px-4 py-3 text-left font-display text-lg font-medium md:[@media(max-height:920px)]:py-2 transition-colors ${hover === i ? "bg-ink-800 text-sun" : "text-fg"}`}
                  >
                    {c.name}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map(function (r: { label: string; render: (c: Competitor) => ReactNode }): ReactNode {
              return (
                <tr key={r.label} className="border-t border-line">
                  <td className="px-4 py-3 align-top font-mono text-xs text-dim md:[@media(max-height:920px)]:py-2">{r.label}</td>
                  {competitors.map(function (c: Competitor, i: number): ReactNode {
                    return (
                      <td
                        key={c.name}
                        onMouseEnter={function (): void { setHover(i); }}
                        className={`cursor-crosshair border-l border-line px-4 py-3 align-top text-muted transition-colors md:[@media(max-height:920px)]:py-2 md:[@media(max-height:920px)]:text-sm md:[@media(max-height:920px)]:leading-snug ${hover === i ? "bg-ink-800 text-fg" : ""}`}
                      >
                        {r.render(c)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </Panel>
      <div className="flex items-start gap-4 rounded-md border border-sun-dim bg-ink-900 p-5 md:[@media(max-height:920px)]:p-3">
        <span className="shrink-0 font-mono text-xs text-sun">why SUNLABS</span>
        <p className="font-display text-xl text-fg md:[@media(max-height:920px)]:text-lg">
          Lower prices than EcoFlow, no fumes or engine noise like a gas generator, and we plan to produce locally in our selling region.
        </p>
      </div>
    </div>
  );
}
