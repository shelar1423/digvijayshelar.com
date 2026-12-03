"use client"
import { video as cleanLaunchVideo, poster as cleanLaunchPoster } from "@/components/framer/HotWheelsCleanLaunch"
import { video as cleanSteerVideo, poster as cleanSteerPoster } from "@/components/framer/HotWheelsCleanSteer"
import { video as cleanJumpVideo, poster as cleanJumpPoster } from "@/components/framer/HotWheelsCleanJump"
// Race It Home v3: data, building blocks and interactive pieces used by RaceItHomeV3.tsx.
import * as React from "react"
import { useEffect, useRef, useState, startTransition } from "react"
import { createPortal } from "react-dom"
import { RenderTarget } from "@/lib/framer-compat"

export const PAGE_CSS = `
.rih-page{width:100%;min-width:0;background:#ffffff}
.rih-page *{box-sizing:border-box}
`

export interface RaceItHomeCodedPageProps {
    demoUrl: string
    statusBg: string
    statusInk: string
    launchVideoUrl?: string
    raceVideoUrl?: string
    jumpVideoUrl?: string
    loopVideoUrl?: string
    skuFeedUrl?: string
    style?: React.CSSProperties
}

export const FU = "/media/images/"
export const img = (id: string) => /^(https?:|data:|\/)/.test(id) ? id : FU + id

// Cleaned pre-Blinkit camera stills, hosted on Framer to avoid third-party hosting.
export const CLEAN_SHOTS = {
    chase: "/media/images/YCojgg7c4O7dVHT1ckEIfxE5Y.webp",
    jump: "/media/images/KS9SAaHW5qRO7A8Sy0rNVnShAo.webp",
    loop: "/media/images/3qOTelflFIEj8QAQ9Q94CEvpIVg.webp",
}

export const CLOUD = "https://res.cloudinary.com/devwmmx5j/video/upload/"
// The screen recordings were uploaded as HEVC .mov, which Chrome and Firefox show as a
// black box. Asking Cloudinary for .mp4 returns H.264 that every browser plays.
export const vid = (path: string) => CLOUD + "q_auto,w_720/" + path.replace(/\.mov$/, ".mp4")
export const LIVE = "https://blinkit-hot-wheels.vercel.app/"
// Illustrations, hosted alongside the other case-study art.
export const VIBHA_SPARK = "/media/images/VDwTQooPKAocu2xJsm2Y3Iz0gNo.webp"
export const DISCOVERY_CHANCE = "/media/images/boFQ4sLcs6iciREjSTZEsyw.webp"
export const DISCOVERY_NOTIFICATION = "/media/images/GMiYIPAKTX2bnsbEoMxXduI2PrE.webp"
export const CLOSING_HIGH_FIVE = "/media/images/DV88bDzEogSLymiRHRxIgKyI7m0.webp"
export const REFLECTION_ART = "/media/images/ZwmUxvvqPfkPYqvExEhsHV8.webp"
// Chapter 01: the two of us pulling the same car in opposite directions (trimmed to 1.23s by eo_1.23).
export const TUG_VIDEO = "https://res.cloudinary.com/dv5hapwlg/video/upload/eo_1.23/v1790580887/Boy_and_girl_playing_tug-of-war_20260928125945_om30cn.mp4"
export const ART = {
    track: "/media/images/X4FwpXKzhjAq0iFP86FdFF9XOQ.webp",
    subtraction: "/media/images/pEQt8dgefpeCdgLYC3HW0u475nI.webp",
}

export const CHAPTERS: [string, string][] = [
    ["01", "The spark"],
    ["02", "Why AR was worth testing"],
    ["03", "First prototype"],
    ["04", "Making it a race"],
    ["05", "Two modes"],
    ["06", "Where does it belong?"],
    ["07", "Cutting the extra screens"],
    ["08", "The home screen entry"],
    ["09", "Making it feel like Blinkit"],
    ["10", "Final campaign"],
    ["11", "The build"],
    ["12", "Feedback"],
    ["13", "Business case"],
    ["14", "Learnings and next"],
    ["15", "Try it live"],
]

/* ---------- building blocks ---------- */

export const d = (i: number) => ({ ["--d" as any]: `${i * 90}ms` })

export function Sec(p: { n: string; title: React.ReactNode; lead?: React.ReactNode; tone?: "blue" | "green" | "yellow"; children: React.ReactNode }) {
    const name = (CHAPTERS.find((c) => c[0] === p.n) || ["", ""])[1]
    return (
        <section className={"rh-ch" + (p.tone ? " rh-band rh-band-" + p.tone : "")} id={"rh-ch-" + p.n} data-ch={p.n} aria-labelledby={"rh-t-" + p.n}>
            <div className="rh-ch-head rv">
                <div className="rh-eyebrow">
                    <b>{p.n}</b>
                    <i aria-hidden="true" />
                    <span>{name}</span>
                </div>
                <h2 className="t-h2" id={"rh-t-" + p.n}>{p.title}</h2>
                {p.lead && <p className="t-lead">{p.lead}</p>}
            </div>
            <div className="rh-flow">{p.children}</div>
        </section>
    )
}

export function Sub(p: { label?: string; title: React.ReactNode; tone?: string; children?: React.ReactNode }) {
    return (
        <div className="rh-sub rv">
            {p.label && <p className="rh-kicker">{p.label}</p>}
            <h3 className="t-h3">{p.title}</h3>
            {p.children}
        </div>
    )
}

// Two callouts only, neither in a box: an insight (yellow highlighter pass) or a design
// decision (green rule, green highlighter).
export function Take(p: { children: React.ReactNode; kicker?: string; img?: string; tone?: "insight" | "decision" }) {
    return (
        <div className={"rh-take rv rv-go" + (p.tone === "decision" ? " rh-take-decision" : "")} style={p.img ? undefined : { gridTemplateColumns: "minmax(0,1fr)" }}>
            <div className="rh-take-copy">
                <p className="rh-take-kicker">{p.kicker || "Insight"}</p>
                <p className="t-take">
                    <span className="rh-mk">{p.children}</span>
                </p>
            </div>
            {p.img && <img className="rh-take-art" src={p.img} alt="" loading="lazy" />}
        </div>
    )
}

export function Beat(p: { label: string; src: string; alt: string; children: React.ReactNode; flip?: boolean }) {
    return (
        <div className={"rh-beat rv" + (p.flip ? " rh-beat-flip" : "")}>
            <div className="rh-beat-copy">
                <span className="rh-kicker">{p.label}</span>
                {p.children}
            </div>
            <img className="rh-beat-art" src={p.src} alt={p.alt} loading="lazy" />
        </div>
    )
}

// loop alone is not enough: some browsers stop a looping clip that was paused while off
// screen, or never fire the loop on a clip whose last frame is a duplicate. Restart by hand.
export const replay = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const v = e.currentTarget
    v.currentTime = 0
    const r = v.play()
    if (r && r.catch) r.catch(() => {})
}

/* iOS Low Power Mode (and some data-saver modes) refuse muted autoplay, so play() rejects
   and the clip sits on its poster. When that happens, start it on the visitor's next tap,
   click or key press instead: a play() inside a user gesture is always allowed. */
const GESTURES = ["touchend", "pointerdown", "click", "keydown"]
export function playWhenAllowed(v: HTMLVideoElement | null) {
    if (!v) return
    v.muted = true
    v.setAttribute("muted", "")
    v.setAttribute("playsinline", "")
    const r = v.play()
    if (!r || !r.catch) return
    r.catch(() => {
        const go = () => {
            off()
            const again = v.play()
            if (again && again.catch) again.catch(() => {})
        }
        const off = () => GESTURES.forEach((t) => document.removeEventListener(t, go, true))
        GESTURES.forEach((t) => document.addEventListener(t, go, { capture: true, passive: true }))
    })
}

/* Click any phone screen to see it full size. Portalled to <body> so position: fixed is
   never trapped by a transformed Framer ancestor. Esc, the close button or a click on the
   dim backdrop closes it. Never opens on the Framer canvas. */
const ZOOM_CSS = `
.rh-zoom{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(10,12,16,.88);cursor:zoom-out;animation:rh-zoom-in .18s ease}
.rh-zoom-shot{display:block;max-width:min(92vw,560px);max-height:92vh;width:auto;height:auto;object-fit:contain;border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.55);background:#111;cursor:default}
.rh-zoom-close{position:fixed;top:16px;right:16px;width:44px;height:44px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#fff;color:#111;cursor:pointer}
.rh-zoom-close:focus-visible{outline:3px solid #F8CB46;outline-offset:3px}
@keyframes rh-zoom-in{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.rh-zoom{animation:none}}
`

function Zoom(p: { src: string; video?: string; alt?: string; onClose: () => void }) {
    const closer = useRef<HTMLButtonElement>(null)
    const clip = useRef<HTMLVideoElement>(null)
    useEffect(() => {
        playWhenAllowed(clip.current)
        const opener = document.activeElement as HTMLElement | null
        closer.current?.focus()
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") p.onClose()
        }
        window.addEventListener("keydown", onKey)
        const overflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        return () => {
            window.removeEventListener("keydown", onKey)
            document.body.style.overflow = overflow
            opener?.focus()
        }
    }, [])
    return createPortal(
        <div className="rh-zoom" role="dialog" aria-modal="true" aria-label={p.alt || "Screen, full size"} onClick={p.onClose}>
            <style dangerouslySetInnerHTML={{ __html: ZOOM_CSS }} />
            <button type="button" ref={closer} className="rh-zoom-close" aria-label="Close" onClick={p.onClose}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
            {p.video ? (
                <video ref={clip} className="rh-zoom-shot" src={p.video} poster={p.src} muted autoPlay loop playsInline aria-label={p.alt || "Screen recording"} onClick={(e) => e.stopPropagation()} />
            ) : (
                <img loading="lazy" decoding="async" className="rh-zoom-shot" src={p.src} alt={p.alt || ""} onClick={(e) => e.stopPropagation()} />
            )}
        </div>,
        document.body
    )
}

export function Phone(p: { src: string; video?: string; alt?: string }) {
    const [playing, setPlaying] = useState(false)
    const [zoom, setZoom] = useState(false)
    const clip = useRef<HTMLVideoElement>(null)
    useEffect(() => {
        if (p.video && !reducedMotion()) playWhenAllowed(clip.current)
    }, [p.video])
    const canZoom = !isStill()
    const open = () => startTransition(() => setZoom(true))
    return (
        <div className="rh-phone">
            <div
                className="rh-phone-screen"
                data-zoom={canZoom ? "" : undefined}
                style={canZoom ? { cursor: "zoom-in" } : undefined}
                role={canZoom ? "button" : undefined}
                tabIndex={canZoom ? 0 : undefined}
                aria-label={canZoom ? "View full size" + (p.alt ? ": " + p.alt : "") : undefined}
                onClick={canZoom ? open : undefined}
                onKeyDown={
                    canZoom
                        ? (e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault()
                                  open()
                              }
                          }
                        : undefined
                }
            >
                <img src={p.src} alt={p.video ? "" : p.alt || ""} loading="lazy" />
                {p.video && (
                    <video
                        ref={clip}
                        src={p.video}
                        poster={p.src}
                        muted
                        autoPlay
                        loop
                        playsInline
                        preload="metadata"
                        style={{ opacity: playing ? 1 : 0 }}
                        aria-label={p.alt || "Screen recording"}
                        onPlaying={() => setPlaying(true)}
                        onWaiting={() => setPlaying(false)}
                        onError={() => setPlaying(false)}
                        onEnded={replay}
                        onPause={(e) => {
                            setPlaying(false)
                            if (e.currentTarget.ended) replay(e)
                        }}
                    />
                )}
            </div>
            {zoom && <Zoom src={p.src} video={p.video} alt={p.alt} onClose={() => setZoom(false)} />}
        </div>
    )
}

export type Shot = { src: string; video?: string; label?: string; cap?: string; tone?: "green" | "blue" | "ink" }

export function Phones(p: { items: Shot[]; pw?: number; m?: number; steps?: boolean; className?: string }) {
    const n = p.items.length
    const m = p.m || (n <= 2 ? n : n === 3 ? 3 : 2)
    return (
        <div
            className={"rh-phones" + (p.steps ? " rh-timeline" : "") + (p.className ? " " + p.className : "")}
            style={{ ["--n" as any]: n, ["--m" as any]: m, ["--pw" as any]: p.pw ? p.pw + "px" : undefined }}
        >
            {p.items.map((s, i) => (
                <figure className="rh-fig rv" key={i}>
                    {p.steps && (
                        <span className="rh-step-badge" style={{ ["--si" as any]: i }}>
                            {String(i + 1).padStart(2, "0")}
                        </span>
                    )}
                    <Phone src={s.src} video={s.video} alt={s.label} />
                    {(s.label || s.cap) && (
                        <figcaption>
                            <span className={"t-label " + (s.tone === "blue" ? "c-blue" : s.tone === "ink" ? "c-ink" : "c-green")}>{s.label}</span>
                            {s.cap && <span className="t-small">{s.cap}</span>}
                        </figcaption>
                    )}
                </figure>
            ))}
        </div>
    )
}

export function Count(p: { to: number; dec?: number; suf?: string; className?: string }) {
    return (
        <span className={p.className} data-to={p.to} data-dec={p.dec || 0} data-suf={p.suf || ""}>
            {p.to.toFixed(p.dec || 0) + (p.suf || "")}
        </span>
    )
}

export function SkuChart(p: { feedUrl?: string }) {
    const [snapshot, setSnapshot] = useState<{ asOf: string; frozen: boolean; counts: Record<string, number> }>({
        asOf: "2026-09-27T17:03:15Z",
        frozen: false,
        counts: Object.fromEntries(BARS.map((b) => [b.name, b.n])),
    })
    const [entered, setEntered] = useState(isStill())
    const [progress, setProgress] = useState(isStill() ? 1 : 0)
    const root = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!p.feedUrl) return
        const controller = new AbortController()
        fetch(p.feedUrl, { signal: controller.signal, cache: "no-store" })
            .then((response) => {
                if (!response.ok) throw new Error("SKU feed unavailable")
                return response.json()
            })
            .then((data) => {
                const counts = data?.counts
                if (!counts || !BARS.every((b) => Number.isInteger(counts[b.name]) && counts[b.name] >= 0)) return
                if (typeof data.asOf !== "string" || typeof data.frozen !== "boolean") return
                setSnapshot({ asOf: data.asOf, frozen: data.frozen, counts })
            })
            .catch(() => { /* Keep the dated, sourced snapshot when the feed is offline. */ })
        return () => controller.abort()
    }, [p.feedUrl])

    useEffect(() => {
        if (entered) return
        const el = root.current
        if (!el || typeof IntersectionObserver === "undefined") {
            setEntered(true)
            return
        }
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                setEntered(true)
                observer.disconnect()
            }
        }, { threshold: 0.2 })
        observer.observe(el)
        return () => observer.disconnect()
    }, [entered])

    useEffect(() => {
        if (!entered) return
        if (reducedMotion()) {
            setProgress(1)
            return
        }
        let frame = 0
        let started = 0
        setProgress(0)
        const tick = (time: number) => {
            if (!started) started = time
            const t = Math.min(1, (time - started) / 1050)
            setProgress(1 - Math.pow(1 - t, 3))
            if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [entered, snapshot.asOf, snapshot.frozen])

    const blinkit = snapshot.counts.Blinkit
    const max = Math.max(1, ...BARS.map((b) => snapshot.counts[b.name]))
    const date = new Date(snapshot.asOf)
    const dateLabel = Number.isNaN(date.getTime()) ? snapshot.asOf : new Intl.DateTimeFormat("en-IN", {
        day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
    }).format(date)
    const animated = (n: number) => Math.round(n * progress).toLocaleString("en-IN")

    return (
        <div className="rh-card rh-sku rv" ref={root}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span className="t-num" aria-label={`${blinkit} Hot Wheels SKUs on Blinkit`}>{animated(blinkit)}</span>
                <p className="t-body t-strong">
                    {snapshot.frozen
                        ? "Hot Wheels products listed on Blinkit the last day it led quick commerce in India."
                        : "Hot Wheels products listed on Blinkit, more than any other quick-commerce platform in India."}
                </p>
            </div>
            <div className="rh-bars">
                <p className="rh-kicker c-muted">Hot Wheels SKUs by platform</p>
                {BARS.map((b) => {
                    const n = snapshot.counts[b.name]
                    return (
                        <div className="rh-bar-row" key={b.name}>
                            <img loading="lazy" decoding="async" src={img(b.logo)} alt={b.name} />
                            <span className="rh-track-bar">
                                <span className="rh-bar" style={{ width: `${(n / max) * progress * 100}%`, background: b.c }} />
                            </span>
                            <b>{animated(n)}</b>
                        </div>
                    )
                })}
                <a className="rh-src" href="https://www.quickcommercedata.com/brands/hot-wheels" target="_blank" rel="noopener noreferrer">
                    {snapshot.frozen ? "Last leading snapshot" : "QuickCommerceData"}, {dateLabel} ↗
                </a>
            </div>
        </div>
    )
}

export function Chain(p: { items: string[]; className: string }) {
    return (
        <div className={p.className}>
            {p.items.map((t, i) => (
                <React.Fragment key={t}>
                    {i > 0 && <em aria-hidden="true">→</em>}
                    <span style={{ ["--i" as any]: i }}>{t}</span>
                </React.Fragment>
            ))}
        </div>
    )
}

// true while the element is on screen; loops only run then
export function useOnScreen(ref: React.RefObject<HTMLElement | null>, margin = "0px") {
    const [on, setOn] = useState(false)
    useEffect(() => {
        const el = ref.current
        if (!el || typeof IntersectionObserver === "undefined") {
            setOn(true)
            return
        }
        const io = new IntersectionObserver((es) => es.forEach((e) => startTransition(() => setOn(e.isIntersecting))), { rootMargin: margin, threshold: 0.3 })
        io.observe(el)
        return () => io.disconnect()
    }, [])
    return on
}

// On the Framer canvas and in thumbnails nothing scrolls, so reveals would stay hidden and
// loops would never start. Render the finished state there instead.
export function isStill() {
    try {
        const t = RenderTarget.current()
        return t === RenderTarget.canvas || t === RenderTarget.thumbnail
    } catch (e) {
        return false
    }
}

export function reducedMotion() {
    return typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/* ---------- content ---------- */

export const SURVEY = [
    { icon: "jiO2BiuktX2safntysTO1gacLA0.webp", to: 54, c: "#0C831F", t: "open the car and play with it", short: "Open it" },
    { icon: "PbEVjRwX1NqUA2dlwCxunkGdc3g.webp", to: 24, c: "#F8CB46", t: "prefer keeping it sealed", short: "Keep sealed" },
    { icon: "8eS7Tdjaa5eWpuAguAMxJy72E.webp", to: 16, c: "#697079", t: "buy two, one to open and one to preserve", short: "Buy two" },
]

export const PRINCIPLES = [
    ["see", "See it", "Understand the car beyond a flat product photo."],
    ["keep", "Keep it intact", "Don’t force the collector to open what they value."],
    ["play", "Sense of play", "Give collectors a playful, immersive way to experience the car."],
]

// Counts up from 0 once, the first time it scrolls into view. The finished number is what
// renders on the canvas, in thumbnails, with reduced motion and before JS runs.
export function useCountUp(ref: React.RefObject<HTMLElement | null>, to: number, ms = 1400, delay = 0) {
    const [v, setV] = useState(to)
    const [go, setGo] = useState(false)
    useEffect(() => {
        const el = ref.current
        if (!el || isStill() || reducedMotion() || typeof IntersectionObserver === "undefined") return
        setV(0)
        let frame = 0
        let timer: any = 0
        const io = new IntersectionObserver((es) => {
            if (!es.some((e) => e.isIntersecting)) return
            io.disconnect()
            setGo(true)
            timer = setTimeout(() => {
                let start = 0
                const tick = (t: number) => {
                    if (!start) start = t
                    const k = Math.min(1, (t - start) / ms)
                    setV(to * (1 - Math.pow(1 - k, 3)))
                    if (k < 1) frame = requestAnimationFrame(tick)
                }
                frame = requestAnimationFrame(tick)
            }, delay)
        }, { threshold: 0.35 })
        io.observe(el)
        return () => {
            io.disconnect()
            clearTimeout(timer)
            cancelAnimationFrame(frame)
        }
    }, [to])
    return { v, go }
}

export function SurveyCard({ item, index }: { item: typeof SURVEY[number]; index: number }) {
    const root = useRef<HTMLDivElement>(null)
    const delay = 250 + index * 180
    const { v } = useCountUp(root, item.to, 1500, delay)
    const colors = ["#0C831F", "#213F76", "#8A6500"]
    // The ring fills to the same share the number counts to: one sweep, then it rests.
    return <div ref={root} className={"rh-survey-person rh-survey-person-" + index} style={{ "--arc": colors[index] } as React.CSSProperties}>
        <div className="rh-survey-portrait">
            <svg viewBox="0 0 200 200" aria-hidden="true">
                <circle cx="100" cy="100" r="90" fill="none" stroke="white" strokeWidth="8" />
                <circle className="rh-ring-fg" cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" pathLength="100" transform="rotate(-90 100 100)" strokeDasharray={v.toFixed(2) + " 100"} />
            </svg>
            <img src={img(item.icon)} alt="" loading="lazy" />
        </div>
        <strong className="rh-survey-number" aria-label={item.to + "%"}>{Math.round(v)}%</strong>
        <h4>{["The player", "The preserver", "The collector who buys two"][index]}</h4>
        <p>{item.t}</p>
    </div>
}

export function PrincipleArt({ kind }: { kind: string }) {
    const ink = "#172017"
    const green = "#0C831F"
    const orange = "#F28B25"
    const car = (
        <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
            <path d="M54 62h85l-7-14c-2-4-5-6-10-6H77c-5 0-9 2-12 6L54 62Z" fill={orange} />
            <path d="M77 43h43l9 19H62l15-19Z" fill="#FFAD52" />
            <path d="M82 46h33l6 12H73l9-12Z" fill="#DDF3EC" strokeWidth="2" />
            <path d="M49 61h95c5 0 8 3 8 8v9H43v-9c0-5 2-8 6-8Z" fill={orange} />
            <path d="M45 72h105" fill="none" stroke="#FCD061" strokeWidth="3" />
            <circle cx="66" cy="79" r="10" fill={ink} />
            <circle cx="66" cy="79" r="4" fill="#F7F8F6" stroke="none" />
            <circle cx="129" cy="79" r="10" fill={ink} />
            <circle cx="129" cy="79" r="4" fill="#F7F8F6" stroke="none" />
        </g>
    )
    return (
        <div className={"rh-principle-art rh-principle-art--" + kind} aria-hidden="true">
            <svg viewBox="0 0 210 112" fill="none" xmlns="http://www.w3.org/2000/svg">
                {kind === "see" && <>
                    <circle cx="103" cy="54" r="40" stroke={green} strokeWidth="2.5" strokeDasharray="4 6" />
                    <path d="M103 8v9M103 91v9M57 54h9M140 54h9" stroke={green} strokeWidth="2.5" strokeLinecap="round" />
                    <g transform="translate(5 1) scale(.95)">{car}</g>
                    <path d="m145 85 18 18" stroke={ink} strokeWidth="8" strokeLinecap="round" />
                    <circle cx="121" cy="61" r="31" stroke={ink} strokeWidth="6" />
                    <circle cx="121" cy="61" r="26" stroke="#FFFFFF" strokeWidth="2" />
                </>}
                {kind === "keep" && <>
                    <rect x="61" y="8" width="89" height="96" rx="7" fill="#F8CB46" stroke={ink} strokeWidth="2.5" />
                    <rect x="68" y="15" width="75" height="30" rx="3" fill="#FFEDD0" />
                    <path d="M78 24h37M78 31h51M78 38h30" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="132" cy="24" r="6" fill="#FFFFFF" stroke={ink} strokeWidth="2" />
                    <rect x="68" y="51" width="75" height="44" rx="11" fill="#FFFFFF" fillOpacity=".72" stroke={ink} strokeWidth="2.5" />
                    <g transform="translate(53 44) scale(.57)">{car}</g>
                    <path d="m156 80 9 9 17-18" stroke={green} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </>}
                {kind === "play" && <>
                    <path d="M5 94h54c20 0 22-24 22-43 0-21 13-37 33-37 22 0 34 18 34 39 0 21-11 39-32 39" stroke={orange} strokeWidth="13" strokeLinecap="round" />
                    <path d="M5 94h54c20 0 22-24 22-43 0-21 13-37 33-37 22 0 34 18 34 39 0 21-11 39-32 39" stroke="#F8CB46" strokeWidth="3" strokeDasharray="8 7" strokeLinecap="round" />
                    <g transform="translate(5 25) scale(.8)">{car}</g>
                    <path d="m160 67 10-4M168 79h13M157 87l12 5" stroke={ink} strokeWidth="3" strokeLinecap="round" />
                    <path d="m174 27 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z" fill="#F8CB46" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
                </>}
            </svg>
        </div>
    )
}

export const EVIDENCE = [
    {
        im: "KVwYhAttsifOo8Lz2ulK6hbePlM.webp",
        stat: <Count to={38.6} dec={1} suf="M" />,
        t: "Virtual try-ons at Lenskart in India during FY25",
        d: "Millions of people were already trying products virtually.",
        src: "Lenskart RHP · FY25 ↗",
        href: "https://static.lenskart.com/media/desktop/corporate/LenskartSolutionsLimited-RHP_signed.pdf",
    },
    {
        im: "ZzjnRqxTJnDVwH6XMV3tJXaL80M.webp",
        stat: <span>1 in 3</span>,
        t: "Indian shoppers prefer virtual trials",
        d: "Half of these users report significantly higher online spending.",
        src: "Google / Deloitte · Apr 2026 ↗",
        href: "https://www.deloitte.com/in/en/about/press-room/indias-e-commerce-market-set-to-reach--250-billion-by-2030.html",
    },
    {
        im: "YOP3vXWcm9YTM4XY7XpKXcwHz8.webp",
        stat: <Count to={250} suf="M+" />,
        t: "Monthly Snapchat users in India, 2025",
        d: "Nearly 80% of Indian Snapchatters use Lenses daily.",
        src: "Snap Newsroom · Jul 2025 ↗",
        href: "https://newsroom.snap.com/india-mau-250m?lang=en-GB",
    },
]

export const CONTROLS = [
    {
        n: "01",
        t: "Launch",
        hint: "A lever you pull",
        before: "YazBoEHDGqo3dyp4XPzlnZ2Lw.webp",
        after: cleanLaunchPoster,
        afterVideo: cleanLaunchVideo,
        ill: "VUIXcA5M8siyL8XENbrukKcoyg.webp",
        was: "The race simply began.",
        now: "A lever you pull.",
        why: "Pulling back and releasing the lever mirrors launching a real toy car, so the gesture explains what happens next.",
    },
    {
        n: "02",
        t: "Steer",
        hint: "Tilt the phone",
        before: "Qlo4FxIy5cF4FVpKCYWS8T3xPV4.webp",
        after: cleanSteerPoster,
        afterVideo: cleanSteerVideo,
        ill: "0BCdFhj93JQZL4MsWBrGDAuEPU.webp",
        was: "Tap left to steer left, tap right to steer right.",
        now: "Tilt the phone to steer, with a guide that shows which way.",
        why: "Turning the whole phone feels like turning the car, and keeps the screen clear for the race.",
    },
    {
        n: "03",
        t: "Jump",
        hint: "Tip the phone up",
        before: "4atNq8UVkN8Ve4mijxSjdM4O8.webp",
        after: cleanJumpPoster,
        afterVideo: cleanJumpVideo,
        ill: "bDx9Uno3By8CQsKOjCMlCR0pmeE.webp",
        was: "Aim at the hoop to boost your speed.",
        now: "Tip the phone up as the rings meet to jump the fire hoop.",
        why: "Real Hot Wheels tracks have ramps and hoops to jump through. Tipping the phone up lifts the car’s nose off the ramp, and the closing rings show when.",
    },
]

export const CAMERA = [
    { src: "L7zScr0NdcWsOfnz1SmcryXLns.webp", t: "Launch", angle: "Road ahead", cap: "See the road ahead before launching." },
    { src: CLEAN_SHOTS.chase, t: "Race", angle: "Chase cam", cap: "Follow the car and see upcoming obstacles." },
    { src: CLEAN_SHOTS.jump, t: "Jump", angle: "Behind the car", cap: "Follow the car over the ramp." },
    { src: CLEAN_SHOTS.loop, t: "Loop", angle: "Side on", cap: "Keep the full loop in view." },
]

// Dated fallback while the optional daily feed is unavailable.
export const BARS = [
    { logo: "rBMwZxhAjKvcanoECKs6OVEhbo.webp", name: "Blinkit", n: 799, c: "#F6CB37" },
    { logo: "B9TwCSIcuNvBAPwDfwfoldDiNE0.webp", name: "Swiggy Instamart", n: 457, c: "#F57C25" },
    { logo: "tFPeIvzGllAZN2twvyyR8oPrgA.webp", name: "Zepto", n: 383, c: "#743CBF" },
    { logo: "7eQtyIp5VTVCcU1Xt21Xf8GPgk.webp", name: "BigBasket", n: 240, c: "#78B83D" },
    { logo: "O4J23EEpJWhAtjsVLINd1DpzXY.webp", name: "Flipkart Minutes", n: 36, c: "#2874F0" },
]

export const WORKFLOW = [
    {
        n: "01",
        c: "#111111",
        numInk: "#fff",
        who: "Digvijay",
        t: "Build and develop",
        d: "Built the prototype, racing controls and 3D integration, then checked them against the UI.",
        chips: ["React", "Three.js", "WebXR", "TypeScript"],
        im: "spKUIeMwALwC3bcEPFCodrZOw.webp",
        ratio: "1.604",
    },
    {
        n: "02",
        c: "rgb(245, 200, 66)",
        numInk: "#111111",
        who: "Vibha",
        t: "Analyze and design",
        d: "Created 3D assets and checked the UI against Blinkit screens. We used those references to keep the components consistent.",
        chips: ["UI audit", "3D assets", "Visual direction", "Consistency"],
        im: "rUQ67FufIuGduVGUbnzM0RMW9I.webp",
        ratio: "1.442",
        plain: true,
    },
    {
        n: "03",
        c: "rgb(10, 119, 38)",
        numInk: "#fff",
        who: "Both",
        t: "Test, deploy and learn",
        d: "Tested the same build on several platforms to compare deployment and performance.",
        chips: ["Vercel", "Netlify", "Cloudflare"],
        im: "H7qfSmt6RKafmKlVl2R4niQlUo.webp",
        ratio: "1.604",
    },
]

export const OUTCOMES = [
    ["01", "Return", "Do players come back for race two or three?", "Share of first-race players who start a second and third race", "M8zPOeBpQ2W1eNIfWudocJb3cKQ.webp"],
    ["02", "Invite", "Do shared races bring in another player?", "Invite-to-play conversion", "9zCuxzQzFg7KxjqqgObTDD32C8A.webp"],
    ["03", "Shop", "Do racers go on to explore or buy a car?", "Product views, add-to-cart and purchase after a race", "u2lXLsKzB2V9cQUySG8nTTfWIpg.webp"],
]

export const TEST = {
    p1: "/media/images/WV7CYUTU4MXAkf0qI02SRjTK1o.webp",
    p2: "/media/images/eRqglJv80hHcNLBsQROKMKzZOs.webp",
    quotes: [
        ["Bro, that loop jump is insane. I’d honestly open Blinkit just to play this.", "Car enthusiast, after the race"],
        ["Okay, seeing it at real size is actually useful. Photos never show you how big the car is.", "Collector, trying it in their space"],
        ["This will be a game changer, literally. When can I place my orders OP? Keep up the good work man", "Hot Wheels collector on Reddit"],
    ] as [string, string][],
}

export const EVOLUTION: Shot[] = [
    { src: "/media/images/QdlvcD38UxkJcc2Qf1oN0dUrs.webp", label: "A hub of features", cap: "Five tiles. It felt like a separate app." },
    { src: "/media/images/7IWeJpRGyjPWpzkTEzO8dLFIwPM.webp", label: "One mystery car", cap: "Focused, but nothing to shop." },
    { src: "/media/images/BmFddhv3aOAsahC3h3wKMBUNE.webp", label: "Artwork behind everything", cap: "Closer, but the big timer and price cards didn’t look like Blinkit." },
    { src: "/media/images/76lkDl9Om1uo6IGQtYKgVMuVSN0.webp", label: "Blinkit’s pattern", cap: "Lettering, one race button, three category tiles." },
]

// Highlighted regions: x%, y%, width%, height%, shared pattern number.
export const MATCH: { tag: string; src: string; alt: string; ours?: boolean; regions: [number, number, number, number, number][] }[] = [
    {
        tag: "Blinkit · Diwali storefront",
        src: "/media/images/Mcm3hF93199IE8iRrX8QlaVn00.webp",
        alt: "Blinkit Diwali storefront with campaign lettering, Change Lights and shopping categories",
        regions: [[2, 30, 67, 7, 1], [74, 30, 23, 7, 2], [2, 38, 96, 25, 3]],
    },
    {
        tag: "Blinkit · Scream for Ice-Cream",
        src: "/media/images/zRmSpJJcqcVRx6BAXSnqOpzDbo.webp",
        alt: "Blinkit Scream for Ice-Cream storefront with campaign lettering, a Play Now button and ice-cream categories",
        regions: [[16, 28.5, 68, 14.3, 1], [35, 43.2, 32, 5.2, 2], [1, 52.5, 98, 20.5, 3]],
    },
    {
        tag: "Our adaptation · Race It Home",
        src: "/media/images/76lkDl9Om1uo6IGQtYKgVMuVSN0.webp",
        alt: "Race It Home with campaign word art, Race Now and three shoppable product categories",
        ours: true,
        regions: [[21.9, 33.5, 56.2, 12.2, 1], [35.0, 50.4, 30.0, 5.6, 2], [9.7, 57.4, 80.5, 15.9, 3]],
    },
]

// The three layers every Blinkit campaign band shares; numbers match the boxes on the screens.
export const LAYERS = [
    ["Campaign lettering", "The campaign name appears as artwork at the top."],
    ["One playful control", "One action invites people to play: Change Lights, Play Now or Race Now."],
    ["Shopping right below", "Product categories sit under the campaign, one tap away."],
]

// Business impact: published AR results, then the funnel the race maps to.
export const PROOF = [
    { n: 17, suf: "%", brand: "Lenskart", color: "#010045", logo: "https://static.lenskart.com/media/desktop/img/site-images/main_logo.svg", brandHref: "https://www.lenskart.com", t: "Higher online conversion", d: "Reported at Lenskart after introducing AR try-on.", src: "Read the Lenskart AR study ↗", href: "https://ijrcms.com/adoption-of-augmented-reality-in-indian-eyewear-retail-a-study-with-reference-to-lenskart/" },
    { n: 65, suf: "%", brand: "Rebecca Minkoff", color: "#111111", logo: "https://cdn.shopify.com/s/files/1/0693/0215/7334/files/rebecca-minkoff.logo.svg?v=1727465362", brandHref: "https://www.rebeccaminkoff.com", t: "More likely to order after using AR", d: "Rebecca Minkoff shoppers who used AR, compared with those who didn’t.", src: "Read the Shopify case study ↗", href: "https://www.shopify.com/ca/case-studies/rebecca-minkoff" },
    { n: 94, suf: "%", brand: "Shopify", color: "#5E8E3E", logo: "https://cdn.shopify.com/shopifycloud/brochure/assets/brand-assets/shopify-logo-primary-logo-456baa801ee66a0a435671082365958316831c9960c480451dd0330bcdae304f.svg", brandHref: "https://www.shopify.com", t: "Average conversion lift with 3D content", d: "Reported by Shopify in 2022, across merchants who added 3D product content to their stores.", src: "Read Shopify’s announcement ↗", href: "https://changelog.shopify.com/posts/shop-adds-3d-and-augmented-reality-ar-previews" },
]

export const FUNNEL = [
    ["Discover", "A banner on Blinkit’s home screen", "Banner click-through"],
    ["Engage", "Three races a day, three reasons to return", "Race 1 → 2 → 3"],
    ["Convert", "See the car at real size before buying", "Add-to-cart after a race"],
    ["Grow", "Invite a friend to unlock one more race", "Invite-to-play conversion"],
    ["Basket", "Groceries on the track are Blinkit categories", "Items per order after a race"],
]

export const LEARNINGS = [
    ["Ask people before designing for them.", "One disagreement became a pattern once 37 collectors answered."],
    ["Use the platform’s familiar patterns.", "It worked once we designed inside Blinkit, not on top of it."],
    ["Set the measures before claiming results.", "Return, invite and shop are goals until a pilot proves them."],
    ["Review what AI helps you build.", "Claude made us faster. Every call was still ours to check."],
]

/* ---------- animated hero banner ----------
   Rebuilt from the Figma slide (Immersive Game Design, node 1126:1986) so it can loop with
   a rest: the 2s Figma timeline plays, then the finished frame holds for 3s, then it plays
   again. Keyframe stops are the Figma times × 40% (2s of a 5s cycle). The resting state is
   the base CSS, so on the Framer canvas, off screen, or with reduced motion the banner just
   shows the finished frame. Laid out on a 1920 × 1080 stage scaled to fit. */

export const HERO = {
    bg: "/media/images/TpxyizuiqChai5wsyqbKRBWcww.webp",
    // Hot Wheels and Blinkit marks from the Figma "Frame 6" lockup, uploaded to Framer as
    // transparent PNGs (the flattened frame export had a black matte behind Hot Wheels).
    hw: "/media/images/UJPHqd6OAxVHRd2xyznwOc06EQ.webp",
    blinkit: "/media/images/3RSP51nAaclEvMsM9zpZkGPOBr4.webp",
}
// [screenshot, left, top, rotation] on the 1920 × 1080 stage, placed as on the original cover
export const HERO_PHONES: [string, number, number, number][] = [
    ["ii8olItnp45i2B0OjHiRDSoDf5Q.webp", 872, 190, -11],
    ["kxq1bj1Mm4bwzYrVhTv0jil4YI.webp", 1180, 140, 0],
    ["FZmtPsvOz3utOFWtzS4jBCudxSE.webp", 1478, 176, 17],
]
// Logo vectors from the Figma "logo mask" layer, uploaded to Framer (CORS-enabled, so the
// shine sweep can use it as a mask).
export const LOGO_URL = "/media/images/cDDnrYIDDJzW00jSz7tmmG8ea2k.svg"
export const LOGO_MASK = `url("${LOGO_URL}")`
// [top within the speed-line frame, width, thickness, start time in the Figma timeline, colour]
export const SPEED: [number, number, number, number, string][] = [
    [175, 434, 4.2, 0.06, "#ffffff"],
    [281.4, 266, 2.8, 0.085, "#F8DF01"],
    [392, 560, 4.9, 0.07, "#ff7a1a"],
    [467.6, 308, 3.5, 0.11, "#ffffff"],
    [560, 392, 3.5, 0.095, "#ff7a1a"],
    [231, 210, 2.8, 0.13, "#F8DF01"],
]

export const BANNER_CSS = `
.hb{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:20px;background:#15254f;isolation:isolate}
.hb-stage{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0}
.hb-bg{position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover}
.hb-lockup{position:absolute;left:110px;top:170px;display:flex;align-items:center;gap:18px;transform:scale(1.22);transform-origin:0 50%}
.hb-crop{position:relative;overflow:hidden;flex:none}
.hb-crop img{position:absolute;left:0;width:100%;max-width:none}
.hb-x{font:400 29px/1.1 'Schibsted Grotesk',sans-serif;color:#fff}
.hb-line{position:absolute;left:1632px;border-radius:4px;opacity:0;box-shadow:0 0 12px currentColor}
.hb-logo-pos{position:absolute;left:-68px;top:216px;width:896px;height:597.33px;transform:scale(.74);transform-origin:50% 50%}
.hb-shake{position:absolute;inset:0}
.hb-phone{position:absolute;width:300px;aspect-ratio:393/852;padding:0;border-radius:10%/4.6%;background:#111111;box-shadow:0 0 0 7px #111111,0 40px 70px rgba(4,10,40,.55);transform-origin:50% 50%;overflow:hidden}
.hb-phone img{display:block;width:100%;height:100%;object-fit:fill;border-radius:inherit;background:#111111}
.hb-rig{position:absolute;left:0;top:0;width:896px;height:597.33px;transform-origin:50% 50%}
.hb-logo{position:absolute;inset:0;width:100%;height:100%;display:block;filter:drop-shadow(0 18px 30px rgba(0,0,0,.35))}
.hb-glow{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(255,150,40,.85),rgba(255,90,20,.35) 45%,rgba(255,90,20,0) 70%);opacity:.7;mix-blend-mode:screen;pointer-events:none}
.hb-shine{position:absolute;inset:0;-webkit-mask:${LOGO_MASK} center/100% 100% no-repeat;mask:${LOGO_MASK} center/100% 100% no-repeat;pointer-events:none}
.hb-hl{position:absolute;left:-350px;top:-119px;width:210px;height:840px;transform:translateX(1330px) rotate(18deg);background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.75),rgba(255,255,255,0))}
.hb-flash{position:absolute;left:28px;top:-122px;width:840px;height:840px;border-radius:50%;opacity:0;background:radial-gradient(circle,rgba(255,255,255,.95),rgba(255,236,150,.5) 40%,rgba(255,236,150,0) 70%);pointer-events:none}
.hb-stats{position:absolute;left:0;right:0;top:918px;display:flex;justify-content:center;gap:52px;font:500 32px/40px 'Schibsted Grotesk',sans-serif;letter-spacing:.2px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.35)}

.hb-on .hb-rig{animation:hb-rig 5s infinite}
.hb-on .hb-shake{animation:hb-shake 5s infinite}
.hb-on .hb-line{animation:hb-line 5s infinite}
.hb-on .hb-glow{animation:hb-glow 5s infinite}
.hb-on .hb-hl{animation:hb-hl 5s infinite}
.hb-on .hb-flash{animation:hb-flash 5s infinite}
@keyframes hb-rig{
0%,6%{transform:translateX(1400px) rotate(7deg) scale(1.42);animation-timing-function:cubic-bezier(.12,.82,.26,1)}
14.8%{transform:translateX(-42px) rotate(-1.8deg) scale(1.05,1);animation-timing-function:ease-out}
17.2%{transform:translateX(-12px) rotate(.1deg) scale(.97,1.05);animation-timing-function:ease-out}
20%{transform:translateX(9.8px) rotate(.8deg) scale(1.02,.98);animation-timing-function:ease-out}
24%{transform:translateX(-3.5px) rotate(-.3deg) scale(1);animation-timing-function:ease-out}
28%,100%{transform:none}
}
@keyframes hb-shake{
0%,14.8%{transform:none}
15.8%{transform:translate(-18.2px,7px)}
16.8%{transform:translate(12.6px,-5.6px)}
17.8%{transform:translate(-7.7px,3.5px)}
18.8%{transform:translate(4.2px,-2.1px)}
19.8%,100%{transform:none}
}
@keyframes hb-line{
0%,2.4%{opacity:0;transform:translateX(490px)}
3.8%{opacity:.9}
12.4%{opacity:0}
14.8%,100%{opacity:0;transform:translateX(-2380px)}
}
@keyframes hb-glow{0%,6%{opacity:0}14.8%{opacity:.85}24%{opacity:.4}34%{opacity:.8}40%,100%{opacity:.7}}
@keyframes hb-hl{0%,25%{transform:translateX(0) rotate(18deg)}35%{transform:translateX(940px) rotate(18deg)}40%,100%{transform:translateX(1330px) rotate(18deg)}}
@keyframes hb-flash{0%,14%{opacity:0;transform:scale(.55)}15.4%{opacity:.55}20%,100%{opacity:0;transform:scale(1.3)}}
@media (prefers-reduced-motion:reduce){.hb *{animation:none !important}}
`

export function HeroBanner() {
    const ref = useRef<HTMLDivElement>(null)
    const [k, setK] = useState(0)
    const on = useOnScreen(ref, "0px")
    const live = on && !isStill() && !reducedMotion()
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const fit = () => setK(el.clientWidth / 1920)
        fit()
        if (typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver(fit)
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    return (
        <div
            className={"hb" + (live ? " hb-on" : "")}
            ref={ref}
            role="img"
            aria-label="Race It Home. Hot Wheels × Blinkit, shown on three phones: the AR race, the car in your space and the Blinkit home screen. 3 days, 3 races, 1 experience."
        >
            <style dangerouslySetInnerHTML={{ __html: BANNER_CSS }} />
            <div className="hb-stage" style={{ transform: `scale(${k})`, visibility: k ? "visible" : "hidden" }} aria-hidden="true">
                <img loading="lazy" decoding="async" className="hb-bg" src={HERO.bg} alt="" />
                <div className="hb-lockup">
                    <span className="hb-crop" style={{ width: 188.4, height: 74.55 }}>
                        <img loading="lazy" decoding="async" src={HERO.hw} alt="" style={{ height: "202.18%", top: "-47.45%" }} />
                    </span>
                    <span className="hb-x">x</span>
                    <span className="hb-crop" style={{ width: 153.6, height: 66.18 }}>
                        <img loading="lazy" decoding="async" src={HERO.blinkit} alt="" style={{ height: "232.09%", top: "-64.93%" }} />
                    </span>
                </div>
                {SPEED.map(([y, w, h, t, c], i) => (
                    <span key={i} className="hb-line" style={{ top: 162 + y, width: w, height: h, background: c, color: c, animationDelay: `${((t - 0.06) * 2).toFixed(2)}s` }} />
                ))}
                {HERO_PHONES.map(([src, x, y, r]) => (
                    <div key={src} className="hb-phone" style={{ left: x, top: y, transform: `rotate(${r}deg)` }}>
                        <img loading="lazy" decoding="async" src={img(src)} alt="" />
                    </div>
                ))}
                <div className="hb-logo-pos">
                    <div className="hb-flash" />
                    <div className="hb-shake">
                        <div className="hb-rig">
                            <span className="hb-glow" style={{ left: -16.1, top: 287, width: 231, height: 231 }} />
                            <span className="hb-glow" style={{ left: 718.9, top: 42, width: 196, height: 196 }} />
                            <img loading="lazy" decoding="async" className="hb-logo" src={LOGO_URL} alt="" />
                            <div className="hb-shine">
                                <span className="hb-hl" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hb-stats">
                    <span>3 days</span>
                    <span>3 races</span>
                    <span>1 experience</span>
                </div>
            </div>
        </div>
    )
}

/* ---------- interactive pieces ---------- */

export function ControlLab() {
    const [t, setT] = useState(0)
    const c = CONTROLS[t]
    const tabs = useRef<(HTMLButtonElement | null)[]>([])
    const onKey = (e: React.KeyboardEvent) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
        const n = (t + (e.key === "ArrowRight" ? 1 : CONTROLS.length - 1)) % CONTROLS.length
        setT(n)
        tabs.current[n]?.focus()
    }
    return (
        <div className="rv">
            <div className="rh-tabs-meta">
                <span>Choose a control to compare before, now and why it works</span>
                <span className="rh-tabs-nav">
                    <button type="button" aria-label="Previous control" onClick={() => setT((t + CONTROLS.length - 1) % CONTROLS.length)}>
                        ←
                    </button>
                    <b>
                        {t + 1} / {CONTROLS.length}
                    </b>
                    <button type="button" aria-label="Next control" onClick={() => setT((t + 1) % CONTROLS.length)}>
                        →
                    </button>
                </span>
            </div>
            <div className="rh-tabs" role="tablist" aria-label="Control decisions" onKeyDown={onKey}>
                {CONTROLS.map((x, i) => (
                    <button
                        key={x.n}
                        ref={(el) => {
                            tabs.current[i] = el
                        }}
                        role="tab"
                        id={"rh-ctab-" + i}
                        aria-selected={t === i}
                        aria-controls="rh-cpanel"
                        tabIndex={t === i ? 0 : -1}
                        className="rh-tab"
                        onClick={() => setT(i)}
                    >
                        <i>{x.n}</i>
                        <span>
                            {x.t}
                            <small>{x.hint}</small>
                        </span>
                    </button>
                ))}
            </div>
            <div className="rh-lab" key={t} role="tabpanel" id="rh-cpanel" aria-labelledby={"rh-ctab-" + t}>
                <div className="rh-ba">
                    <figure>
                        <span className="rh-chip rh-chip-before">Before</span>
                        <Phone src={img(c.before)} alt={c.t + " before"} />
                        <figcaption className="t-small">{c.was}</figcaption>
                    </figure>
                    <figure>
                        <span className="rh-chip rh-chip-after">Now</span>
                        <Phone src={img(c.after)} video={c.afterVideo} alt={c.t + " now"} />
                        <figcaption className="t-small">{c.now}</figcaption>
                    </figure>
                </div>
                <div className="rh-lab-copy">
                    <img src={img(c.ill)} alt="" loading="lazy" />
                    <p className="rh-kicker">
                        {c.t} · decision {Number(c.n)} of 3
                    </p>
                    <p className="t-h3">{c.now}</p>
                    <div className="rh-lab-steps">
                        <div className="rh-lab-row">
                            <span className="c-muted">Before</span>
                            <span className="t-body">{c.was}</span>
                        </div>
                        <div className="rh-lab-row now">
                            <span className="c-green">Now</span>
                            <span className="t-body t-strong">{c.now}</span>
                        </div>
                        <div className="rh-lab-row rh-why">
                            <span className="c-ink">Why it works</span>
                            <span className="t-body">{c.why}</span>
                        </div>
                    </div>
                </div>
                <button
                    type="button"
                    className="rh-tab-next"
                    onClick={() => {
                        const n = (t + 1) % CONTROLS.length
                        setT(n)
                        tabs.current[n]?.focus()
                    }}
                >
                    {t < CONTROLS.length - 1 ? "Next control: " + CONTROLS[t + 1].t + " →" : "Back to Launch ↺"}
                </button>
            </div>
        </div>
    )
}

// Same card as the chapter 02 evidence, without the image.
export function ProofStat(p: { item: typeof PROOF[number] }) {
    return (
        <div className="rh-card rh-evi rv">
            <div className="rh-evi-body">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                    <p className="t-num" style={{ color: p.item.color, margin: 0, flexShrink: 0 }}>
                        <Count to={p.item.n} suf={p.item.suf} />
                    </p>
                    <a href={p.item.brandHref} target="_blank" rel="noopener noreferrer" aria-label={p.item.brand} style={{ display: "flex", alignItems: "center", width: 116, height: 48, flexShrink: 0 }}>
                        <img src={p.item.logo} alt={p.item.brand} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }} />
                    </a>
                </div>
                <p className="t-body t-strong">{p.item.t}</p>
                <p className="t-small">{p.item.d}</p>
                <a className="rh-src" href={p.item.href} target="_blank" rel="noopener noreferrer">
                    {p.item.src}
                </a>
            </div>
        </div>
    )
}

// The funnel as a plain table: stage, what the experience does, what we'd measure.
export const FUNNEL_CSS = `
.rh-ftable{display:flex;flex-direction:column}
.rh-frow{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding:14px 0;border-top:1px solid var(--line)}
.rh-frow:last-child{border-bottom:1px solid var(--line)}
.rh-frow-head{display:none}
.rh-frow b{font:600 var(--t5)/1.4 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.rh-frow b i{font-style:normal;font-size:13px;font-weight:700;color:var(--green);margin-right:10px;font-variant-numeric:tabular-nums}
.rh-frow span{font:400 var(--t6)/1.5 'Schibsted Grotesk',sans-serif;color:var(--body)}
.rh-frow em{font:500 var(--t6)/1.5 'Schibsted Grotesk',sans-serif;font-style:normal;color:var(--ink)}
@container rh (max-width:699px){.rh-frow em::before{content:"Measure · ";font-weight:600;color:var(--muted)}}
@container rh (min-width:700px){.rh-frow{grid-template-columns:180px minmax(0,1.3fr) minmax(0,1fr);gap:24px;align-items:baseline}.rh-frow-head{display:grid;padding:0 0 10px;border-top:0}.rh-frow-head span{font:700 12px/1.3 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}}
`

export function FunnelTable() {
    return (
        <div className="rh-ftable rv" role="table" aria-label="How each part of the race maps to the commerce funnel">
            <style dangerouslySetInnerHTML={{ __html: FUNNEL_CSS }} />
            <div className="rh-frow rh-frow-head" role="row">
                <span role="columnheader">Stage</span>
                <span role="columnheader">What the experience does</span>
                <span role="columnheader">What we’d measure</span>
            </div>
            {FUNNEL.map(([k, t, m], i) => (
                <div className="rh-frow" role="row" key={k}>
                    <b role="cell">
                        <i>{String(i + 1).padStart(2, "0")}</i>
                        {k}
                    </b>
                    <span role="cell">{t}</span>
                    <em role="cell">{m}</em>
                </div>
            ))}
        </div>
    )
}

export function StatusIcons() {
    return (
        <span className="hm-sb-icons" aria-hidden="true">
            <svg width="19" height="12" viewBox="0 0 19 12">
                <rect x="0" y="8" width="3.2" height="4" rx="1" />
                <rect x="5" y="5.5" width="3.2" height="6.5" rx="1" />
                <rect x="10" y="3" width="3.2" height="9" rx="1" />
                <rect x="15" y="0" width="3.2" height="12" rx="1" />
            </svg>
            <svg width="17" height="12" viewBox="0 0 17 12">
                <path d="M8.5 2.4c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 0 0 8.5.7C5.7.7 3.2 1.8 1.3 3.6l1.2 1.2a8.5 8.5 0 0 1 6-2.4zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.2a6.8 6.8 0 0 0-9.6 0l1.2 1.2c1-.9 2.2-1.4 3.6-1.4zm0 3.4c.5 0 .9.2 1.2.5L8.5 11 7.3 9.7c.3-.3.7-.5 1.2-.5z" />
            </svg>
            <span className="hm-sb-batt">
                <i />
            </span>
        </span>
    )
}

export function LivePhone(p: { url: string; attempt: number; statusBg: string; statusInk: string }) {
    const ref = useRef<HTMLDivElement>(null)
    const [scale, setScale] = useState(0)
    const [near, setNear] = useState(false)
    const [time, setTime] = useState("9:41")
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const update = () => setScale(el.clientWidth / 393)
        update()
        let ro: ResizeObserver | null = null
        if (typeof ResizeObserver !== "undefined") {
            ro = new ResizeObserver(update)
            ro.observe(el)
        }
        let io: IntersectionObserver | null = null
        if (typeof IntersectionObserver !== "undefined") {
            io = new IntersectionObserver(
                (es) => {
                    if (es.some((e) => e.isIntersecting)) {
                        setNear(true)
                        io && io.disconnect()
                    }
                },
                { rootMargin: "600px 0px" }
            )
            io.observe(el)
        } else setNear(true)
        const tick = () => {
            const n = new Date()
            setTime(`${n.getHours() % 12 || 12}:${String(n.getMinutes()).padStart(2, "0")}`)
        }
        tick()
        const t = setInterval(tick, 15000)
        return () => {
            ro && ro.disconnect()
            io && io.disconnect()
            clearInterval(t)
        }
    }, [])
    return (
        <div className="hm-live-phone">
            <div className="hm-live-screen" ref={ref}>
                {scale > 0 && (
                    <div className="hm-live-vp" style={{ transform: `scale(${scale})` }}>
                        <div className="hm-sb" style={{ background: p.statusBg, color: p.statusInk }}>
                            <span className="hm-sb-time">{time}</span>
                            <StatusIcons />
                        </div>
                        <div className="hm-live-page">
                            <span className="hm-live-loading">Loading the prototype</span>
                            {near && <iframe loading="lazy" key={p.attempt} src={p.url} title="Race It Home live prototype" allow="camera; xr-spatial-tracking; accelerometer; gyroscope; fullscreen; autoplay" />}
                        </div>
                        <span className="hm-live-island" aria-hidden="true" />
                        <span className="hm-live-home" style={{ background: p.statusInk }} aria-hidden="true" />
                    </div>
                )}
            </div>
        </div>
    )
}

/* ---------- chapter rail ----------
   Same pattern as the Breezy case study: a quiet road fixed to the left edge, one stop per
   chapter, and a little green car that drives to the chapter you are reading. Faint until
   hovered, names appear on hover, and only while the chapters are on screen. Wide screens
   only. Portalled to <body> because the container query on .rh-shell would trap position:fixed. */
export const RAIL_CSS = `
.rhr{position:fixed;left:max(24px,calc((100vw - 1320px)/2));top:50%;z-index:9997;width:174px;transform:translate(-8px,-50%);opacity:0;pointer-events:none;font-family:'Schibsted Grotesk',sans-serif;transition:opacity .24s ease,transform .24s ease}
.rhr-on{opacity:1;transform:translate(0,-50%);pointer-events:auto}
.rhr-card{padding:12px;background:#f8faff;border:1px solid #dce5f0;border-top:4px solid #ed863b;border-radius:16px;box-shadow:0 12px 32px rgba(29,52,80,.12)}
.rhr-head{display:flex;justify-content:space-between;align-items:center;color:#315477;font-size:9px;font-weight:800;letter-spacing:.12em}
.rhr-count{color:#df7330;font-size:11px;letter-spacing:0;font-variant-numeric:tabular-nums}
.rhr-title{min-height:34px;margin:8px 0 10px;color:#203e63;font-size:13px;font-weight:800;line-height:1.25}
.rhr-track{position:relative;height:min(64vh,510px);min-height:390px;margin:4px 0 0}
.rhr-course{position:absolute;inset:28px 0}
.rhr-road{position:absolute;inset:0 auto 0 4px;width:54px;overflow:hidden;border:3px solid #243b59;border-radius:25px;background:linear-gradient(90deg,#28486b 0 11%,#344f70 11% 89%,#28486b 89%);box-shadow:inset 0 0 0 2px rgba(255,255,255,.17)}
.rhr-road::after{content:"";position:absolute;left:50%;top:8px;bottom:8px;border-left:2px dashed rgba(255,255,255,.55);transform:translateX(-50%)}
.rhr-start,.rhr-finish{position:absolute;left:72px;color:#8293a8;font-size:8px;font-weight:800;letter-spacing:.1em}
.rhr-start{top:1px}.rhr-finish{bottom:0}
.rhr-gate{position:absolute;left:0;width:100%;height:24px;padding:0;border:0;background:transparent;transform:translateY(-50%);cursor:pointer;text-align:left;color:#7890aa}
.rhr-stripe{position:absolute;left:5px;top:9px;width:52px;border-top:2px solid rgba(255,255,255,.7)}
.rhr-gate-n{position:absolute;left:71px;top:4px;font-size:10px;font-weight:800;font-variant-numeric:tabular-nums}
.rhr-gate:hover .rhr-gate-n,.rhr-gate:focus-visible .rhr-gate-n{color:#db702e}
.rhr-gate[aria-current="location"] .rhr-gate-n{color:#d56825}
.rhr-gate[aria-current="location"] .rhr-stripe{border-color:#ffaf4b}
.rhr-tip{position:absolute;left:98px;top:2px;max-width:68px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#345477;font-size:9px;font-weight:700;opacity:0;transition:opacity .15s ease}
.rhr-gate:hover .rhr-tip,.rhr-gate:focus-visible .rhr-tip{opacity:1}
.rhr-car{position:absolute;left:10px;width:42px;height:53px;z-index:2;pointer-events:none;transform:translateY(-50%);filter:drop-shadow(0 5px 5px rgba(2,18,38,.45));transition:top .12s linear}
.rhr-car svg{width:100%;height:100%;display:block}
.rhr button:focus-visible{outline:2px solid #ed863b;outline-offset:1px;border-radius:4px}
@media (max-width:1279px){.rhr{display:none}}
@media (prefers-reduced-motion:reduce){.rhr,.rhr *{transition:none !important}}
`

export function Rail(p: { root: React.RefObject<HTMLElement | null> }) {
    const [mounted, setMounted] = useState(false)
    const [on, setOn] = useState(0)
    const [shown, setShown] = useState(false)
    const car = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isStill() || typeof document === "undefined") return
        startTransition(() => setMounted(true))
        let raf = 0
        const update = () => {
            cancelAnimationFrame(raf)
            raf = requestAnimationFrame(() => {
                const root = p.root.current
                if (!root) return
                const secs = CHAPTERS.map(([n]) => root.querySelector<HTMLElement>("#rh-ch-" + n)).filter(Boolean) as HTMLElement[]
                if (!secs.length) return
                const marker = window.innerHeight * .48
                const rects = secs.map((el) => el.getBoundingClientRect())
                const visible = rects[0].top <= marker && rects[rects.length - 1].bottom >= marker
                setShown((v) => v === visible ? v : visible)
                if (!visible) return
                let index = 0
                for (let i = 1; i < rects.length; i++) if (rects[i].top <= marker) index = i
                setOn((v) => v === index ? v : index)
                const start = rects[index].top
                const end = index < rects.length - 1 ? rects[index + 1].top : rects[index].bottom
                const fraction = Math.max(0, Math.min(1, (marker - start) / Math.max(1, end - start)))
                const laneProgress = index < CHAPTERS.length - 1 ? index + fraction + .5 : index + .5 + fraction * .5
                if (car.current) car.current.style.top = (laneProgress / CHAPTERS.length * 100) + "%"
            })
        }
        update()
        window.addEventListener("scroll", update, { passive: true })
        window.addEventListener("resize", update)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", update)
            window.removeEventListener("resize", update)
        }
    }, [])
    if (!mounted) return null
    const go = (n: string) => {
        const el = p.root.current?.querySelector<HTMLElement>("#rh-ch-" + n)
        if (!el) return
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: reducedMotion() ? "auto" : "smooth" })
    }
    return createPortal(
        <nav className={shown ? "rhr rhr-on" : "rhr"} aria-label="Race track chapter navigation">
            <style dangerouslySetInnerHTML={{ __html: RAIL_CSS }} />
            <div className="rhr-card">
                <div className="rhr-head"><span>RACE TRACK</span><span className="rhr-count">{String(on + 1).padStart(2, "0")} / {CHAPTERS.length}</span></div>
                <p className="rhr-title" aria-live="polite">{CHAPTERS[on]?.[1]}</p>
                <div className="rhr-track">
                    <span className="rhr-start" aria-hidden="true">START</span>
                    <span className="rhr-finish" aria-hidden="true">FINISH</span>
                    <div className="rhr-course">
                    <div className="rhr-road" aria-hidden="true" />
                    {CHAPTERS.map(([n, label], i) => (
                        <button type="button" className="rhr-gate" key={n} style={{ top: ((i + .5) / CHAPTERS.length * 100) + "%" }} onClick={() => go(n)} aria-label={`Jump to chapter ${n}: ${label}`} aria-current={i === on ? "location" : undefined} title={label}>
                            <span className="rhr-stripe" aria-hidden="true" />
                            <span className="rhr-gate-n" aria-hidden="true">{n}</span>
                            <span className="rhr-tip" aria-hidden="true">{label}</span>
                        </button>
                    ))}
                    <div className="rhr-car" ref={car} style={{ top: (100 / CHAPTERS.length / 2) + "%" }} aria-hidden="true">
                        <svg viewBox="0 0 42 56" xmlns="http://www.w3.org/2000/svg">
                            <rect x="2" y="9" width="7" height="14" rx="3" fill="#121a24" />
                            <rect x="33" y="9" width="7" height="14" rx="3" fill="#121a24" />
                            <rect x="2" y="35" width="7" height="13" rx="3" fill="#121a24" />
                            <rect x="33" y="35" width="7" height="13" rx="3" fill="#121a24" />
                            <path d="M13 3h16l6 10v32l-5 8H12l-5-8V13z" fill="#1266ac" stroke="#0b365e" strokeWidth="2" />
                            <path d="M12 8h18l3 8H9z" fill="#3d91cd" />
                            <path d="M10 20h22l-3 11H13z" fill="#102f50" stroke="#71bbdf" strokeWidth="1.3" />
                            <path d="M19 34c1 4-4 5-3 9 1-1 2-1 3-1-1 4 1 6 3 8 0-5 6-6 4-12-1 2-3 3-4 3 1-4-1-6-3-7z" fill="#ff8a2c" />
                            <path d="M21 40c-1 3 0 5 1 7 1-2 3-4 2-7l-2 2z" fill="#ffd449" />
                            <path d="M12 47h6m6 0h6" stroke="#e9eff6" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </div>
                    </div>
                </div>
            </div>
        </nav>,
        document.body
    )
}

/* Back to top. Portalled to <body> so position: fixed is
   never trapped by a transformed Framer ancestor. Not rendered on the canvas. */
export const FLOAT_CSS = `
.rhf-top{position:fixed;right:24px;bottom:24px;z-index:9999;width:52px;height:52px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#0C831F;color:#fff;box-shadow:0 10px 26px rgba(12,131,31,.24);cursor:pointer;opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .25s ease,transform .25s ease,background .2s ease,box-shadow .2s ease}
.rhf-top.on{opacity:1;transform:none;pointer-events:auto}
.rhf-top:hover{background:#096c19;transform:translateY(-3px);box-shadow:0 14px 30px rgba(12,131,31,.30)}
.rhf-top:focus-visible{outline:3px solid #F8CB46;outline-offset:3px}
.rhf-top svg{display:block}
@media (max-width:600px){.rhf-top{right:16px;bottom:16px;width:48px;height:48px}}
@media (prefers-reduced-motion:reduce){.rhf-top{transition:none}}
`

export function toTop() {
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" })
}

export function Floating(p: { root: React.RefObject<HTMLElement | null> }) {
    const [mounted, setMounted] = useState(false)
    const [show, setShow] = useState(false)
    useEffect(() => {
        if (isStill() || typeof document === "undefined") return
        startTransition(() => setMounted(true))
        let raf = 0
        const update = () => {
            cancelAnimationFrame(raf)
            raf = requestAnimationFrame(() => {
                const el = p.root.current
                if (!el) return
                const r = el.getBoundingClientRect(),
                    vh = window.innerHeight
                startTransition(() => setShow(-r.top > vh * 0.8))
            })
        }
        update()
        window.addEventListener("scroll", update, { passive: true })
        window.addEventListener("resize", update)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", update)
            window.removeEventListener("resize", update)
        }
    }, [])
    if (!mounted) return null
    return createPortal(
        <div className="rhf">
            <style dangerouslySetInnerHTML={{ __html: FLOAT_CSS }} />
            <button type="button" className={"rhf-top" + (show ? " on" : "")} onClick={toTop} aria-label="Back to top" title="Back to top" tabIndex={show ? 0 : -1}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m5.5 14 6.5-6.5 6.5 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
        </div>,
        document.body
    )
}
