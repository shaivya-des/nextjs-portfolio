# Shaivya Shashwat - Portfolio

Production-ready Next.js portfolio. Built with Next.js 14 (App Router), TypeScript, and zero external UI libraries.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Building for Production

```bash
npm run build
```

Output is in `/out` — ready for Vercel, Netlify, or any static host.

## Deploying to Vercel

1. Push to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. No config needed — Next.js auto-detected

## Adding your resume

Replace `public/assets/resume.pdf` with your actual resume PDF.

## Updating LinkedIn / Dribbble URLs

Search for `linkedin.com` and `dribbble.com` in the `components/Footer.tsx` file and replace with your real profile URLs.

## Project Structure

```
app/
  page.tsx                    # Homepage
  about/page.tsx              # About page
  case-studies/
    healos/page.tsx
    legalclerk/page.tsx
    openmic/page.tsx
    salesroleplay/page.tsx
    arnifi-design-system/page.tsx
    arnifi-motion/page.tsx
components/
  Nav.tsx                     # Sticky nav with typing animation
  Footer.tsx                  # Footer with live clock
  ProjectRow.tsx              # Accordion project row
hooks/
  useScrollReveal.ts          # IntersectionObserver scroll reveal
public/
  assets/                     # All images and videos
```

## Design System

- **Fonts**: Archivo (headings) + IBM Plex Mono (captions/labels) + Lora (display)
- **Background**: #F2F0EA (warm neutral)
- **Dark**: #141414
- **Accent**: #B4451F (orange)
- **Radius**: 0px (intentionally sharp)
