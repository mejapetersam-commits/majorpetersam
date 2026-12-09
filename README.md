# Major Petersam — Personal Brand Website

A communication-led personal website for Major Petersam, built with **TanStack Start, React, TypeScript, Vite and Tailwind CSS**.

## Positioning

The site presents Major Petersam as a communication and media professional working across:

- Corporate hosting
- Panel moderation
- Commercial voice and media
- Communication training and facilitation

The Big Voice Ltd is presented as a separate event and production solutions business.

## Routes

- `/` — Home and brand positioning
- `/about` — Professional story and approach
- `/services` — Service descriptions and enquiry links
- `/portfolio` — Selected work and approved portrait photography
- `/media-kit` — Short and extended biography, portrait and downloadable short bio
- `/contact` — Enquiry form with email handoff and direct contact links

## Development

Requirements: Bun (lockfile is `bun.lock`).

```bash
bun install
bun run dev
bun run lint
bun run build
```

The build script runs `vite build` followed by `scripts/vercel-output.mjs`. The latter assembles the Vercel Build Output API layout when building on Vercel; preserve it.

## Content updates

- Service descriptions, selected work, client names and biography copy live in `src/lib/content.ts`.
- Approved photography lives in `src/assets/`.
- The downloadable short biography lives in `public/major-petersam-bio.txt`.
- Navigation is maintained in `src/components/SiteHeader.tsx`.

Only publish client names, project descriptions, testimonials, footage and logos that have been verified and are approved for public use. The portfolio intentionally does not fabricate testimonials or claim that a showreel exists until approved audio/video assets are supplied.

## Enquiries

The contact form prepares an email using the visitor's default email application. It does not store submissions on a server. WhatsApp and email remain available as direct alternatives.

## Deployment

The project is connected to Vercel through Git. Pushes to the configured production branch trigger production deployment; non-production branches can be used for preview deployments. Keep the existing Vercel project settings and deployment output script intact.
