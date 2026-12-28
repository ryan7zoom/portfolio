# Yeasin Mehadhi portfolio

Source code for [yeasinm.vercel.app](https://yeasinm.vercel.app).

A small research-focused portfolio. It brings together one interactive result from an LLM security experiment, three selected projects with real charts or screenshots, a list of PDF reports, and contact links.

![Portfolio preview](public/og.png)

## What is on the site

- **Can a small open LLM keep a secret?** An interactive summary of 24 prompts under four conditions: baseline, stronger system instruction, output filter and both. Uses the saved experiment data.
- **Missing-View Benchmark**: a chart drawn from the original three-seed results.
- **LocalBlock**: an Android app blocker with a strict mode timer.
- **OraclePitch**: a live football forecasting dashboard.
- **Reports and notes**: PDF writeups for the LLM security experiment, the SynthID watermark study and the NumPy micro-transformer.
- **About and contact**: links to GitHub, LinkedIn, email and the current CV.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

## Editing content

Project names, links, descriptions and report entries live in [`src/lib/constants.ts`](src/lib/constants.ts). Page section text is in [`src/app/page.tsx`](src/app/page.tsx). The interactive experiment is in [`src/components/SecretLab.tsx`](src/components/SecretLab.tsx).

The image files in `public/images` were built from the project results and screenshots. The PDFs in `public/papers` are the original reports. The CV is in `public/Yeasin_Mehadhi_CV.pdf`.

## Stack

- Next.js 16 and React 19
- TypeScript
- Plain CSS with custom properties
- `lucide-react` icons
- Deployed on Vercel

## Accessibility and motion

The page uses semantic headings, alt text and focus styles. The only animation beyond a short page-load rise is the optional result selector. `prefers-reduced-motion` turns animations and smooth scrolling off.
