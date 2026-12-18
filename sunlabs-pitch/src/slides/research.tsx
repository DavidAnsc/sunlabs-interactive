import { useState } from "react";
import type { ReactNode } from "react";
import { BarChart, Cite, Panel, SITE_URL, Segmented, Slider, Src, Tag, Title, money, useCountUp } from "../ui";
import { ageFilters, filterByAge, priceCeiling, questions, responses, tally } from "../data/survey";
import type { Question, SurveyResponse } from "../data/survey";
import { interviewQuestions, interviewees } from "../data/interviews";
import type { InterviewQuestion, Interviewee } from "../data/interviews";
import { SRC } from "../data/sources";
import type { Source } from "../data/sources";

const FORM_URL: string = SRC.survey.url;

type Objective = { p: string; q: string };

const objectives: Objective[] = [
  { p: "Product", q: "Will outdoor explorers think about buying our product since it's cheaper? How can we make sure they will? (trust)" },
  { p: "Promotion", q: "Will our website or display increase our profits if we make it look clean?" },
  { p: "Place", q: "Where could we sell the product to get more of our select customers?" },
  { p: "Price", q: "When would we need to increase or decrease our prices?" },
];

type Method = { name: string; pros: ReactNode[]; cons: ReactNode[] };

const methods: Method[] = [
  {
    name: "Interviews",
    pros: ["Quick and easy", <>Talking face to face (honesty) gives detailed answers about attitudes <Src id="cbs" /></>],
    cons: ["5–8 people take a week of lunches", "A small sample is hard to turn into numbers"],
  },
  {
    name: "Surveys",
    pros: ["Quick and easy", <>Reaches many people at low cost <Src id="bdc" /></>],
    cons: ["People click the fastest or cheapest answer", "You can't ask \"why?\""],
  },
];

export function ResearchPlanSlide(): ReactNode {
  const [open, setOpen] = useState<string>("Interviews");
  const m: Method = methods.find(function (x: Method): boolean { return x.name === open; }) ?? methods[0];
  return (
    <div className="grid min-h-full grid-cols-1 gap-10 lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-6">
        <Title>Four questions.<br />One per P.</Title>
        <div className="flex flex-col gap-2">
          {objectives.map(function (o: Objective, i: number): ReactNode {
            return (
              <div key={o.p} className="flex gap-4 rounded-md border border-line p-3 transition-colors hover:border-sun-dim hover:bg-ink-800">
                <span className="font-mono text-xs text-sun">0{i + 1}</span>
                <div className="flex flex-1 flex-col gap-1">
                  <span className="font-mono text-[11px] text-dim">{o.p.toLowerCase()}</span>
                  <span className="text-sm text-fg">{o.q}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex flex-col justify-center gap-4">
        <span className="font-mono text-xs text-dim">2 primary research methods</span>
        <Segmented options={methods.map(function (x: Method): string { return x.name; })} value={open} onChange={setOpen} />
        <Panel key={m.name} label={`method/${m.name.toLowerCase()}.md`} className="p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs text-sage">pros</span>
              {m.pros.map(function (x: ReactNode, k: number): ReactNode { return <p key={k} className="text-sm leading-relaxed text-muted"><span className="text-sage">+ </span>{x}</p>; })}
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs text-rust">cons</span>
              {m.cons.map(function (x: ReactNode, k: number): ReactNode { return <p key={k} className="text-sm leading-relaxed text-muted"><span className="text-rust">− </span>{x}</p>; })}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

export function InterviewsSlide(): ReactNode {
  const [person, setPerson] = useState<number>(0);
  const [q, setQ] = useState<number>(-1);
  const p: Interviewee = interviewees[person];
  const total: number = interviewees.length;
  const stats: [string, number][] = [
    ["chose cheaper over $500", interviewees.filter(function (x: Interviewee): boolean { return x.cheaper; }).length],
    ["want smaller & lighter", interviewees.filter(function (x: Interviewee): boolean { return x.smaller; }).length],
    ["named Canadian Tire", interviewees.filter(function (x: Interviewee): boolean { return x.canadianTire; }).length],
    ["would buy (yes / maybe)", interviewees.filter(function (x: Interviewee): boolean { return x.wouldBuy !== "no"; }).length],
  ];
  return (
    <div className="flex min-h-full flex-col justify-center gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-4">
          <Title>Six conversations.</Title>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {stats.map(function (s: [string, number]): ReactNode {
            return (
              <div key={s[0]} className="rounded-md border border-line bg-ink-900 px-3 py-2">
                <div className="font-display text-2xl text-fg">{s[1]}<span className="text-dim">/{total}</span></div>
                <div className="font-mono text-[10px] text-muted">{s[0]}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[14rem_1fr]">
        <Panel label="interview_log" className="font-mono text-xs">
          <div className="flex flex-col p-1">
            {interviewees.map(function (x: Interviewee, i: number): ReactNode {
              const on: boolean = i === person;
              return (
                <button
                  key={x.name}
                  onClick={function (): void { setPerson(i); }}
                  className={`flex items-center justify-between rounded px-3 py-2 text-left transition-colors ${on ? "bg-ink-700 text-fg ring-1 ring-sun-dim" : "text-muted hover:bg-ink-800 hover:text-fg"}`}
                >
                  <span className="flex flex-col">
                    <span>{x.name}</span>
                    <span className="text-[10px] text-dim">{x.where === "—" ? "in person" : x.where}</span>
                  </span>
                  <span className={x.wouldBuy === "yes" ? "text-sage" : x.wouldBuy === "maybe" ? "text-sun" : "text-rust"}>●</span>
                </button>
              );
            })}
          </div>
        </Panel>
        <Panel key={p.name} label={`transcript/${p.name.toLowerCase().replace(" ", "_")}.md`} >
          <div className="flex flex-col">
            {interviewQuestions.map(function (iq: InterviewQuestion, k: number): ReactNode {
              const dim: boolean = q !== -1 && q !== k;
              return (
                <button
                  key={iq.short}
                  onClick={function (): void { setQ(q === k ? -1 : k); }}
                  className={`grid grid-cols-[3rem_8rem_1fr] gap-3 border-b border-line/60 px-4 py-2.5 text-left transition-[opacity,background-color] last:border-0 hover:bg-ink-800/60 ${dim ? "opacity-30 hover:opacity-70" : "opacity-100"}`}
                >
                  <span className="font-mono text-[11px] text-sun">{iq.tag}</span>
                  <span className="font-mono text-[11px] text-dim">{iq.short}</span>
                  <span className="text-sm text-fg">{p.answers[k]}</span>
                </button>
              );
            })}
          </div>
        </Panel>
      </div>
      <span className="font-mono text-[11px] text-dim">
        <Src id="interviews" />
      </span>
    </div>
  );
}

export function FindingsSlide(): ReactNode {
  const [qi, setQi] = useState<number>(2);
  const [age, setAge] = useState<string>("All");
  const q: Question = questions[qi];
  const list: SurveyResponse[] = filterByAge(responses, age);
  const data: { option: string; count: number }[] = tally(list, q);
  return (
    <div className="grid min-h-full grid-cols-1 gap-8 lg:grid-cols-[18rem_1fr]">
      <div className="flex flex-col justify-center gap-4">
        <div className="flex flex-col gap-1">
          {questions.map(function (x: Question, i: number): ReactNode {
            const on: boolean = i === qi;
            return (
              <button
                key={x.key}
                onClick={function (): void { setQi(i); }}
                className={`flex items-center gap-3 rounded px-3 py-2 text-left font-mono text-xs transition-colors ${on ? "bg-ink-800 text-fg ring-1 ring-sun-dim" : "text-muted hover:bg-ink-800/60 hover:text-fg"}`}
              >
                <span className={`w-12 ${on ? "text-sun" : "text-dim"}`}>{x.tag}</span>
                <span className="truncate">{x.key}</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-1">
          <Src id="survey" />
          <Src id="responses" />
        </div>
      </div>
      <div className="flex flex-col justify-center gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tag tone="sun">{q.tag}</Tag>
          <Segmented options={ageFilters} value={age} onChange={setAge} />
        </div>
        <h3 key={q.headline} className="font-display text-3xl font-semibold leading-tight text-fg md:text-4xl">
          {age === "All" ? q.headline : `${q.label.split("?")[0]}? (${age})`}
        </h3>
        <Panel label={`share of ${list.length} responses`} purpose={q.label} className="p-6">
          <BarChart data={data} total={list.length} />
        </Panel>
        <p className="max-w-2xl leading-relaxed text-muted">
          <span className="font-mono text-xs text-sun">analysis → </span>{q.takeaway}
        </p>
      </div>
    </div>
  );
}

export function VoicesSlide(): ReactNode {
  const [filter, setFilter] = useState<string>("review");
  const answers: SurveyResponse[] = responses.filter(function (r: SurveyResponse): boolean { return r.trust !== ""; });
  const hits: number = answers.filter(function (r: SurveyResponse): boolean { return r.trust.toLowerCase().includes(filter); }).length;
  function highlight(text: string): ReactNode {
    if (filter === "") {
      return text;
    }
    const parts: string[] = text.split(new RegExp(`(${filter}\\w*)`, "gi"));
    return parts.map(function (part: string, i: number): ReactNode {
      return part.toLowerCase().startsWith(filter) ? <mark key={i} className="rounded-sm bg-sun/20 px-0.5 text-sun">{part}</mark> : part;
    });
  }
  return (
    <div className="grid min-h-full grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr]">
      <div className="flex flex-col justify-center gap-6">
        <Title>Trust is earned<br />by reviews.</Title>
        <p className="max-w-md leading-relaxed text-muted">
          "What would make you trust a new brand like SUNLABS over a big brand like EcoFlow?" was the open-ended (qualitative) survey question. Search the answers.
        </p>
        <div className="flex flex-wrap gap-2">
          {["review", "trust", "price", "use", ""].map(function (k: string): ReactNode {
            return (
              <button
                key={k}
                onClick={function (): void { setFilter(k); }}
                className={`rounded border px-2 py-1 font-mono text-xs transition-colors ${filter === k ? "border-sun-dim bg-ink-800 text-sun" : "border-line text-muted hover:border-dim hover:bg-ink-800/60 hover:text-fg"}`}
              >
                {k === "" ? "clear" : `grep "${k}"`}
              </button>
            );
          })}
        </div>
        <div className="font-display text-6xl font-semibold tabular-nums text-fg">
          {hits}<span className="text-dim">/{answers.length}</span>
          <span className="ml-3 font-mono text-sm font-normal text-muted">answers match</span>
        </div>
      </div>
      <Panel label="tail -f trust_answers.log" className="self-center font-mono text-xs">
        <div className="flex max-h-[60vh] flex-col overflow-y-auto">
          {answers.map(function (r: SurveyResponse, i: number): ReactNode {
            const match: boolean = filter === "" || r.trust.toLowerCase().includes(filter);
            return (
              <div key={i} className={`flex gap-3 border-b border-line/60 px-4 py-3 transition-opacity ${match ? "opacity-100" : "opacity-25"}`}>
                <span className="shrink-0 text-dim">{r.time.slice(11)}</span>
                <span className="w-16 shrink-0 text-sage">[{r.age}]</span>
                <span className="leading-relaxed text-fg">{highlight(r.trust)}</span>
              </div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}

type Flaw = { p: string; finding: string; verdict: string; fix: string };

const flaws: Flaw[] = [
  {
    p: "Product",
    finding: "16/19 chose a SUNLABS product: 6 Flora, 5 Lumon, 5 Corea, 3 none. Only 7/19 rated Lumon's portability 4–5.",
    verdict: "Some interest in the lineup, but a Lumon-first launch isn't supported by a clear preference. Size and portability are concerns.",
    fix: "Test a smaller, lighter Lumon prototype with adult campers. Compare Lumon and Flora demand before committing to the first production run.",
  },
  {
    p: "Price",
    finding: "10/19 selected under $250; 8 selected $250–349 and 1 selected $450+.",
    verdict: "The $300 price is uncertain: the middle range straddles $300, so it doesn't prove eight people would pay $300.",
    fix: "Run a follow-up exact-price question at $300 and test a lower-cost variant. Check real production and fulfillment costs before setting the launch price.",
  },
  {
    p: "Place",
    finding: "Canadian Tire / Home Depot 6/19; Amazon 5/19; SUNLABS website 4/19; outdoor store 3/19; Kickstarter 1/19.",
    verdict: "14/19 prefer indirect retail or marketplace channels. The Kickstarter launch has only 1/19 first-choice support.",
    fix: "Test direct website intent and look into selective distribution through Amazon and compatible retailers. Validate crowdfunding separately before launch.",
  },
  {
    p: "Promotion",
    finding: "6/19 discover gear on YouTube, 5 on Instagram/TikTok, 4 from friends or family, 4 from store displays. 7 of 18 text answers mention reviews.",
    verdict: "Video reviews and social media have support, but a new brand lacks independent reputation and proven reliability.",
    fix: "Seek honest review coverage with test units, post product demos, and publish clear specs, verified test results, return and warranty terms, and certifications when available.",
  },
];

const applied: string[] = [
  "Social media expanded from Instagram/TikTok only to YouTube, to reach a more mature target group and test demand.",
  "Selective distribution added to the original integrated-only plan.",
  "The website and some marketing methods now focus on building trust first.",
];

export function FlawsSlide(): ReactNode {
  const [open, setOpen] = useState<number>(1);
  return (
    <div className="grid min-h-full grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
      <div className="flex flex-col justify-center gap-5">
        <Title>Findings, flaws<br />and fixes.</Title>
        <div className="flex flex-col gap-1.5">
          {flaws.map(function (f: Flaw, i: number): ReactNode {
            const on: boolean = i === open;
            return (
              <button
                key={f.p}
                onClick={function (): void { setOpen(on ? -1 : i); }}
                className={`flex flex-col rounded-md border text-left transition-all ${on ? "border-sun-dim bg-ink-800" : "border-line hover:border-dim hover:bg-ink-800/50"}`}
              >
                <div className="flex items-center gap-4 px-4 py-3">
                  <span className="w-20 shrink-0 font-mono text-xs text-sun">{f.p}</span>
                  <span className="flex-1 text-sm text-fg">{f.finding}</span>
                  <span className={`flex size-5 items-center justify-center rounded-sm border font-mono text-xs transition-colors ${on ? "border-sun-dim text-sun" : "border-line text-muted"}`}>{on ? "−" : "+"}</span>
                </div>
                {on && (
                  <div className="grid grid-cols-1 gap-3 border-t border-line px-4 py-3 text-sm md:grid-cols-2">
                    <p className="text-muted"><span className="font-mono text-xs text-rust">support / flaw → </span>{f.verdict}</p>
                    <p className="text-muted"><span className="font-mono text-xs text-sage">fix → </span>{f.fix}</p>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <Panel label="git log --fixes-applied" className="p-5 font-mono text-xs">
          <div className="flex flex-col gap-4">
            {applied.map(function (a: string, i: number): ReactNode {
              return (
                <div key={i} className="flex gap-3">
                  <span className="text-sun">✓</span>
                  <span className="leading-relaxed text-muted">{a}</span>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
}

type PEntry = { p: string; headline: string; points: [string, ReactNode][]; terms: string[] };

const fourPs: PEntry[] = [
  {
    p: "Product",
    headline: "Lumon and Flora first. Corea when demand is proven.",
    points: [
      ["feedback", <>Only 7/19 rated Lumon's portability 4–5 and 5 of 6 interviewees wanted smaller and lighter, so we test a smaller Lumon and publish its weight and battery capacity <Src id="responses" /></>],
      ["brand", "SUNLABS · \"The sunny side of power\" · Lumon: \"Take the sun with you\". One modern, frontier look across web, social, products and packaging"],
      ["materials", <>Brushed aluminium in a planned unibody design, the method Apple uses for thinner, more durable laptops <Src id="apple" /></>],
      ["packaging", "Plain, sturdy carton with cushioning. Lumon kit: generator, USB-C cable, transport sleeve, field guide"],
      ["labels", "SUNLABS brand, key specs and the battery safety information required by law"],
      ["warranty", "1-year limited warranty (repair or replacement) plus published test results, because buyers trust reliable brands"],
    ],
    terms: ["brand", "logo", "slogan", "packaging", "labelling", "warranty", "durability"],
  },
  {
    p: "Place",
    headline: "Direct online first. Selective retail as we grow.",
    points: [
      ["stage 1", <>Direct channel: the SUNLABS website leads to a Kickstarter campaign to pre-order <Src id="ksWhat" /></>],
      ["stage 2", "Integrated distribution: customers order on our website and SUNLABS delivers to them"],
      ["stage 3", "Selective distribution through a few outdoor and camping retailers and Amazon (an indirect channel)"],
      ["evidence", <>Canadian Tire / Home Depot was the top survey choice (6/19), followed by Amazon (5/19), and all 6 interviewees named Canadian Tire <Src id="interviews" /></>],
    ],
    terms: ["direct channel", "integrated distribution", "selective distribution", "indirect channel"],
  },
  {
    p: "Promotion",
    headline: "Social video, honest reviews, one website hub.",
    points: [
      ["social", <>Instagram and TikTok for feature hooks and brand identity; YouTube for tech videos and launch ads. 73% of Canadian internet users watched video-sharing sites in 2020 <Src id="scOnline" /></>],
      ["reviews", "Test units for outdoor gear reviewers and camping creators: interviewees trust quality in use and good public reviews"],
      ["word of mouth", "The website is easy to share, and 2 interviewees named recommendations from people they know"],
      ["website", "The central hub: it defines SUNLABS' position, vibe and culture"],
    ],
    terms: ["advertising", "social media", "PR / publicity", "AIDA"],
  },
];

export function FourPsSlide(): ReactNode {
  const [i, setI] = useState<number>(0);
  const e: PEntry = fourPs[i];
  return (
    <div className="grid min-h-full grid-cols-1 gap-10 lg:grid-cols-[1fr_1.5fr]">
      <div className="flex flex-col justify-center gap-6">
        <Title>The 4 Ps,<br />driven by data.</Title>
        <div className="flex flex-col gap-1">
          {fourPs.map(function (x: PEntry, k: number): ReactNode {
            const on: boolean = k === i;
            return (
              <button
                key={x.p}
                onClick={function (): void { setI(k); }}
                className={`group flex items-center justify-between border-b py-3 text-left transition-colors ${on ? "border-sun-dim" : "border-line hover:border-dim"}`}
              >
                <span className={`font-display text-3xl transition-colors ${on ? "text-sun" : "text-dim group-hover:text-fg"}`}>{x.p}</span>
                <span className="font-mono text-xs text-dim">{on ? "●" : "○"}</span>
              </button>
            );
          })}
          <div className="flex items-center justify-between py-3 font-display text-3xl text-dim">
            <span>Price</span>
            <span className="font-mono text-xs">next slide →</span>
          </div>
        </div>
      </div>
      <Panel key={e.p} label={`strategy/${e.p.toLowerCase()}`} className="self-center p-6 md:[@media(max-height:920px)]:p-5">
        <h3 className="mb-4 font-display text-3xl font-semibold text-fg md:[@media(max-height:920px)]:mb-3 md:[@media(max-height:920px)]:text-2xl">{e.headline}</h3>
        <dl className="flex flex-col">
          {e.points.map(function (pt: [string, ReactNode]): ReactNode {
            return (
              <div key={pt[0]} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-line py-2.5 md:[@media(max-height:920px)]:py-1.5">
                <dt className="font-mono text-xs text-sage">{pt[0]}</dt>
                <dd className="text-sm leading-relaxed text-fg">{pt[1]}</dd>
              </div>
            );
          })}
        </dl>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {e.terms.map(function (t: string): ReactNode { return <Tag key={t}>{t}</Tag>; })}
        </div>
      </Panel>
    </div>
  );
}

export function PriceSlide(): ReactNode {
  const [price, setPrice] = useState<number>(300);
  const [units, setUnits] = useState<number>(100);
  const [unitCost, setUnitCost] = useState<number>(170);
  const [fixed, setFixed] = useState<number>(3000);
  const willing: number = responses.filter(function (r: SurveyResponse): boolean { return priceCeiling[r.maxPrice] >= price; }).length;
  const revenue: number = price * units;
  const variable: number = unitCost * units;
  const profit: number = revenue - (variable + fixed);
  const shownProfit: number = useCountUp(profit, 400);
  const curve: number[] = [199, 249, 299, 349, 399, 449, 499];
  return (
    <div className="grid min-h-full grid-cols-1 gap-8 lg:grid-cols-2 lg:[@media(max-height:920px)]:grid-cols-[1.3fr_1fr]">
      <div className="flex flex-col justify-center gap-5 md:[@media(max-height:920px)]:gap-3">
        <Title className="md:[@media(max-height:920px)]:text-4xl!">$300 CAD.<br />$249 to launch.</Title>
        <p className="text-sm leading-relaxed text-muted md:[@media(max-height:920px)]:leading-normal">
          Lumon and Flora each sell for $300. EcoFlow's solar bundles start at $998 on sale <Src id="ecoflow" />, and Home Depot battery stations run
          $92 to $699 <Src id="hdGen" />. At $300, Lumon costs less than a third of EcoFlow's cheapest bundle. 5 of 6 interviewees picked the
          cheaper $300 option over a longer-lasting $500 one <Src id="interviews" />.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md border border-sun-dim bg-ink-900 p-4 md:[@media(max-height:920px)]:p-3">
            <span className="font-mono text-[11px] text-dim">short-term launch</span>
            <p className="font-display text-xl text-sun">Penetration pricing</p>
            <p className="mt-1 text-xs leading-relaxed text-muted md:[@media(max-height:920px)]:leading-normal">First 100 Kickstarter backers pay $249, just under the $250 point 10 of 19 respondents chose. Goal: attract customers away from EcoFlow fast.</p>
          </div>
          <div className="rounded-md border border-line bg-ink-900 p-4 md:[@media(max-height:920px)]:p-3">
            <span className="font-mono text-[11px] text-dim">long-term</span>
            <p className="font-display text-xl text-fg">Value-based pricing</p>
            <p className="mt-1 text-xs leading-relaxed text-muted md:[@media(max-height:920px)]:leading-normal">Regular $300, well below EcoFlow: low price is our advantage. Goals shift to covering costs and maximizing profit, reviewed yearly.</p>
          </div>
        </div>
        <Panel label={`% of ${responses.length} respondents willing to pay · click a bar`} purpose="Who still buys at each price?" className="p-4 md:[@media(max-height:920px)]:p-3">
          <div className="flex h-28 items-end gap-2 md:[@media(max-height:920px)]:h-[88px]">
            {curve.map(function (c: number): ReactNode {
              const w: number = responses.filter(function (r: SurveyResponse): boolean { return priceCeiling[r.maxPrice] >= c; }).length;
              const on: boolean = Math.abs(c - price) < 25;
              return (
                <button key={c} onClick={function (): void { setPrice(c); }} className="group flex flex-1 flex-col items-center gap-1">
                  <span className={`font-mono text-[10px] ${on ? "text-sun" : "text-dim"}`}>{Math.round((w / responses.length) * 100)}%</span>
                  <div className={`w-full rounded-t-sm transition-all ${on ? "bg-sun" : "bg-sage/30 group-hover:bg-sage/60"}`} style={{ height: `${(w / responses.length) * 50}px` }} />
                  <span className={`font-mono text-[10px] ${on ? "text-sun" : "text-dim"}`}>${c}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 font-mono text-[10px] text-dim">$250–349 answers counted up to $349</p>
        </Panel>
      </div>
      <div className="flex flex-col justify-center">
        <Panel label="profit = revenue − (variable + fixed costs)" purpose="Does this price cover our costs?" className="p-6 md:[@media(max-height:920px)]:p-5">
          <div className="flex flex-col gap-5 md:[@media(max-height:920px)]:gap-4">
            <Slider label="price per unit" value={price} min={199} max={499} step={1} format={money} onChange={setPrice} />
            <Slider label="units sold" value={units} min={10} max={300} format={function (v: number): string { return `${v}`; }} onChange={setUnits} />
            <Slider label="variable cost per unit" value={unitCost} min={100} max={280} step={5} format={money} onChange={setUnitCost} />
            <Slider label="total fixed costs" value={fixed} min={0} max={10000} step={250} format={money} onChange={setFixed} />
            <div className="flex items-baseline justify-between border-t border-line pt-5 md:[@media(max-height:920px)]:pt-4">
              <span className="font-mono text-xs text-muted">profit</span>
              <span className={`font-display text-5xl font-semibold tabular-nums ${profit >= 0 ? "text-sun" : "text-rust"}`}>
                {profit < 0 ? "−" : ""}{money(Math.abs(shownProfit))}
              </span>
            </div>
            <dl className="flex flex-col divide-y divide-line font-mono text-xs">
              <div className="flex justify-between py-1.5"><dt className="text-dim">revenue</dt><dd className="tabular-nums text-muted">{money(revenue)}</dd></div>
              <div className="flex justify-between py-1.5"><dt className="text-dim">variable costs</dt><dd className="tabular-nums text-muted">−{money(variable)}</dd></div>
              <div className="flex justify-between py-1.5"><dt className="text-dim">fixed costs</dt><dd className="tabular-nums text-muted">−{money(fixed)}</dd></div>
              <div className="flex justify-between py-1.5"><dt className="text-dim">respondents who'd pay this</dt><dd className="tabular-nums text-muted">{willing} / {responses.length}</dd></div>
            </dl>
          </div>
        </Panel>
      </div>
    </div>
  );
}

type AidaStep = { k: string; label: string; text: string; link?: string };

const aida: AidaStep[] = [
  { k: "A", label: "Attention", text: "Planning a trip away from the outlet?" },
  { k: "I", label: "Interest", text: "Meet Lumon, a portable solar generator concept with a retractable solar array." },
  { k: "D", label: "Desire", text: "Designed to bring power for your everyday devices along on your next outdoor trip." },
  { k: "A", label: "Action", text: "Explore the concept", link: "sunlabs-psi.vercel.app" },
];

export function AidaSlide(): ReactNode {
  const [step, setStep] = useState<number>(0);
  return (
    <div className="grid min-h-full grid-cols-1 gap-10 lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-6">
        <Title>One ad,<br />built with AIDA.</Title>
        <div className="flex flex-col gap-1">
          {aida.map(function (a: AidaStep, i: number): ReactNode {
            const on: boolean = i <= step;
            return (
              <button key={a.label} onClick={function (): void { setStep(i); }} className="group flex items-center gap-4 py-2 text-left">
                <span className={`flex size-9 items-center justify-center rounded border font-mono text-sm transition-colors ${on ? "border-sun bg-sun text-ink-950" : "border-line text-dim group-hover:border-sun-dim group-hover:text-sun"}`}>{a.k}</span>
                <span className={`font-display text-xl transition-colors ${on ? "text-fg" : "text-dim group-hover:text-muted"}`}>{a.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex items-center justify-center">
        <Panel label="sample ad · lumon social post" className="w-full max-w-md overflow-hidden">
          <div className="relative flex h-60 items-center justify-center border-b border-line bg-[radial-gradient(circle_at_50%_45%,#2c362f,#121813_70%)] md:[@media(max-height:920px)]:h-44">
            <img src={`${SITE_URL}/assets/lumon-open.png`} alt="Lumon" className="max-h-full object-contain p-5 drop-shadow-[0_20px_30px_#000000aa]" />
            <span className="absolute left-3 top-2 font-display text-[11px] font-semibold tracking-[0.2em] text-sun">SUNLABS</span>
            <span className="absolute right-3 top-2"><Tag tone="sun">sample ad</Tag></span>
          </div>
          <div className="flex flex-col gap-3 p-5">
            {aida.map(function (a: AidaStep, i: number): ReactNode {
              const shown: string = i <= step ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-1";
              return (
                <div key={a.label} className={`grid grid-cols-[1rem_1fr] items-baseline gap-3 transition-all duration-300 ${shown}`}>
                  <span className="font-mono text-[11px] text-dim">{a.k}</span>
                  {a.link !== undefined ? (
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <a
                        href={SITE_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-sun px-4 py-2.5 font-mono text-sm font-medium text-ink-950 transition-colors hover:bg-cream"
                      >
                        {a.text}
                        <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                      </a>
                      <span className="font-mono text-xs text-dim">{a.link}</span>
                    </div>
                  ) : (
                    <p className={i === 0 ? "font-display text-2xl font-semibold leading-tight tracking-tight text-fg" : "text-sm leading-relaxed text-muted"}>{a.text}</p>
                  )}
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
}

export function AskSlide(): ReactNode {
  const amount: number = useCountUp(15000, 1400);
  const uses: [string, number][] = [
    ["first production run deposit", 9000],
    ["smaller Lumon prototype + camper testing", 2500],
    ["test units for reviewers", 2000],
    ["website, social ads & Kickstarter setup", 1500],
  ];
  return (
    <div className="grid min-h-full grid-cols-1 items-center gap-10 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <p className="font-mono text-sm text-muted">We're asking for</p>
        <div className="font-display text-7xl font-semibold tabular-nums tracking-tight text-sun 2xl:text-9xl">{money(amount)}</div>
        <p className="max-w-md text-lg leading-relaxed text-fg">
          to test a smaller Lumon, get honest reviews, and fund the first production run alongside our Kickstarter pre-orders.
        </p>
        <p className="font-display text-2xl text-muted">The sunny side of power.</p>
      </div>
      <Panel purpose="Where the $15,000 goes" className="p-6">
        <div className="flex flex-col gap-4">
          {uses.map(function (u: [string, number]): ReactNode {
            return (
              <div key={u[0]} className="flex flex-col gap-1.5 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-muted">{u[0]}</span>
                  <span className="text-fg">{money(u[1])}</span>
                </div>
                <div className="h-1.5 rounded-sm bg-ink-800">
                  <div className="h-full rounded-sm bg-sun/80" style={{ width: `${(u[1] / 15000) * 100}%` }} />
                </div>
              </div>
            );
          })}
          <div className="mt-2 flex justify-between border-t border-line pt-3 font-mono text-sm">
            <span className="text-dim">total</span>
            <span className="text-sun">{money(15000)}</span>
          </div>
        </div>
      </Panel>
    </div>
  );
}

export function SourcesSlide(): ReactNode {
  const [kind, setKind] = useState<string>("All");
  const list: Source[] = Object.values(SRC).filter(function (s: Source): boolean {
    return kind === "All" || s.kind === kind.toLowerCase();
  });
  return (
    <div className="flex min-h-full flex-col justify-center gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-4">
          <Title>References.</Title>
        </div>
        <Segmented options={["All", "Primary", "Secondary"]} value={kind} onChange={setKind} />
      </div>
      <Panel label={`references.bib (APA) · ${list.length} entries`} className="font-mono text-xs">
        <ol className="flex max-h-[55vh] flex-col overflow-y-auto">
          {list.map(function (s: Source, i: number): ReactNode {
            return (
              <li key={s.key} className="flex gap-4 border-b border-line/60 px-5 py-2.5 last:border-0">
                <span className="w-6 shrink-0 text-dim">{i + 1}</span>
                <span className="text-muted">
                  <span className="text-fg">{s.text}</span>{" "}
                  {s.url !== "" && <a href={s.url} target="_blank" rel="noreferrer" className="break-all text-sage hover:text-sun">{s.url}</a>}
                </span>
              </li>
            );
          })}
        </ol>
      </Panel>
      <div className="flex gap-3">
        <Cite href={FORM_URL}>survey form</Cite>
        <Cite href={SRC.responses.url}>survey responses</Cite>
        <Cite href={`${SITE_URL}/`}>product site</Cite>
      </div>
    </div>
  );
}
