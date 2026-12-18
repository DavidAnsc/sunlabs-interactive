# SUNLABS interactive pitch

An interactive investor pitch deck for SUNLABS (Lumon portable solar generator, Flora solar umbrella), built for the BEP2OI Market Research Assignment. The rubric forbids a "generic slideshow", so every slide has something to click, drag or filter.

The app lives in `sunlabs-pitch/` (React 19 + Vite + Tailwind CSS v4, TypeScript).

## Commands

Run from `sunlabs-pitch/`:

```bash
npm install
cp .env.example .env   # then fill in the interviewee names
npm run dev      # dev server
npm run build    # tsc -b && vite build
npx tsc -b       # type-check only
```

## Structure

- `src/App.tsx`: deck engine. Holds the `slides` array (title, section, speaker notes, component), keyboard nav (←/→/space, Home/End, G grid, N notes, F fullscreen), swipe, `#/n` hash routing, progress bar.
- `src/slides/intro.tsx`: title, problem, business concept, launch plan (Kickstarter calculator), customers, competitors.
- `src/slides/research.tsx`: research plan, interviews, survey explorer, voice of customer, findings & fixes, 4 Ps, price (profit calculator), AIDA ad, the ask, sources.
- `src/ui.tsx`: shared primitives (`Panel`, `Kicker`, `Title`, `Tag`, `Segmented`, `Slider`, `BarChart`, `Typewriter`, `Cite`, `Src`, `useCountUp`, `money`).
- `src/data/survey.ts`: raw Google Form responses (n = 10) plus per-question headline and takeaway text. Charts are tallied from this data at runtime.
- `src/data/interviews.ts`: the 6 interview transcripts. Interviewee names are private: they come from `VITE_INTERVIEWEE_1`…`_6` in `sunlabs-pitch/.env` (git-ignored) and fall back to "Interviewee n". Never commit real names.
- `src/data/sources.ts`: APA references keyed by id; render inline citations with `<Src id="..." />`.
- `src/index.css`: Tailwind `@theme` with all colours, fonts and keyframes.

## Content rules

- Slide content comes from the student's Google Doc ("Marketing assignment"), the survey responses sheet and the product site https://sunlabs-psi.vercel.app. Don't invent stats; any number shown must trace back to `src/data/*` or a cited source.
- Any headline count (e.g. "5 of 10") must match the raw data in `survey.ts` / `interviews.ts`. Recount after editing data.
- Known placeholders not from the doc: the $15,000 ask and its split (`AskSlide`), and the cost inputs in `PriceSlide`.
- Product images are hotlinked from `https://sunlabs-psi.vercel.app/assets/`.

## Style

- Technical, dark, muted take on the product site: near-black greens, muted yellow accent (`sun`), mono labels (JetBrains Mono) with Space Grotesk headings.
- Use only the theme colours from `src/index.css` (`ink-*`, `line`, `fg`, `muted`, `dim`, `sun`, `sun-dim`, `cream`, `moss`, `rust`, `sage`). New colours go in `@theme` as lowercase hex.
- Labels are lowercase mono text (e.g. `part 5 · price`), never all-caps little headers.

## Code conventions

- Two-space indentation, double quotes, semicolons everywhere.
- Declare functions with the `function` keyword, never arrow functions assigned to constants (callbacks are `function (): void { ... }` too).
- Strict types on every constant, variable, parameter and return.
- Tailwind utility classes only; no CSS files beyond `index.css` theme setup.
- Only change what's asked; no drive-by refactors or import cleanups.
