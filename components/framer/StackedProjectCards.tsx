"use client"
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"

/**
 * StackedProjectCards — sticky "folder-stack" showcase (Nudge style).
 * Medium-height colored panels with folder tabs that accumulate in a
 * row as cards pin over each other on scroll. Per-card: scrubbed
 * content reveal, clean image with hover zoom and tag chips.
 * The Image field accepts GIFs, which play as animated thumbnails.
 *
 * Typography follows the site system: Clash Display headings,
 * Open Sans body copy, DM Mono labels.
 *
 * Responsive: measures its own width.
 * - < 600px (mobile): single compact tab per card, stacked column
 *   layout (text over image), clamped side inset.
 * - 600px and up: the tabs sit in one row that always spans the full
 *   card width. The first tab is flush with the left edge (straight left
 *   side), the last tab is flush with the right edge (straight right side),
 *   and the ones between share the rest evenly. Tab width is solved from
 *   the card count, so adding or removing projects re-spreads the row.
 *
 * The VIEW ALL WORK button is folder-tab shaped to match the site's other
 * buttons. clip-path discards border-radius and box-shadow, so the pill
 * radius is gone and hover depth uses drop-shadow instead.
 *
 * --- Two audit fixes, Sept 2026 ---
 * 1. The "JPG / FILENAME.JPG" badge on each image was removed. It read as an
 *    unfinished placeholder rather than a design detail. The fileName field is
 *    kept on the data so existing Projects arrays don't break; it just isn't
 *    rendered any more.
 * 2. CANONICAL_TITLES gives each project ONE name across the whole site. The
 *    same project was appearing as "HDFC MyCards" here, "HDFC My Cards" on
 *    /work and "Internship Project" on its own page. The map is keyed by link,
 *    so it works no matter what a page's Projects array says. Turn it off with
 *    the "Canonical Titles" toggle if you want per-card titles back.
 *
 * --- Brick impact stacking, Oct 2026 ---
 * Cards behave like heavy slabs. When an incoming card lands on the pinned
 * one (its top meets the previous card's top):
 * - the whole card stack visibly vibrates for ~0.9s, a fast decaying rumble
 *   that runs while the debris is falling ("Vibration" scales it, 0 = off),
 * - the incoming card squashes ~1px on contact,
 * - phones that support it get a light haptic buzz,
 * - geometric chips break off the previous card's TOP corners in ITS colour,
 *   kick outward and fall under gravity for ~0.9–1.4s. The top-left chips
 *   start at the card's top edge (where the first folder tab sits); the
 *   top-right chips start at the shoulder just below the tab row, which is
 *   the slab's visible top-right corner until the last tab fills it.
 *   "Chip Size" scales the fragments.
 * Each collision fires once; it re-arms only after the incoming card has
 * moved back out of the contact zone (IMPACT_REARM px). Debris lives in one
 * fixed, pointer-events:none layer on <body>, so text, images and links are
 * never affected. Off on the Framer canvas and under prefers-reduced-motion,
 * where the plain sticky stack remains.
 */

const MONO = "'DM Mono', ui-monospace, Menlo, monospace"
const HEADING_FONT = "'Clash Display', 'Inter', sans-serif"
const BODY_FONT = "'Open Sans', sans-serif"
const FONT_CSS = ``

const TAB_H = 56
const SL = 78 // slant run of tab edges
const MOBILE_BP = 600
const TABLET_BP = 900
const MIN_TAB = 120 // below this the slant is narrowed to give the label room
const FIT_OPTIONS = ["cover", "contain", "fill"]
const FIT_TITLES = ["Cover (Fill)", "Contain (Fit)", "Stretch"]

const IMPACT_CONTACT = 1.5 // px gap between card tops that counts as contact
const IMPACT_REARM = 40 // px the incoming card must back off before it can hit again
const RUMBLE_MS = 900 // how long the stack vibrates — matches the bulk of the debris fall
const RUMBLE_PX = 5 // peak shake at Vibration = 1

/** One name per project, used on the home grid, /work and the next-project cards. */
const CANONICAL_TITLES: Record<string, string> = {
    "/hdfc": "HDFC MyCards",
    "/breezy": "Breezy",
    "/sync": "Sync",
    "/svaroots": "Svaroots",
    "/wada": "Reviving Heritage",
}

function displayTitle(project: any, enabled: boolean) {
    if (!enabled) return project?.title
    const key = String(project?.link || "").replace(/\/+$/, "")
    return CANONICAL_TITLES[key] || project?.title
}

/** One description per project where the wording must match on every page (it carries a sourced figure:
 *  RBI bank-wise card statistics, Aug 2026). Keyed by link like CANONICAL_TITLES and switched by the same toggle. */
const CANONICAL_DESCRIPTIONS: Record<string, string> = {
    "/hdfc": "Redesigning MyCards, HDFC Bank’s platform for 90M+ credit and debit cards, to make card controls and features easier to find.",
}

function displayDescription(project: any, enabled: boolean) {
    if (!enabled) return project?.description
    const key = String(project?.link || "").replace(/\/+$/, "")
    return CANONICAL_DESCRIPTIONS[key] || project?.description
}

/**
 * Spread the tab row across the full width.
 * Tab i starts at L = i*(tw+sl); its top runs from L+sl to L+sl+tw
 * (tab 0's top runs from 0 to tw). The last tab's top ends flush at the
 * right edge, so (n-1)(tw+sl) + sl + tw = avail  →  tw = avail/n - sl.
 * If the tabs would get too narrow for the label, narrow the slant first.
 */
function fitTabs(avail: number, n: number, baseTw: number, baseSl: number) {
    if (!avail || n <= 1) return { tw: baseTw, sl: baseSl }
    let sl = baseSl
    let tw = avail / n - sl
    if (tw < MIN_TAB) {
        sl = Math.max(30, Math.min(baseSl, (avail / n) * 0.2))
        tw = avail / n - sl
    }
    return { tw: Math.max(80, tw), sl }
}

/* ---------------- debris physics ---------------- */

type Chip = {
    el: HTMLDivElement
    x: number
    y: number
    vx: number
    vy: number
    g: number
    rot: number
    vr: number
    age: number
    life: number
    wob: number
    phase: number
}

const rand = (a: number, b: number) => a + Math.random() * (b - a)

/** Rectangles, triangles and irregular 4–5 sided shards. */
function chipShape() {
    const r = Math.random()
    if (r < 0.34) return "none"
    if (r < 0.62) return `polygon(${rand(0, 60)}% 0, 100% ${rand(55, 100)}%, 0 100%)`
    const n = Math.random() < 0.5 ? 4 : 5
    const pts: string[] = []
    for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(-0.35, 0.35)
        const rad = rand(36, 50)
        pts.push(`${(50 + Math.cos(a) * rad).toFixed(1)}% ${(50 + Math.sin(a) * rad).toFixed(1)}%`)
    }
    return `polygon(${pts.join(",")})`
}

function createDebrisSystem() {
    const layer = document.createElement("div")
    layer.setAttribute("aria-hidden", "true")
    layer.style.cssText = "position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:2147483000;contain:strict"
    document.body.appendChild(layer)

    const chips: Chip[] = []
    let raf = 0
    let last = 0

    const tick = (now: number) => {
        const elapsed = Math.min(100, now - last || 16) // real time, so chips still expire on slow frames
        const dt = Math.min(0.033, elapsed / 1000) // physics step stays stable
        last = now
        for (let i = chips.length - 1; i >= 0; i--) {
            const c = chips[i]
            c.age += elapsed
            c.vy += c.g * dt
            c.vx *= 0.985 // a little air drag so the outward kick settles
            c.x += c.vx * dt + Math.sin(c.age * c.wob + c.phase) * 0.25
            c.y += c.vy * dt
            c.rot += c.vr * dt
            const fadeStart = c.life * 0.7
            const o = c.age < fadeStart ? 1 : Math.max(0, 1 - (c.age - fadeStart) / (c.life - fadeStart))
            c.el.style.transform = `translate3d(${c.x}px,${c.y}px,0) rotate(${c.rot}deg)`
            c.el.style.opacity = String(o)
            if (c.age >= c.life) {
                c.el.remove()
                chips.splice(i, 1)
            }
        }
        raf = chips.length ? requestAnimationFrame(tick) : 0
    }

    /** dir: -1 = left corner (kicks left), 1 = right corner (kicks right). size scales the fragments. */
    const burst = (cx: number, cy: number, dir: number, color: string, count: number, size: number) => {
        for (let i = 0; i < count; i++) {
            const el = document.createElement("div")
            // a few big slabs, mostly mid-size chips
            const big = Math.random() < 0.25
            const w = (big ? rand(14, 22) : rand(7, 14)) * size
            const h = (big ? rand(11, 18) : rand(6, 12)) * size
            el.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;background:${color};clip-path:${chipShape()};will-change:transform,opacity`
            if (Math.random() < 0.4) el.style.filter = "brightness(0.78)" // broken-edge shading
            layer.appendChild(el)
            chips.push({
                el,
                // start right on the top corner, a little inside and just below the edge
                x: cx - dir * rand(-2, 18),
                y: cy + rand(0, 10),
                vx: dir * rand(60, 200),
                vy: -rand(80, 240),
                g: rand(1400, 1800),
                rot: rand(0, 360),
                vr: rand(-540, 540) / Math.max(1, size * (big ? 1.5 : 1)), // heavier pieces spin slower
                age: 0,
                life: rand(900, 1400),
                wob: rand(0.004, 0.012),
                phase: rand(0, Math.PI * 2),
            })
        }
        if (!raf) {
            last = performance.now()
            raf = requestAnimationFrame(tick)
        }
    }

    const destroy = () => {
        if (raf) cancelAnimationFrame(raf)
        layer.remove()
        chips.length = 0
    }

    return { burst, destroy }
}

/**
 * Decaying rumble: fast alternating x/y offsets plus a hair of rotation,
 * shrinking every step, with random spread so no two impacts shake alike.
 * First frame drops down (the hit), the rest is the vibration settling.
 */
function rumbleFrames(amp: number, steps: number): Keyframe[] {
    const frames: Keyframe[] = [{ transform: "translate(0px,0px) rotate(0deg)" }]
    for (let i = 0; i < steps; i++) {
        const k = amp * Math.pow(1 - i / steps, 1.3)
        const sx = i % 2 === 0 ? -1 : 1
        const x = sx * k * rand(0.6, 1)
        const y = i === 0 ? k * 1.2 : rand(-0.5, 0.5) * k
        const r = sx * k * 0.03 * rand(0.5, 1)
        frames.push({ transform: `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg)` })
    }
    frames.push({ transform: "translate(0px,0px) rotate(0deg)" })
    return frames
}

/** Impact: the whole stack vibrates while the debris falls; the incoming slab squashes; haptic tap on phones. */
function playImpact(stack: HTMLElement | null, curPanel: HTMLElement | null, intensity: number) {
    if (curPanel?.animate) {
        curPanel.style.transformOrigin = "50% 0%"
        curPanel.animate(
            [{ transform: "scaleY(1)" }, { transform: "translateY(1px) scaleY(0.995)", offset: 0.25 }, { transform: "scaleY(1)" }],
            { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)" }
        )
    }
    if (intensity <= 0) return
    if (stack?.animate) {
        stack.animate(rumbleFrames(RUMBLE_PX * intensity, 20), { duration: RUMBLE_MS, easing: "linear" })
    }
    try {
        // Android / Chrome only; ignored where unsupported or before the user has interacted
        ;(navigator as any).vibrate?.([18, 30, 12, 30, 8])
    } catch (e) {}
}

/* ---------------- card pieces ---------------- */

function StepIcon({ color, s = 1 }: { color: string; s?: number }) {
    return (
        <svg width={15 * s} height={12 * s} viewBox="0 0 15 12" style={{ flexShrink: 0 }}>
            <rect x="0" y="8" width="4" height="4" fill={color} />
            <rect x="5" y="4" width="4" height="8" fill={color} />
            <rect x="10" y="0" width="4" height="12" fill={color} />
        </svg>
    )
}

function TagChip({ text, bg, color, small }: any) {
    const clip =
        "polygon(0 0, calc(100% - 22px) 0, calc(100% - 15px) 7px, 100% 7px, 100% 100%, 0 100%)"
    return (
        <div
            style={{
                background: bg,
                clipPath: clip,
                padding: small ? "6px 12px 6px 10px" : "7px 14px 7px 12px",
                fontFamily: MONO,
                fontSize: small ? 11 : 13,
                letterSpacing: "0.06em",
                color,
                textTransform: "uppercase",
                whiteSpace: "nowrap",
            }}
        >
            {text}
        </div>
    )
}

function Card({ project, index, isLast, heightCss, stickyTop, tabWidth, isMobile, isTablet, canonicalTitles, fit }: any) {
    const rootRef = React.useRef<HTMLDivElement>(null)
    const imgWrapRef = React.useRef<HTMLDivElement>(null)
    const [shown, setShown] = React.useState(false)

    const bg = project.background
    const tc = project.textColor
    const imgSrc = project.image?.src || project.image
    const title = displayTitle(project, canonicalTitles)

    // mobile: every card renders a single compact tab at the left edge
    // tablet/desktop: full-width row, sized by fitTabs
    const tw = isMobile ? Math.min(tabWidth, 120) : fit.tw
    const sl = isMobile ? 36 : fit.sl
    const tabH = isMobile ? 44 : isTablet ? 48 : TAB_H
    const tabIndex = isMobile ? 0 : index
    const L = tabIndex === 0 ? 0 : tabIndex * (tw + sl)
    const flushRight = !isMobile && isLast && tabIndex > 0
    const tight = !isMobile && tw < 150

    // reveal-on-scroll
    React.useEffect(() => {
        const el = rootRef.current
        if (!el || typeof IntersectionObserver === "undefined") return
        const io = new IntersectionObserver(
            (es) => es.forEach((e) => e.intersectionRatio > 0.45 && setShown(true)),
            { threshold: [0, 0.45, 1] }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])

    const clip =
        tabIndex === 0
            ? `polygon(0 0, ${tw}px 0, ${tw + sl}px ${tabH}px, 100% ${tabH}px, 100% 100%, 0 100%)`
            : flushRight
              ? // last tab: slanted left side, straight right side flush with the card edge
                `polygon(${L + sl}px 0, 100% 0, 100% 100%, 0 100%, 0 ${tabH}px, ${L}px ${tabH}px)`
              : `polygon(${L + sl}px 0, ${L + sl + tw}px 0, ${
                    L + 2 * sl + tw
                }px ${tabH}px, 100% ${tabH}px, 100% 100%, 0 100%, 0 ${tabH}px, ${L}px ${tabH}px)`

    const rev = (d: number): React.CSSProperties => ({
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(36px)",
        transition: `opacity .6s ${d}s cubic-bezier(.2,.7,.2,1), transform .6s ${d}s cubic-bezier(.2,.7,.2,1)`,
    })

    return (
        <div
            ref={rootRef}
            className="spc-card-wrap"
            data-spc-color={bg}
            data-spc-tabh={tabH}
            style={{ position: "sticky", top: stickyTop, height: heightCss, zIndex: index + 1 }}
        >
            <a
                href={project.link || "#"}
                className="spc-panel"
                style={{
                    display: "block",
                    textDecoration: "none",
                    position: "relative",
                    height: "100%",
                    background: bg,
                    clipPath: clip,
                    cursor: "pointer",
                }}
            >
                {/* tab label */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: tabIndex === 0 ? 0 : L + sl,
                        width: tw + (tabIndex === 0 ? sl : 0),
                        height: tabH,
                        display: "flex",
                        alignItems: "center",
                        gap: isMobile || isTablet || tight ? 8 : 10,
                        paddingLeft:
                            tabIndex === 0
                                ? isMobile
                                    ? 18
                                    : isTablet || tight
                                      ? 20
                                      : 30
                                : isTablet || tight
                                  ? 12
                                  : 20,
                        overflow: "hidden",
                    }}
                >
                    <StepIcon color={tc} s={isMobile || isTablet || tight ? 0.85 : 1} />
                    <span
                        style={{
                            fontFamily: MONO,
                            fontSize: isMobile ? 12 : isTablet || tight ? 12.5 : 14,
                            fontWeight: 500,
                            letterSpacing: tight ? "0.06em" : "0.1em",
                            color: tc,
                            whiteSpace: "nowrap",
                        }}
                    >
                        PROJECT {String(index + 1).padStart(2, "0")}
                    </span>
                </div>

                {/* body */}
                <div
                    style={{
                        position: "absolute",
                        top: tabH,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: "flex",
                        flexDirection: isMobile ? "column" : "row",
                        gap: isMobile ? 18 : isTablet ? 24 : 32,
                        padding: isMobile ? "10px 0 18px 0" : "12px 0 22px 0",
                    }}
                >
                    {/* left column */}
                    <div
                        style={{
                            flex: isMobile ? "0 0 auto" : isTablet ? "0 0 42%" : "0 0 38%",
                            display: "flex",
                            flexDirection: "column",
                            padding: isMobile
                                ? "12px 20px 0 20px"
                                : isTablet
                                  ? "20px 0 0 36px"
                                  : "22px 0 0 84px",
                        }}
                    >
                        <h2
                            style={{
                                fontFamily: HEADING_FONT,
                                fontSize: isMobile ? 30 : isTablet ? 36 : 50,
                                lineHeight: 1.05,
                                fontWeight: 600,
                                letterSpacing: "-0.02em",
                                margin: 0,
                                color: tc,
                                ...rev(0.05),
                            }}
                        >
                            {title}
                        </h2>

                        <p
                            style={{
                                fontFamily: BODY_FONT,
                                fontSize: isMobile ? 14.5 : isTablet ? 15 : 17,
                                lineHeight: 1.4,
                                fontWeight: 400,
                                margin: isMobile ? "10px 0 0 0" : "16px 0 0 0",
                                maxWidth: isMobile ? "none" : 300,
                                color: tc,
                                ...rev(0.12),
                            }}
                        >
                            {displayDescription(project, canonicalTitles)}
                        </p>

                        <div style={{ marginTop: isMobile ? 14 : isTablet ? 20 : 26, ...rev(0.18) }}>
                            <div
                                className="spc-view"
                                style={{
                                    fontFamily: MONO,
                                    fontSize: isMobile ? 12 : 13,
                                    fontWeight: 500,
                                    letterSpacing: "0.12em",
                                    color: tc,
                                    borderBottom: `1.5px solid ${tc}`,
                                    paddingBottom: 6,
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                }}
                            >
                                VIEW PROJECT
                                <span className="spc-arrow">↗</span>
                            </div>
                        </div>

                        <div
                            style={{
                                marginTop: isMobile ? 16 : "auto",
                                display: "flex",
                                gap: isMobile ? 8 : isTablet ? 9 : 11,
                                flexWrap: "wrap",
                                ...rev(0.24),
                            }}
                        >
                            {(project.tags || "")
                                .split(",")
                                .map((t: string) => t.trim())
                                .filter(Boolean)
                                .map((t: string, i: number) => (
                                    <TagChip key={i} text={t} bg={project.chipBg || "#111111"} color={project.chipText || "#ffffff"} small={isMobile || isTablet} />
                                ))}
                        </div>
                    </div>

                    {/* right column — clean image w/ hover zoom */}
                    <div
                        style={{
                            flex: "1 1 auto",
                            minHeight: isMobile ? 150 : undefined,
                            padding: isMobile ? "0 20px" : isTablet ? "0 24px 0 0" : "0 32px 0 0",
                            display: "flex",
                        }}
                    >
                        <div
                            ref={imgWrapRef}
                            className="spc-imgwrap"
                            style={{ position: "relative", flex: 1, overflow: "hidden" }}
                        >
                            {imgSrc && String(imgSrc).includes("Lncsg1LBkT95Ra3yDhHDU0sioXk") ? (
                                <HotWheelsThumbnailVideo image={imgSrc} alt={title} />
                            ) : imgSrc && String(imgSrc).includes("c0ZrJ43E8YzlxtN3BDGgYTZvAY0") ? (
                                <BreezyThumbnailVideo image={imgSrc} alt={title} />
                            ) : project.video ? (
                                <ProjectThumbnailVideo src={project.video} poster={imgSrc} alt={title} />
                            ) : imgSrc && String(imgSrc).includes("CL6n25mhHo2a0y9hox8jqUwOeWs") ? (
                                <HdfcThumbnailMotion image={imgSrc} alt={title} />
                            ) : imgSrc && String(imgSrc).includes("typ4xKlqShA8aih52kTc7jW5QyE") ? (
                                <SvarootsThumbnailMotion image={imgSrc} alt={title} />
                            ) : imgSrc && String(imgSrc).includes("5faovxvFbuZ0ZJ8M4eUpXSQUS6M") ? (
                                <SyncThumbnailMotion image={imgSrc} alt={title} />
                            ) : imgSrc ? (
                                <img loading="lazy" decoding="async"
                                    src={imgSrc}
                                    alt={title}
                                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                                />
                            ) : (
                                <div style={{ width: "100%", height: "100%", background: "rgba(0,0,0,0.18)" }} />
                            )}
                        </div>
                    </div>
                </div>
            </a>
        </div>
    )
}

function StickyBgImage({ src, fit, stickyTop }: any) {
    return (
        <div
            style={{
                position: "sticky",
                top: stickyTop,
                height: "100vh",
                marginBottom: "-100vh",
                zIndex: 0,
                overflow: "hidden",
                pointerEvents: "none",
            }}
        >
            <img loading="lazy" decoding="async"
                src={src}
                alt=""
                style={{
                    width: "100%",
                    height: "100%",
                    objectFit: fit === "fill" ? "fill" : fit,
                    display: "block",
                }}
            />
        </div>
    )
}

export default function StackedProjectCards(rawProps: any) {
    const props = { ...(StackedProjectCards as any).defaultProps, ...rawProps }
    const { projects, stickyTop, sideInset, paddingTop, paddingBottom, cardHeight, bg, bgImage, bgFit, contentMaxWidth, canonicalTitles, impactEffect, debrisCount, debrisSize, vibration } = props
    const maxW = Number(contentMaxWidth) || 0

    // measure the card column itself so the tab row matches it exactly
    const wrapRef = React.useRef<HTMLDivElement>(null)
    const colRef = React.useRef<HTMLDivElement>(null)
    const [containerW, setContainerW] = React.useState(0)
    const [colW, setColW] = React.useState(0)
    React.useEffect(() => {
        const el = wrapRef.current
        const col = colRef.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver(() => {
            setContainerW(el.getBoundingClientRect().width)
            if (col) setColW(col.getBoundingClientRect().width)
        })
        ro.observe(el)
        if (col) ro.observe(col)
        return () => ro.disconnect()
    }, [])
    const isMobile = containerW > 0 && containerW < MOBILE_BP
    const isTablet = containerW >= MOBILE_BP && containerW < TABLET_BP

    const inset = isMobile ? Math.min(sideInset, 16) : isTablet ? Math.min(sideInset, 32) : sideInset
    const padTop = isMobile ? Math.min(paddingTop, 40) : isTablet ? Math.min(paddingTop, 64) : paddingTop

    // A card with no title is an unfinished slot — never render it.
    const list = (projects || []).filter(
        (p: any) => p && String(displayTitle(p, canonicalTitles) || "").trim().length > 0
    )

    const baseTw = isTablet ? Math.min(props.tabWidth, 130) : props.tabWidth
    const baseSl = isTablet ? 44 : SL
    const fit = fitTabs(colW, list.length, baseTw, baseSl)

    // brick impact stacking — watch each card's top against the one it lands on
    const chipsPerSide = Math.max(4, Math.min(16, Math.round(Number(debrisCount) || 9)))
    const chipScale = Math.max(0.5, Math.min(2.5, Number(debrisSize) || 1)) * (isMobile ? 0.8 : 1)
    const shake = Math.max(0, Math.min(3, vibration == null ? 1 : Number(vibration))) * (isMobile ? 0.7 : 1)
    React.useEffect(() => {
        const col = colRef.current
        if (!impactEffect || !col || typeof window === "undefined") return
        if (RenderTarget.current() === RenderTarget.canvas) return
        const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)")
        if (mq?.matches) return

        const debris = createDebrisSystem()
        const wraps = Array.from(col.querySelectorAll<HTMLElement>(":scope > .spc-card-wrap"))
        // armed[i]: card i is far enough from card i-1 that landing on it counts as a hit.
        // Seeded from the current position so loading mid-stack never fires a burst.
        const gap = (i: number) => wraps[i].getBoundingClientRect().top - wraps[i - 1].getBoundingClientRect().top
        const armed = wraps.map((_, i) => i > 0 && gap(i) > IMPACT_CONTACT)

        let frame = 0
        const check = () => {
            frame = 0
            for (let i = 1; i < wraps.length; i++) {
                const d = gap(i)
                if (armed[i] && d <= IMPACT_CONTACT) {
                    armed[i] = false
                    const prev = wraps[i - 1]
                    const r = prev.getBoundingClientRect()
                    const color = prev.dataset.spcColor || "#111111"
                    const tabH = Number(prev.dataset.spcTabh) || TAB_H
                    // chips break off and the stack starts shaking in the same frame
                    debris.burst(r.left, r.top, -1, color, Math.round(chipsPerSide * rand(0.8, 1.2)), chipScale)
                    debris.burst(r.right, r.top + tabH, 1, color, Math.round(chipsPerSide * rand(0.8, 1.2)), chipScale)
                    playImpact(col, wraps[i].querySelector<HTMLElement>(".spc-panel"), shake)
                } else if (!armed[i] && d > IMPACT_REARM) {
                    armed[i] = true
                }
            }
        }
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(check)
        }
        // capture: also catches scrolling inside a scroll container, not just the window
        document.addEventListener("scroll", onScroll, { capture: true, passive: true })
        window.addEventListener("resize", onScroll, { passive: true })
        return () => {
            document.removeEventListener("scroll", onScroll, { capture: true } as any)
            window.removeEventListener("resize", onScroll)
            if (frame) cancelAnimationFrame(frame)
            debris.destroy()
        }
    }, [impactEffect, chipsPerSide, chipScale, shake, list.length])

    return (
        <div
            ref={wrapRef}
            style={{
                width: "100%",
                position: "relative",
                padding: `${padTop}px ${inset}px ${paddingBottom}px`,
                backgroundColor: bg,
                boxSizing: "border-box",
            }}
        >
            <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />
            <style dangerouslySetInnerHTML={{ __html: `
                .spc-arrow{display:inline-block;transition:transform .25s ease}
                .spc-view:hover .spc-arrow{transform:translate(3px,-3px)}
                .spc-card-wrap{transition:filter .35s ease}
                .spc-card-wrap:hover{filter:drop-shadow(0 20px 40px rgba(17,17,17,0.22))}
                .spc-imgwrap img:not(.spc-breezy-photo), .spc-imgwrap .spc-breezy-media{transition:transform .55s cubic-bezier(.22,1,.36,1)}
                .spc-imgwrap:hover img:not(.spc-breezy-photo), .spc-imgwrap:hover .spc-breezy-media{transform:scale(1.06)}
                
                .spc-view-all {
                    display: inline-flex;
                    align-items: center;
                    gap: 12px;
                    padding: 16px 50px 16px 36px;
                    background: #111111;
                    color: #ffffff;
                    text-decoration: none;
                    font-family: ${MONO};
                    font-size: 14px;
                    font-weight: 500;
                    letter-spacing: 0.1em;
                    white-space: nowrap;
                    clip-path: polygon(0 0, calc(100% - 26px) 0, calc(100% - 17px) 9px, 100% 9px, 100% 100%, 0 100%);
                    transition: transform 0.25s ease, filter 0.25s ease, background 0.25s ease;
                }
                .spc-view-all:hover {
                    transform: translateY(-4px);
                    filter: drop-shadow(0 12px 26px rgba(0,0,0,0.25));
                    background: #222222;
                }
                .spc-view-all-arrow {
                    transition: transform 0.25s ease;
                }
                .spc-view-all:hover .spc-view-all-arrow {
                    transform: translateX(4px);
                }
            ` }} />
            {bgImage?.src && <StickyBgImage src={bgImage.src} fit={bgFit} stickyTop={stickyTop} />}
            
            <div
                ref={colRef}
                style={{
                    width: "100%",
                    maxWidth: maxW > 0 ? maxW : undefined,
                    margin: "0 auto",
                    position: "relative",
                }}
            >
                {list.map((project: any, i: number) => (
                    <Card
                        key={i}
                        project={project}
                        index={i}
                        isLast={i === list.length - 1}
                        heightCss={`${cardHeight}px`}
                        stickyTop={stickyTop}
                        tabWidth={props.tabWidth}
                        isMobile={isMobile}
                        isTablet={isTablet}
                        canonicalTitles={canonicalTitles}
                        fit={fit}
                    />
                ))}
            </div>
            
            {/* View All Button */}
            <div style={{ display: "flex", justifyContent: "center", paddingTop: isMobile ? 48 : 80, position: "relative", zIndex: list.length + 1 }}>
                <a href="/work" className="spc-view-all">
                    VIEW ALL WORK <span className="spc-view-all-arrow">→</span>
                </a>
            </div>
        </div>
    )
}

StackedProjectCards.defaultProps = {
    contentMaxWidth: 1200,
    stickyTop: 49,
    tabWidth: 190,
    sideInset: 100,
    paddingTop: 100,
    paddingBottom: 100,
    cardHeight: 560,
    bg: "#ffffff",
    bgImage: null,
    bgFit: "cover",
    canonicalTitles: true,
    impactEffect: true,
    debrisCount: 9,
    debrisSize: 1,
    vibration: 1,
    projects: [
        {
            title: "Reviving Heritage",
            description: "Pune's heartbeat — etched in stone and wood, slowly fading from everyday memory.",
            tags: "Service Design, Heritage",
            background: "#5AB9EC",
            textColor: "#111111",
            chipBg: "#111111",
            chipText: "#ffffff",
            fileName: "WADA.JPG",
            link: "/wada",
            image: { src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80" },
        },
        {
            title: "Svaroots",
            description: "Turning operations into insights.",
            tags: "Product Design, Dashboard",
            background: "#191919",
            textColor: "#F5F5F5",
            chipBg: "#ffffff",
            chipText: "#111111",
            fileName: "SVAROOTS.JPG",
            link: "/svaroots",
            image: { src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80" },
        },
        {
            title: "Emerald System",
            description: "A visual design system inspired by the emerald's shiny, translucent properties.",
            tags: "Design System, UI",
            background: "#E9B33C",
            textColor: "#111111",
            chipBg: "#111111",
            chipText: "#E9B33C",
            fileName: "EMERALD.JPG",
            link: "/emerald",
            image: { src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80" },
        },
        {
            title: "Passport Seva",
            description: "Rethinking India's passport journey into something people can actually follow.",
            tags: "GovTech, UX",
            background: "#D93E63",
            textColor: "#ffffff",
            chipBg: "#ffffff",
            chipText: "#D93E63",
            fileName: "PASSPORT.JPG",
            link: "/passport-seva",
            image: { src: "https://images.unsplash.com/photo-1569235186275-626cb53b83ce?w=1200&q=80" },
        },
    ],
}

addPropertyControls(StackedProjectCards, {
    contentMaxWidth: { type: ControlType.Number, title: "Max Width", min: 0, max: 2000, defaultValue: 1200, description: "Set to 0 for full width" },
    canonicalTitles: {
        type: ControlType.Boolean,
        title: "Canonical Titles",
        defaultValue: true,
        description: "One name per project across the whole site, matched on the card's link",
    },
    impactEffect: {
        type: ControlType.Boolean,
        title: "Brick Impact",
        defaultValue: true,
        description: "Cards collide as they stack and chip debris from the hit card's top corners. Plays in Preview / live, not on the canvas.",
    },
    debrisCount: {
        type: ControlType.Number,
        title: "Chips / Side",
        min: 4,
        max: 16,
        step: 1,
        defaultValue: 9,
        hidden: (p: any) => !p.impactEffect,
    },
    debrisSize: {
        type: ControlType.Number,
        title: "Chip Size",
        min: 0.5,
        max: 2.5,
        step: 0.1,
        defaultValue: 1,
        displayStepper: true,
        hidden: (p: any) => !p.impactEffect,
    },
    vibration: {
        type: ControlType.Number,
        title: "Vibration",
        min: 0,
        max: 3,
        step: 0.1,
        defaultValue: 1,
        displayStepper: true,
        description: "How hard the card stack shakes while the debris falls. 0 turns it off.",
        hidden: (p: any) => !p.impactEffect,
    },
    bg: { type: ControlType.Color, title: "Background" },
    bgImage: { type: ControlType.ResponsiveImage, title: "Background Image" },
    bgFit: { type: ControlType.Enum, title: "BG Fit", options: FIT_OPTIONS, optionTitles: FIT_TITLES },
    stickyTop: { type: ControlType.Number, title: "Sticky Top", min: 0, max: 120, unit: "px" },
    tabWidth: { type: ControlType.Number, title: "Tab Width", min: 120, max: 320, unit: "px", description: "Mobile tab width; on desktop tabs spread to fill the card" },
    cardHeight: { type: ControlType.Number, title: "Card Height", min: 380, max: 800, unit: "px" },
    sideInset: { type: ControlType.Number, title: "Side Padding", min: 0, max: 200, unit: "px" },
    paddingTop: { type: ControlType.Number, title: "Padding Top", min: 0, max: 240, unit: "px" },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", min: 0, max: 240, unit: "px" },
    projects: {
        type: ControlType.Array,
        title: "Projects",
        control: {
            type: ControlType.Object,
            controls: {
                title: { type: ControlType.String, title: "Title" },
                description: { type: ControlType.String, title: "Description", displayTextArea: true },
                tags: { type: ControlType.String, title: "Tags", description: "Comma separated" },
                image: { type: ControlType.ResponsiveImage, title: "Image", description: "JPG, PNG or animated GIF" },
                video: { type: ControlType.File, title: "Video Thumbnail", allowedFileTypes: ["mp4", "webm", "mov"], description: "Loops silently in Preview and on the site. Overrides Image; Image is the poster." },
                fileName: { type: ControlType.String, title: "File Label", description: "No longer displayed" },
                link: { type: ControlType.Link, title: "Link" },
                background: { type: ControlType.Color, title: "Background" },
                textColor: { type: ControlType.Color, title: "Text" },
                chipBg: { type: ControlType.Color, title: "Chip BG" },
                chipText: { type: ControlType.Color, title: "Chip Text" },
            },
        },
    },
} as any)





const ORIGINAL = "/media/images/CL6n25mhHo2a0y9hox8jqUwOeWs.webp"
const SCENE = "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 2324 1411\" preserveAspectRatio=\"xMidYMid slice\" width=\"100%\" height=\"100%\" role=\"img\" aria-label=\"HDFC Bank cards gently floating above the original tiled floor\">\n  <defs>\n    <path id=\"card-silhouette\" d=\"M 1302.3 409.0 L 1295.3 411.0 L 1011.3 551.0 L 853.3 627.0 L 844.3 635.0 L 842.3 639.0 L 842.3 649.0 L 901.3 826.0 L 901.3 830.0 L 895.3 842.0 L 895.3 844.0 L 890.3 854.0 L 886.3 866.0 L 883.3 871.0 L 883.3 873.0 L 881.3 876.0 L 881.3 878.0 L 879.3 881.0 L 879.3 883.0 L 877.3 886.0 L 877.3 888.0 L 875.3 891.0 L 871.3 903.0 L 868.3 908.0 L 866.3 914.0 L 867.3 923.0 L 874.3 931.0 L 881.3 934.0 L 940.3 951.0 L 936.3 957.0 L 888.3 1014.0 L 886.3 1018.0 L 886.3 1027.0 L 888.3 1032.0 L 893.3 1037.0 L 929.3 1062.0 L 1094.3 1175.0 L 1278.3 1303.0 L 1319.3 1331.0 L 1325.3 1334.0 L 1336.7 1334.0 L 1341.7 1332.0 L 1346.7 1328.0 L 1354.7 1316.0 L 1366.7 1301.0 L 1368.7 1297.0 L 1377.7 1286.0 L 1383.7 1276.0 L 1433.7 1209.0 L 1437.7 1202.0 L 1443.7 1195.0 L 1452.7 1181.0 L 1456.7 1177.0 L 1465.7 1163.0 L 1474.7 1152.0 L 1478.7 1145.0 L 1503.7 1112.0 L 1504.7 1109.0 L 1510.7 1101.0 L 1511.7 1094.0 L 1509.7 1088.0 L 1504.7 1083.0 L 1414.7 1024.0 L 1418.7 1012.0 L 1418.7 1009.0 L 1421.7 1002.0 L 1421.7 999.0 L 1424.7 992.0 L 1424.7 989.0 L 1427.7 982.0 L 1427.7 979.0 L 1431.7 969.0 L 1433.7 959.0 L 1436.7 952.0 L 1436.7 949.0 L 1441.7 934.0 L 1441.7 931.0 L 1443.7 928.0 L 1445.7 918.0 L 1448.7 911.0 L 1448.7 908.0 L 1454.7 890.0 L 1454.7 887.0 L 1456.7 884.0 L 1456.7 881.0 L 1459.7 874.0 L 1459.7 871.0 L 1461.7 867.0 L 1461.7 864.0 L 1463.7 860.0 L 1465.7 850.0 L 1469.7 840.0 L 1469.7 837.0 L 1478.7 810.0 L 1478.7 807.0 L 1482.7 797.0 L 1482.7 793.0 L 1483.7 792.0 L 1483.7 789.0 L 1482.7 788.0 L 1483.7 786.0 L 1481.7 782.0 L 1477.7 778.0 L 1473.7 776.0 L 1344.7 743.0 L 1423.7 705.0 L 1426.7 703.0 L 1431.7 697.0 L 1432.7 695.0 L 1432.7 691.0 L 1433.7 690.0 L 1433.7 686.0 L 1432.7 685.0 L 1432.7 682.0 L 1429.7 677.0 L 1429.7 675.0 L 1426.7 670.0 L 1426.7 668.0 L 1423.7 663.0 L 1423.7 661.0 L 1420.7 656.0 L 1418.7 649.0 L 1409.7 630.0 L 1407.7 623.0 L 1400.7 609.0 L 1398.7 602.0 L 1394.7 595.0 L 1394.7 593.0 L 1391.7 588.0 L 1391.7 586.0 L 1388.7 581.0 L 1388.7 579.0 L 1379.7 560.0 L 1379.7 558.0 L 1375.7 551.0 L 1375.7 549.0 L 1372.7 544.0 L 1372.7 542.0 L 1369.7 537.0 L 1369.7 535.0 L 1366.7 530.0 L 1363.7 521.0 L 1359.7 514.0 L 1357.7 507.0 L 1350.7 493.0 L 1350.7 491.0 L 1341.7 472.0 L 1339.7 465.0 L 1334.7 456.0 L 1334.7 454.0 L 1331.7 449.0 L 1331.7 447.0 L 1325.7 435.0 L 1325.7 433.0 L 1322.7 428.0 L 1319.7 419.0 L 1317.7 415.0 L 1313.7 411.0 L 1307.7 409.0 Z\"/>\n    <clipPath id=\"cards-clip\" clipPathUnits=\"userSpaceOnUse\"><use href=\"#card-silhouette\"/></clipPath>\n    <mask id=\"old-cards-erase\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"2324\" height=\"1411\"><use href=\"#card-silhouette\" fill=\"white\" stroke=\"white\" stroke-width=\"14\" stroke-linejoin=\"round\"/></mask>\n    <clipPath id=\"logo-clip\" clipPathUnits=\"userSpaceOnUse\"><rect x=\"686\" y=\"150\" width=\"874\" height=\"176\"/></clipPath>\n  </defs>\n  <!-- Keep every original background pixel outside the isolated card stack. -->\n  <image id=\"fixed-background\" href=\"/media/images/CL6n25mhHo2a0y9hox8jqUwOeWs.webp\" x=\"0\" y=\"0\" width=\"2324\" height=\"1411\"/>\n  <!-- Reconstruct the clean surface only where the original cards occupied it. -->\n  <g id=\"clean-card-backdrop\" mask=\"url(#old-cards-erase)\">\n    <rect width=\"2324\" height=\"1411\" fill=\"#f1f7fd\"/>\n    <image id=\"fixed-floor\" href=\"/media/images/m3qr72m2ikVNBervkO1x8XFXjvY.webp\" x=\"0\" y=\"806\" width=\"2324\" height=\"897.706\" preserveAspectRatio=\"none\"/>\n  </g>\n  <g id=\"fixed-logo\" clip-path=\"url(#logo-clip)\"><image href=\"/media/images/CL6n25mhHo2a0y9hox8jqUwOeWs.webp\" x=\"0\" y=\"0\" width=\"2324\" height=\"1411\"/></g>\n  <g id=\"card-stack\"><image id=\"preserved-card-pixels\" href=\"/media/images/CL6n25mhHo2a0y9hox8jqUwOeWs.webp\" x=\"0\" y=\"0\" width=\"2324\" height=\"1411\" clip-path=\"url(#cards-clip)\"/></g>\n</svg>"

type HdfcMotionProps = {
    image?: string | { src: string }
    alt?: string
    enabled?: boolean
    duration?: number
    style?: React.CSSProperties
}

/**
 * @framerIntrinsicWidth 1000
 * @framerIntrinsicHeight 607
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
function HdfcThumbnailMotion({ image, alt = "HDFC MyCards", enabled = true, duration = 6, style }: HdfcMotionProps) {
    const host = React.useRef<HTMLDivElement>(null)
    const id = React.useId().replace(/[^a-zA-Z0-9]/g, "")
    const [running, setRunning] = React.useState(false)
    const [reduced, setReduced] = React.useState(false)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const src = typeof image === "string" ? image : image?.src || ORIGINAL
    const scene = React.useMemo(() => {
        const prefix = `hdfc${id}-`
        return SCENE.replace(/id="([^"]+)"/g, (_match, value) => `id="${prefix}${value}"`)
            .replace(/url\(#([^)]+)\)/g, (_match, value) => `url(#${prefix}${value})`)
            .replace(/href="#([^"]+)"/g, (_match, value) => `href="#${prefix}${value}"`)
    }, [id])

    React.useEffect(() => {
        if (!enabled || isCanvas) return
        const media = window.matchMedia("(prefers-reduced-motion: reduce)")
        let visible = false
        const update = () => {
            setReduced(media.matches)
            setRunning(visible && !document.hidden && !media.matches)
        }
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            update()
        })
        if (host.current) observer.observe(host.current)
        media.addEventListener("change", update)
        document.addEventListener("visibilitychange", update)
        update()
        return () => {
            observer.disconnect()
            media.removeEventListener("change", update)
            document.removeEventListener("visibilitychange", update)
        }
    }, [enabled, isCanvas])

    const still = isCanvas || !enabled || reduced
    return (
        <div ref={host} role="img" aria-label={alt} style={{ ...style, width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
            {still ? <img loading="lazy" decoding="async" src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /> : <>
                <style dangerouslySetInnerHTML={{ __html: `
                    #hdfc${id}-scene > svg { display:block; width:100%; height:100%; }
                    #hdfc${id}-card-stack {
                        transform-box:view-box;
                        transform-origin: 1170px 905px;
                        animation:hdfc${id}Float ${Math.max(3, duration)}s ease-in-out infinite;
                        animation-play-state:${running ? "running" : "paused"};
                    }
                    @keyframes hdfc${id}Float { 0%,3.333% { transform:translate(0px,0px) rotate(0deg); }
26.667% { transform:translate(12px,-21px) rotate(.75deg); }
50% { transform:translate(-9px,-25px) rotate(-.55deg); }
73.333% { transform:translate(-11px,-10px) rotate(-.75deg); }
96.667%,100% { transform:translate(0px,0px) rotate(0deg); } }
                ` }} />
                <div id={`hdfc${id}-scene`} aria-hidden="true" style={{ width: "100%", height: "100%" }} dangerouslySetInnerHTML={{ __html: scene }} />
            </>}
        </div>
    )
}





// Battery saver may reject even silent video playback. Use an animated image
// from the existing Cloudinary video only while that happens; never poll play().
function thumbnailAnimationUrl(src: string, width = 640) {
    try {
        const url = new URL(src)
        if (url.hostname !== "res.cloudinary.com" || !url.pathname.includes("/video/upload/") || !/\.(mp4|mov|webm)$/i.test(url.pathname)) return undefined
        url.pathname = url.pathname.replace("/video/upload/", `/video/upload/fl_awebp,fl_animated,so_0,du_8,w_${width},fps_12,q_80,e_loop/`).replace(/\.(mp4|mov|webm)$/i, ".webp")
        return url.toString()
    } catch {
        return undefined
    }
}

function useThumbnailPlayback(
    video: React.RefObject<HTMLVideoElement | null>,
    host: React.RefObject<HTMLElement | null>,
    src: string,
    canvas: boolean
) {
    const [blocked, setBlocked] = React.useState(false)
    const [active, setActive] = React.useState(false)
    React.useEffect(() => {
        setBlocked(false)
        setActive(false)
        const el = video.current
        const target = host.current || el
        if (!el || !target || canvas) return
        const media = window.matchMedia("(prefers-reduced-motion: reduce)")
        const rect = target.getBoundingClientRect()
        let visible = rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth
        let disposed = false
        let wanted = false
        let attempt = 0
        const shouldPlay = () => visible && !document.hidden && !media.matches
        el.muted = true
        el.defaultMuted = true
        el.playsInline = true
        el.setAttribute("muted", "")
        el.setAttribute("playsinline", "")
        el.setAttribute("webkit-playsinline", "")
        const play = () => {
            if (disposed || !shouldPlay() || el.error) return
            const currentAttempt = ++attempt
            void el.play().catch((error: { name?: string }) => {
                if (!disposed && currentAttempt === attempt && shouldPlay() && el.paused && error?.name !== "AbortError") setBlocked(true)
            })
        }
        const sync = () => {
            wanted = shouldPlay()
            setActive(wanted)
            if (wanted) play()
            else {
                attempt++
                el.pause()
                if (media.matches && el.readyState > 0) el.currentTime = 0
            }
        }
        const playing = () => { if (!disposed) setBlocked(false) }
        const paused = () => { if (!disposed && wanted && shouldPlay() && !el.ended) setBlocked(true) }
        // Call play synchronously inside a real gesture, as required by Safari.
        const interact = (event: Event) => { if (event.isTrusted) play() }
        const key = (event: KeyboardEvent) => { if (event.key === "Enter" || event.key === " ") interact(event) }
        const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            sync()
        })
        observer?.observe(target)
        el.addEventListener("playing", playing)
        el.addEventListener("pause", paused)
        media.addEventListener("change", sync)
        document.addEventListener("visibilitychange", sync)
        document.addEventListener("pointerup", interact, true)
        document.addEventListener("touchend", interact, { capture: true, passive: true })
        document.addEventListener("keydown", key, true)
        sync()
        return () => {
            disposed = true
            attempt++
            observer?.disconnect()
            el.removeEventListener("playing", playing)
            el.removeEventListener("pause", paused)
            media.removeEventListener("change", sync)
            document.removeEventListener("visibilitychange", sync)
            document.removeEventListener("pointerup", interact, true)
            document.removeEventListener("touchend", interact, true)
            document.removeEventListener("keydown", key, true)
            el.pause()
        }
    }, [src, canvas])
    return { blocked, active }
}

function ProjectThumbnailVideo({ src, poster, alt }: { src: string; poster?: string; alt: string }) {
    const host = React.useRef<HTMLDivElement>(null)
    const video = React.useRef<HTMLVideoElement>(null)
    const [failed, setFailed] = React.useState(false)
    const [fallbackFailed, setFallbackFailed] = React.useState(false)
    const canvas = RenderTarget.current() === RenderTarget.canvas
    const { blocked, active } = useThumbnailPlayback(video, host, src, canvas)
    const animation = thumbnailAnimationUrl(src)
    const motionFallback = poster?.includes("CL6n25mhHo2a0y9hox8jqUwOeWs") ? <HdfcThumbnailMotion image={poster} alt={alt} /> : null
    const showFallback = (blocked || failed) && active && (!!motionFallback || (!!animation && !fallbackFailed))
    React.useEffect(() => { setFailed(false); setFallbackFailed(false) }, [src])
    const style: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none" }
    return <div ref={host} style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
        {poster && <img loading="lazy" decoding="async" src={poster} alt={alt} style={style} />}
        {(!canvas || !poster) && <video ref={video} src={src} poster={poster} aria-label={poster ? undefined : alt} aria-hidden={!!poster} muted loop playsInline preload="metadata" controls={false}
            onError={() => setFailed(true)} style={{ ...style, position: "absolute", inset: 0, opacity: failed || showFallback ? 0 : 1 }} />}
        {showFallback && (motionFallback ? <div aria-hidden={!!poster} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>{motionFallback}</div> :
            <img loading="lazy" decoding="async" src={animation} alt={poster ? "" : alt} aria-hidden={!!poster} onError={() => setFallbackFailed(true)}
                style={{ ...style, position: "absolute", inset: 0 }} />)}
    </div>
}



// The original photo is preserved; only its perspective-mapped iPad screen plays.
// Chart bounds use the original 3840 × 2160 thumbnail coordinates.
// Reveal the original chart pixels so the final values, colors and labels stay exact.
// All bounds refer to the original 2324 × 1411 Sync thumbnail.
// The phone masks preserve the existing screens, angles, borders and artwork.
function SyncThumbnailMotion({ image, alt }: { image: string; alt: string }) {
    const host = React.useRef<HTMLDivElement>(null)
    const id = `sync${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`
    const [running, setRunning] = React.useState(false)
    const [reduced, setReduced] = React.useState(false)
    const [loaded, setLoaded] = React.useState(false)
    const [backgroundReady, setBackgroundReady] = React.useState(false)
    const [failed, setFailed] = React.useState(false)
    const canvas = RenderTarget.current() === RenderTarget.canvas
    const phones = [
        "M 728 630 L 345 657 L 314 667 L 300 677 L 284 696 L 273 724 L 272 749 L 308 1252 L 318 1420 L 871 1420 L 821 699 L 812 673 L 798 654 L 773 637 L 748 630 Z",
        "M 993 490 L 967 497 L 947 509 L 932 524 L 924 536 L 913 568 L 912 1420 L 1513 1420 L 1513 569 L 1508 549 L 1502 536 L 1494 524 L 1479 509 L 1454 495 L 1433 490 Z",
        "M 1678 630 L 1657 635 L 1636 647 L 1622 661 L 1614 673 L 1605 699 L 1555 1420 L 2107 1420 L 2154 747 L 2152 720 L 2142 696 L 2134 685 L 2117 670 L 2101 662 L 2081 657 L 1697 630 Z",
    ]

    React.useEffect(() => {
        if (canvas) return
        const media = window.matchMedia("(prefers-reduced-motion: reduce)")
        let visible = false
        const sync = () => {
            setReduced(media.matches)
            setRunning(visible && !document.hidden && !media.matches)
        }
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            sync()
        })
        if (host.current) observer.observe(host.current)
        media.addEventListener("change", sync)
        document.addEventListener("visibilitychange", sync)
        sync()
        return () => {
            observer.disconnect()
            media.removeEventListener("change", sync)
            document.removeEventListener("visibilitychange", sync)
        }
    }, [canvas])

    const source = <image href={image} x={0} y={0} width={2324} height={1411} />
    const state = running && backgroundReady ? "running" : "paused"
    return (
        <div ref={host} className="spc-breezy-media" style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
            <img loading="lazy" decoding="async" className="spc-breezy-photo" src={image} alt={alt} onLoad={() => setLoaded(true)}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {!canvas && !reduced && loaded && !failed && <>
                <style dangerouslySetInnerHTML={{ __html: `
                    #${id} .sync-phone {
                        animation:${id}Entrance 6s cubic-bezier(.22,1,.36,1) infinite both;
                        animation-play-state:${state};
                        filter:drop-shadow(0px 12px 18px rgba(16,30,58,.15));
                    }
                    #${id} .sync-orb {
                        transform-box:view-box;
                        transform-origin:1866px 922px;
                        animation:${id}Rotate 12s linear infinite;
                        animation-play-state:${state};
                    }
                    @keyframes ${id}Entrance {
                        0%,94%,100% { opacity:0; transform:translate(var(--sync-x), var(--sync-y)); }
                        22%,78% { opacity:1; transform:translate(0px, 0px); }
                    }
                    @keyframes ${id}Rotate {
                        from { transform:rotate(0deg); }
                        to { transform:rotate(360deg); }
                    }
                ` }} />
                <svg id={id} viewBox="0 0 2324 1411" preserveAspectRatio="xMidYMid slice" aria-hidden="true"
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none", opacity: backgroundReady ? 1 : 0 }}>
                    <defs>
                        {phones.map((path, index) => <mask key={index} id={`${id}-phone-${index}`} maskUnits="userSpaceOnUse" x={0} y={0} width={2324} height={1420}>
                            <path d={path} fill="white" stroke="white" strokeWidth={2} strokeLinejoin="round" />
                        </mask>)}
                        <linearGradient id={`${id}-backdrop-fade`} gradientUnits="userSpaceOnUse" x1={0} y1={420} x2={0} y2={480}>
                            <stop offset={0} stopColor="white" stopOpacity={0} />
                            <stop offset={1} stopColor="white" />
                        </linearGradient>
                        <mask id={`${id}-erase`} maskUnits="userSpaceOnUse" x={0} y={0} width={2324} height={1411}>
                            <rect width={2324} height={1411} fill={`url(#${id}-backdrop-fade)`} />
                        </mask>
                        <clipPath id={`${id}-orb`} clipPathUnits="userSpaceOnUse">
                            <circle cx={1866} cy={922} r={91} />
                        </clipPath>
                    </defs>
                    <g mask={`url(#${id}-erase)`}>
                        <rect width={2324} height={1411} fill="#f1f7fd" />
                        <image href="/media/images/lM1MHBgpS7cG6PJZiyrD3hBlIw.webp"
                            x={0} y={620} width={2324} height={1356} preserveAspectRatio="none"
                            onLoad={() => setBackgroundReady(true)} onError={() => setFailed(true)} />
                    </g>
                    {phones.map((_path, index) => <g key={index} className="sync-phone"
                        style={{ "--sync-x": `${[-90, 0, 90][index]}px`, "--sync-y": `${[210, 250, 210][index]}px`, animationDelay: `${index * 0.14}s` } as React.CSSProperties}>
                        <g mask={`url(#${id}-phone-${index})`}>
                            {source}
                            {index === 2 && <>
                                <circle cx={1866} cy={922} r={93} fill="black" />
                                <g className="sync-orb" clipPath={`url(#${id}-orb)`}>{source}</g>
                            </>}
                        </g>
                    </g>)}
                </svg>
            </>}
        </div>
    )
}


function SvarootsThumbnailMotion({ image, alt }: { image: string; alt: string }) {
    const host = React.useRef<HTMLDivElement>(null)
    const id = `sv${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`
    const [running, setRunning] = React.useState(false)
    const [reduced, setReduced] = React.useState(false)
    const [loaded, setLoaded] = React.useState(false)
    const canvas = RenderTarget.current() === RenderTarget.canvas
    const bars = [
        [1969, 1202, 1991], [2009, 1162, 2031],
        [2093, 1177, 2115], [2133, 1180, 2155],
        [2217, 1173, 2239], [2257, 1145, 2279],
        [2341, 1182, 2363], [2381, 1184, 2403],
        [2466, 1232, 2487], [2505, 1140, 2527],
        [2589, 1195, 2612], [2629, 1245, 2651],
        [2714, 1206, 2736], [2753, 1180, 2776],
    ]
    const rings = [
        { x: 1576, y: 1200, radius: 95.5, width: 44 },
        { x: 657.5, y: 1645, radius: 64, width: 30 },
    ]

    React.useEffect(() => {
        if (canvas) return
        const media = window.matchMedia("(prefers-reduced-motion: reduce)")
        let visible = false
        const sync = () => {
            setReduced(media.matches)
            setRunning(visible && !document.hidden && !media.matches)
        }
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            sync()
        })
        if (host.current) observer.observe(host.current)
        media.addEventListener("change", sync)
        document.addEventListener("visibilitychange", sync)
        sync()
        return () => {
            observer.disconnect()
            media.removeEventListener("change", sync)
            document.removeEventListener("visibilitychange", sync)
        }
    }, [canvas])

    const source = <image href={image} x={0} y={0} width={3840} height={2160} />
    return (
        <div ref={host} className="spc-breezy-media" style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
            <img loading="lazy" decoding="async" className="spc-breezy-photo" src={image} alt={alt} onLoad={() => setLoaded(true)}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {!canvas && !reduced && loaded && <>
                <style dangerouslySetInnerHTML={{ __html: `
                    #${id} .sv-bar {
                        transform-box:view-box;
                        transform-origin:0px 1293px;
                        animation:${id}Bars 7s cubic-bezier(.22,1,.36,1) infinite both;
                        animation-play-state:${running ? "running" : "paused"};
                    }
                    #${id} .sv-ring {
                        animation:${id}Ring 7s cubic-bezier(.22,1,.36,1) infinite both;
                        animation-play-state:${running ? "running" : "paused"};
                    }
                    @keyframes ${id}Bars {
                        0%,3% { transform:scaleY(0); opacity:1; }
                        24%,86% { transform:scaleY(1); opacity:1; }
                        94%,100% { transform:scaleY(1); opacity:0; }
                    }
                    @keyframes ${id}Ring {
                        0%,3% { stroke-dashoffset:var(--sv-circumference); opacity:1; }
                        28%,86% { stroke-dashoffset:0; opacity:1; }
                        94%,100% { stroke-dashoffset:0; opacity:0; }
                    }
                ` }} />
                <svg id={id} viewBox="0 0 3840 2160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none" }}>
                    <defs>
                        {bars.map(([left, top, right], index) => (
                            <clipPath id={`${id}-bar-${index}`} key={index} clipPathUnits="userSpaceOnUse">
                                <rect x={left - 1} y={top - 1} width={right - left + 3} height={1294 - top} />
                            </clipPath>
                        ))}
                        {rings.map((ring, index) => {
                            const length = 2 * Math.PI * ring.radius
                            return <mask key={index} id={`${id}-ring-${index}`} maskUnits="userSpaceOnUse" x={ring.x - 125} y={ring.y - 125} width={250} height={250}>
                                <circle className="sv-ring" cx={ring.x} cy={ring.y} r={ring.radius} fill="none" stroke="white"
                                    strokeWidth={ring.width} strokeDasharray={`${length} ${length}`} strokeDashoffset={length}
                                    transform={`rotate(-90 ${ring.x} ${ring.y})`}
                                    style={{ "--sv-circumference": `${length}`, animationDelay: `${index * 0.15}s` } as React.CSSProperties} />
                            </mask>
                        })}
                    </defs>
                    {bars.map(([left, top, right], index) => (
                        <svg key={`background-${index}`} x={left - 1} y={top - 1} width={right - left + 3} height={1294 - top}
                            viewBox={`1940 ${top - 1} ${right - left + 3} ${1294 - top}`}>
                            {source}
                        </svg>
                    ))}
                    {bars.map((_bar, index) => (
                        <g key={`bar-${index}`} className="sv-bar" clipPath={`url(#${id}-bar-${index})`} style={{ animationDelay: `${index * 0.028}s` }}>
                            {source}
                        </g>
                    ))}
                    {rings.map((ring, index) => <g key={`ring-${index}`}>
                        <circle cx={ring.x} cy={ring.y} r={ring.radius} fill="none" stroke="white" strokeWidth={ring.width} />
                        <circle cx={ring.x} cy={ring.y} r={ring.radius} fill="none" stroke="#edf0f3" strokeWidth={ring.width - 4} />
                        <g mask={`url(#${id}-ring-${index})`}>{source}</g>
                    </g>)}
                </svg>
            </>}
        </div>
    )
}


function BreezyThumbnailVideo({ image, alt }: { image: string; alt: string }) {
    const host = React.useRef<HTMLDivElement>(null)
    const video = React.useRef<HTMLVideoElement>(null)
    const [scale, setScale] = React.useState(0)
    const [ready, setReady] = React.useState(false)
    const [failed, setFailed] = React.useState(false)
    const screenMask = "url(data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%222934%22%20height%3D%222144%22%20viewBox%3D%220%200%202934%202144%22%3E%3Cdefs%3E%3Cfilter%20id%3D%22edge%22%20x%3D%22-5%25%22%20y%3D%22-5%25%22%20width%3D%22110%25%22%20height%3D%22110%25%22%3E%3CfeGaussianBlur%20stdDeviation%3D%220.85%22%2F%3E%3C%2Ffilter%3E%3C%2Fdefs%3E%3Cpath%20d%3D%22M521%20462%20L1666%20378%20C1687%20375%201695%20395%201698%20417%20L1834%201045%20C1838%201065%201828%201076%201804%201079%20L657%201238%20C636%201241%20623%201230%20619%201208%20L492%20500%20C488%20478%20498%20464%20521%20462%20Z%22%20fill%3D%22white%22%20stroke%3D%22white%22%20stroke-width%3D%222%22%20stroke-linejoin%3D%22round%22%20filter%3D%22url(%23edge)%22%2F%3E%3C%2Fsvg%3E)"
    const canvas = RenderTarget.current() === RenderTarget.canvas
    const src = "https://res.cloudinary.com/dv5hapwlg/video/upload/q_auto,w_1280/v1790406254/demo1_cvv7s3.mp4"
    const { blocked, active } = useThumbnailPlayback(video, host, src, canvas)
    const [fallbackFailed, setFallbackFailed] = React.useState(false)
    const animation = thumbnailAnimationUrl(src, 640)
    const showFallback = (blocked || failed) && active && !!animation && !fallbackFailed
    React.useEffect(() => {
        const el = host.current
        if (!el) return
        const fit = () => setScale(Math.max(el.clientWidth / 2934, el.clientHeight / 2144))
        fit()
        const resize = new ResizeObserver(fit)
        resize.observe(el)
        return () => resize.disconnect()
    }, [])

    return (
        <div ref={host} className="spc-breezy-media" style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
            <img loading="lazy" decoding="async" className="spc-breezy-photo" src={image} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {!canvas && (!failed || showFallback) && (
                <div aria-hidden="true" style={{
                    position: "absolute", width: 2934, height: 2144, left: "50%", top: "50%",
                    transform: `translate(-50%, -50%) scale(${scale})`, transformOrigin: "50% 50%",
                    pointerEvents: "none", opacity: ready || showFallback ? 1 : 0,
                    maskImage: screenMask, WebkitMaskImage: screenMask,
                    maskSize: "100% 100%", WebkitMaskSize: "100% 100%",
                    maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat",
                }}>
                    <div style={{
                        position: "absolute", left: 0, top: 0, width: 1280, height: 800,
                        transformOrigin: "0 0", backfaceVisibility: "hidden",
                        transform: "matrix3d(1.081243772292789,-0.03787929121842,0,0.00008418074144037238,0.1543763499044021,0.9340136803701807,0,-0.00002899784015295665,0,0,1,0,487,465,0,1)",
                    }}>
                        <video ref={video}
                            src={src}
                            muted loop playsInline preload="auto" controls={false}
                            onLoadedData={() => setReady(true)} onError={() => setFailed(true)}
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: failed || showFallback ? 0 : 1 }}
                        />
                        {showFallback && <img loading="lazy" decoding="async" src={animation} alt="" aria-hidden="true" className="spc-breezy-photo"
                            onError={() => setFallbackFailed(true)}
                            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
                    </div>
                </div>
            )}
        </div>
    )
}

// Preserve the full thumbnail and play only the middle phone's screen.
function HotWheelsThumbnailVideo({ image, alt }: { image: string; alt: string }) {
    const host = React.useRef<HTMLDivElement>(null)
    const video = React.useRef<HTMLVideoElement>(null)
    const [scale, setScale] = React.useState(0)
    const [ready, setReady] = React.useState(false)
    const [failed, setFailed] = React.useState(false)
    const canvas = RenderTarget.current() === RenderTarget.canvas
    const src = "https://res.cloudinary.com/devwmmx5j/video/upload/q_auto,w_1280/v1790170031/ScreenRecording_09-23-2026_18-56-07_1_c8i5kl.mp4"
    const { blocked, active } = useThumbnailPlayback(video, host, src, canvas)
    const [fallbackFailed, setFallbackFailed] = React.useState(false)
    const animation = thumbnailAnimationUrl(src, 320)
    const showFallback = (blocked || failed) && active && !!animation && !fallbackFailed
    React.useEffect(() => {
        const el = host.current
        if (!el) return
        const fit = () => setScale(Math.max(el.clientWidth / 1672, el.clientHeight / 941))
        fit()
        const resize = new ResizeObserver(fit)
        resize.observe(el)
        return () => resize.disconnect()
    }, [])

    return (
        <div ref={host} className="spc-breezy-media" style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
            <img loading="lazy" decoding="async" className="spc-breezy-photo" src={image} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {!canvas && (!failed || showFallback) && (
                <div aria-hidden="true" style={{
                    position: "absolute", width: 1672, height: 941, left: "50%", top: "50%",
                    transform: `translate(-50%, -50%) scale(${scale})`, transformOrigin: "50% 50%",
                    pointerEvents: "none", opacity: ready || showFallback ? 1 : 0,
                }}>
                    <div style={{
                        position: "absolute", left: 703, top: 201, width: 264, height: 567,
                        borderRadius: 41, overflow: "hidden",
                    }}>
                        <video ref={video}
                            src={src}
                            muted loop playsInline preload="auto" controls={false}
                            onLoadedData={() => setReady(true)} onError={() => setFailed(true)}
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: failed || showFallback ? 0 : 1 }}
                        />
                        {showFallback && <img loading="lazy" decoding="async" src={animation} alt="" aria-hidden="true" className="spc-breezy-photo"
                            onError={() => setFallbackFailed(true)}
                            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
                    </div>
                </div>
            )}
        </div>
    )
}



