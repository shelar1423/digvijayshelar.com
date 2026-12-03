"use client"
// Request (10 Oct 2026): "Find very nice references of how portfolio testimonials are shown, and
// create a section in my portfolio of testimonials from the people I worked with, very creative,
// matching my portfolio theme."
// Round 2: no large black chunks, no blank space, don't make people click to read.
// Round 4: "By character selection I meant their image. I'll put their animated image, and the
// testimonial comes up as if it's coming out of that character. The character should be very
// clearly visible."
// Round 10: the page instance kept its own older copy of the people list (no images). Missing
// character, logo or company now fall back to the built-in entry with the same name.
// Round 9: pixel-art sprites drawn from the three people's own photos (shared by Digvijay with
// their consent), rendered crisp; the company logo sits on its own line in every badge so the
// company shows at every width.
// Round 8: "Sr." titles; the page height never changes while hovering or typing; short quotes sit
// centred in the bubble.
// Round 7: quote box holds only the quote; titles use the site's folder-tab badge.
// Round 6: neutral avatar backgrounds, smaller plain bubble, no full-text button, more space
// between bubble and characters.
// Round 5: "It's too big, over-aggressive. Match the theme." So it uses the home page's own card
// language (hairline lavender border, 20px radius, soft lavender shadow, 10px labels, 42px title).
// So: the people stand on a stage as characters. The active one steps forward and a speech bubble
// pops out of them, tail pointing at them, typing their line. It moves through everyone on its own,
// pauses on hover or focus, and a hover or click makes any character speak.
//
// Every entry is edited from the properties panel. The defaults are the three LinkedIn
// recommendations already used in PortfolioKindWords.tsx.
import * as React from "react"
import { startTransition, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "@/lib/framer-compat"
import { useInView } from "motion/react"

type Img = { src?: string; srcSet?: string; alt?: string }
type Teammate = {
    classLabel?: string
    name?: string
    role?: string
    company?: string
    quest?: string
    excerpt?: string
    quote?: string
    character?: Img
    logo?: string
    video?: string
    link?: string
}

type TeammateSelectProps = {
    kicker: string
    title: string
    subtitle: string
    teammates: Teammate[]
    autoplay: boolean
    seconds: number
    accent: string
    highlight: string
    ink: string
    paper: string
    style?: React.CSSProperties
}

const FONT_DISPLAY = "'Clash Display', 'Clash Display Placeholder', 'Arial Black', sans-serif"
const FONT_MONO = "'DM Mono', ui-monospace, 'SFMono-Regular', monospace"
const FONT_BODY = "'Open Sans', system-ui, sans-serif"
const TYPE_MS = 20
const HDFC_LOGO = "https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg"

function prefersReducedMotion() {
    if (typeof window === "undefined" || !window.matchMedia) return false
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

// Fill gaps (no image, no logo, no company) from the built-in entry with the same name.
function withDefaults(t: Teammate): Teammate {
    const key = (t.name || "").trim().toLowerCase()
    const d = DEFAULT_TEAMMATES.find((x) => (x.name || "").toLowerCase() === key)
    if (!d) return t
    return {
        ...d,
        ...Object.fromEntries(Object.entries(t).filter(([, v]) => v !== undefined && v !== null && v !== "")),
        character: t.character && t.character.src ? t.character : d.character,
        logo: t.logo || d.logo,
        company: t.company || d.company,
    }
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

const CSS = (u: string) => `


.${u}{container-type:inline-size;container-name:${u};box-sizing:border-box;--line:#E5DEEC;--muted:#746B7B;--soft:#EEE8F3}
.${u} *{box-sizing:border-box}
.${u} .ts-wrap{max-width:900px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:32px}
.${u} .ts-head{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.${u} .ts-kicker{display:inline-flex;align-items:center;gap:8px;margin:0;font:600 10px/1 ${FONT_BODY};letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.${u} .ts-kicker i{width:6px;height:6px;border-radius:2px;background:var(--accent);display:inline-block;animation:ts-blink 1.1s steps(2,start) infinite}
.${u} .ts-title{margin:0;font:600 clamp(30px,6cqi,42px)/1.1 ${FONT_DISPLAY};text-transform:uppercase;letter-spacing:-.005em;color:var(--ink)}
.${u} .ts-sub{margin:0;font:400 15px/1.6 ${FONT_BODY};color:var(--muted);max-width:46ch}

.${u} .ts-stage{position:relative;width:100%;display:flex;flex-direction:column}

/* speech bubble: same card language as the home page highlight card */
.${u} .ts-bubble-row{position:relative;padding-bottom:32px}
.${u} .ts-bubble{position:relative;width:min(480px,100%);padding:16px 20px 14px;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.97);color:var(--ink);box-shadow:0 3px 0 var(--soft),0 12px 30px rgba(56,35,72,.045);transform:translateX(var(--bx,0px));transition:transform .45s cubic-bezier(.3,1.2,.5,1)}
.${u} .ts-bubble::after,.${u} .ts-bubble::before{content:"";position:absolute;left:var(--tail,50%);width:0;height:0;transition:left .45s cubic-bezier(.3,1.2,.5,1)}
.${u} .ts-bubble::before{bottom:-13px;margin-left:-10px;border-left:10px solid transparent;border-right:10px solid transparent;border-top:13px solid #D6CBE2}
.${u} .ts-bubble::after{bottom:-11.5px;margin-left:-8.5px;border-left:8.5px solid transparent;border-right:8.5px solid transparent;border-top:11.5px solid #fff}
.${u} .ts-pop{animation:ts-pop .36s cubic-bezier(.3,1.3,.5,1)}
/* every line shares one cell, so the bubble always has the height of the longest; short ones sit centred */
.${u} .ts-lines{display:grid}
.${u} .ts-l{grid-area:1/1;align-self:center;position:relative;margin:0;font:500 15.5px/1.55 ${FONT_BODY};color:var(--ink)}
.${u} .ts-l[aria-hidden="true"]{visibility:hidden}
.${u} .ts-ghost{visibility:hidden}
.${u} .ts-typed{position:absolute;inset:0}
.${u} .ts-caret{display:inline-block;width:2px;height:1.05em;margin-left:2px;vertical-align:-.15em;background:var(--ink);animation:ts-blink .8s steps(2,start) infinite}
.${u} .ts-actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-top:10px}
.${u} .ts-link,.${u} .ts-ctl{padding:0;border:0;background:none;color:var(--muted);font:500 11px/1.4 ${FONT_MONO};letter-spacing:.06em;text-transform:uppercase;cursor:pointer;text-decoration:none}
.${u} .ts-ctl{margin-left:auto}
.${u} .ts-link:hover,.${u} .ts-ctl:hover{color:var(--ink)}
.${u} .ts-link:focus-visible,.${u} .ts-ctl:focus-visible{outline:2px solid var(--highlight);outline-offset:3px;border-radius:4px}

/* characters */
.${u} .ts-cast{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:20px;align-items:start}
.${u} .ts-char{position:relative;display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;padding:0;border:0;background:none;color:var(--ink);cursor:pointer;font:inherit;text-align:center}
.${u} .ts-char:focus-visible{outline:none}
.${u} .ts-char:focus-visible .ts-fig{outline:2px solid var(--highlight);outline-offset:4px;border-radius:24px}
.${u} .ts-fig{position:relative;width:104px;height:104px;display:flex;align-items:flex-end;justify-content:center;transition:transform .35s cubic-bezier(.3,1.2,.5,1),filter .3s ease,opacity .3s ease;transform-origin:50% 100%}
.${u} .ts-body{position:relative;width:100%;height:100%;display:flex;align-items:flex-end;justify-content:center}
.${u} .ts-idle .ts-body{animation:ts-breathe 3.4s ease-in-out infinite}
.${u} .ts-body video{max-width:100%;max-height:100%;object-fit:contain;object-position:50% 100%;display:block}
.${u} .ts-tile{position:relative;display:block;width:100%;height:100%;border:1px solid var(--line);border-radius:24px;overflow:hidden;background:#F6F5F2;transition:box-shadow .3s ease}
/* pixel-art sprites: keep hard pixel edges when scaled */
.${u} .ts-tile img{position:absolute;left:6%;bottom:0;width:88%;height:94%;object-fit:contain;object-position:50% 100%;image-rendering:pixelated;display:block}
.${u} .ts-char[aria-selected="true"] .ts-tile{box-shadow:0 0 0 3px #fff,0 0 0 4.5px var(--ink)}
.${u} .ts-char[aria-selected="false"] .ts-fig{transform:scale(.88);filter:grayscale(.5);opacity:.55}
.${u} .ts-char[aria-selected="false"]:hover .ts-fig{opacity:.85;filter:grayscale(.15)}
.${u} .ts-plate{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;min-width:0;padding:0 4px}
.${u} .ts-class{display:none}
.${u} .ts-name{font:600 15px/1.2 ${FONT_DISPLAY};color:var(--ink)}
/* folder-tab badge, same shape as the hero's "Former Intern @ HDFC Bank" InternshipBadge.
   Title on the first line, company logo on the second, so both always fit. */
.${u} .ts-folder{display:inline-flex;max-width:100%;margin-top:4px;padding:1px;background:rgba(28,63,202,.35);clip-path:polygon(0 0,calc(100% - 16px) 0,calc(100% - 10px) 7px,100% 7px,100% 100%,0 100%)}
.${u} .ts-role{display:inline-flex;flex-direction:column;align-items:center;gap:5px;padding:7px 16px 7px 12px;background:#fff;clip-path:polygon(0 0,calc(100% - 16px) 0,calc(100% - 10px) 7px,100% 7px,100% 100%,0 100%);font:600 12px/1.3 ${FONT_BODY};letter-spacing:.01em;color:rgb(28,63,202);text-align:center;min-width:0;max-width:100%}
.${u} .ts-role-line{display:inline-flex;align-items:center;gap:7px}
.${u} .ts-role i{width:6px;height:6px;background:rgb(28,63,202);flex-shrink:0}
.${u} .ts-logo{height:12px;width:auto;display:block}
.${u} .ts-co{font:600 10.5px/1.2 ${FONT_BODY};letter-spacing:.04em;color:rgb(28,63,202);opacity:.8}
.${u} .ts-char[aria-selected="false"] .ts-plate{opacity:.6}
.${u} .ts-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}

@keyframes ts-blink{to{visibility:hidden}}
@keyframes ts-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes ts-pop{0%{transform:translateX(var(--bx,0px)) translateY(6px);opacity:0}100%{transform:translateX(var(--bx,0px)) translateY(0);opacity:1}}

@container ${u} (max-width:560px){
  .${u} .ts-fig{width:80px;height:80px}
  .${u} .ts-tile{border-radius:18px}
  .${u} .ts-name{font-size:13px}
  .${u} .ts-cast{gap:8px}
  .${u} .ts-role{font-size:10.5px;padding:6px 12px 6px 8px;gap:4px}
  .${u} .ts-role-line{gap:5px}
  .${u} .ts-logo{height:10px}
  .${u} .ts-bubble{padding:18px 18px 14px}
  .${u} .ts-l{font-size:16px}
}
@media (prefers-reduced-motion:reduce){
  .${u} *{animation:none !important;transition:none !important}
}
`

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function TeammateSelect(props: TeammateSelectProps) {
    const { kicker, title, subtitle, teammates, autoplay, seconds, accent, highlight, ink, paper, style } = props
    const list = useMemo(() => (teammates && teammates.length ? teammates : DEFAULT_TEAMMATES).map(withDefaults), [teammates])
    const isStatic = useIsStaticRenderer()
    const uid = "ts" + useId().replace(/[^a-zA-Z0-9]/g, "")
    const stage = useRef<HTMLDivElement>(null)
    const row = useRef<HTMLDivElement>(null)
    const bubble = useRef<HTMLDivElement>(null)
    const chars = useRef<(HTMLButtonElement | null)[]>([])
    const inView = useInView(stage, { amount: 0.3 })

    const [active, setActive] = useState(0)
    const [typed, setTyped] = useState(0)
    const [hover, setHover] = useState(false)
    const [focusIn, setFocusIn] = useState(false)
    const [paused, setPaused] = useState(false)
    const [reduced, setReduced] = useState(false)
    const [pos, setPos] = useState<{ bx: number; tail: number } | null>(null)
    useEffect(() => startTransition(() => setReduced(prefersReducedMotion())), [])

    const index = Math.min(active, list.length - 1)
    const person = list[index] || {}
    const line = person.excerpt || person.quote || ""
    const animate = !isStatic && !reduced
    const doneTyping = !animate || typed >= line.length
    const canPlay = autoplay && animate && list.length > 1
    const holding = !inView || hover || focusIn || paused

    useEffect(() => {
        if (animate) startTransition(() => setTyped(0))
    }, [index, animate])
    useEffect(() => {
        if (!animate || !inView || typed >= line.length) return
        const t = window.setTimeout(() => startTransition(() => setTyped((n) => Math.min(line.length, n + 1))), TYPE_MS)
        return () => window.clearTimeout(t)
    }, [animate, inView, typed, line])

    // Once the line is typed, wait, then hand over to the next character.
    useEffect(() => {
        if (!canPlay || holding || !doneTyping) return
        const t = window.setTimeout(() => startTransition(() => setActive((i) => (i + 1) % list.length)), Math.max(3, seconds) * 1000)
        return () => window.clearTimeout(t)
    }, [canPlay, holding, doneTyping, seconds, list.length, index])

    // Point the bubble at the speaking character: shift it towards them, keep it inside the row,
    // and aim the tail at the middle of their figure.
    const place = useCallback(() => {
        const r = row.current
        const b = bubble.current
        const c = chars.current[index]
        if (!r || !b || !c) return
        const rr = r.getBoundingClientRect()
        const cr = c.getBoundingClientRect()
        const bw = b.offsetWidth
        const center = cr.left - rr.left + cr.width / 2
        const bx = Math.max(0, Math.min(rr.width - bw, center - bw / 2))
        const tail = Math.max(30, Math.min(bw - 30, center - bx))
        startTransition(() => setPos({ bx, tail }))
    }, [index])
    useIsoLayoutEffect(() => {
        place()
    }, [place])
    useEffect(() => {
        const r = row.current
        if (!r || typeof ResizeObserver === "undefined" || typeof window === "undefined") return
        // Re-aim the bubble whenever the row, a character or the window changes size.
        const again = () => place()
        const ro = new ResizeObserver(again)
        ro.observe(r)
        chars.current.forEach((c) => c && ro.observe(c))
        window.addEventListener("resize", again)
        return () => {
            ro.disconnect()
            window.removeEventListener("resize", again)
        }
    }, [place])

    const select = (i: number, focus = false) => {
        const n = (i + list.length) % list.length
        startTransition(() => setActive(n))
        if (focus) chars.current[n]?.focus()
    }
    const onKey = (e: React.KeyboardEvent) => {
        const k = e.key
        if (k === "ArrowRight" || k === "ArrowDown") select(index + 1, true)
        else if (k === "ArrowLeft" || k === "ArrowUp") select(index - 1, true)
        else if (k === "Home") select(0, true)
        else if (k === "End") select(list.length - 1, true)
        else return
        e.preventDefault()
    }

    const vars = {
        "--accent": accent,
        "--highlight": highlight,
        "--ink": ink,
        "--paper": paper,
        "--n": list.length,
        "--bx": pos ? pos.bx + "px" : "0px",
        "--tail": pos ? pos.tail + "px" : "50%",
    } as React.CSSProperties

    const shown = doneTyping ? line : line.slice(0, typed)

    return (
        <section className={uid} style={{ position: "relative", width: "100%", padding: "72px 24px", ...vars, ...style }} aria-labelledby={uid + "-title"}>
            <style dangerouslySetInnerHTML={{ __html: CSS(uid) }} />
            <div className="ts-wrap">
                <div className="ts-head">
                    {kicker && (
                        <p className="ts-kicker">
                            <i aria-hidden="true" />
                            {kicker}
                        </p>
                    )}
                    <h2 className="ts-title" id={uid + "-title"}>
                        {title}
                    </h2>
                    {subtitle && <p className="ts-sub">{subtitle}</p>}
                </div>

                <div
                    className="ts-stage"
                    ref={stage}
                    onMouseEnter={() => startTransition(() => setHover(true))}
                    onMouseLeave={() => startTransition(() => setHover(false))}
                    onFocus={() => startTransition(() => setFocusIn(true))}
                    onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node)) startTransition(() => setFocusIn(false))
                    }}
                >
                    <div className="ts-bubble-row" ref={row}>
                        <div className={"ts-bubble" + (animate ? " ts-pop" : "")} key={index} ref={bubble} role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${index}`}>
                            <blockquote style={{ margin: 0 }}>
                                <div className="ts-lines">
                                    {list.map((t, i) => {
                                        const l = t.excerpt || t.quote || ""
                                        const on = i === index
                                        return (
                                            <p className="ts-l" key={i} aria-hidden={!on}>
                                                {on ? (
                                                    <>
                                                        <span className="ts-sr">{l}</span>
                                                        {/* full line, invisible, holds the height while the visible copy types out */}
                                                        <span className="ts-ghost" aria-hidden="true">“{l}”</span>
                                                        <span className="ts-typed" aria-hidden="true">
                                                            “{shown}
                                                            {doneTyping ? "”" : <span className="ts-caret" />}
                                                        </span>
                                                    </>
                                                ) : (
                                                    <>“{l}”</>
                                                )}
                                            </p>
                                        )
                                    })}
                                </div>
                            </blockquote>
                            <div className="ts-actions">
                                {person.link && (
                                    <a className="ts-link" href={person.link} target="_blank" rel="noopener noreferrer" aria-label={`${person.name || "This person"} on LinkedIn`}>
                                        LinkedIn ↗
                                    </a>
                                )}
                                {canPlay && (
                                    <button type="button" className="ts-ctl" aria-pressed={paused} onClick={() => startTransition(() => setPaused((p) => !p))}>
                                        {paused ? "▶ Play" : "❚❚ Pause"}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    <ul className="ts-cast" role="tablist" aria-label="People I've worked with" onKeyDown={onKey}>
                        {list.map((t, i) => {
                            const selected = i === index
                            return (
                                <li key={i} role="presentation" style={{ display: "flex", justifyContent: "center" }}>
                                    <button
                                        ref={(el) => {
                                            chars.current[i] = el
                                        }}
                                        type="button"
                                        role="tab"
                                        id={`${uid}-tab-${i}`}
                                        aria-selected={selected}
                                        aria-controls={`${uid}-panel`}
                                        tabIndex={selected ? 0 : -1}
                                        className={"ts-char" + (animate ? " ts-idle" : "")}
                                        onClick={() => select(i)}
                                        onMouseEnter={() => select(i)}
                                    >
                                        <span className="ts-fig" aria-hidden="true">
                                            <span className="ts-body" style={{ animationDelay: `${i * -1.1}s` }}>
                                                {t.video ? (
                                                    <video src={t.video} poster={t.character?.src} autoPlay muted loop playsInline preload="metadata" />
                                                ) : (
                                                    <span className="ts-tile">{t.character?.src && <img loading="lazy" decoding="async" src={t.character.src} srcSet={t.character.srcSet} alt="" />}</span>
                                                )}
                                            </span>
                                        </span>
                                        <span className="ts-plate">
                                            {t.classLabel && <span className="ts-class">{t.classLabel}</span>}
                                            <span className="ts-name">{t.name || "Name"}</span>
                                            {t.role && (
                                                <span className="ts-folder">
                                                    <span className="ts-role">
                                                        <span className="ts-role-line">
                                                            <i aria-hidden="true" />
                                                            {t.role}
                                                        </span>
                                                        {t.logo ? <img loading="lazy" decoding="async" className="ts-logo" src={t.logo} alt={t.company || ""} /> : t.company ? <span className="ts-co">{t.company}</span> : null}
                                                    </span>
                                                </span>
                                            )}
                                        </span>
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </section>
    )
}

const DEFAULT_TEAMMATES: Teammate[] = [
    {
        classLabel: "Design leader",
        name: "Suresh Sonawane",
        role: "AVP Design",
        company: "HDFC Bank",
        quest: "During my HDFC Bank internship",
        excerpt: "He consistently shows a willingness to learn, explore new possibilities, and turn ideas into practical solutions.",
        quote: "Digvijay Shelar has been a valuable addition to our team during his two-month internship. He is highly creative, brings fresh perspectives, and demonstrates a strong understanding of the latest technologies and innovative solutions. His dedication, enthusiasm, and commitment to delivering quality work are truly commendable. He consistently shows a willingness to learn, explore new possibilities, and turn ideas into practical solutions. I wish him all the very best for his future endeavors.",
        character: { src: "/media/images/UaeN6iEjhucvoTB3YcXivKbyk8.webp" },
        logo: HDFC_LOGO,
        link: "https://www.linkedin.com/in/suresh-sonawane-4b83a6256/",
    },
    {
        classLabel: "Senior designer",
        name: "Nishant Saxena",
        role: "Sr. Product Designer",
        company: "HDFC Bank",
        quest: "During my HDFC Bank internship",
        excerpt: "What stood out to me was his ability to bring visual clarity to his designs while keeping usability and user needs in mind.",
        quote: "I had the pleasure of working with Digvijay during his 3-month internship at HDFC, and I was impressed by his strong UI design skills and thoughtful approach to product design.\n\nHe has a great eye for visual design, a good understanding of UI principles, and the ability to think beyond aesthetics to consider the overall product experience. What stood out to me was his ability to bring visual clarity to his designs while keeping usability and user needs in mind.\n\nHe is a curious, capable designer with a lot of potential, and I’m confident he will continue to grow and make meaningful contributions to any team he joins. I’d happily recommend him to teams looking for a designer with strong visual skills and a solid foundation in product thinking.",
        character: { src: "/media/images/kbh7UbasEERiiIGJaJqF64gfHIk.webp" },
        logo: HDFC_LOGO,
        link: "https://www.linkedin.com/in/nishant-saxena-0b98ab186/",
    },
    {
        classLabel: "Senior designer",
        name: "Nandini Biswas",
        role: "Sr. Product Designer",
        company: "HDFC Bank",
        quest: "On HDFC CASA Statement Design and MyCards",
        excerpt: "He was always prompt, proactive, and brought fresh perspectives to the table.",
        quote: "I had the opportunity to work with Digvijay on two projects, HDFC CASA Statement Design and MyCards, and what stood out to me was his enthusiasm, creativity, and ability to turn ideas into action quickly. He was always prompt, proactive, and brought fresh perspectives to the table. His knowledge of AI and design tools, combined with his curiosity and willingness to experiment, made collaborating with him a great experience. I’m confident he’ll be a valuable addition to any team, bringing fresh ideas, energy, and a genuine passion for design.",
        character: { src: "/media/images/K1ecufpZhCY9ftdRBIB1KhsjxM.webp" },
        logo: HDFC_LOGO,
        link: "https://www.linkedin.com/in/nandini-biswas/",
    },
]

addPropertyControls(TeammateSelect, {
    kicker: { type: ControlType.String, title: "Kicker", defaultValue: "Player select" },
    title: { type: ControlType.String, title: "Title", defaultValue: "The people I’ve worked with" },
    subtitle: {
        type: ControlType.String,
        title: "Subtitle",
        displayTextArea: true,
        defaultValue: "What working with me was like, in their own words.",
    },
    teammates: {
        type: ControlType.Array,
        title: "People",
        maxCount: 4,
        control: {
            type: ControlType.Object,
            controls: {
                character: { type: ControlType.ResponsiveImage, title: "Character" },
                video: { type: ControlType.String, title: "Video URL", placeholder: "Optional .webm / .mp4" },
                classLabel: { type: ControlType.String, title: "Label", defaultValue: "Teammate" },
                name: { type: ControlType.String, title: "Name", defaultValue: "Their name" },
                role: { type: ControlType.String, title: "Role", defaultValue: "Their role" },
                company: { type: ControlType.String, title: "Company", defaultValue: "Company" },
                excerpt: { type: ControlType.String, title: "Short excerpt", displayTextArea: true, defaultValue: "" },
                quote: { type: ControlType.String, title: "Full quote", displayTextArea: true, defaultValue: "Their words here." },
                logo: { type: ControlType.String, title: "Company logo URL" },
                link: { type: ControlType.Link, title: "LinkedIn" },
            },
        },
        defaultValue: DEFAULT_TEAMMATES,
    },
    autoplay: { type: ControlType.Boolean, title: "Autoplay", defaultValue: true },
    seconds: { type: ControlType.Number, title: "Pause after line", defaultValue: 5, min: 3, max: 20, step: 1, unit: "s", hidden: (p: any) => !p.autoplay },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "#FED228" },
    highlight: { type: ControlType.Color, title: "Highlight", defaultValue: "#D4BCEF" },
    ink: { type: ControlType.Color, title: "Ink", defaultValue: "#25232C" },
    paper: { type: ControlType.Color, title: "Paper", defaultValue: "#FFFFFF" },
})
