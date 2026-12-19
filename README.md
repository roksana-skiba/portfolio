# Roksana Skiba — Portfolio

Personal portfolio of Roksana Skiba, UX/UI designer and web developer from Cracow.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, static pages) + TypeScript
- Tailwind CSS 4: design tokens live in `app/globals.css`
- Motion for animations, Lucide for icons
- Fonts: Anton, Geist and Geist Mono, self-hosted through `next/font`
- Hosting: Vercel

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | What it does                      |
| ------------------- | --------------------------------- |
| `npm run dev`       | Development server                |
| `npm run build`     | Production build                  |
| `npm run lint`      | ESLint                            |
| `npm run typecheck` | TypeScript check                  |
| `npm run format`    | Prettier (sorts Tailwind classes) |

## Structure

```
app/            routes, layout, global styles, fonts
components/ui   shared pieces: Header, Footer, Logo, CopyEmail
components/home sections of the home page
content/        site copy (site.ts) and projects (MDX, coming next)
public/         images
```

## Environment variables

| Name                   | Where           | Purpose                                          |
| ---------------------- | --------------- | ------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Vercel          | Public URL; also turns on search-engine indexing |
| `RESEND_API_KEY`       | Vercel (secret) | Sending contact-form messages (coming later)     |

Secrets are never committed. Copy `.env.example` to `.env.local` for local work.
