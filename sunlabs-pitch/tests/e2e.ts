// Automated interaction audit for the SUNLABS pitch deck.
// Drives every slider and button on every slide, at several viewport sizes,
// and reports truncated text, unclickable controls, layout overflow,
// broken values (NaN, undefined), failed images and console errors.
//
// Usage (dev server must be running):
//   npm run test:e2e
//   BASE_URL=http://localhost:5180 npm run test:e2e
//   HEADED=1 npm run test:e2e          # watch it run
//   VIEWPORTS=desktop npm run test:e2e # one size only
import { chromium } from "playwright-core";
import type { Browser, ConsoleMessage, Locator, Page } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";

type Level = "error" | "warn";

type Issue = {
  level: Level;
  kind: string;
  viewport: string;
  slide: number;
  step: string;
  target: string;
  detail: string;
};

type RawIssue = {
  level: Level;
  kind: string;
  target: string;
  detail: string;
};

type Viewport = {
  name: string;
  width: number;
  height: number;
};

const BASE_URL: string = process.env.BASE_URL ?? "http://localhost:5173";
const HEADED: boolean = process.env.HEADED === "1";
const SETTLE_MS: number = 450;
const FIRST_PAINT_MS: number = 1400;
const ALL_VIEWPORTS: Viewport[] = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1280, height: 720 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "mobile", width: 390, height: 844 },
];
const VIEWPORT_FILTER: string[] = (process.env.VIEWPORTS ?? "").split(",").filter(function (v: string): boolean { return v !== ""; });
const VIEWPORTS: Viewport[] = VIEWPORT_FILTER.length === 0
  ? ALL_VIEWPORTS
  : ALL_VIEWPORTS.filter(function (v: Viewport): boolean { return VIEWPORT_FILTER.includes(v.name); });

const issues: Issue[] = [];
const seen: Set<string> = new Set<string>();

function record(raw: RawIssue, viewport: string, slide: number, step: string): void {
  const key: string = `${viewport}|${slide}|${raw.kind}|${raw.target}|${raw.detail}`;
  if (seen.has(key)) {
    return;
  }
  seen.add(key);
  issues.push({ ...raw, viewport, slide, step });
}

// Runs inside the page. Must be self-contained (no outer references).
function auditDom(): RawIssue[] {
  const out: RawIssue[] = [];
  const vw: number = document.documentElement.clientWidth;
  const root: HTMLElement | null = document.querySelector("main");
  if (root === null) {
    return [{ level: "error", kind: "no-main", target: "main", detail: "slide container missing" }];
  }

  function describe(el: Element): string {
    const tag: string = el.tagName.toLowerCase();
    const text: string = (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 50);
    const aria: string | null = el.getAttribute("aria-label");
    return `${tag}${aria !== null ? `[aria-label="${aria}"]` : ""} "${text}"`;
  }

  function isVisible(el: Element): boolean {
    const r: DOMRect = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) {
      return false;
    }
    const cs: CSSStyleDeclaration = getComputedStyle(el);
    return cs.visibility !== "hidden" && cs.display !== "none" && Number(cs.opacity) > 0.05;
  }

  const all: Element[] = Array.from(root.querySelectorAll("*"));

  for (const el of all) {
    if (!(el instanceof HTMLElement) || !isVisible(el)) {
      continue;
    }
    const cs: CSSStyleDeclaration = getComputedStyle(el);
    const text: string = (el.innerText ?? "").trim();

    // Truncated / clipped text.
    if (text !== "") {
      const clipsX: boolean = cs.overflowX === "hidden" || cs.overflowX === "clip" || cs.textOverflow === "ellipsis";
      const clipsY: boolean = cs.overflowY === "hidden" || cs.overflowY === "clip" || cs.webkitLineClamp !== "none";
      if (clipsX && el.scrollWidth > el.clientWidth + 1) {
        out.push({ level: "error", kind: "truncated-x", target: describe(el), detail: `scrollWidth ${el.scrollWidth} > clientWidth ${el.clientWidth}` });
      }
      if (clipsY && el.scrollHeight > el.clientHeight + 1 && el.clientHeight > 0) {
        out.push({ level: "error", kind: "truncated-y", target: describe(el), detail: `scrollHeight ${el.scrollHeight} > clientHeight ${el.clientHeight}` });
      }
    }

    // Leaf text that spills out of its parent box horizontally.
    const hasOwnText: boolean = Array.from(el.childNodes).some(function (n: ChildNode): boolean {
      return n.nodeType === Node.TEXT_NODE && (n.textContent ?? "").trim() !== "";
    });
    if (hasOwnText) {
      const r: DOMRect = el.getBoundingClientRect();
      // Content inside a horizontal scroll box (e.g. a wide table) is reachable by scrolling it.
      let inScrollX: boolean = false;
      for (let p: HTMLElement | null = el.parentElement; p !== null && p !== root; p = p.parentElement) {
        const ox: string = getComputedStyle(p).overflowX;
        if ((ox === "auto" || ox === "scroll") && p.scrollWidth > p.clientWidth) {
          inScrollX = true;
          break;
        }
      }
      if (!inScrollX && (r.right > vw + 1 || r.left < -1)) {
        out.push({ level: "error", kind: "offscreen-x", target: describe(el), detail: `spans ${Math.round(r.left)}..${Math.round(r.right)} in ${vw}px viewport` });
      }
      const ownText: string = Array.from(el.childNodes)
        .filter(function (n: ChildNode): boolean { return n.nodeType === Node.TEXT_NODE; })
        .map(function (n: ChildNode): string { return n.textContent ?? ""; })
        .join("");
      if (/\bNaN\b|\bundefined\b|\bInfinity\b|\[object |\bnull\b/.test(ownText)) {
        out.push({ level: "error", kind: "bad-value", target: describe(el), detail: `renders "${ownText.trim().slice(0, 60)}"` });
      }
    }
  }

  // Interactive targets: hit-testing and size.
  const controls: Element[] = Array.from(root.querySelectorAll("button, a[href], input, select, [role=radio], [role=button]"));
  // Visible box of an element after clipping by every scrolling/clipping ancestor.
  function clipBox(el: Element): { top: number; bottom: number; left: number; right: number } {
    const box: { top: number; bottom: number; left: number; right: number } = { top: 0, bottom: window.innerHeight, left: 0, right: vw };
    let p: Element | null = el.parentElement;
    while (p !== null) {
      const pcs: CSSStyleDeclaration = getComputedStyle(p);
      if (pcs.overflowX !== "visible" || pcs.overflowY !== "visible") {
        const pr: DOMRect = p.getBoundingClientRect();
        box.top = Math.max(box.top, pr.top);
        box.bottom = Math.min(box.bottom, pr.bottom);
        box.left = Math.max(box.left, pr.left);
        box.right = Math.min(box.right, pr.right);
      }
      p = p.parentElement;
    }
    return box;
  }

  for (const el of controls) {
    if (!isVisible(el)) {
      continue;
    }
    const r: DOMRect = el.getBoundingClientRect();
    // Wrapped inline links have several line boxes; hit-test the first one.
    const first: DOMRect = el.getClientRects()[0] ?? r;
    const clip: { top: number; bottom: number; left: number; right: number } = clipBox(el);
    const inView: boolean = first.top >= clip.top && first.bottom <= clip.bottom && first.left >= clip.left && first.right <= clip.right;
    if (inView) {
      const x: number = first.left + first.width / 2;
      const y: number = first.top + first.height / 2;
      const hit: Element | null = document.elementFromPoint(x, y);
      if (hit === null || (hit !== el && !el.contains(hit))) {
        out.push({ level: "error", kind: "covered", target: describe(el), detail: `center is covered by ${hit === null ? "nothing" : describe(hit)}` });
      }
    }
    const isRange: boolean = el instanceof HTMLInputElement && el.type === "range";
    const minSide: number = isRange ? r.width : Math.min(r.width, r.height);
    if (minSide < 20 && el.tagName.toLowerCase() !== "a") {
      out.push({ level: "warn", kind: "small-target", target: describe(el), detail: `${Math.round(r.width)}x${Math.round(r.height)}px (< 20px)` });
    }
  }

  // Images.
  for (const img of Array.from(document.querySelectorAll("img"))) {
    if (img.complete && img.naturalWidth === 0) {
      out.push({ level: "error", kind: "broken-image", target: img.src, detail: img.alt === "" ? "no alt" : `alt="${img.alt}"` });
    }
  }

  // Page-level horizontal overflow.
  if (document.documentElement.scrollWidth > vw + 1) {
    out.push({ level: "error", kind: "page-overflow-x", target: "document", detail: `scrollWidth ${document.documentElement.scrollWidth} > ${vw}` });
  }
  if (root.scrollWidth > root.clientWidth + 1) {
    out.push({ level: "error", kind: "slide-overflow-x", target: "main", detail: `scrollWidth ${root.scrollWidth} > ${root.clientWidth}` });
  }
  // A presenter on a laptop/desktop shouldn't have to scroll; phones are expected to.
  if (vw >= 1024 && root.scrollHeight > root.clientHeight + 4) {
    out.push({ level: "warn", kind: "slide-needs-scroll", target: "main", detail: `content ${root.scrollHeight}px in ${root.clientHeight}px` });
  }
  return out;
}

async function audit(page: Page, vp: Viewport, slide: number, step: string): Promise<void> {
  const raw: RawIssue[] = await page.evaluate(auditDom);
  for (const r of raw) {
    record(r, vp.name, slide, step);
  }
}

async function label(loc: Locator): Promise<string> {
  const t: string = (await loc.innerText().catch(function (): string { return ""; })).replace(/\s+/g, " ").trim();
  return t.slice(0, 40) || (await loc.getAttribute("aria-label")) || "(no text)";
}

async function exerciseSliders(page: Page, vp: Viewport, slide: number): Promise<number> {
  const sliders: Locator = page.locator("main input[type=range]");
  const count: number = await sliders.count();
  for (let i: number = 0; i < count; i += 1) {
    const s: Locator = sliders.nth(i);
    const min: number = Number(await s.getAttribute("min"));
    const max: number = Number(await s.getAttribute("max"));
    const stepAttr: number = Number((await s.getAttribute("step")) ?? "1");
    const mid: number = min + Math.round((max - min) / 2 / stepAttr) * stepAttr;
    const original: string = await s.inputValue();
    for (const v of [min, mid, max]) {
      await s.fill(String(v));
      const now: string = await s.inputValue();
      if (Number(now) !== v) {
        record({ level: "error", kind: "slider-stuck", target: `slider #${i + 1}`, detail: `set ${v}, reads ${now}` }, vp.name, slide, `slider ${i + 1}=${v}`);
      }
      await page.waitForTimeout(SETTLE_MS);
      await audit(page, vp, slide, `slider ${i + 1}=${v}`);
    }
    // Real drag with the mouse, not just programmatic fill.
    await s.scrollIntoViewIfNeeded();
    const box: { x: number; y: number; width: number; height: number } | null = await s.boundingBox();
    if (box !== null) {
      const before: string = await s.inputValue();
      await page.mouse.move(box.x + 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * 0.5, box.y + box.height / 2, { steps: 8 });
      await page.mouse.up();
      const after: string = await s.inputValue();
      if (before === after && Number(before) !== mid) {
        record({ level: "error", kind: "slider-drag-dead", target: `slider #${i + 1}`, detail: "mouse drag did not change the value" }, vp.name, slide, `drag slider ${i + 1}`);
      }
      await page.waitForTimeout(SETTLE_MS);
      await audit(page, vp, slide, `drag slider ${i + 1}`);
    }
    await s.fill(original);
  }
  return count;
}

async function exerciseButtons(page: Page, vp: Viewport, slide: number): Promise<number> {
  const buttons: Locator = page.locator("main button");
  let clicked: number = 0;
  // Re-query each time: clicking can add or remove buttons.
  for (let i: number = 0; i < (await buttons.count()) && i < 80; i += 1) {
    const b: Locator = buttons.nth(i);
    if (!(await b.isVisible())) {
      continue;
    }
    const name: string = await label(b);
    const url: string = page.url();
    try {
      await b.hover({ timeout: 1500 });
      await b.click({ timeout: 2500 });
      clicked += 1;
    } catch (e: unknown) {
      const msg: string = (e instanceof Error ? e.message : String(e)).split("\n").find(function (l: string): boolean { return l.includes("intercepts") || l.includes("outside") || l.includes("not stable") || l.includes("Timeout"); }) ?? "click failed";
      record({ level: "error", kind: "unclickable", target: `button "${name}"`, detail: msg.trim().slice(0, 160) }, vp.name, slide, `click "${name}"`);
      continue;
    }
    await page.waitForTimeout(SETTLE_MS);
    if (page.url() !== url) {
      // A button navigated away from the slide; come back.
      await page.goto(url);
      await page.waitForTimeout(FIRST_PAINT_MS);
    }
    await audit(page, vp, slide, `click "${name}"`);
  }
  return clicked;
}

async function exerciseHovers(page: Page, vp: Viewport, slide: number): Promise<void> {
  // Rows and cards that react on hover (cursor: pointer but not a button).
  const handles: number = await page.evaluate(function (): number {
    let n: number = 0;
    document.querySelectorAll("main *").forEach(function (el: Element): void {
      el.removeAttribute("data-e2e-hover");
      if (el.closest("button, a, input") === null && getComputedStyle(el).cursor === "pointer") {
        el.setAttribute("data-e2e-hover", String(n));
        n += 1;
      }
    });
    return n;
  });
  for (let i: number = 0; i < handles && i < 40; i += 1) {
    const el: Locator = page.locator(`[data-e2e-hover="${i}"]`);
    try {
      await el.hover({ timeout: 1500 });
    } catch {
      record({ level: "error", kind: "unhoverable", target: `hover target #${i}`, detail: "pointer could not reach element" }, vp.name, slide, `hover ${i}`);
      continue;
    }
    await page.waitForTimeout(150);
    await audit(page, vp, slide, `hover ${i}`);
  }
}

async function testDeckChrome(page: Page, vp: Viewport, total: number): Promise<void> {
  await page.goto(`${BASE_URL}/#/1`);
  await page.waitForTimeout(600);
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(200);
  if (!page.url().endsWith("#/2")) {
    record({ level: "error", kind: "nav", target: "ArrowRight", detail: `expected #/2, got ${page.url()}` }, vp.name, 0, "keyboard");
  }
  await page.keyboard.press("End");
  await page.waitForTimeout(200);
  if (!page.url().endsWith(`#/${total}`)) {
    record({ level: "error", kind: "nav", target: "End", detail: `expected #/${total}, got ${page.url()}` }, vp.name, 0, "keyboard");
  }
  await page.keyboard.press("Home");
  await page.waitForTimeout(200);
  if (!page.url().endsWith("#/1")) {
    record({ level: "error", kind: "nav", target: "Home", detail: `expected #/1, got ${page.url()}` }, vp.name, 0, "keyboard");
  }
  await page.keyboard.press("g");
  await page.waitForTimeout(200);
  const cards: Locator = page.locator("div.z-30 button");
  if ((await cards.count()) !== total) {
    record({ level: "error", kind: "nav", target: "grid", detail: `grid shows ${await cards.count()} cards, expected ${total}` }, vp.name, 0, "grid");
  } else {
    await cards.nth(total - 1).click();
    await page.waitForTimeout(200);
    if (!page.url().endsWith(`#/${total}`)) {
      record({ level: "error", kind: "nav", target: "grid card", detail: "clicking last card did not open it" }, vp.name, 0, "grid");
    }
  }
  for (const name of ["grid", "← prev", "next →"]) {
    const b: Locator = page.locator("header button, footer button").filter({ hasText: name });
    if ((await b.count()) > 0 && (await b.first().isEnabled())) {
      try {
        await b.first().click({ timeout: 2000 });
        await page.keyboard.press("Escape");
      } catch {
        record({ level: "error", kind: "unclickable", target: `chrome "${name}"`, detail: "deck control not clickable" }, vp.name, 0, "chrome");
      }
    }
  }
}

async function run(): Promise<void> {
  const browser: Browser = await chromium.launch({ channel: "chrome", headless: !HEADED });
  const started: number = Date.now();
  let totalSlides: number = 0;
  let slidersMoved: number = 0;
  let buttonsClicked: number = 0;

  for (const vp of VIEWPORTS) {
    const page: Page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    let currentSlide: number = 0;
    page.on("console", function (m: ConsoleMessage): void {
      if (m.type() === "error" || m.type() === "warning") {
        record({ level: m.type() === "error" ? "error" : "warn", kind: `console-${m.type()}`, target: "console", detail: m.text().slice(0, 200) }, vp.name, currentSlide, "console");
      }
    });
    page.on("pageerror", function (e: Error): void {
      record({ level: "error", kind: "page-error", target: "window", detail: e.message.slice(0, 200) }, vp.name, currentSlide, "runtime");
    });

    await page.goto(`${BASE_URL}/#/1`);
    totalSlides = Number((await page.locator("header span.tabular-nums").innerText()).split("/")[1]);
    process.stdout.write(`\n${vp.name} ${vp.width}x${vp.height}: ${totalSlides} slides\n`);

    for (let n: number = 1; n <= totalSlides; n += 1) {
      currentSlide = n;
      await page.goto(`${BASE_URL}/#/${n}`);
      await page.reload();
      await page.waitForTimeout(FIRST_PAINT_MS);
      await audit(page, vp, n, "load");
      const s: number = await exerciseSliders(page, vp, n);
      const b: number = await exerciseButtons(page, vp, n);
      await exerciseHovers(page, vp, n);
      slidersMoved += s;
      buttonsClicked += b;
      process.stdout.write(`  #${String(n).padStart(2, "0")} sliders ${s}, buttons ${b}\n`);
    }
    currentSlide = 0;
    await testDeckChrome(page, vp, totalSlides);
    await page.close();
  }
  await browser.close();

  const errors: Issue[] = issues.filter(function (i: Issue): boolean { return i.level === "error"; });
  const warns: Issue[] = issues.filter(function (i: Issue): boolean { return i.level === "warn"; });
  mkdirSync("tests/report", { recursive: true });
  writeFileSync("tests/report/e2e-report.json", JSON.stringify({ baseUrl: BASE_URL, totalSlides, slidersMoved, buttonsClicked, issues }, null, 2));

  process.stdout.write(`\n${slidersMoved} slider passes, ${buttonsClicked} clicks, ${((Date.now() - started) / 1000).toFixed(0)}s\n`);
  for (const i of [...errors, ...warns]) {
    process.stdout.write(`[${i.level}] ${i.viewport} #${i.slide} ${i.kind} · ${i.target} · ${i.detail} (after: ${i.step})\n`);
  }
  process.stdout.write(`\n${errors.length} errors, ${warns.length} warnings · full report: tests/report/e2e-report.json\n`);
  process.exit(errors.length > 0 ? 1 : 0);
}

void run();
