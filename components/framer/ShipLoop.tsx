// @ts-nocheck — the animation script is ported verbatim from the standalone HTML version
"use client"
// Request: "replace this in place" — swap the Figma/Claude/GitHub/Vercel logo row in the hero
// for the looping mascot animation (Figma designs -> Claude develops -> GitHub commits -> Vercel deploys).
// GSAP is loaded at runtime from jsDelivr (Framer code files can only bundle react/framer/framer-motion).
import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "@/lib/framer-compat"
import { useInView } from "motion/react"

interface ShipLoopProps {
    theme: "light" | "dark" | "auto"
    speed: number
    showCaptions: boolean
    captionColor: string
    captionFont: React.CSSProperties
    style?: React.CSSProperties
}


const CSS = ".shiploop { --ink:#1f2328; --ink-contrast:#fff; --card:#fff; --card-stroke:#d8d8d8; --block:#d9d9d9; --shadow:rgba(0,0,0,.10); --pill:#fff; --pill-stroke:#e3e3e3; --pill-text:#1f2328; }\n.shiploop[data-theme=\"dark\"] { --ink:#f0f6fc; --ink-contrast:#0d1117; --card:#161b22; --card-stroke:#30363d; --block:#3a414a; --shadow:rgba(255,255,255,.08); --pill:#161b22; --pill-stroke:#30363d; --pill-text:#f0f6fc; }\n@media (prefers-color-scheme: dark) { .shiploop[data-theme=\"auto\"] { --ink:#f0f6fc; --ink-contrast:#0d1117; --card:#161b22; --card-stroke:#30363d; --block:#3a414a; --shadow:rgba(255,255,255,.08); --pill:#161b22; --pill-stroke:#30363d; --pill-text:#f0f6fc; } }\n.shiploop svg { display:block; overflow:visible; }\n.shiploop .caption { font-size:30px; font-weight:600; text-anchor:middle; letter-spacing:.08em; text-transform:uppercase; }\n.shiploop .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }\n.shiploop:not(.live) .hide-static { visibility:hidden; }\n.shiploop[data-captions=\"off\"] .caption { display:none; }"

const MARKUP = "<svg class=\"stage\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMid meet\" viewBox=\"0 0 1200 400\" role=\"img\" aria-label=\"Figma, Claude, GitHub and Vercel mascots pass a project along: design, develop, commit, deploy\">\n\n  <!-- ground shadows (same order as the characters) -->\n  <g fill=\"var(--shadow)\">\n    <ellipse class=\"shadow\" cx=\"150\"  cy=\"322\" rx=\"46\" ry=\"8\"/>\n    <ellipse class=\"shadow\" cx=\"450\"  cy=\"322\" rx=\"72\" ry=\"8\"/>\n    <ellipse class=\"shadow\" cx=\"750\"  cy=\"322\" rx=\"52\" ry=\"8\"/>\n    <ellipse class=\"shadow\" cx=\"1050\" cy=\"322\" rx=\"62\" ry=\"8\"/>\n  </g>\n\n  <!-- ===== FIGMA — design ===== -->\n  <g transform=\"translate(150,320) scale(1.4)\" data-x=\"150\">\n    <g class=\"bob\"><g class=\"body\" id=\"figma\">\n      <path class=\"fs\" d=\"M0,-102 H-17 A17,17 0 0 0 -17,-68 H0 Z\" fill=\"#F24E1E\"/>\n      <path class=\"fs\" d=\"M0,-102 H17 A17,17 0 0 1 17,-68 H0 Z\" fill=\"#FF7262\"/>\n      <path class=\"fs\" d=\"M0,-68 H-17 A17,17 0 0 0 -17,-34 H0 Z\" fill=\"#A259FF\"/>\n      <circle class=\"fs\" cx=\"17\" cy=\"-51\" r=\"17\" fill=\"#1ABCFE\"/>\n      <path class=\"fs\" d=\"M0,-34 H-17 A17,17 0 1 0 0,-17 Z\" fill=\"#0ACF83\"/>\n      <g class=\"eyes\">\n        <circle cx=\"-9\" cy=\"-91\" r=\"6\" fill=\"#fff\"/>\n        <circle cx=\"9\"  cy=\"-91\" r=\"6\" fill=\"#fff\"/>\n        <g class=\"pupils\" fill=\"#1a1a1a\">\n          <circle cx=\"-9\" cy=\"-90.5\" r=\"3.2\"/>\n          <circle cx=\"9\"  cy=\"-90.5\" r=\"3.2\"/>\n        </g>\n      </g>\n      <g class=\"mouth\" id=\"m-figma\">\n        <path data-m=\"smile\" d=\"M-5,-79.5 Q0,-74 5,-79.5\" fill=\"none\" stroke=\"#1a1a1a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n        <path data-m=\"focus\" opacity=\"0\" d=\"M-4,-77 h8\" stroke=\"#1a1a1a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n        <ellipse data-m=\"o\" opacity=\"0\" cx=\"0\" cy=\"-77\" rx=\"2.6\" ry=\"3.3\" fill=\"#1a1a1a\"/>\n        <g data-m=\"grin\" opacity=\"0\">\n          <path d=\"M-6.5,-80.5 Q0,-70 6.5,-80.5 Z\" fill=\"#1a1a1a\"/>\n          <path d=\"M-3.2,-74.6 Q0,-72.6 3.2,-74.6 Q0,-76.4 -3.2,-74.6Z\" fill=\"#FF9AA2\"/>\n        </g>\n      </g>\n    </g></g>\n  </g>\n\n  <!-- ===== CLAUDE (Clawd) — develop ===== -->\n  <g transform=\"translate(450,320)\" data-x=\"450\">\n    <g class=\"bob\"><g class=\"body\" id=\"claude\">\n      <!-- built from  ▐▛███▜▌ / ▝▜█████▛▘ / ▘▘ ▝▝  on a 15px grid; terminal cells are ~2:1 tall, hence the stretch -->\n      <g transform=\"scale(0.78,1.45)\">\n      <g fill=\"#D97757\">\n        <rect x=\"-90\" y=\"-75\" width=\"180\" height=\"45\"/>\n        <rect x=\"-90\" y=\"-30\" width=\"180\" height=\"15\"/>\n        <rect class=\"armL\" x=\"-120\" y=\"-45\" width=\"31\" height=\"15\"/>\n        <rect class=\"armR\" x=\"89\"   y=\"-45\" width=\"31\" height=\"15\"/>\n        <rect x=\"-75\" y=\"-16\" width=\"15\" height=\"16\"/>\n        <rect x=\"-45\" y=\"-16\" width=\"15\" height=\"16\"/>\n        <rect x=\"30\"  y=\"-16\" width=\"15\" height=\"16\"/>\n        <rect x=\"60\"  y=\"-16\" width=\"15\" height=\"16\"/>\n      </g>\n      <g class=\"eyes\"><g class=\"pupils\" fill=\"#1a1a1a\">\n        <rect x=\"-60\" y=\"-64\" width=\"15\" height=\"19\"/>\n        <rect x=\"45\"  y=\"-64\" width=\"15\" height=\"19\"/>\n      </g></g>\n      <g class=\"mouth\" id=\"m-claude\" fill=\"#1a1a1a\">\n        <path data-m=\"smile\" d=\"M-18,-43 h7 v5 h22 v-5 h7 v5 h-7 v5 h-22 v-5 h-7 Z\"/>\n        <rect data-m=\"focus\" opacity=\"0\" x=\"-11\" y=\"-38\" width=\"22\" height=\"4\"/>\n        <rect data-m=\"o\" opacity=\"0\" x=\"-7\" y=\"-43\" width=\"14\" height=\"11\"/>\n        <g data-m=\"grin\" opacity=\"0\">\n          <rect x=\"-18\" y=\"-44\" width=\"36\" height=\"14\"/>\n          <rect x=\"-9\" y=\"-35\" width=\"18\" height=\"5\" fill=\"#F2A08A\"/>\n        </g>\n      </g>\n      </g>\n    </g></g>\n  </g>\n  <!-- coding sparkles -->\n  <g class=\"hide-static\" id=\"spark\" transform=\"translate(578,196)\">\n    <path d=\"M0,-18 C2,-4 4,-2 18,0 C4,2 2,4 0,18 C-2,4 -4,2 -18,0 C-4,-2 -2,-4 0,-18Z\" fill=\"#D97757\"/>\n  </g>\n  <g class=\"hide-static\" id=\"spark2\" transform=\"translate(604,170)\">\n    <path d=\"M0,-9 C1,-2 2,-1 9,0 C2,1 1,2 0,9 C-1,2 -2,1 -9,0 C-2,-1 -1,-2 0,-9Z\" fill=\"#D97757\"/>\n  </g>\n\n  <!-- ===== GITHUB (Octocat-ish) — commit ===== -->\n  <g transform=\"translate(750,320)\" data-x=\"750\">\n    <g class=\"bob\"><g class=\"body\" id=\"github\">\n      <g class=\"tentacles\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"11\" stroke-linecap=\"round\">\n        <path class=\"t\" d=\"M-30,-58 q-14,26 -10,52\"/>\n        <path class=\"t\" d=\"M-12,-56 q-6,28 -2,54\"/>\n        <path class=\"t\" d=\"M12,-56 q6,28 2,54\"/>\n        <path class=\"t\" d=\"M30,-58 q14,26 10,52\"/>\n      </g>\n      <path d=\"M-44,-118 L-38,-156 L-12,-136 Z M44,-118 L38,-156 L12,-136 Z\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"6\" stroke-linejoin=\"round\"/>\n      <ellipse cx=\"0\" cy=\"-104\" rx=\"52\" ry=\"46\" fill=\"var(--ink)\"/>\n      <ellipse cx=\"0\" cy=\"-96\" rx=\"38\" ry=\"27\" fill=\"#F2C9B1\"/>\n      <g class=\"eyes\"><g class=\"pupils\">\n        <ellipse cx=\"-15\" cy=\"-100\" rx=\"6.5\" ry=\"9\" fill=\"#8B3A2B\"/>\n        <ellipse cx=\"15\"  cy=\"-100\" rx=\"6.5\" ry=\"9\" fill=\"#8B3A2B\"/>\n        <circle cx=\"-13\" cy=\"-103\" r=\"2\" fill=\"#fff\"/>\n        <circle cx=\"17\"  cy=\"-103\" r=\"2\" fill=\"#fff\"/>\n      </g></g>\n      <ellipse cx=\"0\" cy=\"-88\" rx=\"3\" ry=\"2\" fill=\"#8B3A2B\"/>\n      <path d=\"M-28,-88 l-14,-3 M-28,-84 l-14,2 M28,-88 l14,-3 M28,-84 l14,2\" stroke=\"#8B3A2B\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".55\"/>\n      <g class=\"mouth\" id=\"m-github\">\n        <path data-m=\"smile\" d=\"M-7,-82 Q-3.5,-77 0,-82 Q3.5,-77 7,-82\" fill=\"none\" stroke=\"#8B3A2B\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n        <path data-m=\"focus\" opacity=\"0\" d=\"M-4,-79 h8\" stroke=\"#8B3A2B\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n        <ellipse data-m=\"o\" opacity=\"0\" cx=\"0\" cy=\"-78\" rx=\"3.4\" ry=\"4.4\" fill=\"#8B3A2B\"/>\n        <g data-m=\"grin\" opacity=\"0\">\n          <path d=\"M-9,-82 Q0,-68 9,-82 Z\" fill=\"#8B3A2B\"/>\n          <path d=\"M-4.5,-75.5 Q0,-73 4.5,-75.5 Q0,-78 -4.5,-75.5Z\" fill=\"#E8857A\"/>\n        </g>\n      </g>\n    </g></g>\n  </g>\n  <!-- commit grid -->\n  <g id=\"commits\" transform=\"translate(712,96)\"></g>\n\n  <!-- ===== VERCEL — deploy ===== -->\n  <g transform=\"translate(1050,320)\" data-x=\"1050\">\n    <g class=\"bob\"><g class=\"body\" id=\"vercel\">\n      <rect x=\"-26\" y=\"-16\" width=\"8\" height=\"16\" rx=\"4\" fill=\"var(--ink)\"/>\n      <rect x=\"18\"  y=\"-16\" width=\"8\" height=\"16\" rx=\"4\" fill=\"var(--ink)\"/>\n      <path d=\"M0,-138 L68,-12 L-68,-12 Z\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"8\" stroke-linejoin=\"round\"/>\n      <g class=\"eyes\"><g class=\"pupils\" fill=\"var(--ink-contrast)\">\n        <circle cx=\"-14\" cy=\"-54\" r=\"6.5\"/>\n        <circle cx=\"14\"  cy=\"-54\" r=\"6.5\"/>\n      </g></g>\n      <g class=\"mouth\" id=\"m-vercel\">\n        <path data-m=\"smile\" d=\"M-7,-38 Q0,-31 7,-38\" fill=\"none\" stroke=\"var(--ink-contrast)\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n        <path data-m=\"focus\" opacity=\"0\" d=\"M-6,-35 h12\" stroke=\"var(--ink-contrast)\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>\n        <ellipse data-m=\"o\" opacity=\"0\" cx=\"0\" cy=\"-35\" rx=\"4\" ry=\"5\" fill=\"var(--ink-contrast)\"/>\n        <g data-m=\"grin\" opacity=\"0\">\n          <path d=\"M-11,-40 Q0,-22 11,-40 Z\" fill=\"var(--ink-contrast)\"/>\n          <path d=\"M-5,-31.5 Q0,-28.5 5,-31.5 Q0,-34 -5,-31.5Z\" fill=\"#FF6B6B\"/>\n        </g>\n      </g>\n    </g></g>\n  </g>\n  <!-- deployed pill -->\n  <g transform=\"translate(1050,112)\"><g class=\"hide-static\" id=\"pill\">\n    <rect x=\"-70\" y=\"-18\" width=\"140\" height=\"36\" rx=\"18\" fill=\"var(--pill)\" stroke=\"var(--pill-stroke)\"/>\n    <circle cx=\"-46\" cy=\"0\" r=\"6\" fill=\"#3FB950\"/>\n    <text x=\"8\" y=\"5\" text-anchor=\"middle\" class=\"mono\" font-size=\"15\" font-weight=\"600\" fill=\"var(--pill-text)\">Deployed</text>\n  </g></g>\n  <g id=\"confetti\" transform=\"translate(1050,200)\"></g>\n\n  <!-- ===== the travelling packet ===== -->\n  <g class=\"hide-static\" id=\"packet\">\n    <g id=\"card\">\n      <rect x=\"-32\" y=\"-24\" width=\"64\" height=\"48\" rx=\"8\" fill=\"var(--card)\" stroke=\"var(--card-stroke)\" stroke-width=\"1.5\"/>\n      <rect class=\"blk\" x=\"-23\" y=\"-16\" width=\"46\" height=\"8\" rx=\"3\" fill=\"var(--block)\" data-c=\"#A259FF\"/>\n      <circle class=\"blk\" cx=\"-14\" cy=\"7\" r=\"8\" fill=\"var(--block)\" data-c=\"#1ABCFE\"/>\n      <rect class=\"blk\" x=\"-2\" y=\"1\" width=\"25\" height=\"5\" rx=\"2.5\" fill=\"var(--block)\" data-c=\"#F24E1E\"/>\n      <rect class=\"blk\" x=\"-2\" y=\"10\" width=\"17\" height=\"5\" rx=\"2.5\" fill=\"var(--block)\" data-c=\"#0ACF83\"/>\n    </g>\n    <g id=\"code\">\n      <rect x=\"-34\" y=\"-24\" width=\"68\" height=\"48\" rx=\"8\" fill=\"#0d1117\" stroke=\"#30363d\" stroke-width=\"1.5\"/>\n      <text x=\"0\" y=\"7\" text-anchor=\"middle\" class=\"mono\" font-size=\"20\" font-weight=\"700\" fill=\"#3FB950\">&lt;/&gt;</text>\n    </g>\n  </g>\n\n  <!-- captions -->\n  <text class=\"caption\" x=\"150\"  y=\"370\">design</text>\n  <text class=\"caption\" x=\"450\"  y=\"370\">develop</text>\n  <text class=\"caption\" x=\"750\"  y=\"370\">commit</text>\n  <text class=\"caption\" x=\"1050\" y=\"370\">deploy</text>\n</svg>"

function buildStory(root: HTMLElement, gsap: any, cleanups: Array<() => void>) {
      const master = gsap.timeline();
      const NS = "http://www.w3.org/2000/svg";
      const $ = s => root.querySelector(s);
      const $$ = s => [...root.querySelectorAll(s)];
      const X = { figma: 150, claude: 450, github: 750, vercel: 1050 };
      const HOVER_Y = 130;
    
      const ORDER = ["figma", "claude", "github", "vercel"];
      const bodies = ORDER.map(id => $("#" + id));
      const shadows = $$(".shadow");
      const [FIG, CLA, GIT, VER] = [0, 1, 2, 3];
      const packet = $("#packet"), card = $("#card"), code = $("#code");
    
      // commit grid
      const greens = ["#0E4429", "#006D32", "#26A641", "#39D353"];
      const commitGrid = $("#commits");
      for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) {
        const s = document.createElementNS(NS, "rect");
        Object.entries({ x: c * 16, y: r * 16, width: 13, height: 13, rx: 3, fill: greens[(r * 5 + c * 3) % 4] })
          .forEach(([k, v]) => s.setAttribute(k, v));
        commitGrid.appendChild(s);
      }
      const commitSquares = [...commitGrid.children];
      cleanups.push(() => { commitGrid.replaceChildren(); });
    
      // confetti
      const confColors = ["#D97757", "#F24E1E", "#A259FF", "#1ABCFE", "#0ACF83", "#39D353"];
      const confetti = $("#confetti");
      const bits = Array.from({ length: 26 }, (_, i) => {
        const b = document.createElementNS(NS, "rect");
        b.setAttribute("x", -4); b.setAttribute("y", -2.5);
        b.setAttribute("width", 8); b.setAttribute("height", 5); b.setAttribute("rx", 1.5);
        b.setAttribute("fill", confColors[i % confColors.length]);
        confetti.appendChild(b);
        return b;
      });
      cleanups.push(() => { confetti.replaceChildren(); });
    
      // pupils follow the packet
      const pupils = $$(".pupils").map(p => {
        const host = p.closest("[data-x]");
        return { el: p, mouth: host.querySelector(".mouth"), cx: +host.dataset.x };
      });
      const updateGaze = () => {
        const px = gsap.getProperty(packet, "x"), py = gsap.getProperty(packet, "y");
        pupils.forEach(({ el, mouth, cx }) => {
          const dx = gsap.utils.clamp(-1, 1, (px - cx) / 220) * 4;
          const dy = gsap.utils.clamp(-1, 1, (py - 200) / 120) * 2.5;
          gsap.set(el, { x: dx, y: dy });
          gsap.set(mouth, { x: dx * 0.8, y: dy * 0.5 });
        });
      };
      gsap.ticker.add(updateGaze);
      cleanups.push(() => gsap.ticker.remove(updateGaze));
    
      // ---------- helpers ----------
      const hop = (el, h = 26) => gsap.timeline()
        .to(el, { scaleY: 0.86, scaleX: 1.1, transformOrigin: "50% 100%", duration: 0.12, ease: "power2.out" })
        .to(el, { y: -h, scaleY: 1.06, scaleX: 0.95, duration: 0.24, ease: "power2.out" })
        .to(el, { y: 0, scaleY: 1, scaleX: 1, duration: 0.22, ease: "power2.in" })
        .to(el, { scaleY: 0.9, scaleX: 1.08, duration: 0.08 })
        .to(el, { scaleY: 1, scaleX: 1, duration: 0.45, ease: "elastic.out(1,0.45)" });
    
      const hopShadow = (s) => gsap.timeline()
        .to(s, { scale: 0.75, opacity: 0.6, transformOrigin: "50% 50%", duration: 0.36, ease: "power2.out" }, 0.12)
        .to(s, { scale: 1, opacity: 1, duration: 0.22, ease: "power2.in" });
    
      const fly = (toX, d = 0.95, arc = 88) => gsap.timeline()
        .to(packet, { x: toX, duration: d, ease: "power1.inOut" }, 0)
        .to(packet, { rotation: 10, duration: d / 2, ease: "sine.out" }, 0)
        .to(packet, { rotation: 0, duration: d / 2, ease: "sine.in" }, d / 2)
        .to(packet, { y: HOVER_Y - arc, duration: d / 2, ease: "power2.out" }, 0)
        .to(packet, { y: HOVER_Y, duration: d / 2, ease: "power2.in" }, d / 2);
    
      // ---------- main story loop ----------
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3, defaults: { ease: "power2.out" } });
    
      // face reactions: smile | focus | o | grin — with a little pop when it changes
      const mouths = ORDER.map(id => $("#m-" + id));
      const face = (i, kind, t) => {
        const m = mouths[i];
        tl.set(m.querySelectorAll("[data-m]"), { opacity: 0 }, t)
          .set(m.querySelector(`[data-m="${kind}"]`), { opacity: 1 }, t)
          .fromTo(m, { scale: 0.6 }, { scale: 1, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(3)", immediateRender: false }, t);
      };
    
      tl.set(packet, { x: X.figma, y: 210, scale: 0, rotation: 0, transformOrigin: "50% 50%" })
        .set(card, { scaleX: 1, transformOrigin: "50% 50%" })
        .set(code, { scaleX: 0, transformOrigin: "50% 50%" })
        .set(["#spark", "#spark2"], { scale: 0, rotation: -90, transformOrigin: "50% 50%" })
        .set("#pill", { scale: 0, y: 20, opacity: 0, transformOrigin: "50% 50%" })
        .set(commitSquares, { scale: 0, transformOrigin: "50% 50%" })
        .set(bits, { x: 0, y: 0, opacity: 0, rotation: 0 })
        .set(bodies[VER], { y: 0, rotation: 0 });
      ORDER.forEach((_, i) => face(i, "smile", 0));
    
      // 1. Figma designs
      face(FIG, "focus", 0.15);
      tl.to(".fs", { y: -6, duration: 0.14, yoyo: true, repeat: 1, stagger: 0.06, ease: "sine.out" }, 0.25)
        .to(packet, { scale: 1, y: HOVER_Y, duration: 0.55, ease: "back.out(2.2)" }, 0.5)
        .to(".blk", { fill: (i, el) => el.dataset.c, duration: 0.25, stagger: 0.14 }, 0.85)
        .to(packet, { scale: 1.12, duration: 0.15, yoyo: true, repeat: 1 }, 1.45);
      face(FIG, "grin", 1.45);
      tl.add(hop(bodies[FIG], 22), 1.4).add(hopShadow(shadows[FIG]), 1.4);
    
      // 2. hand off to Claude, who develops it
      tl.add(fly(X.claude), 1.95);
      face(CLA, "o", 2.1);
      face(FIG, "smile", 2.4);
      tl.add(hop(bodies[CLA], 18), 2.85).add(hopShadow(shadows[CLA]), 2.85);
      face(CLA, "focus", 3.15);
      tl.to(".armL", { y: -10, duration: 0.11, yoyo: true, repeat: 7, ease: "sine.inOut" }, 3.15)
        .to(".armR", { y: -10, duration: 0.11, yoyo: true, repeat: 7, ease: "sine.inOut" }, 3.26)
        .to(["#spark", "#spark2"], { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(3)", stagger: 0.12 }, 3.3)
        .to(card, { scaleX: 0, duration: 0.18, ease: "power2.in" }, 3.7)
        .to(code, { scaleX: 1, duration: 0.2, ease: "power2.out" }, 3.88)
        .to(packet, { scale: 1.12, duration: 0.15, yoyo: true, repeat: 1 }, 4.1);
      face(CLA, "grin", 4.1);
      tl.to(["#spark", "#spark2"], { scale: 0, rotation: 90, duration: 0.3, ease: "back.in(2)" }, 4.4);
    
      // 3. GitHub commits
      tl.add(fly(X.github), 4.55);
      face(GIT, "o", 4.7);
      face(CLA, "smile", 5.0);
      tl.to(packet, { y: 215, scale: 0.3, duration: 0.3, ease: "power2.in" }, 5.55)
        .add(hop(bodies[GIT], 24), 5.7).add(hopShadow(shadows[GIT]), 5.7);
      face(GIT, "focus", 5.75);
      tl.to(commitSquares, { scale: 1, duration: 0.3, ease: "back.out(3)", stagger: 0.05 }, 5.9);
      face(GIT, "grin", 6.35);
      tl.to(packet, { y: HOVER_Y, scale: 1, duration: 0.45, ease: "back.out(2)" }, 6.4);
    
      // 4. Vercel deploys
      tl.add(fly(X.vercel), 6.9);
      face(VER, "o", 7.05);
      face(GIT, "smile", 7.3);
      tl.to(packet, { y: 235, scale: 0, duration: 0.3, ease: "power2.in" }, 7.85);
      face(VER, "focus", 8.0);
      tl.to(bodies[VER], { scaleY: 0.78, scaleX: 1.14, transformOrigin: "50% 100%", duration: 0.25, ease: "power2.out" }, 8.0)
        .to(bodies[VER], { y: -70, scaleY: 1.12, scaleX: 0.92, duration: 0.35, ease: "power3.out" }, 8.25)
        .to(shadows[VER], { scale: 0.55, opacity: 0.5, transformOrigin: "50% 50%", duration: 0.35 }, 8.25)
        .to(bodies[VER], { rotation: 360, transformOrigin: "50% 58%", duration: 0.5, ease: "power2.inOut" }, 8.4)
        .to(bodies[VER], { y: 0, scaleY: 1, scaleX: 1, duration: 0.3, ease: "power2.in" }, 8.85)
        .to(shadows[VER], { scale: 1, opacity: 1, duration: 0.3, ease: "power2.in" }, 8.85)
        .to(bodies[VER], { scaleY: 0.88, scaleX: 1.08, duration: 0.08 }, 9.15)
        .to(bodies[VER], { scaleY: 1, scaleX: 1, duration: 0.5, ease: "elastic.out(1,0.4)" }, 9.23)
        .set(bodies[VER], { rotation: 0 }, 9.25);
      face(VER, "grin", 8.6);
    
      bits.forEach((b, i) => {
        const a = (i / bits.length) * Math.PI * 2 + Math.random() * 0.3;
        const r = 90 + Math.random() * 90;
        tl.to(b, { opacity: 1, duration: 0.01 }, 8.6)
          .to(b, { x: Math.cos(a) * r * 0.6, y: Math.sin(a) * r * 0.6 - 40, rotation: Math.random() * 540 - 270, duration: 0.7, ease: "power3.out" }, 8.6)
          .to(b, { y: "+=70", opacity: 0, duration: 0.7, ease: "power1.in" }, 9.3);
      });
      tl.to("#pill", { scale: 1, y: 0, opacity: 1, duration: 0.5, ease: "back.out(2.5)" }, 9.05);
    
      // 5. everybody celebrates
      bodies.forEach((b, i) => {
        const t = 9.75 + i * 0.13;
        if (i !== VER) face(i, "grin", t - 0.1);
        tl.add(hop(b, 30), t).add(hopShadow(shadows[i]), t);
      });
    
      // 6. tidy up for the loop
      ORDER.forEach((_, i) => face(i, "smile", 11.3 + i * 0.08));
      tl.to("#pill", { scale: 0.6, opacity: 0, duration: 0.3, ease: "power2.in" }, 11.3)
        .to(commitSquares, { scale: 0, duration: 0.2, stagger: 0.02, ease: "power2.in" }, 11.3)
        .to({}, { duration: 0.4 }, 11.7);
    
      master.add(tl, 0);
      // ---------- ambient life ----------
      // every period divides the loop length exactly, so the loop (and an exported GIF) is seamless
      const LOOP = tl.duration() + tl.repeatDelay();
      const fit = n => LOOP / (2 * n);
      $$(".bob").forEach((b, i) =>
        master.to(b, { y: -5, duration: fit([6, 5, 5, 4][i]), ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.25 }));
      $$(".t").forEach((t, i) =>
        master.to(t, { rotation: i % 2 ? 7 : -7, transformOrigin: "50% 0%", duration: fit([8, 7, 9, 8][i]), ease: "sine.inOut", yoyo: true, repeat: -1 }));
      // blinks live on the story timeline so they repeat with it
      $$(".eyes").forEach((e, i) => [0.9 + i * 0.6, 5.2 + i * 0.45, 9.0 + i * 0.7].forEach(t =>
        tl.to(e, { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.07, yoyo: true, repeat: 1, ease: "none" }, t)));
    
      return master;
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 * @framerIntrinsicWidth 500
 * @framerIntrinsicHeight 167
 */
export default function ShipLoop(props: ShipLoopProps) {
    const { theme, speed, showCaptions, captionColor, captionFont, style } = props
    const ref = React.useRef<HTMLDivElement>(null)
    const masterRef = React.useRef<any>(null)
    const isStatic = useIsStaticRenderer()
    const inView = useInView(ref, { margin: "100px" })

    React.useEffect(() => {
        if (isStatic || typeof window === "undefined" || !ref.current) return
        const root = ref.current
        let cancelled = false
        let ctx: any = null
        const cleanups: Array<() => void> = []
        // @ts-ignore — runtime URL import
        import("gsap").then((mod: any) => {
            const gsap = mod.gsap || mod.default
            if (cancelled || !gsap) return
            ctx = gsap.context(() => {
                masterRef.current = buildStory(root, gsap, cleanups)
            }, root)
            root.classList.add("live")
        })
        return () => {
            cancelled = true
            cleanups.forEach((fn) => fn())
            if (ctx) ctx.revert()
            masterRef.current = null
            root.classList.remove("live")
        }
    }, [isStatic])

    // the timeline is created asynchronously (GSAP loads from the CDN); keep speed and
    // play/pause-when-offscreen in sync once it exists
    React.useEffect(() => {
        if (isStatic) return
        const id = window.setInterval(() => {
            const m = masterRef.current
            if (!m) return
            m.timeScale(speed)
            if (inView ? m.paused() : !m.paused()) inView ? m.play() : m.pause()
        }, 250)
        return () => window.clearInterval(id)
    }, [speed, inView, isStatic])

    return (
        <div
            ref={ref}
            className="shiploop"
            data-theme={theme}
            data-captions={showCaptions ? "on" : "off"}
            role="img"
            aria-label="Figma designs, Claude develops, GitHub commits, Vercel deploys"
            style={{ position: "relative", width: "100%", height: "100%", ...style }}
        >
            <style>{CSS + `.shiploop .caption{fill:${captionColor};font-family:${captionFont?.fontFamily || "ui-monospace, Menlo, monospace"};}`}</style>
            <div style={{ width: "100%", height: "100%" }} dangerouslySetInnerHTML={{ __html: MARKUP }} />
        </div>
    )
}

addPropertyControls(ShipLoop, {
    theme: {
        type: ControlType.Enum,
        title: "Theme",
        options: ["light", "dark", "auto"],
        optionTitles: ["Light", "Dark", "Auto"],
        defaultValue: "light",
        displaySegmentedControl: true,
    },
    speed: {
        type: ControlType.Number,
        title: "Speed",
        min: 0.25,
        max: 2,
        step: 0.05,
        defaultValue: 1,
    },
    showCaptions: {
        type: ControlType.Boolean,
        title: "Captions",
        defaultValue: true,
        enabledTitle: "Show",
        disabledTitle: "Hide",
    },
    captionColor: {
        type: ControlType.Color,
        title: "Caption Color",
        defaultValue: "#8C8C8C",
        hidden: (p: ShipLoopProps) => !p.showCaptions,
    },
    captionFont: {
        type: ControlType.Font,
        title: "Caption Font",
        controls: "extended",
        defaultFontType: "monospace",
        defaultValue: { fontSize: "15px", variant: "Semibold", letterSpacing: "0.08em", lineHeight: "1em" },
        hidden: (p: ShipLoopProps) => !p.showCaptions,
    },
})
