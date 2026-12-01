// Mirrors the published Framer site into ./public so it can be hosted anywhere.
// Usage: node scripts/mirror.mjs
// Re-run any time you publish changes in Framer to refresh the copy.
import fs from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://digvijayshelar.com";
const CDN = "https://framerusercontent.com";
const OUT = path.resolve("public");
const TEXT_EXT = /\.(m?js|css|json|html|svg|txt)$/i;

const done = new Set();
const queue = [];
const failures = [];
const dynamicImages = new Set();

function localPathFor(url) {
  const u = new URL(url);
  let p = decodeURIComponent(u.pathname);
  if (p.endsWith("/")) p += "index";
  return path.join(OUT, "_cdn", p);
}

function enqueue(url) {
  url = url.replace(/[\\]+$/, "");
  try {
    const u = new URL(url);
    if (u.host !== "framerusercontent.com") return;
    u.search = "";
    u.hash = "";
    const key = u.toString();
    if (done.has(key)) return;
    done.add(key);
    queue.push(key);
  } catch {}
}

function scan(text, baseUrl) {
  // absolute CDN urls (plain or JSON-escaped)
  const norm = text.replace(/\\\//g, "/").replace(/\\u002F/gi, "/");
  for (const m of norm.matchAll(/https:\/\/framerusercontent\.com\/[^"'`\s)<>,\\]+/g)) enqueue(m[0]);
  for (const m of norm.matchAll(OFFLOAD)) enqueue(`${CDN}/assets/${m[1]}`);
  // relative module imports
  if (baseUrl) {
    for (const m of text.matchAll(/["'`](\.{1,2}\/[^"'`\s]+?\.(?:mjs|js|css|json|wasm))["'`]/g)) {
      enqueue(new URL(m[1], baseUrl).toString());
    }
  }
}

// Framer's offloaded video CDN: .../<uuid>/<uuid>_<assetName> is the same file as framerusercontent.com/assets/<assetName>
const OFFLOAD = /https:\/\/offload-assets\.framercoder\.com\/[0-9a-f-]+\/[0-9a-f-]+_([A-Za-z0-9_-]+\.[a-z0-9]+)/g;

function rewrite(text) {
  return text
    .replace(OFFLOAD, "/_cdn/assets/$1")
    .replaceAll("https://framerusercontent.com/", "/_cdn/")
    .replaceAll("https:\\/\\/framerusercontent.com\\/", "\\/_cdn\\/")
    .replaceAll("https://framerusercontent.com", "/_cdn");
}

async function fetchRetry(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (site-mirror)" } });
      if (r.ok || r.status === 404) return r;
    } catch {}
    await new Promise((r) => setTimeout(r, 500 * (i + 1)));
  }
  throw new Error("failed " + url);
}

function cleanHtml(html) {
  return rewrite(html)
    // Framer's own analytics + on-page editor bar are tied to Framer hosting
    .replace(/<script[^>]*events\.framer\.com[^>]*><\/script>/g, "")
    .replace(/<script>try\{if\(localStorage\.getItem\("__framer_force_showing_editorbar_since"\)\)[\s\S]*?<\/script>/g, "");
}

async function savePage(route) {
  const url = ORIGIN + route;
  const r = await fetchRetry(url);
  const html = await r.text();
  scan(html, null);
  const file = route === "/" ? "index.html" : route.slice(1) + ".html";
  await fs.mkdir(path.dirname(path.join(OUT, file)), { recursive: true });
  await fs.writeFile(path.join(OUT, file), cleanHtml(html));
  console.log("page", route, r.status);
}

async function saveAsset(url) {
  const r = await fetchRetry(url);
  if (!r.ok) { failures.push(url + " " + r.status); return; }
  const file = localPathFor(url);
  await fs.mkdir(path.dirname(file), { recursive: true });
  const ct = r.headers.get("content-type") || "";
  if (TEXT_EXT.test(url) || /javascript|css|json|svg|text/.test(ct)) {
    const text = await r.text();
    scan(text, url);
    // Code components that build image URLs at runtime, e.g. e=>`https://framerusercontent.com/images/${e}.png`
    for (const m of text.matchAll(/https:\/\/framerusercontent\.com\/images\/\$\{[^}]+\}(\.[a-z0-9]+)?`/g)) {
      const ext = m[1] || "";
      for (const id of text.matchAll(/[`"']([A-Za-z0-9_-]{20,40}(?:\.(?:png|jpe?g|webp|gif|svg|avif))?)[`"']/g)) {
        const name = /\.[a-z]+$/.test(id[1]) ? id[1] : id[1] + ext;
        dynamicImages.add(`${CDN}/images/${name}`);
      }
    }
    // Disable Framer's on-page editor bar (only works on Framer hosting)
    const out = rewrite(text)
      .replace(/EditorBar:[A-Za-z_$][\w$]*===void 0\?/g, "EditorBar:!0?")
      // Custom code that treats only http(s) URLs as absolute: our rewritten /_cdn/ paths are absolute too
      .replaceAll("/^(https?:|data:)/", "/^(https?:|data:|\\/)/");
    await fs.writeFile(file, out);
  } else {
    await fs.writeFile(file, Buffer.from(await r.arrayBuffer()));
  }
}

async function main() {
  await fs.rm(OUT, { recursive: true, force: true });
  await fs.mkdir(OUT, { recursive: true });

  const sitemap = await (await fetchRetry(ORIGIN + "/sitemap.xml")).text();
  const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  for (const route of routes) await savePage(route);

  // 404 page
  const nf = await fetchRetry(ORIGIN + "/__not_found__");
  const nfHtml = await nf.text();
  scan(nfHtml, null);
  await fs.writeFile(path.join(OUT, "404.html"), cleanHtml(nfHtml));

  for (const f of ["robots.txt", "sitemap.xml"]) {
    const r = await fetchRetry(ORIGIN + "/" + f);
    if (r.ok) await fs.writeFile(path.join(OUT, f), await r.text());
  }

  let n = 0;
  const workers = Array.from({ length: 12 }, async () => {
    while (queue.length) {
      const url = queue.shift();
      try { await saveAsset(url); } catch (e) { failures.push(String(e)); }
      if (++n % 50 === 0) console.log("assets", n, "queued", queue.length);
    }
  });
  // queue grows while scanning, so loop until drained
  while (queue.length) await Promise.all(workers.splice(0));
  while (queue.length) {
    await Promise.all(Array.from({ length: 12 }, async () => {
      while (queue.length) {
        const url = queue.shift();
        try { await saveAsset(url); } catch (e) { failures.push(String(e)); }
      }
    }));
  }
  // Candidate ids for runtime-built image URLs: keep the ones that exist
  let dyn = 0;
  const cands = [...dynamicImages].filter((u) => !done.has(u));
  await Promise.all(Array.from({ length: 12 }, async () => {
    while (cands.length) {
      const url = cands.shift();
      try {
        const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (site-mirror)" } });
        if (!r.ok) continue;
        const file = localPathFor(url);
        await fs.mkdir(path.dirname(file), { recursive: true });
        await fs.writeFile(file, Buffer.from(await r.arrayBuffer()));
        done.add(url); dyn++;
      } catch {}
    }
  }));
  console.log("runtime-built images", dyn);
  console.log("total assets", done.size, "routes", routes.length);
  if (failures.length) console.log("FAILURES:\n" + failures.join("\n"));
}

main();
