# SUNLABS interactive pitch

> **This is a school project.** It was made for the BEP2OI Market Research Assignment. SUNLABS, its products and the $15,000 ask are part of the assignment. This is not a real company, product or investment offer.

An interactive investor pitch deck for SUNLABS and its two products: **Lumon**, a portable solar generator, and **Flora**, a solar umbrella. The assignment rubric rules out a "generic slideshow", so every slide has something to click, drag or filter: a Kickstarter calculator, a survey explorer, interview transcripts, a profit calculator and more.

## What's inside

- Business concept, launch plan, target customers and competitors
- Research plan, 6 customer interviews and a 10-person survey, with charts built from the raw responses
- Findings, the 4 Ps, pricing, an AIDA ad and the ask
- APA-style sources, cited inline throughout the deck

## Tech

React 19, Vite, Tailwind CSS v4 and TypeScript. The app lives in [`sunlabs-pitch/`](sunlabs-pitch).

## Running it

From `sunlabs-pitch/`:

```bash
npm install
```

```bash
cp .env.example .env
```

```bash
npm run dev
```

Interviewee names are kept private. They're read from `.env` (git-ignored) and show as "Interviewee 1" to "Interviewee 6" if left blank.

To build for production:

```bash
npm run build
```

## Controls

| Key | Action |
| --- | --- |
| ← / → or Space | Previous / next slide |
| Home / End | First / last slide |
| G | Slide grid |
| F | Fullscreen |

You can also swipe on touch screens, or jump to a slide with `#/n` in the URL.

## Disclaimer

This project was made for educational purposes only. Product images are taken from the SUNLABS product site made for the same assignment (https://sunlabs-psi.vercel.app). Survey and interview data were collected by the student for this assignment.
