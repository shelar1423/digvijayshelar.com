"use client"
import * as React from "react"
import { createPortal } from "react-dom"

/**
 * BreezyHeroMood: page-level polish for the Breezy case study (/breezy).
 * Renders nothing visible itself; place one instance on the page.
 *  - Hero cast stays cheerful: blinks on separate clocks, bird and frog take turns waving.
 *  - "What children are offered today": moved into section 05 as a simple carousel, grouped Abroad / India.
 *  - Section 05 comparison is always fully shown (no collapsible).
 *  - The four character cards get a tap cue so it is clear they open.
 *  - No em dashes anywhere in the case study.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */

const fu = (f: string) => `/media/images/${f}`
const INK = "rgb(23, 24, 28)"
const INK_3 = "rgb(67, 68, 75)"
const BLUE = "rgb(13, 118, 112)"
const GREEN = "rgb(59, 143, 85)"
const TINT_BLUE = "rgb(232, 243, 252)"
const TINT_TEAL = "rgb(226, 242, 240)"
const TINT_GREEN = "rgb(234, 246, 238)"
const LINE = "rgb(226, 232, 242)"
const DISPLAY = "'Bricolage Grotesque', ui-sans-serif, sans-serif"
const BODY = "'Schibsted Grotesk', ui-sans-serif, sans-serif"
const HEADING = "What children are offered today"

type Region = "abroad" | "india"
type Product = { name: string; tag: string; img: string; region: Region; good: string[]; gap: string; price: string }

const PRODUCTS: Product[] = [
    { name: "Happlyz Lorio", tag: "Smart breathing trainer for kids", img: fu("7QTx7yykNV6VIYTpy5MEe949CU.webp"), region: "abroad", good: ["Digital games", "Adaptive feedback"], gap: "Needs its own branded device", price: "Highly expensive" },
    { name: "Playphysio", tag: "Interactive breathing trainer", img: fu("p6krJfIS7W6Cz9sOvVAavZ0M1s.webp"), region: "abroad", good: ["Game-based exercises", "Real-time feedback"], gap: "Built for long-term clinical use", price: "Expensive" },
    { name: "OmniFlow", tag: "Digital respiratory training system", img: fu("okTqVmaYSwIlmPaAJvv3HGzuzg.webp"), region: "abroad", good: ["App-based training", "Tracks progress"], gap: "Limited availability", price: "High cost" },
    { name: "3-Ball Spirometer", tag: "Simple breathing exercise device", img: fu("pgHkn3M0ucrEd5YnkVNfDnRUdDU.webp"), region: "india", good: ["Widely available", "Low cost"], gap: "No play, sterile and clinical", price: "₹100 to ₹500" },
    { name: "Aerobika", tag: "Portable airway clearance device", img: fu("xoPcZR2uXgtGOS3nwlXCsfXRkhQ.webp"), region: "india", good: ["Widely available in India", "Functional"], gap: "No emotional engagement", price: "Relatively expensive" },
    { name: "Air Physio", tag: "Drug-free respiratory therapy device", img: fu("ovenSJGMjUN84YKeNjRnPXCRGbg.webp"), region: "india", good: ["Drug-free therapy", "Effective"], gap: "Boring for children, imported", price: "Expensive" },
]

const REGION = {
    abroad: { label: "Abroad", sub: "Play-led, but costly", c: BLUE, tint: TINT_BLUE },
    india: { label: "In India", sub: "Affordable, but no play", c: GREEN, tint: TINT_GREEN },
}

function OfferedCarousel() {
    const [filter, setFilter] = React.useState<"all" | Region>("all")
    const track = React.useRef<HTMLDivElement>(null)
    const list = PRODUCTS.filter((p) => filter === "all" || p.region === filter)
    const scroll = (dir: number) => {
        const el = track.current
        if (!el) return
        const card = el.querySelector<HTMLElement>(".bzk-card")
        el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 16), behavior: "smooth" })
    }
    React.useEffect(() => { track.current?.scrollTo({ left: 0 }) }, [filter])
    return (
        <div className="bzk">
            <h3 className="bzk-h">{HEADING}</h3>
            <p className="bzk-intro">
                Children who need breathing practice are offered two kinds of product. Abroad, they
                are play-led but expensive. In India, they are affordable but purely clinical.
            </p>
            <div className="bzk-top">
                <div className="bzk-filters" role="tablist" aria-label="Filter products">
                    {([["all", "All six"], ["abroad", "Abroad"], ["india", "In India"]] as const).map(([k, l]) => (
                        <button key={k} type="button" role="tab" aria-selected={filter === k}
                            className={filter === k ? "bzk-f bzk-f-on" : "bzk-f"} onClick={() => setFilter(k)}>{l}</button>
                    ))}
                </div>
                <div className="bzk-arrows">
                    <button type="button" onClick={() => scroll(-1)} aria-label="Previous products">←</button>
                    <button type="button" onClick={() => scroll(1)} aria-label="Next products">→</button>
                </div>
            </div>
            <div className="bzk-track" ref={track}>
                {list.map((p) => {
                    const r = REGION[p.region]
                    return (
                        <article key={p.name} className="bzk-card">
                            <div className="bzk-img" style={{ background: r.tint }}>
                                <span className="bzk-badge" style={{ color: r.c }}>{r.label}</span>
                                <img src={p.img} alt={p.name} loading="lazy" draggable={false} />
                            </div>
                            <h4>{p.name}</h4>
                            <p className="bzk-tag">{p.tag}</p>
                            <ul>
                                {p.good.map((g) => <li key={g}><span style={{ color: r.c }}>✓</span>{g}</li>)}
                                <li className="bzk-gap"><span>✕</span>{p.gap}</li>
                            </ul>
                            <div className="bzk-price" style={{ color: r.c, background: r.tint }}>{p.price}</div>
                        </article>
                    )
                })}
            </div>
            <div className="bzk-legend">
                <span><i style={{ background: BLUE }} />Abroad: {REGION.abroad.sub.toLowerCase()}</span>
                <span><i style={{ background: GREEN }} />In India: {REGION.india.sub.toLowerCase()}</span>
            </div>
        </div>
    )
}

const HAND = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="#fff" stroke="#17181c" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5V9a1.5 1.5 0 0 1 3 0v2"/><path d="M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.6-2.2L4 15.6a1.6 1.6 0 0 1 2.4-2.1L9 16V11"/></svg>`)}`

const CSS = `
/* ---------- Hero: always cheerful ---------- */
.bz-hero-scene .bz-figma-face-excited, .bz-hero-scene .bz-figma-face-sad, .bz-hero-scene .bz-figma-face-crying { display: none !important; }
.bz-hero-scene.bz-hero-active .bz-figma-face-normal { animation: bz-blink-open var(--bz-blink, 4s) linear var(--bz-blink-delay, 0s) infinite; }
.bz-hero-scene.bz-hero-active .bz-figma-face-happy { animation: bz-blink-shut var(--bz-blink, 4s) linear var(--bz-blink-delay, 0s) infinite; }
.bz-hero-scene .bz-hero-bird { --bz-blink: 4.2s; --bz-blink-delay: -1.1s; }
.bz-hero-scene .bz-hero-owl { --bz-blink: 5.6s; --bz-blink-delay: -3.4s; }
.bz-hero-scene .bz-hero-frog { --bz-blink: 3.6s; --bz-blink-delay: -0.4s; }
@keyframes bz-blink-open { 0%,86% {opacity:1} 86.5%,90% {opacity:0} 90.5%,100% {opacity:1} }
@keyframes bz-blink-shut { 0%,86% {opacity:0} 86.5%,90% {opacity:1} 90.5%,100% {opacity:0} }
.bz-hero-scene.bz-hero-active .bz-hero-owl .bz-figma-face-normal { animation-name: bz-blink-open-2; }
.bz-hero-scene.bz-hero-active .bz-hero-owl .bz-figma-face-happy { animation-name: bz-blink-shut-2; }
@keyframes bz-blink-open-2 { 0%,80% {opacity:1} 80.5%,83% {opacity:0} 83.5%,87% {opacity:1} 87.5%,90% {opacity:0} 90.5%,100% {opacity:1} }
@keyframes bz-blink-shut-2 { 0%,80% {opacity:0} 80.5%,83% {opacity:1} 83.5%,87% {opacity:0} 87.5%,90% {opacity:1} 90.5%,100% {opacity:0} }
@keyframes bz-hero-wave {
0%, 38%, 100% { transform: rotate(0deg); }
4% { transform: rotate(38deg); } 8% { transform: rotate(22deg); } 12% { transform: rotate(40deg); }
16% { transform: rotate(22deg); } 20% { transform: rotate(40deg); } 24% { transform: rotate(24deg); } 30% { transform: rotate(8deg); }
}
.bz-hero-scene.bz-hero-active .bz-hero-bird .bz-figma-arm { animation: bz-hero-wave 6.2s ease-in-out 0.4s infinite both; }
.bz-hero-scene.bz-hero-active .bz-hero-frog .bz-figma-arm { animation: bz-hero-wave 7.4s ease-in-out 2.6s infinite both; }

/* ---------- 05: comparison always fully shown ---------- */
.bz-market-details > summary { display: none !important; }
.bz-market-details { border: 0 !important; background: transparent !important; overflow: visible !important; }
.bz-market-details .bz-market-detail-body { padding: 0 !important; }

/* ---------- Products carousel (lives in section 05; old section 02 slider hidden) ---------- */
.bzp-market-scan { display: none !important; }
[data-bzk-host] { margin: 8px 0 24px; }
.bzk { display: flex; flex-direction: column; gap: 18px; font-family: ${BODY}; }
.bzk-h { margin: 0; font: 600 clamp(22px, 2.3vw, 28px)/1.2 ${DISPLAY}; letter-spacing: -.02em; color: ${INK}; }
.bzk-intro { margin: 0; font: 400 17px/1.55 ${BODY}; color: rgb(43, 44, 49); max-width: 720px; }
.bzk-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.bzk-filters { display: inline-flex; padding: 4px; gap: 4px; background: ${TINT_TEAL}; border-radius: 99px; }
.bzk-f { border: 0; background: transparent; padding: 8px 14px; border-radius: 99px; font: 600 13.5px/1 ${BODY}; color: ${BLUE}; cursor: pointer; transition: background .2s ease, color .2s ease; }
.bzk-f:hover { background: rgba(255,255,255,.6); }
.bzk-f-on, .bzk-f-on:hover { background: ${BLUE}; color: #fff; }
.bzk-arrows { display: flex; gap: 8px; }
.bzk-arrows button { width: 40px; height: 40px; border-radius: 50%; border: 1px solid ${LINE}; background: #fff; color: ${INK}; font: 600 18px/1 ${BODY}; cursor: pointer; }
.bzk-arrows button:hover { background: ${TINT_TEAL}; color: ${BLUE}; }
.bzk-track { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 4px 2px 14px; scrollbar-width: none; }
.bzk-track::-webkit-scrollbar { display: none; }
.bzk-card { flex: 0 0 clamp(250px, 31%, 330px); scroll-snap-align: start; background: #fff; border: 1px solid ${LINE}; border-radius: 22px; padding: 12px 12px 16px; display: flex; flex-direction: column; gap: 6px; transition: transform .2s ease, box-shadow .2s ease; }
.bzk-card:hover { transform: translateY(-4px); box-shadow: 0 14px 30px rgba(23,24,28,.07); }
.bzk-img { position: relative; border-radius: 16px; aspect-ratio: 16 / 10; display: flex; align-items: center; justify-content: center; overflow: hidden; margin-bottom: 8px; }
.bzk-img img { width: 72%; height: 80%; object-fit: contain; }
.bzk-badge { position: absolute; top: 10px; left: 10px; background: #fff; border-radius: 99px; padding: 5px 10px; font: 700 11.5px/1 ${BODY}; letter-spacing: .04em; text-transform: uppercase; }
.bzk-card h4 { margin: 0 4px; font: 600 19px/1.2 ${DISPLAY}; letter-spacing: -.02em; color: ${INK}; }
.bzk-tag { margin: 0 4px; font: 400 13.5px/1.4 ${BODY}; color: ${INK_3}; }
.bzk-card ul { list-style: none; margin: 6px 4px 4px; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.bzk-card li { display: flex; gap: 8px; font: 500 14px/1.35 ${BODY}; color: ${INK}; }
.bzk-card li span { font-weight: 700; width: 14px; flex: none; }
.bzk-gap { color: ${INK_3} !important; }
.bzk-gap span { color: rgb(209, 84, 76); }
.bzk-price { margin: auto 4px 0; align-self: flex-start; border-radius: 99px; padding: 6px 12px; font: 700 13px/1.2 ${BODY}; }
.bzk-legend { display: flex; flex-wrap: wrap; gap: 8px 20px; font: 500 13.5px/1.3 ${BODY}; color: ${INK_3}; }
.bzk-legend span { display: inline-flex; align-items: center; gap: 8px; }
.bzk-legend i { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
@media (max-width: 650px) { .bzk-card { flex-basis: 82%; } }

/* ---------- 07: make the four characters obviously tappable ---------- */
.bzp-cast { position: relative; }
.bzp-cast::before { content: "Tap a character to see their expressions and poses"; grid-column: 1 / -1; font: 600 13.5px/1.3 ${BODY}; color: ${INK_3}; display: flex; align-items: center; gap: 8px; }
.bzp-cast:has(.bzp-cast-on)::before { content: "Tap another character, or the same one to close"; }
.bzp-cast-card { position: relative; cursor: pointer; }
.bzp-cast-more { background: #fff; padding: 6px 10px; border-radius: 99px; justify-self: start; box-shadow: 0 1px 0 rgba(23,24,28,.06); }
.bzp-cast-card:hover .bzp-cast-more { box-shadow: 0 0 0 2px currentColor inset; }
@media (prefers-reduced-motion: no-preference) {
  .bzp-cast:not(:has(.bzp-cast-on)) .bzp-cast-card { animation: bzc-pulse 3.2s ease-out infinite; }
  .bzp-cast:not(:has(.bzp-cast-on)) .bzp-cast-card:nth-of-type(2) { animation-delay: .8s; }
  .bzp-cast:not(:has(.bzp-cast-on)) .bzp-cast-card:nth-of-type(3) { animation-delay: 1.6s; }
  .bzp-cast:not(:has(.bzp-cast-on)) .bzp-cast-card:nth-of-type(4) { animation-delay: 2.4s; }
  .bzp-cast:not(:has(.bzp-cast-on)) .bzp-cast-card:first-of-type::after {
    content: ""; position: absolute; right: 10px; bottom: -12px; width: 34px; height: 34px; pointer-events: none;
    background: url("${HAND}") center / contain no-repeat; animation: bzc-tap 1.6s ease-in-out infinite;
    filter: drop-shadow(0 3px 4px rgba(23,24,28,.18));
  }
}
@keyframes bzc-pulse { 0% { box-shadow: 0 0 0 0 rgba(13,118,112,.35); } 35% { box-shadow: 0 0 0 8px rgba(13,118,112,0); } 100% { box-shadow: 0 0 0 0 rgba(13,118,112,0); } }
@keyframes bzc-tap { 0%, 100% { transform: translate(0,0) scale(1); } 45% { transform: translate(-6px,-8px) scale(1); } 55% { transform: translate(-6px,-8px) scale(.88); } 65% { transform: translate(-6px,-8px) scale(1); } }

@media (prefers-reduced-motion: reduce) {
  .bz-hero-scene.bz-hero-active .bz-figma-arm, .bz-hero-scene.bz-hero-active .bz-figma-face { animation: none !important; }
}
`

// Replace em dashes in rendered case-study text with a comma.
function stripEmDashes(root: Element) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    let n: Node | null
    while ((n = walker.nextNode())) {
        const v = n.nodeValue
        if (v && v.includes("—")) n.nodeValue = v.replace(/\s*—\s*/g, ", ")
    }
}

// Hide the old section 02 heading for the products (its wrapper holds only the heading).
function hideOldHeading(root: Element) {
    root.querySelectorAll("h3").forEach((h) => {
        if (h.closest("[data-bzk-host]") || h.textContent?.trim() !== HEADING) return
        const wrap = (h.parentElement && h.parentElement.children.length === 1 ? h.parentElement : h) as HTMLElement
        wrap.style.display = "none"
    })
}

export default function BreezyHeroMood() {
    const [host, setHost] = React.useState<HTMLElement | null>(null)
    React.useEffect(() => {
        if (typeof document === "undefined") return
        let raf = 0
        const apply = () => {
            raf = 0
            document.querySelectorAll<HTMLDetailsElement>("details.bz-market-details").forEach((d) => { if (!d.open) d.open = true })
            const root = document.querySelector(".bz-root") || document.body
            stripEmDashes(root)
            hideOldHeading(root)
            // Place the products carousel in section 05, just before the comparison table.
            const table = document.querySelector<HTMLElement>("details.bz-market-details")
            if (table && !document.querySelector("[data-bzk-host]")) {
                const box = document.createElement("div")
                box.setAttribute("data-bzk-host", "")
                table.before(box)
                setHost(box)
            }
        }
        apply()
        const mo = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(apply) })
        mo.observe(document.body, { childList: true, subtree: true, characterData: true })
        return () => { mo.disconnect(); if (raf) cancelAnimationFrame(raf) }
    }, [])
    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            {host ? createPortal(<OfferedCarousel />, host) : null}
        </>
    )
}
