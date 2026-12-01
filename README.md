# digvijayshelar.com

My portfolio. It's a self-contained static site hosted on Vercel, with no dependency on Framer's servers.

## What's in here

- `public/`: the complete site.
  - One HTML file per page: `index.html` is `/`, `work.html` is `/work`, and so on (24 pages).
  - `404.html`: the custom "page not found" page.
  - `_cdn/`: every script, image, video and font the pages use.
  - `_vendor/hero-icons/`: icons used by the icon component.
- `vercel.json`: clean URLs (`/work` serves `work.html`) and long-lived caching for `/_cdn/`.

Every push to `main` deploys to production automatically.

## Run locally

```bash
npm run dev
```

Then open http://localhost:4321.

## Editing

- **Text:** each page's text is in its HTML file, and also in that page's script module in `public/_cdn/sites/…/`, which re-renders the page in the browser. When you change text, change it in both places.
- **Images and videos:** replace the file in `public/_cdn/images/` or `public/_cdn/assets/` and keep the same file name.
- **New pages or larger layout changes:** the pages are compiled output, so the cleanest route is rebuilding them as source components (for example, Next.js or Astro).

## Notes

- Some font links in the original pages contain stray `&#x27;` or `&quot;` characters and return 404. That bug was already on the Framer site; fixing those links is safe.
