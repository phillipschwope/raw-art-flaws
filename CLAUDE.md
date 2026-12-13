@AGENTS.md

# Project status — raw_art_flaws

_Last updated: 2026-12-13. Read this before touching anything — it reflects
the actual current state, not just what the code implies._

## Current state

- **Project:** `raw-art-flaws` — local site is fully restored from the
  production Vercel deployment and matches it exactly.
- **GitHub repo:** `phillipschwope/raw-art-flaws`, branch `main`.
- **Git remote:** connected over **SSH** (`git@github.com:...`), not HTTPS.
- **Vercel:** connected to this GitHub repo; **production branch is `main`**
  — every push to `main` triggers an automatic production deployment.
- **Domain:** `raw-art-flaws.com` → points at the `main` production
  deployment on Vercel.
- **Coming-soon mode is currently ACTIVE**, live on `raw-art-flaws.com`.
  Visible content, and nothing else (no nav, no images, no other pages):

  ```
  raw_art_flaws®
  more coming soon
  ```

- The current coming-soon commit (`Add coming soon mode`) **is already
  pushed to GitHub and deployed to production on Vercel** — this is live,
  not just local.

## Coming-soon mode — how it works, how to turn it off

- Switch: `src/lib/comingSoon.ts` → `export const COMING_SOON_MODE = true`.
- While `true`, the root layout (`src/app/layout.tsx`) renders only
  `src/components/system/ComingSoon.tsx` for **every** route — header,
  menu, footer, cursor and the real page content are all skipped, whatever
  URL is opened. `robots` is also set to `noindex, nofollow` while active.
- **Nothing about the full site was deleted or altered.** Every page,
  component, image and piece of content from the restored production
  source is untouched underneath this flag.
- **To bring the full site back:** set `COMING_SOON_MODE = false` in
  `src/lib/comingSoon.ts`, then go through the normal workflow below
  (local check → commit → push) to deploy it.

## Workflow for any future change — always in this order

1. Change code **locally**.
2. Check it at **`http://localhost:3000`** (`npm run dev`) — and ideally
   `npm run build` — before anything else.
3. Only once the local version is approved: `git commit`.
4. Then `git push`.
5. Vercel deploys `main` to production **automatically** on push — there
   is normally no separate manual deploy step.

**Never deploy (and never push) before the local version has been
explicitly approved.** If a manual `vercel --prod` is ever actually needed,
treat it as its own explicit step, not a default.

## Things that must never be committed

- `.env.local` — and any other `.env*` file carrying real secrets.
- `.vercel/` — local project link/config.
- `node_modules/`
- `.next/`
- No API keys, tokens, passwords or other secrets in any committed file.

All of the above are already covered by `.gitignore`; double-check
`git status` / `git diff --cached` before every commit regardless.

