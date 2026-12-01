# digvijayshelar.com

My portfolio, migrated off Framer hosting into a self-contained static site deployed on Vercel.

## What's in here

- `public/`: the complete site. There's one HTML file per page (24 pages plus `404.html`), and `public/_cdn/` holds every script, image, video and font the site uses. Nothing is loaded from Framer's servers.
- `scripts/mirror.mjs`: rebuilds `public/` from the published Framer site.
- `vercel.json`: clean URLs (`/work` serves `work.html`) and long-lived caching for `/_cdn/`.

The pages are Framer's own server-rendered output with its runtime, so every animation, hover, scroll effect, page transition and code component works the same as it did on Framer.

## Run locally

```bash
npm run dev
```

Then open http://localhost:4321.

## Updating the site

**Option A: keep designing in Framer.** Publish in Framer, then run:

```bash
npm run mirror
git add -A && git commit -m "Sync from Framer" && git push
```

Vercel deploys automatically on every push to `main`.

**Option B: edit directly.** Change files in `public/` and push.
