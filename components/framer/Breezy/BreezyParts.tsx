"use client"
import * as React from "react"
import { useInView } from "motion/react"
import { RenderTarget } from "@/lib/framer-compat"

/**
 * BreezyParts: the larger interactive blocks of the Breezy case study
 * (problem, games in pediatric care, what children already use, game
 * mechanics, character sprites, information architecture and the animated
 * behaviours card). Imported by BreezyStudy.tsx, which renders <PartsStyle />
 * once. Same fonts and colour tokens as BreezyStudy.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */

const DISPLAY = "'Bricolage Grotesque', ui-sans-serif, sans-serif"
const BODY = "'Schibsted Grotesk', ui-sans-serif, sans-serif"
const LABEL = "'Baloo 2', ui-sans-serif, sans-serif"

const INK = "rgb(23, 24, 28)"
const INK_2 = "rgb(43, 44, 49)"
const INK_3 = "rgb(67, 68, 75)"
const INK_4 = "rgb(77, 78, 86)"
const BLUE = "rgb(13, 118, 112)" // deep teal accent; the old royal blue is retired
const PURPLE = "rgb(106, 79, 196)"
const GREEN = "rgb(59, 143, 85)"
const SKYBLUE = "rgb(31, 143, 224)"
const AMBER = "rgb(194, 98, 26)"
const RED = "rgb(209, 84, 76)"
const TINT_GREEN = "rgb(234, 246, 238)"
const TINT_AMBER = "rgb(253, 243, 230)"
const TINT_PURPLE = "rgb(241, 237, 251)"
const TINT_BLUE = "rgb(232, 243, 252)"
const TINT_RED = "rgb(253, 238, 237)"
const LINE = "rgb(226, 232, 242)"

const fu = (f: string) => `/media/images/${f}`
const VIDEOS = [
    "https://res.cloudinary.com/dv5hapwlg/video/upload/q_auto,w_1280/v1790406254/demo1_cvv7s3.mp4",
    "https://res.cloudinary.com/dv5hapwlg/video/upload/q_auto,w_1280/v1790406272/demo2_utql1a.mp4",
    "https://res.cloudinary.com/dv5hapwlg/video/upload/q_auto,w_1280/v1790406224/demo3_tscica.mp4",
    "https://res.cloudinary.com/dv5hapwlg/video/upload/q_auto,w_1280/v1790406221/demo4_unmt4w.mp4",
]
const VIDEO = (n: number) => VIDEOS[n - 1]

const A = {
    behaviours: fu("7lJ9IsB7rIVCUWRR3yKxYQQs4DE.webp"),
    lungs: fu("GfWNiXtm3XKSO6OflGnwDC3iZpI.webp"),
    kids: fu("GGLauAhINZIpwqWdjNW0Q1ADE0.webp"),
    doctor: fu("o1MjJsley3mvhMCdzDJ8z5XdVYw.webp"),
    confused: fu("YME4bdTqfX5NV5o4Qgo4fiQ2kw.webp"),
    lorio: fu("7QTx7yykNV6VIYTpy5MEe949CU.webp"),
    playphysio: fu("p6krJfIS7W6Cz9sOvVAavZ0M1s.webp"),
    omniflow: fu("okTqVmaYSwIlmPaAJvv3HGzuzg.webp"),
    spirometer: fu("pgHkn3M0ucrEd5YnkVNfDnRUdDU.webp"),
    aerobika: fu("xoPcZR2uXgtGOS3nwlXCsfXRkhQ.webp"),
    airphysio: fu("ovenSJGMjUN84YKeNjRnPXCRGbg.webp"),
    pubmed: fu("nAkKkGog40wP1xRTmGGgR8GrHXk.webp"),
    scholar: fu("WSCfjRNpb8om3U4sMuLVchgnbw.webp"),
    acm: fu("r0Wqj2gYIelJ9oUT8tGrSiuBYS0.webp"),
    sciencedirect: fu("cKRirwObiMKT1QICXpaIG4kNRuc.webp"),
    cochrane: fu("OtYzNxMUcSKxrPLIP79Vh7jPcng.webp"),
    oppKid: fu("W9S0nTKJl7nlBzIhKjLP7ajYBA.webp"),
    mech: [
        fu("QdndT6NQMyXq5jNOfZ5DZqyFnYU.webp"),
        fu("MJyCLaiqXqMXU46tdQUmGaNuOQ.webp"),
        fu("Gga79nWwDskr95kaRYnXFxXatY.webp"),
        fu("G4vuc74SMI7H1dg7jDLRXHt7ehM.webp"),
    ],
    poster: [
        fu("cLl1304QoH175OefDTPCbUxMeM.webp"),
        fu("3RxlqikfFVu98YwD9KpXQJ7ludQ.webp"),
        fu("5ywShz5g3C3eXFJsiOrynQUeLpA.webp"),
        fu("GZoKZ4QhNqdUIIK5gaZBtk.webp"),
    ],
    sketch: [
        fu("yGoXGRIKDNksGK9g9W7ChkDdLDw.svg"),
        fu("FXgLzu11AIZXo8LDluY3y7o1x8.svg"),
        fu("lj2FqaXA2zIJXNNYIgLWgUBQA.svg"),
        fu("RddvOScuh7j591sKGEN0r7iPiSs.svg"),
    ],
}

// e1..e5 (expressions) then p1..p5 (poses)
const SPRITE_IDS: Record<string, string[]> = {
    frog: ["9w1bClOzS7ajJTLsmKG2wxV8wY", "NeoWFZIwB4TnnBdExfau76RH4", "TWdtQz7z1ely2po3NZGjy84Tg", "9nyl3GFWxVYRe92WtpS07p5erlM", "KtEyhztdTxyAr4KsGDClv0MxOE", "AZKqku54l0VJfuq3mwBqk97JBEk", "RqVbO03JRDJaarbtmcNqYzRQLzA", "fBHbR4CJuNVmyc1VpMVqpi5TX0", "FBgMughN99Kz8MGKrkiLKkyHk", "eUuf7eMneJP076Kb5hozIIq95f4"],
    owl: ["NRIVMzIEdg9BrLmHE3cRAxTK2w", "yYWhto6w9MrCQgt4GEXc6alBk", "Doq5cRa8UQm1yYtJPbE97IfIfI", "hEDHAl523rlnnhXbrGbzIPusDY", "80wcPRDzwHz18PvTJeolbXZ7DFA", "TyELzNbVeNNVnwnNr2rKsIGvPg", "5sy3wgT3qpG4BWBo1QXFrmcZaWw", "LfojFBcIFuQF8UgoxJ156EeBmpc", "5B8VnzxhnHODZNe5EfLQwJSMy8", "ysx1hHkThn5lFCR2AI4DYQ3rvk"],
    bird: ["Fi9VPsDXupIaH4SWAqjgnInUSzw", "AUAtwd7nxoDUkx1mJ3aE23F3Pk", "u9JNM17vzBmmWD59jKuYqEj6gGE", "Sy40zU7BXRB3EsAy7Pe8Vk34", "yrHAC4EbiiDEuX7YqthD0Jhf2I", "6ypwFB9lzWyEqoCEyhrFIdmTs", "4qsZSFbFmXUvX9HYmkFrhDCTWOI", "uPg1VFfY3CEw8VU20AC7x4wlg0", "zfps1XIVLqoRWcQF4pZ9P2P9aTA", "978YHVvPLyvp4Su6tR1Ahzde8"],
    butterfly: ["n40moLoURy38VSkrKLEfwqTOYdI", "6A9uvuWkMziadbjXsc84Web0c", "jyCWm5xT3ZwXp1EaHUcezK7LubQ", "w98rAs4iK8txcNy7S9YAP7D6Xo", "kqgeQikxKznpkNPY83vf4h3ETw", "CpKTpU3WsXn6kEkn4Vvff0O8", "sUeBlRq9VSsccjDqmeoMWPGhhWY", "Cki6VxEwKsQFzpM6TT1KgLgHCc", "LgMOg6N1X6V6MZ7c9T291Jw4TQ", "54NY1g4HvdjaGIwv6m4lyuPmk"],
}
const sprite = (k: string, i: number) => fu(SPRITE_IDS[k][i] + ".webp")

// shared bits

function useStill() {
    const t = RenderTarget.current()
    return t === RenderTarget.canvas || t === RenderTarget.thumbnail
}

function Live({
    children,
    className,
    style,
    amount = 0.25,
}: {
    children: React.ReactNode
    className?: string
    style?: React.CSSProperties
    amount?: number
}) {
    // .bz-on while on screen; looping animations only run under it.
    const ref = React.useRef<HTMLDivElement>(null)
    const still = useStill()
    const inView = useInView(ref, { amount })
    return (
        <div
            ref={ref}
            className={[className, !still && inView ? "bz-on" : ""].filter(Boolean).join(" ")}
            style={style}
        >
            {children}
        </div>
    )
}

function Icon({ d, size = 22, sw = 1.8 }: { d: string; size?: number; sw?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d={d} />
        </svg>
    )
}

// "**word**" -> highlighted span
function Rich({ text, color = BLUE, weight = 600 }: { text: string; color?: string; weight?: number }) {
    return (
        <>
            {text.split(/(\*\*[^*]+\*\*)/g).map((t, i) =>
                t.startsWith("**") ? (
                    <span key={i} style={{ color, fontWeight: weight }}>
                        {t.slice(2, -2)}
                    </span>
                ) : (
                    <React.Fragment key={i}>{t}</React.Fragment>
                )
            )}
        </>
    )
}

const txt = (size: number, weight = 400, color = INK_2): React.CSSProperties => ({
    margin: 0,
    fontFamily: BODY,
    fontSize: size,
    fontWeight: weight,
    lineHeight: 1.5,
    color,
})

// ─────────────────────────────────────────────────────────────
// Behaviours: the illustration with its four static blocks replaced by
// live ones. Boxes are measured from the 1881 × 836 artwork.

const BEH_BOXES = [
    { k: "strength", x: 84, y: 665, w: 358, h: 121, bg: "rgb(236, 248, 230)" },
    { k: "duration", x: 509, y: 666, w: 367, h: 120, bg: "rgb(255, 243, 218)" },
    { k: "steadiness", x: 948, y: 666, w: 398, h: 121, bg: "rgb(233, 227, 247)" },
    { k: "pattern", x: 1420, y: 666, w: 369, h: 120, bg: "rgb(216, 239, 254)" },
]

function BehViz({ k }: { k: string }) {
    if (k === "strength") {
        const hs = [16, 24, 34, 46, 60, 76]
        return (
            <svg viewBox="0 0 360 120" className="bzp-fill" aria-hidden="true">
                {hs.map((h, i) => (
                    <rect
                        key={i}
                        className="bzp-bar"
                        x={30 + i * 48}
                        y={98 - h}
                        width={28}
                        height={h}
                        rx={6}
                        fill={["#8CCB6E", "#79C15F", "#63B24B", "#4AA23A", "#17892E", "#0D7F28"][i]}
                        style={{ animationDelay: `${i * 0.12}s` }}
                    />
                ))}
                <path className="bzp-spark" d="M318 16 l6 -10 M326 26 l12 -6" stroke="#0D7F28" strokeWidth={5} strokeLinecap="round" />
            </svg>
        )
    }
    if (k === "duration") {
        return (
            <svg viewBox="0 0 370 120" className="bzp-fill" aria-hidden="true">
                <circle cx={52} cy={60} r={34} fill="#fff" stroke="#F28A10" strokeWidth={9} />
                <g className="bzp-hand" style={{ transformOrigin: "52px 60px" }}>
                    <path d="M52 60 V38" stroke="#6B3A0B" strokeWidth={5} strokeLinecap="round" />
                </g>
                <path d="M52 60 L64 68" stroke="#6B3A0B" strokeWidth={5} strokeLinecap="round" />
                <rect x={100} y={48} width={242} height={24} rx={12} fill="#FFD27A" />
                <rect className="bzp-dur" x={100} y={48} width={242} height={24} rx={12} fill="#F28A10" />
            </svg>
        )
    }
    if (k === "steadiness") {
        return (
            <svg viewBox="0 0 400 120" className="bzp-fill" aria-hidden="true">
                <defs>
                    <clipPath id="bzp-steady-clip">
                        <rect x={10} y={0} width={380} height={120} />
                    </clipPath>
                </defs>
                <path d="M16 24 H384 M16 98 H384" stroke="#6E3BC7" strokeWidth={2.5} strokeDasharray="12 9" opacity={0.7} />
                <g clipPath="url(#bzp-steady-clip)">
                    <path
                        className="bzp-steady"
                        d="M-100 62 q25 -30 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0"
                        fill="none"
                        stroke="#5B22B8"
                        strokeWidth={9}
                        strokeLinecap="round"
                    />
                </g>
            </svg>
        )
    }
    const dots = [
        [44, 12],
        [104, 20],
        [180, 32],
        [256, 20],
        [318, 12],
    ]
    return (
        <svg viewBox="0 0 370 120" className="bzp-fill" aria-hidden="true">
            {dots.map(([cx, r], i) => (
                <circle
                    key={i}
                    className="bzp-dot"
                    cx={cx}
                    cy={60}
                    r={r}
                    fill="#0A7BE0"
                    style={{ animationDelay: `${i * 0.28}s` }}
                />
            ))}
        </svg>
    )
}

export function BehaviourArt() {
    return (
        <Live className="bzp-beh" amount={0.3}>
            <img loading="lazy" decoding="async"
                src={A.behaviours}
                alt="Strength, Duration, Steadiness and Pattern: how strongly the child blows, how long the breath is maintained, how consistently the airflow is controlled, and how the child sequences their breaths."
                style={{ display: "block", width: "100%", height: "auto" }}
            />
            {BEH_BOXES.map((b) => (
                <div
                    key={b.k}
                    className="bzp-beh-box"
                    style={{
                        // 3px bleed so no edge of the static block shows
                        left: `${((b.x - 3) / 1881) * 100}%`,
                        top: `${((b.y - 3) / 836) * 100}%`,
                        width: `${((b.w + 6) / 1881) * 100}%`,
                        height: `${((b.h + 6) / 836) * 100}%`,
                        background: b.bg,
                    }}
                >
                    <BehViz k={b.k} />
                </div>
            ))}
        </Live>
    )
}

// ─────────────────────────────────────────────────────────────
// The problem

const STICKIES = [
    ["Was that a good breath?", TINT_AMBER, "-2deg"],
    ["Why should I repeat this?", TINT_BLUE, "2deg"],
    ["How much is enough?", TINT_PURPLE, "-1.5deg"],
    ["Am I improving?", TINT_GREEN, "2.5deg"],
    ["What should I do differently?", TINT_BLUE, "-2deg"],
]
const DOCTOR_LINES = ["“Take a deep breath.”", "“Hold it.”", "“Breathe out slowly.”", "“Repeat it a few more times.”"]

function Person({ i }: { i: number }) {
    return (
        <svg viewBox="0 0 24 34" className="bzp-person" style={{ animationDelay: `${i * 0.06}s` }} aria-hidden="true">
            <circle cx={12} cy={7} r={6} fill={BLUE} />
            <path d="M2 34 V24 a10 10 0 0 1 20 0 V34 Z" fill={BLUE} />
        </svg>
    )
}

export function ProblemBlock() {
    return (
        <div className="bzp-stack">
            <Live className="bzp-panel" style={{ background: TINT_BLUE }}>
                <h3 className="bzp-h3">
                    <span style={{ color: BLUE }}>Breathing problems</span> affect
                    <br />
                    many children in India
                </h3>
                <p style={{ ...txt(17), maxWidth: 820 }}>
                    Breathing is something we do without thinking about it. But when breathing
                    becomes part of an exercise, children are often required to consciously control
                    something that is otherwise automatic.
                </p>
                <div className="bzp-2">
                    <div className="bzp-white">
                        <div className="bzp-stat">
                            <img loading="lazy" decoding="async" src={A.lungs} alt="" style={{ width: 86 }} />
                            <div>
                                <div className="bzp-big">7.9%</div>
                                <p style={txt(14.5)}>
                                    estimated prevalence of asthma among children in India
                                </p>
                            </div>
                        </div>
                        <div className="bzp-waffle" aria-label="7.9 of every 100 children">
                            {Array.from({ length: 100 }).map((_, i) => (
                                <span
                                    key={i}
                                    className={i < 8 ? "bzp-sq bzp-sq-on" : "bzp-sq"}
                                    style={{
                                        animationDelay: `${i * 0.09}s`,
                                        opacity: i < 8 ? 0.55 + i * 0.06 : undefined,
                                    }}
                                />
                            ))}
                        </div>
                        <p style={txt(13, 400, INK_3)}>Each square is 1% of children</p>
                    </div>
                    <div className="bzp-white">
                        <div className="bzp-stat">
                            <img loading="lazy" decoding="async" src={A.kids} alt="" style={{ width: 132 }} />
                            <div>
                                <div className="bzp-big">1.6L+</div>
                                <p style={txt(14.5)}>children included across 33 studies</p>
                            </div>
                        </div>
                        <div className="bzp-people">
                            {Array.from({ length: 16 }).map((_, i) => (
                                <Person key={i} i={i} />
                            ))}
                        </div>
                        <p style={txt(13, 400, INK_3)}>Each figure is 10,000 children</p>
                    </div>
                </div>
                <p style={txt(13, 400, INK_3)}>
                    [Prevalence of asthma among children in India: A systematic review and
                    meta-analysis] — <b style={{ color: INK }}>PubMed Central</b>
                </p>
            </Live>

            <Live className="bzp-pair">
                <div className="bzp-panel bzp-doc" style={{ background: TINT_BLUE }}>
                    <div className="bzp-cardtitle">A doctor explaining a child how to operate it</div>
                    <div className="bzp-doc-body">
                        <img loading="lazy" decoding="async" src={A.doctor} alt="A doctor explaining to a child" className="bzp-doc-img" />
                        <div className="bzp-quotes">
                            {DOCTOR_LINES.map((q, i) => (
                                <span
                                    key={q}
                                    className="bzp-quote"
                                    style={{ animationDelay: `${i * 0.9}s` }}
                                >
                                    {q}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                <span className="bzp-pair-arrow" aria-hidden="true">
                    →
                </span>
                <div className="bzp-panel bzp-doc" style={{ background: TINT_BLUE }}>
                    <div className="bzp-cardtitle">For a child, instructions are abstract</div>
                    <div className="bzp-doc-body">
                        <div className="bzp-notes">
                            {STICKIES.map(([t, bg, rot], i) => (
                                <span
                                    key={t}
                                    className="bzp-note"
                                    style={{
                                        background: bg,
                                        transform: `rotate(${rot})`,
                                        marginLeft: i % 2 ? 18 : 0,
                                        animationDelay: `${i * 0.35}s`,
                                    }}
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                        <img loading="lazy" decoding="async" src={A.confused} alt="A confused child" className="bzp-kid-img" />
                        <span className="bzp-q" style={{ right: "36%", top: "8%", animationDelay: "0s" }}>
                            ?
                        </span>
                        <span className="bzp-q bzp-q-big" style={{ right: "24%", top: "2%", animationDelay: ".6s" }}>
                            ?
                        </span>
                        <span className="bzp-q" style={{ right: "13%", top: "12%", animationDelay: "1.2s" }}>
                            ?
                        </span>
                    </div>
                </div>
            </Live>
        </div>
    )
}

// ─────────────────────────────────────────────────────────────
// Looking at games in pediatric healthcare

// One sentence covers the four findings; the sources back it up.
const PEDS_LINE =
    "Game-based interventions have been **explored extensively** in pediatric care, and tangible interfaces show **real potential**. But adding game elements alone does **not guarantee engagement**, and **clinical effectiveness can't be assumed.**"
const SOURCES = [
    ["PubMed", A.pubmed],
    ["Google Scholar", A.scholar],
    ["ACM Digital Library", A.acm],
    ["ScienceDirect", A.sciencedirect],
    ["Cochrane Library", A.cochrane],
]

export function PedsGames() {
    return (
        <Live className="bzp-panel" style={{ background: TINT_BLUE }}>
            <p className="bzp-peds-line">
                <Rich text={PEDS_LINE} />
            </p>
            <div className="bzp-sources">
                <span style={txt(13.5, 400, INK_3)}>Referenced across</span>
                {SOURCES.map(([n, src]) => (
                    <span key={n} className="bzp-logo" title={n}>
                        <img loading="lazy" decoding="async" src={src} alt={n} />
                    </span>
                ))}
            </div>
        </Live>
    )
}

// ─────────────────────────────────────────────────────────────
// What are children already using?

const FOREIGN = [
    ["Happlyz Lorio", "Smart breathing trainer for kids", A.lorio, ["Digital gamification", "Adaptive feedback", "Brand specific device", "Promotes psychological relief", "Highly expensive"]],
    ["Playphysio", "Interactive breathing trainer", A.playphysio, ["Game-based breathing exercises", "Real-time feedback", "Engaging for children", "Supports long-term use", "Expensive"]],
    ["OmniFlow", "Digital respiratory training system", A.omniflow, ["App-based training", "Tracks progress", "Adaptive resistance", "Engaging for children", "High cost and limited availability"]],
] as const
const INDIAN = [
    ["3-Ball Spirometer", "Simple breathing exercise device", A.spirometer, ["No gamification", "Widely available", "Sterile and clinical design", "No psychological relief", "Low cost (₹100–₹500)"]],
    ["Aerobika", "Portable airway clearance device", A.aerobika, ["No gamification", "Widely available in India", "Functional but clinical", "No emotional engagement", "Relatively expensive"]],
    ["Air Physio", "Drug-free respiratory therapy device", A.airphysio, ["No gamification", "Imported product", "Effective but boring for children", "Limited accessibility", "Expensive"]],
] as const

function Product({ p, c, tint, i }: { p: (typeof FOREIGN)[number] | (typeof INDIAN)[number]; c: string; tint: string; i: number }) {
    const [name, tag, img, feats] = p
    return (
        <div className="bzp-prod">
            <div className="bzp-prod-img" style={{ background: tint }}>
                <img loading="lazy" decoding="async" src={img} alt={name} style={{ animationDelay: `${i * 0.5}s` }} />
            </div>
            <div style={{ padding: "16px 4px 4px" }}>
                <div style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: 20, letterSpacing: "-0.02em", color: INK }}>
                    {name}
                </div>
                <p style={txt(13.5, 400, INK_3)}>{tag}</p>
                <div className="bzp-chips">
                    {feats.map((f) => (
                        <span key={f} className="bzp-chip" style={{ background: tint, color: c }}>
                            {f}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}

export function ChildrenUsing() {
    const [index, setIndex] = React.useState(0)
    const count = FOREIGN.length
    const move = (step: number) => setIndex((current) => (current + step + count) % count)
    return (
        <div className="bzp-stack bzp-market-scan">
            <p style={txt(17)}>
                The products we found ranged from digital breathing games to simple exercise
                devices. We compared the experience each one offers a child, not just its
                breathing function.
            </p>
            <div className="bzp-scan-top">
                <div className="bzp-scan-labels">
                    <span style={{ color: BLUE, background: TINT_BLUE }}>Play-led products</span>
                    <span style={{ color: GREEN, background: TINT_GREEN }}>Functional breathing tools</span>
                </div>
                <div className="bzp-scan-controls">
                    <span aria-live="polite">{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
                    <button type="button" onClick={() => move(-1)} aria-label="Previous product comparison">←</button>
                    <button type="button" onClick={() => move(1)} aria-label="Next product comparison">→</button>
                </div>
            </div>
            <div key={index} className="bzp-2 bzp-scan-pair" aria-live="polite">
                <Product p={FOREIGN[index]} c={BLUE} tint={TINT_BLUE} i={index * 2} />
                <Product p={INDIAN[index]} c={GREEN} tint={TINT_GREEN} i={index * 2 + 1} />
            </div>
            <div className="bzp-scan-dots" aria-label="Product comparisons">
                {FOREIGN.map((item, i) => (
                    <button key={item[0]} type="button" onClick={() => setIndex(i)}
                        aria-label={`Show comparison ${i + 1}`}
                        aria-current={i === index ? "true" : undefined} />
                ))}
            </div>
        </div>
    )
}

// ─────────────────────────────────────────────────────────────
// The opportunity: tension → idea → question, then the two flips

const OPP_QS = [
    ["What if breathing could be something they ", "want", " to do?"],
    ["What if breathing itself could become an ", "interaction", " rather than an instruction?"],
]
const OPP_FLIPS = [
    ["Breathing as something they", "have to do", "want to do"],
    ["Breathing as", "an instruction", "an interaction"],
]

export function Opportunity() {
    return (
        <Live className="bzp-opp">
            <div className="bzp-opp-grid">
                <div className="bzp-opp-tension">
                    <span className="bzp-opp-eyebrow" style={{ color: AMBER }}>
                        <i style={{ background: AMBER }} /> The tension
                    </span>
                    <p className="bzp-opp-big">
                        Fear of breathlessness and medical devices can create{" "}
                        <span style={{ color: AMBER }}>anxiety</span>, making breathing exercises
                        harder for children to complete.
                    </p>
                </div>
                <div className="bzp-opp-mid">
                    <span className="bzp-opp-arrow bzp-opp-in" aria-hidden="true">
                        →
                    </span>
                    <span className="bzp-opp-glow" aria-hidden="true" />
                    <img loading="lazy" decoding="async" src={A.oppKid} alt="A child with an idea" className="bzp-opp-kid" />
                    <span className="bzp-opp-arrow bzp-opp-out" aria-hidden="true">
                        →
                    </span>
                </div>
                <div className="bzp-opp-qs">
                    <span className="bzp-opp-eyebrow" style={{ color: GREEN }}>
                        <i style={{ background: GREEN }} /> The opportunity
                    </span>
                    {OPP_QS.map(([a, b, c], i) => (
                        <div key={b} className="bzp-opp-q" style={{ animationDelay: `${0.3 + i * 0.35}s` }}>
                            {a}
                            <b>{b}</b>
                            {c}
                        </div>
                    ))}
                </div>
            </div>
            <div className="bzp-opp-flips">
                {OPP_FLIPS.map(([pre, from, to], i) => (
                    <div key={to} className="bzp-flip">
                        <span>{pre}</span>
                        <span className="bzp-flip-old" style={{ ["--d" as any]: `${i * 0.6}s` }}>
                            {from}
                        </span>
                        <span className="bzp-flip-arrow" aria-hidden="true">
                            →
                        </span>
                        <span className="bzp-flip-new" style={{ animationDelay: `${i * 0.6}s` }}>
                            {to}
                        </span>
                    </div>
                ))}
            </div>
            <div className="bzp-opp-pill">
                <span className="bzp-opp-spark" aria-hidden="true">
                    ✦
                </span>
                This became the central question behind Breezy.
            </div>
        </Live>
    )
}


// ─────────────────────────────────────────────────────────────
// Market map: who already does what, scored and animated

// 1 yes, 0.5 partial, 0 none, -1 no
const MCRIT = ["Child-focused", "Breath controls game", "Different breath mechanics", "Adapts to user"]
const MARKET: [string, string, number[], string?][] = [
    ["Happlyz Lorio", "Flute", [0.5, 1, 1, 1], "Closest"],
    ["Playphysio", "Therapy attachment", [1, 1, 0.5, 1]],
    ["SpiroPlay", "Spirometer", [1, 1, 0.5, 0]],
    ["Sparky / Lung Games", "Spirometry device", [1, 1, 0.5, 0]],
    ["OmniFlow", "Breathing device", [-1, 1, 1, 1]],
]

function Mark({ v, c, delay }: { v: number; c: string; delay: number }) {
    const full = v > 0 ? v * 100 : 0
    return (
        <svg viewBox="0 0 28 28" className="bzp-mk" aria-hidden="true">
            <circle cx={14} cy={14} r={11} fill="none" stroke="rgb(226, 232, 242)" strokeWidth={3} />
            {full ? (
                <circle
                    className="bzp-mk-arc"
                    cx={14}
                    cy={14}
                    r={11}
                    fill="none"
                    stroke={c}
                    strokeWidth={3}
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={`${full} 100`}
                    transform="rotate(-90 14 14)"
                    style={{ ["--o" as any]: full, animationDelay: `${delay}s` }}
                />
            ) : null}
            {v === 1 ? <path d="M9.5 14.5 l3 3 L18.5 11" stroke={c} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
            {v === 0.5 ? <path d="M14 8 A6 6 0 0 1 14 20 Z" fill={c} /> : null}
            {v === 0 ? <path d="M10.5 14 H17.5" stroke={INK_4} strokeWidth={2.4} strokeLinecap="round" /> : null}
            {v < 0 ? <path d="M10.5 10.5 L17.5 17.5 M17.5 10.5 L10.5 17.5" stroke={RED} strokeWidth={2.6} strokeLinecap="round" /> : null}
        </svg>
    )
}

function MarketRow({ name, ctrl, v, tag, c, r, me }: { name: string; ctrl: string; v: number[]; tag?: string; c: string; r: number; me?: boolean }) {
    const score = v.reduce((a, b) => a + Math.max(0, b), 0)
    return (
        <div className={me ? "bzp-mm-row bzp-mm-me" : "bzp-mm-row"}>
            <div className="bzp-mm-name">
                {me ? (
                    <span className="bzp-mm-av">
                        <img loading="lazy" decoding="async" src={sprite("frog", 1)} alt="" />
                    </span>
                ) : null}
                <span style={{ minWidth: 0 }}>
                    <span className="bzp-mm-title">
                        {name}
                        {tag ? <em>{tag}</em> : null}
                    </span>
                    <span className="bzp-mm-ctrl">{ctrl}</span>
                </span>
            </div>
            {v.map((x, j) => (
                <span key={j} className="bzp-mm-cell" aria-label={`${MCRIT[j]}: ${x === 1 ? "yes" : x === 0.5 ? "partial" : "no"}`}>
                    <Mark v={x} c={c} delay={r * 0.12 + j * 0.08} />
                </span>
            ))}
            <div className="bzp-mm-score">
                <span className="bzp-mm-track">
                    <i style={{ width: `${(score / 4) * 100}%`, background: c, animationDelay: `${r * 0.12 + 0.3}s` }} />
                </span>
                <b style={{ color: c }}>{score}/4</b>
            </div>
        </div>
    )
}

export function MarketMap() {
    return (
        <Live className="bzp-mm" amount={0.2}>
            <div className="bzp-mm-row bzp-mm-head">
                <span>Product · controller</span>
                {MCRIT.map((c) => (
                    <span key={c}>{c}</span>
                ))}
                <span>Coverage</span>
            </div>
            {MARKET.map(([n, ctrl, v, tag], r) => (
                <MarketRow key={n} name={n} ctrl={ctrl} v={v} tag={tag} c={SKYBLUE} r={r} />
            ))}
            <MarketRow name="Breezy" ctrl="Flute (recorder)" v={[1, 1, 1, 1]} c={GREEN} r={MARKET.length} me />
            <div className="bzp-mm-legend">
                <span>
                    <Mark v={1} c={SKYBLUE} delay={0} /> Yes
                </span>
                <span>
                    <Mark v={0.5} c={SKYBLUE} delay={0} /> Partial
                </span>
                <span>
                    <Mark v={0} c={SKYBLUE} delay={0} /> Not really
                </span>
                <span>
                    <Mark v={-1} c={SKYBLUE} delay={0} /> No
                </span>
            </div>
        </Live>
    )
}

// ─────────────────────────────────────────────────────────────
// Research → decision → where you see it, as four illustrated cards

const RFLOW = [
    {
        said: "Breath control is more than force. Pacing and steadiness matter too.",
        did: "Different breathing behaviours need different mechanics.",
        see: "Four games, four behaviours",
        c: SKYBLUE,
        tint: TINT_BLUE,
    },
    {
        said: "Wind-based interaction is immediately understandable.",
        did: "Use an object a child already knows how to blow into.",
        see: "The recorder",
        c: PURPLE,
        tint: TINT_PURPLE,
    },
    {
        said: "Feedback can make an invisible action like breath visible.",
        did: "React to the breath instantly, on screen.",
        see: "Live breath bars + character reactions",
        c: AMBER,
        tint: TINT_AMBER,
    },
    {
        said: "Children disengage when something feels harsh.",
        did: "Support, never punish.",
        see: "A brighter cave; encouraging copy",
        c: GREEN,
        tint: TINT_GREEN,
    },
]

export function ResearchFlow({ accent = BLUE }: { accent?: string }) {
    // One calm table: each finding reads left to right into a decision and
    // the place it shows up. No imagery; the rest of the page carries that.
    return (
        <Live className="bzp-rf" amount={0.2}>
            <div className="bzp-rf-row bzp-rf-head" aria-hidden="true">
                <span />
                <span>What the research said</span>
                <span />
                <span style={{ color: accent }}>So we decided</span>
                <span />
                <span>Where you see it</span>
            </div>
            {RFLOW.map((r, i) => (
                <div key={r.see} className="bzp-rf-row" style={{ ["--c" as any]: r.c, ["--d" as any]: `${i * 0.35}s` }}>
                    <span className="bzp-rf-no" style={{ background: r.tint, color: r.c }}>
                        {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="bzp-rf-cell">
                        <span className="bzp-rf-lab">What the research said</span>
                        <p style={txt(15.5, 400, INK_3)}>{r.said}</p>
                    </div>
                    <span className="bzp-rf-arrow" aria-hidden="true">
                        →
                    </span>
                    <div className="bzp-rf-cell">
                        <span className="bzp-rf-lab" style={{ color: accent }}>
                            So we decided
                        </span>
                        <p style={txt(17, 700, INK)}>{r.did}</p>
                    </div>
                    <span className="bzp-rf-arrow" aria-hidden="true">
                        →
                    </span>
                    <div className="bzp-rf-cell">
                        <span className="bzp-rf-lab">Where you see it</span>
                        <span className="bzp-rf-tag" style={{ background: r.tint, color: r.c }}>
                            <i style={{ background: r.c }} />
                            {r.see}
                        </span>
                    </div>
                </div>
            ))}
        </Live>
    )
}

// ─────────────────────────────────────────────────────────────
// Game mechanics

const CHECKS = [
    ["Can a child do it independently?", "M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M8 22v-6H6v-4a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4h-2v6"],
    ["Can it work with a recorder?", "M10 2h4v4h-4z M11 6v16h2V6 M12 10h.01 M12 14h.01 M12 18h.01"],
    ["What should the sensor measure?", "M3 12h4l3-7 4 14 3-7h4"],
]

const MECHS = [
    {
        name: "Short, Sharp Puffs",
        sub: "(Peak Expiratory Flow)",
        game: "Lily Pad Hop",
        changed: "A firefly at night became a frog in a sunny pond.",
        c: GREEN,
        tint: TINT_GREEN,
        changes: [["🌟", "Hero", "Chamki the firefly", "A frog"], ["🌗", "World", "A pond at night", "A sunny forest pond"], ["📊", "Feedback", "A waveform in the corner", "Time and breath bars, plus a sparks jar"]],
        tagline: "Little puffs, one after another",
        wave: "M0 52 H38 L50 12 L62 52 H108 L120 12 L132 52 H178 L190 12 L202 52 H248 L260 12 L272 52 H300",
        benefits: [["💪", "Stronger diaphragm"], ["🫁", "Clears mucus blockages"]],
    },
    {
        name: "Sustained Exhalation",
        sub: "(Forced Vital Capacity)",
        game: "Cave Flight",
        changed: "A firefly in a dark tunnel became an owl in a glowing cave.",
        c: PURPLE,
        tint: TINT_PURPLE,
        changes: [["🌟", "Hero", "Chamki the firefly", "An owl"], ["🌗", "World", "A dark, empty tunnel", "A cave lit by glowing mushrooms"], ["📊", "Feedback", "A waveform inside a band", "A steady bar and a breath gauge"]],
        tagline: "One long, steady breath",
        wave: "M0 52 C14 52 18 32 34 32 C50 32 56 29 72 30 C88 31 96 34 112 33 C128 32 136 29 152 30 C168 31 176 34 192 33 C208 32 216 29 232 30 C248 31 254 32 264 32 C278 32 284 52 300 52",
        band: true,
        benefits: [["🫁", "Keeps airways open longer"], ["↔️", "Increases lung volume"]],
    },
    {
        name: "Rhythmic Breathing",
        sub: "(Paced Respiration)",
        game: "Bird Echo",
        changed: "Two fireflies on dark hills became a songbird on a stage.",
        c: SKYBLUE,
        tint: TINT_BLUE,
        changes: [["🌟", "Hero", "Two fireflies calling back and forth", "A songbird"], ["🌗", "World", "Hills at night", "A stage under a spotlight"], ["📊", "Feedback", "Dots to copy", "Turn-by-turn beats with a “Your go” cue"]],
        tagline: "Echo back the bird’s song",
        wave: "M0 52 H14 V18 H44 V52 H64 V18 H94 V52 H150",
        echo: "M150 52 H164 V18 H194 V52 H214 V18 H244 V52 H300",
        benefits: [["❤️", "Stabilizes heart rate"], ["🧘", "Reduces anxiety"]],
    },
    {
        name: "Progressive Breaths",
        sub: "(Lung Endurance)",
        game: "Garden Grow",
        changed: "Flowers under the moon became a butterfly in a sunny garden.",
        c: AMBER,
        tint: TINT_AMBER,
        changes: [["🌟", "Hero", "No character, only flowers", "A butterfly"], ["🌗", "World", "Flowers under the moon", "A sunny garden"], ["📊", "Feedback", "A breathing wave", "Stage progress with a coaching line"]],
        tagline: "Longer breaths make it grow",
        wave: "M0 52 C8 52 10 40 20 40 C30 40 32 52 40 52 C52 52 56 30 70 30 C84 30 88 52 100 52 C116 52 122 20 142 20 C162 20 168 52 184 52 C204 52 212 10 240 10 C268 10 276 52 300 52",
        benefits: [["📈", "Improves respiratory stamina"], ["🛡️", "Builds long-term lung health"]],
    },
]

type Mode = "final" | "compare" | "sketch"

function MechMedia({ i, m }: { i: number; m: (typeof MECHS)[number] }) {
    const [mode, setMode] = React.useState<Mode>("final")
    const [split, setSplit] = React.useState(50)
    const frame = React.useRef<HTMLDivElement>(null)
    const vid = React.useRef<HTMLVideoElement>(null)
    const still = useStill()
    const inView = useInView(frame, { amount: 0.35 })
    React.useEffect(() => {
        // Only stream the demo while it is on screen.
        const v = vid.current
        if (!v || still) return
        if (inView && mode !== "sketch") {
            if (!v.src) v.src = VIDEO(i + 1)
            v.muted = true
            v.play().catch(() => {})
        } else v.pause()
    }, [inView, mode, still, i])
    const drag = (e: React.PointerEvent) => {
        const r = frame.current?.getBoundingClientRect()
        if (!r) return
        setSplit(Math.max(4, Math.min(96, ((e.clientX - r.left) / r.width) * 100)))
    }
    const full = () => {
        const f = frame.current as any
        if (!f) return
        if (document.fullscreenElement) document.exitFullscreen()
        else (f.requestFullscreen || f.webkitRequestFullscreen)?.call(f)
    }
    return (
        <>
            <div
                ref={frame}
                className="bzp-media"
                onPointerMove={(e) => mode === "compare" && e.buttons === 1 && drag(e)}
                onPointerDown={(e) => mode === "compare" && drag(e)}
            >
                <img loading="lazy" decoding="async" src={A.sketch[i]} alt={`First sketch: ${m.game}`} className="bzp-layer" />
                <div
                    className="bzp-layer"
                    style={{
                        clipPath: mode === "compare" ? `inset(0 0 0 ${split}%)` : mode === "sketch" ? "inset(0 0 0 100%)" : "none",
                    }}
                >
                    <video
                        ref={vid}
                        poster={A.poster[i]}
                        muted
                        loop
                        playsInline
                        preload="none"
                        aria-label={`${m.game}, final game`}
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                </div>
                {mode === "compare" ? (
                    <div className="bzp-split" style={{ left: `${split}%` }}>
                        <span>⟷</span>
                    </div>
                ) : null}
                {mode === "compare" ? (
                    <>
                        <span className="bzp-side" style={{ left: 12 }}>First sketch</span>
                        <span className="bzp-side" style={{ right: 12, left: "auto" }}>Final game</span>
                    </>
                ) : null}
            </div>
            <div className="bzp-controls">
                <div className="bzp-seg" role="tablist" aria-label="View">
                    {(
                        [
                            ["final", "Final game"],
                            ["sketch", "First sketch"],
                            ["compare", "Compare"],
                        ] as const
                    ).map(([k, l]) => (
                        <button
                            key={k}
                            role="tab"
                            aria-selected={mode === k}
                            onClick={() => setMode(k)}
                            style={mode === k ? { color: m.c, boxShadow: `inset 0 -2px 0 ${m.c}` } : undefined}
                        >
                            {l}
                        </button>
                    ))}
                </div>
                <button className="bzp-full" onClick={full} aria-label="Full screen" title="Full screen">
                    ⤢
                </button>
            </div>
        </>
    )
}

function SensorWave({ m, i }: { m: (typeof MECHS)[number]; i: number }) {
    // What the sensor reads for this breath, drawn in the game's own colour.
    return (
        <div className="bzp-sensor">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                <span style={txt(13, 600, INK)}>Breath pattern</span>
                <span style={txt(12, 500, INK_4)}>
                    {m.band ? "stay inside the band" : m.echo ? "bird, then your turn" : "what the sensor reads"}
                </span>
            </div>
            <svg viewBox="0 0 300 64" style={{ width: "100%", height: "auto", marginTop: 8, overflow: "visible" }} aria-hidden="true">
                <path d="M0 52 H300" stroke={LINE} />
                {m.band ? (
                    <>
                        <rect x={0} y={22} width={300} height={20} fill={m.tint} />
                        <path d="M0 22 H300 M0 42 H300" stroke={m.c} strokeOpacity={0.45} strokeDasharray="5 5" strokeWidth={1.2} />
                    </>
                ) : null}
                <path className="bzp-trace" d={m.wave} pathLength={100} fill="none" stroke={m.c} strokeWidth={2.6} strokeLinejoin="round" style={{ animationDelay: `${i * 0.3}s` }} />
                {m.echo ? (
                    <path className="bzp-trace" d={m.echo} pathLength={100} fill="none" stroke={m.c} strokeOpacity={0.55} strokeWidth={2.6} strokeDasharray="4 4" style={{ animationDelay: `${i * 0.3 + 1.4}s` }} />
                ) : null}
                <circle className="bzp-reader" r={4.5} fill={m.c} style={{ offsetPath: `path('${m.wave}')`, animationDelay: `${i * 0.3}s` }} />
            </svg>
        </div>
    )
}

export function MechanicsBlock() {
    const [t, setT] = React.useState(0)
    const m = MECHS[t]
    const onKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        // Arrow keys move between tabs, as in any tab list.
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
        if (!d) return
        e.preventDefault()
        const n = (t + d + MECHS.length) % MECHS.length
        setT(n)
        const el = document.getElementById(`bzp-mt-${n}`)
        if (el) el.focus()
    }
    const go = (d: number) => setT((t + d + MECHS.length) % MECHS.length)
    const bar = React.useRef<HTMLDivElement>(null)
    React.useEffect(() => {
        // Keep the active tab visible when the tab strip scrolls (phones).
        const b = bar.current
        const el = b?.querySelector<HTMLElement>(".bzp-mtab-on")
        if (b && el) b.scrollTo({ left: el.offsetLeft - (b.clientWidth - el.offsetWidth) / 2, behavior: "smooth" })
    }, [t])
    return (
        <div className="bzp-stack">
            <p style={txt(17)}>
                I looked at different breathing exercises used in lung therapy and checked three
                things:
            </p>
            <Live className="bzp-checks">
                {CHECKS.map(([q, d], i) => (
                    <div key={q} className="bzp-check">
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span className="bzp-itile" style={{ background: TINT_GREEN, color: GREEN }}>
                                <Icon d={d} size={20} />
                            </span>
                            <span style={txt(14, 500, INK_4)}>{String(i + 1).padStart(2, "0")}</span>
                        </div>
                        <p style={{ ...txt(16, 500, INK), marginTop: 14 }}>{q}</p>
                    </div>
                ))}
                <div className="bzp-check bzp-four">
                    <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 44, lineHeight: 1, color: "#fff", display: "flex", alignItems: "flex-end", gap: 6 }}>
                        4
                        <span className="bzp-fourdots">
                            {[0, 1, 2, 3].map((d) => (
                                <i key={d} style={{ animationDelay: `${d * 0.2}s` }} />
                            ))}
                        </span>
                    </div>
                    <p style={{ ...txt(15, 500, "#fff"), marginTop: 12 }}>
                        Four exercises stood out. Each trains a different type of breathing.
                    </p>
                </div>
            </Live>

            <div className="bzp-mcard" style={{ background: m.tint }}>
                <div className="bzp-mbar">
                    <div ref={bar} className="bzp-mtabs" role="tablist" aria-label="The four games">
                        {MECHS.map((x, i) => (
                            <button
                                key={x.name}
                                id={`bzp-mt-${i}`}
                                role="tab"
                                aria-selected={t === i}
                                aria-controls="bzp-mpanel"
                                tabIndex={t === i ? 0 : -1}
                                className={t === i ? "bzp-mtab bzp-mtab-on" : "bzp-mtab"}
                                style={t === i ? { borderColor: x.c } : undefined}
                                onClick={() => setT(i)}
                                onKeyDown={onKey}
                            >
                                <img loading="lazy" decoding="async" src={A.mech[i]} alt="" className="bzp-mtab-img" />
                                <span style={{ ...txt(14.5, 700, t === i ? INK : INK_3), lineHeight: 1.2 }}>{x.game}</span>
                            </button>
                        ))}
                    </div>
                    <div className="bzp-mnav">
                        <button aria-label="Previous game" onClick={() => go(-1)}>
                            ←
                        </button>
                        <span style={txt(14, 600, INK_3)} aria-live="polite">
                            {t + 1} / {MECHS.length}
                        </span>
                        <button aria-label="Next game" onClick={() => go(1)}>
                            →
                        </button>
                    </div>
                </div>
                <Live key={t} className="bzp-mbody" amount={0.15}>
                    <div id="bzp-mpanel" role="tabpanel" aria-labelledby={`bzp-mt-${t}`} className="bzp-mleft">
                        <MechMedia i={t} m={m} />
                    </div>
                    <div className="bzp-mright">
                        <div>
                            <div style={txt(13.5, 600, m.c)}>{m.sub.replace(/[()]/g, "")}</div>
                            <div className="bzp-mech-title">{m.name}</div>
                            <p style={{ ...txt(16, 400, INK_2), marginTop: 4 }}>{m.tagline}.</p>
                        </div>
                        <SensorWave m={m} i={t} />
                        <div className="bzp-detail-group">
                            <span className="bzp-detail-label">Helps with</span>
                            <div className="bzp-help-list">
                                {m.benefits.map(([emoji, label]) => (
                                    <span key={label} className="bzp-help-pill">
                                        <span aria-hidden="true">{emoji}</span>
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* Full width under both columns: how the first sketch became the game. */}
                    <div className="bzp-evo">
                        <div className="bzp-evo-head">
                            <span className="bzp-detail-label">From first sketch to final game</span>
                            <p className="bzp-change-summary">{m.changed}</p>
                        </div>
                        <div className="bzp-evo-grid">
                            {m.changes.map(([icon, key, before, after]) => (
                                <div key={key} className="bzp-evo-card">
                                    <span className="bzp-evo-key">
                                        <span aria-hidden="true">{icon}</span> {key}
                                    </span>
                                    <span className="bzp-evo-before">{before}</span>
                                    <span className="bzp-evo-arrow" style={{ color: m.c }} aria-hidden="true">↓</span>
                                    <strong className="bzp-evo-after" style={{ color: INK }}>{after}</strong>
                                </div>
                            ))}
                        </div>
                    </div>
                </Live>
            </div>
        </div>
    )
}

// ─────────────────────────────────────────────────────────────
// Character sprites

const SPRITE_CHARS = [
    { id: "frog", name: "Frog", world: "Lily Pad Hop", c: GREEN, tint: TINT_GREEN, p4: "Arm up", p5: "Wave" },
    { id: "owl", name: "Owl", world: "Cave Flight", c: PURPLE, tint: TINT_PURPLE, p4: "Wing up", p5: "Wave" },
    { id: "bird", name: "Bird", world: "Bird Echo", c: SKYBLUE, tint: TINT_BLUE, p4: "Wing up", p5: "Wave" },
    { id: "butterfly", name: "Butterfly", world: "Garden Grow", c: AMBER, tint: TINT_AMBER, p4: "Tilt", p5: "Wings in" },
]
const EXPR = ["Happy", "Delighted", "Sad", "Excited", "Crying"]

export function SpriteSheet() {
    // A compact cast row. Each character opens its own sprite set (five
    // expressions, five poses) in a drawer under the row; closed by default.
    const [ci, setCi] = React.useState<number | null>(null)
    const [pick, setPick] = React.useState(0)
    const ch = ci === null ? null : SPRITE_CHARS[ci]
    const poses = ch ? ["Front", "Look left", "Look right", ch.p4, ch.p5] : []
    const label = pick < 5 ? EXPR[pick] : poses[pick - 5]
    const tile = (idx: number, l: string) =>
        ch ? (
            <button
                key={ch.id + idx}
                className={pick === idx ? "bzp-sp-tile bzp-sp-on" : "bzp-sp-tile"}
                style={{ borderColor: pick === idx ? ch.c : undefined }}
                onClick={() => setPick(idx)}
                onMouseEnter={() => setPick(idx)}
                aria-pressed={pick === idx}
            >
                <span className="bzp-sp-img">
                    <img src={sprite(ch.id, idx)} alt="" loading="lazy" />
                </span>
                <span style={txt(12.5, 500, INK_3)}>{l}</span>
            </button>
        ) : null
    return (
        <div className="bzp-stack" style={{ gap: 12 }}>
            <div className="bzp-cast">
                {SPRITE_CHARS.map((c, i) => {
                    const on = ci === i
                    return (
                        <button
                            key={c.id}
                            className={on ? "bzp-cast-card bzp-cast-on" : "bzp-cast-card"}
                            style={{ background: c.tint, borderColor: on ? c.c : "transparent" }}
                            aria-expanded={on}
                            aria-controls="bzp-sp-drawer"
                            onClick={() => {
                                setCi(on ? null : i)
                                setPick(0)
                            }}
                        >
                            <img loading="lazy" decoding="async" src={sprite(c.id, on ? 1 : 0)} alt="" className="bzp-cast-av" />
                            <span className="bzp-cast-txt">
                                <span style={{ ...txt(16, 700, INK), lineHeight: 1.2 }}>{c.name}</span>
                                <span style={txt(12.5, 600, c.c)}>{c.world}</span>
                            </span>
                            <span className="bzp-cast-more" style={{ color: c.c }}>
                                {on ? "Close" : "Expressions"} <span aria-hidden="true">{on ? "×" : "+"}</span>
                            </span>
                        </button>
                    )
                })}
            </div>
            {ch ? (
                <div
                    id="bzp-sp-drawer"
                    key={ch.id}
                    className="bzp-sp-drawer"
                    style={{ background: `linear-gradient(135deg, ${ch.tint}, #fff 150%)` }}
                >
                    <div className="bzp-sp-hero">
                        <span className="bzp-sp-circle">
                            <img loading="lazy" decoding="async" key={ch.id + pick} src={sprite(ch.id, pick)} alt={`${ch.name}, ${label.toLowerCase()}`} className="bzp-sp-big" />
                        </span>
                        <div style={{ ...txt(15, 600, INK), marginTop: 10 }} aria-live="polite">
                            {ch.name} · <span style={{ color: ch.c }}>{label}</span>
                        </div>
                    </div>
                    <div className="bzp-sp-sets">
                        <div>
                            <div style={{ ...txt(13.5, 600, INK), marginBottom: 8 }}>5 expressions, one for every breath</div>
                            <div className="bzp-sp-grid">{EXPR.map((l, i) => tile(i, l))}</div>
                        </div>
                        <div>
                            <div style={{ ...txt(13.5, 600, INK), marginBottom: 8 }}>5 poses, to move without full animation</div>
                            <div className="bzp-sp-grid">{poses.map((l, i) => tile(i + 5, l))}</div>
                        </div>
                    </div>
                </div>
            ) : null}
        </div>
    )
}

// ─────────────────────────────────────────────────────────────
// Information architecture, drawn and animated

type Node = [string, number, number, number, number, string, string, number] // label, cx, cy, w, h, fill, text, level
const IA_NODES: Node[] = [
    ["Sign In / Sign Up", 635, 27, 172, 52, "#EAE3FB", INK, 0],
    ["Home", 635, 142, 145, 52, "#8E55E6", "#fff", 1],
    ["Profile", 289, 312, 145, 52, "#E8399A", "#fff", 2],
    ["Missions", 462, 312, 145, 52, "#E8399A", "#fff", 2],
    ["Sound", 635, 312, 145, 52, "#E8399A", "#fff", 2],
    ["Settings", 809, 312, 145, 52, "#E8399A", "#fff", 2],
    ["How to Play", 982, 312, 145, 52, "#E8399A", "#fff", 2],
    ["Name", 289, 406, 145, 52, "#EAE3FB", INK, 3],
    ["Play", 635, 399, 145, 52, "#53A31F", "#fff", 3],
    ["Add / Change Picture", 288, 529, 238, 52, "#EAE3FB", INK, 4],
    ["How we breathe", 523, 543, 145, 76, "#EAE3FB", INK, 4],
    ["Choose a place", 758, 529, 176, 52, "#EAE3FB", INK, 4],
    ["Flute + Sensor", 523, 644, 172, 52, "#DDEEFB", INK, 5],
    ["Spacebar", 523, 746, 145, 52, "#DDEEFB", INK, 6],
    ["1. Lily Pad Hop", 758, 644, 176, 52, "#1BA3E0", "#fff", 5],
    ["2. Cave Flight", 758, 746, 176, 52, "#DDEEFB", INK, 6],
    ["3. Bird Echo", 758, 845, 176, 52, "#DDEEFB", INK, 7],
    ["4. Garden Grow", 758, 942, 176, 52, "#DDEEFB", INK, 8],
    ["Warm Up", 635, 1014, 145, 52, "#EAE3FB", INK, 9],
    ["Play Game", 635, 1096, 145, 52, "#EAE3FB", INK, 10],
    ["Results", 635, 1179, 145, 52, "#EAE3FB", INK, 11],
    ["Stars Earned", 443, 1300, 150, 52, "#D9F2E4", INK, 12],
    ["Breathe Again", 635, 1300, 170, 52, "#D9F2E4", INK, 12],
    ["Next Place", 828, 1300, 150, 52, "#D9F2E4", INK, 12],
]
const IA_EDGES: [string, number][] = [
    ["M635 53 V112", 0],
    ["M635 168 V214 Q635 228 621 228 H303 Q289 228 289 242 V282", 1],
    ["M635 228 H448 Q462 228 462 242 V282", 1],
    ["M635 168 V282", 1],
    ["M635 228 H795 Q809 228 809 242 V282", 1],
    ["M635 228 H968 Q982 228 982 242 V282", 1],
    ["M708 142 H1056 Q1070 142 1070 156 V385 Q1070 399 1056 399 H712", 1],
    ["M289 338 V376", 2],
    ["M289 432 V499", 3],
    ["M635 425 V450 Q635 464 621 464 H537 Q523 464 523 478 V501", 3],
    ["M635 450 Q635 464 649 464 H744 Q758 464 758 478 V499", 3],
    ["M523 581 V614", 4],
    ["M523 670 V716", 5],
    ["M758 555 V614", 4],
    ["M758 670 V716", 5],
    ["M758 772 V815", 6],
    ["M758 871 V912", 7],
    ["M670 644 H650 Q636 644 636 658 V984", 5],
    ["M635 1040 V1066", 9],
    ["M635 1122 V1149", 10],
    ["M635 1205 V1230 Q635 1244 621 1244 H457 Q443 1244 443 1258 V1270", 11],
    ["M635 1205 V1270", 11],
    ["M635 1244 H814 Q828 1244 828 1258 V1270", 11],
]
// One child's journey through the app, traced on loop once drawn.
const IA_JOURNEY = "M635 27 V142 V228 V399 V464 H744 Q758 464 758 478 V529 V644 H650 Q636 644 636 658 V1014 V1096 V1179 V1300"

export function IAFlow() {
    return (
        <Live className="bzp-ia" amount={0.15}>
            <div className="bzp-ia-scene" aria-hidden="true" />
            <svg viewBox="150 -10 960 1350" role="img" aria-label="Breezy information architecture: sign in, home with profile, missions, sound, settings and how to play, then play, how we breathe, choose a place, the four games, warm up, play game, results, and stars, breathe again or next place.">
                <defs>
                    <marker id="bzp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                        <path d="M0 1 L9 5 L0 9" fill="none" stroke="rgb(120, 124, 136)" strokeWidth={1.6} />
                    </marker>
                </defs>
                {IA_EDGES.map(([d, lv], i) => (
                    <path
                        key={i}
                        className="bzp-ia-edge"
                        d={d}
                        pathLength={100}
                        fill="none"
                        stroke="rgb(140, 144, 156)"
                        strokeWidth={1.8}
                        markerEnd="url(#bzp-arr)"
                        style={{ animationDelay: `${0.15 + lv * 0.16}s` }}
                    />
                ))}
                <path className="bzp-ia-journey" d={IA_JOURNEY} pathLength={100} fill="none" stroke={GREEN} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
                {IA_NODES.map(([label, cx, cy, w, h, fill, tc, lv]) => {
                    const lines = label === "How we breathe" ? ["How we", "breathe"] : [label]
                    return (
                        <g key={label} className="bzp-ia-node" style={{ animationDelay: `${lv * 0.16}s`, transformOrigin: `${cx}px ${cy}px` }}>
                            <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={16} fill={fill} />
                            {lines.map((l, li) => (
                                <text
                                    key={l}
                                    x={cx}
                                    y={cy + (li - (lines.length - 1) / 2) * 24 + 6}
                                    textAnchor="middle"
                                    fontFamily={BODY}
                                    fontWeight={600}
                                    fontSize={18}
                                    fill={tc}
                                >
                                    {l}
                                </text>
                            ))}
                        </g>
                    )
                })}
                <circle className="bzp-ia-dot" r={9} fill="#fff" stroke={GREEN} strokeWidth={4} style={{ offsetPath: `path('${IA_JOURNEY}')` }} />
            </svg>
        </Live>
    )
}

// ─────────────────────────────────────────────────────────────

export function PartsStyle() {
    return (
        <style>{`
.bzp-stack { display: flex; flex-direction: column; gap: clamp(16px, 2vw, 22px); }
.bzp-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.bzp-panel { border: 1px solid rgb(214, 230, 248); border-radius: 28px; padding: clamp(20px, 3vw, 32px);
  display: flex; flex-direction: column; gap: 18px; }
.bzp-white { background: #fff; border-radius: 22px; padding: 22px; display: flex; flex-direction: column; gap: 16px; }
.bzp-h3 { margin: 0; font-family: ${DISPLAY}; font-weight: 700; font-size: clamp(26px, 3.2vw, 34px); line-height: 1.15;
  letter-spacing: -0.03em; color: ${INK}; }
.bzp-big { font-family: ${DISPLAY}; font-weight: 700; font-size: clamp(34px, 4vw, 44px); line-height: 1; letter-spacing: -0.03em; color: ${BLUE}; }
.bzp-stat { display: flex; align-items: center; gap: 16px; }
.bzp-stat img { flex: 0 0 auto; height: auto; }
.bzp-waffle { display: grid; grid-template-columns: repeat(20, 1fr); gap: 5px; }
.bzp-sq { aspect-ratio: 1; border-radius: 3px; background: rgb(219, 234, 250); }
.bzp-sq-on { background: ${BLUE}; }
.bz-on .bzp-sq-on { animation: bzp-pop .5s cubic-bezier(.2,.8,.3,1.4) both; }
.bzp-people { display: grid; grid-template-columns: repeat(8, 1fr); gap: 10px 12px; max-width: 320px; }
.bzp-person { width: 100%; height: auto; }
.bz-on .bzp-person { animation: bzp-pop .5s cubic-bezier(.2,.8,.3,1.4) both; }
@keyframes bzp-pop { 0% { transform: scale(.3); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }

.bzp-pair { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; }
.bzp-doc { padding: 22px 24px 0; overflow: hidden; }
.bzp-cardtitle { font-family: ${BODY}; font-weight: 600; font-size: 18px; color: ${INK}; }
.bzp-doc-body { position: relative; min-height: 290px; }
.bzp-doc-img { position: absolute; left: 0; bottom: 0; height: 280px; width: auto; }
.bzp-quotes { margin-left: 44%; display: flex; flex-direction: column; gap: 12px; padding-top: 12px; }
.bzp-quote { align-self: flex-start; background: #fff; color: ${BLUE}; font-family: ${BODY}; font-size: 15px; padding: 9px 15px;
  border-radius: 14px; box-shadow: 0 6px 16px rgba(13, 118, 112, 0.08); }
.bz-on .bzp-quote { animation: bzp-say 9s ease-out infinite both; }
@keyframes bzp-say { 0% { opacity: 0; transform: translateY(8px) scale(.96); } 6%, 82% { opacity: 1; transform: none; } 92%, 100% { opacity: 0; transform: translateY(-4px); } }
.bzp-pair-arrow { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 40px; height: 40px;
  border-radius: 50%; background: ${BLUE}; color: #fff; display: flex; align-items: center; justify-content: center;
  font-size: 18px; z-index: 2; box-shadow: 0 0 0 6px rgb(249, 251, 254); }
.bzp-notes { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding-top: 12px; position: relative; z-index: 1; max-width: 62%; }
.bzp-note { font-family: ${BODY}; font-size: 14.5px; color: ${INK}; padding: 8px 13px; border-radius: 8px;
  box-shadow: 0 4px 10px rgba(23, 24, 28, 0.06); }
.bz-on .bzp-note { animation: bzp-note 4s ease-in-out infinite; }
@keyframes bzp-note { 0%, 100% { translate: 0 0; } 50% { translate: 0 -3px; } }
.bzp-kid-img { position: absolute; right: 0; bottom: 0; height: 220px; width: auto; }
.bzp-q { position: absolute; font-family: ${DISPLAY}; font-weight: 700; font-size: 20px; color: ${BLUE}; }
.bzp-q-big { font-size: 28px; }
.bz-on .bzp-q { animation: bzp-bob 2.4s ease-in-out infinite; }
@keyframes bzp-bob { 0%, 100% { transform: translateY(0) rotate(-6deg); } 50% { transform: translateY(-6px) rotate(6deg); } }

.bzp-peds { gap: 18px; }
.bzp-itile { width: 46px; height: 46px; border-radius: 13px; background: ${TINT_BLUE}; color: ${BLUE}; display: flex;
  align-items: center; justify-content: center; flex: 0 0 46px; }
.bz-on .bzp-itile { animation: bzp-tilt 3.2s ease-in-out infinite; }
@keyframes bzp-tilt { 0%, 100% { transform: rotate(0); } 50% { transform: rotate(-7deg) translateY(-2px); } }
.bzp-peds-line { margin: 0; font-family: ${BODY}; font-size: var(--type-body, 17px); line-height: 1.58; color: ${INK_2}; max-width: 760px; }
.bzp-fadeno { font-family: ${DISPLAY}; font-weight: 600; font-size: 28px; color: rgb(196, 220, 246); }
.bzp-sources { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.bzp-logo { background: #fff; border-radius: 12px; padding: 8px 14px; height: 42px; display: flex; align-items: center; }
.bzp-logo img { height: 24px; width: auto; display: block; }

.bzp-market { display: flex; align-items: center; gap: 16px; border-radius: 22px; padding: 16px 20px 20px;
  border: 1px solid rgba(23, 24, 28, 0.06); }
.bzp-market-ic { width: 46px; height: 46px; border-radius: 14px; color: #fff; display: flex; align-items: center; justify-content: center; flex: 0 0 46px; }
.bzp-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.bzp-chip { font-family: ${BODY}; font-size: 13.5px; font-weight: 500; padding: 6px 12px; border-radius: 99px; line-height: 1.3; }
.bzp-prod { background: #fff; border: 1px solid ${LINE}; border-radius: 24px; padding: 14px 14px 18px;
  transition: transform .35s cubic-bezier(.22,.61,.36,1), box-shadow .35s ease; }
.bzp-prod:hover { transform: translateY(-4px); box-shadow: 0 14px 30px rgba(23, 24, 28, 0.07); }
.bzp-prod-img { border-radius: 18px; aspect-ratio: 400 / 210; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.bzp-prod-img img { width: 78%; height: 88%; object-fit: contain; }
.bz-on .bzp-prod-img img { animation: bzp-float 5s ease-in-out infinite; }
@keyframes bzp-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
.bzp-prod .bzp-chips { margin-top: 12px; }
.bzp-market-scan { background: #fff; border: 1px solid ${LINE}; border-radius: 22px; padding: clamp(18px, 2.4vw, 26px); }
.bzp-scan-top { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.bzp-scan-labels, .bzp-scan-controls, .bzp-scan-dots { display: flex; align-items: center; gap: 8px; }
.bzp-scan-labels { flex-wrap: wrap; }
.bzp-scan-labels span { font: 700 12px/1.3 ${BODY}; letter-spacing: .03em; border-radius: 99px; padding: 8px 11px; }
.bzp-scan-controls span { font: 700 13px/1 ${BODY}; color: ${INK_3}; white-space: nowrap; margin-right: 5px; }
.bzp-scan-controls button { width: 40px; height: 40px; border: 1px solid ${LINE}; border-radius: 50%; background: #fff; color: ${INK}; font: 600 20px/1 ${BODY}; cursor: pointer; }
.bzp-scan-controls button:hover, .bzp-scan-controls button:focus-visible { background: ${TINT_BLUE}; }
.bzp-scan-pair { align-items: stretch; }
.bzp-scan-pair .bzp-prod { height: 100%; }
.bzp-scan-dots { justify-content: center; }
.bzp-scan-dots button { width: 24px; height: 24px; border: 0; background: transparent; cursor: pointer; padding: 6px; }
.bzp-scan-dots button::before { content: ""; display: block; width: 12px; height: 12px; border-radius: 50%; background: ${LINE}; }
.bzp-scan-dots button[aria-current="true"]::before { background: ${BLUE}; }
@media (prefers-reduced-motion: no-preference) { .bzp-scan-pair { animation: bzp-scan-in .28s ease-out both; } }
@keyframes bzp-scan-in { from { opacity: .45; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (max-width: 650px) { .bzp-scan-top { align-items: flex-start; flex-direction: column; } }


.bzp-checks { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.bzp-check { background: #fff; border: 1px solid ${LINE}; border-radius: 20px; padding: 18px; }
.bzp-four { background: ${GREEN}; border-color: ${GREEN}; position: relative; overflow: hidden; }
.bzp-four::after { content: ""; position: absolute; right: -40px; top: -40px; width: 120px; height: 120px; border-radius: 50%;
  background: rgba(255,255,255,0.08); }
.bzp-fourdots { display: inline-flex; gap: 5px; padding-bottom: 6px; }
.bzp-fourdots i { width: 9px; height: 9px; border-radius: 50%; background: #fff; display: block; }
.bz-on .bzp-fourdots i { animation: bzp-blink 1.6s ease-in-out infinite; }
@keyframes bzp-blink { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }

/* game viewer: tabs, arrows and content in one card that fits a screen */
.bzp-mcard { border-radius: 30px; padding: clamp(12px, 1.8vw, 20px); border: 1px solid rgba(23, 24, 28, 0.06);
  display: flex; flex-direction: column; gap: 16px; transition: background .35s ease; }
.bzp-mbar { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.bzp-mtabs { position: relative; display: flex; gap: 4px; background: rgba(255, 255, 255, 0.55); padding: 4px; border-radius: 99px;
  overflow-x: auto; scrollbar-width: none; min-width: 0; }
.bzp-mtabs::-webkit-scrollbar { display: none; }
.bzp-mtab { display: inline-flex; align-items: center; gap: 8px; flex: 0 0 auto; min-height: 44px; padding: 4px 14px 4px 5px;
  background: none; border: 1.5px solid transparent; border-radius: 99px; cursor: pointer; font: inherit; color: inherit;
  transition: background .25s ease, border-color .25s ease; }
.bzp-mtab:hover { background: rgba(255, 255, 255, 0.7); }
.bzp-mtab-on, .bzp-mtab-on:hover { background: #fff; box-shadow: 0 4px 12px rgba(23, 24, 28, 0.06); }
.bzp-mtab-img { width: 34px; height: 34px; object-fit: contain; flex: 0 0 34px; }
.bzp-mnav { display: flex; align-items: center; gap: 8px; flex: 0 0 auto; }
.bzp-mnav button { width: 44px; height: 44px; border-radius: 50%; border: 1px solid ${LINE}; background: #fff; cursor: pointer;
  font-size: 18px; color: ${INK}; display: flex; align-items: center; justify-content: center; transition: transform .2s ease; }
.bzp-mnav button:active { transform: scale(.94); }
.bzp-mbody { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: clamp(16px, 2vw, 24px); align-items: start;
  animation: bzp-tabin .35s cubic-bezier(.22,.61,.36,1) both; }
@keyframes bzp-tabin { from { opacity: .35; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.bzp-mleft { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.bzp-mright { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.bzp-mright .bzp-mech-title { font-size: clamp(22px, 2.3vw, 28px); margin-top: 2px; }
.bzp-mchg { background: #fff; border: 1px solid ${LINE}; border-radius: 16px; overflow: hidden; }
.bzp-mchg-head { padding: 10px 14px; border-bottom: 1px solid ${LINE}; }
.bzp-mchg-row { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 10px; padding: 9px 14px; align-items: start; }
.bzp-mchg-row + .bzp-mchg-row { border-top: 1px solid ${LINE}; }
.bzp-mech { border-radius: 30px; padding: clamp(18px, 2.6vw, 28px); display: flex; flex-direction: column; gap: 16px;
  border: 1px solid rgba(23, 24, 28, 0.06); }
.bzp-pill { color: #fff; font-family: ${BODY}; font-weight: 600; font-size: 14px; padding: 4px 16px; border-radius: 99px; }
.bzp-mech-title { display: flex; align-items: center; gap: 14px; font-family: ${DISPLAY}; font-weight: 700;
  font-size: clamp(26px, 3.2vw, 34px); letter-spacing: -0.03em; color: ${INK}; }
.bzp-mech-img { height: 70px; width: auto; }
.bz-on .bzp-mech-img { animation: bzp-float 3.2s ease-in-out infinite; }
.bzp-media { position: relative; aspect-ratio: 16 / 9; border-radius: 20px; overflow: hidden; background: #fff;
  border: 3px solid #fff; box-shadow: 0 10px 26px rgba(23, 24, 28, 0.08); touch-action: pan-y; user-select: none; }
.bzp-layer { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: clip-path .45s cubic-bezier(.22,.61,.36,1); }
.bzp-split { position: absolute; top: 0; bottom: 0; width: 3px; margin-left: -1.5px; background: #fff; cursor: ew-resize; }
.bzp-split span { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 38px; height: 38px;
  border-radius: 50%; background: #fff; display: flex; align-items: center; justify-content: center; font-size: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.18); }
.bzp-gamechip { position: absolute; top: 12px; right: 12px; background: #fff; border-radius: 99px; padding: 6px 14px;
  font-family: ${BODY}; font-weight: 600; font-size: 14px; color: ${INK}; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.bzp-side { position: absolute; bottom: 12px; left: 12px; background: rgba(23, 24, 28, 0.72); color: #fff; border-radius: 99px;
  padding: 4px 12px; font-family: ${BODY}; font-size: 12.5px; }
.bzp-controls { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.bzp-evo { grid-column: 1 / -1; display: flex; flex-direction: column; gap: 12px; padding-top: 4px; }
.bzp-evo-head { display: flex; flex-direction: column; gap: 4px; }
.bzp-evo-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.bzp-evo-card { background: #fff; border: 1px solid ${LINE}; border-radius: 16px; padding: 14px 16px 16px; display: flex;
  flex-direction: column; gap: 4px; font: 500 14.5px/1.45 ${BODY}; }
.bzp-evo-key { font: 600 12.5px/1.4 ${BODY}; color: ${INK_4}; margin-bottom: 4px; }
.bzp-evo-before { color: ${INK_4}; text-decoration: line-through; text-decoration-color: rgba(77, 78, 86, 0.35); }
.bzp-evo-arrow { font-weight: 700; line-height: 1.2; }
.bzp-evo-after { font-weight: 700; }
@media (max-width: 700px) { .bzp-evo-grid { grid-template-columns: 1fr; } }
.bzp-detail-group { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.bzp-detail-label { font: 600 12.5px/1.4 ${BODY}; color: ${INK_4}; }
.bzp-help-list { display: flex; flex-wrap: wrap; gap: 8px; }
.bzp-help-pill { display: inline-flex; align-items: center; gap: 7px; padding: 7px 12px; background: #fff; border: 1px solid ${LINE}; border-radius: 99px; font: 500 14px/1.4 ${BODY}; color: ${INK}; }
.bzp-change-summary { margin: 0; font: 500 14.5px/1.5 ${BODY}; color: ${INK}; }
.bzp-piece-list { display: flex; flex-direction: column; gap: 8px; }
.bzp-piece-row { display: grid; grid-template-columns: 88px minmax(0, 1fr); gap: 8px; align-items: baseline; padding: 9px 12px; background: #fff; border: 1px solid ${LINE}; border-radius: 14px; font: 500 13.5px/1.45 ${BODY}; }
.bzp-piece-key { color: ${INK_3}; font-weight: 600; white-space: nowrap; }
.bzp-piece-value { display: flex; flex-wrap: wrap; gap: 5px; align-items: baseline; min-width: 0; }
.bzp-piece-before { color: ${INK_4}; }
.bzp-piece-arrow { font-weight: 700; }
.bzp-piece-value strong { color: ${INK}; font-weight: 700; }
.bzp-seg { display: inline-flex; gap: 4px; }
.bzp-seg button, .bzp-full { border: 0; background: none; font-family: ${BODY}; font-size: 14.5px; font-weight: 500; color: ${INK_2};
  padding: 8px 16px; border-radius: 99px; cursor: pointer; transition: background .25s, color .25s; }
.bzp-seg button { border-radius: 0; min-height: 44px; padding: 8px 10px; color: ${INK_3}; white-space: nowrap; }
.bzp-full { background: #fff; border: 1px solid ${LINE}; width: 44px; height: 44px; padding: 0; border-radius: 50%; font-size: 17px; }
.bzp-mech-foot { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; align-items: start; }
.bzp-sensor { background: #fff; border: 1px solid ${LINE}; border-radius: 16px; padding: 12px 14px 14px; }
.bzp-live-dot { width: 8px; height: 8px; border-radius: 50%; background: rgb(126, 224, 196); display: inline-block; }
.bz-on .bzp-live-dot { animation: bzp-blink 1.2s ease-in-out infinite; }
.bzp-trace { stroke-dasharray: 100; stroke-dashoffset: 0; }
.bz-on .bzp-trace { animation: bzp-trace 3.4s linear infinite; }
@keyframes bzp-trace { 0% { stroke-dashoffset: 100; } 70%, 100% { stroke-dashoffset: 0; } }
.bzp-reader { offset-distance: 100%; offset-rotate: 0deg; }
.bz-on .bzp-reader { animation: bzp-read 3.4s linear infinite; }
@keyframes bzp-read { 0% { offset-distance: 0%; } 70%, 100% { offset-distance: 100%; } }
.bzp-benefit { display: inline-flex; align-items: center; gap: 8px; background: #fff; border: 1px solid ${LINE}; border-radius: 99px;
  padding: 5px 14px 5px 5px; font-family: ${BODY}; font-size: 14.5px; color: ${INK}; }
.bzp-benefit-ic { width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; }
.bzp-changed { background: #fff; border: 1px solid ${LINE}; border-radius: 18px; overflow: hidden; }
.bzp-crow { display: grid; grid-template-columns: 1fr 1.3fr 1.3fr; gap: 10px; padding: 13px 16px; border-top: 1px solid ${LINE}; align-items: start; }
.bzp-chead { border-top: 0; align-items: center; }
.bzp-sw { display: inline-block; width: 8px; height: 8px; border-radius: 2px; margin-right: 6px; }
.bzp-cfoot { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 13px 16px; border-top: 1px dashed ${LINE}; }

.bzp-cast { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.bzp-cast-card { display: grid; grid-template-columns: 56px minmax(0, 1fr); grid-template-rows: auto auto; column-gap: 10px; row-gap: 6px;
  align-items: center; text-align: left; padding: 10px 12px; border-radius: 18px; border: 2px solid transparent; cursor: pointer;
  font: inherit; min-height: 44px; transition: transform .25s cubic-bezier(.2,.8,.3,1.3), box-shadow .25s; }
.bzp-cast-card:hover { transform: translateY(-2px); }
.bzp-cast-on { box-shadow: 0 8px 20px rgba(23, 24, 28, 0.08); }
.bzp-cast-av { width: 56px; height: 56px; object-fit: contain; grid-row: 1 / 3; }
.bzp-cast-txt { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.bzp-cast-more { font: 600 12px/1 ${BODY}; display: inline-flex; gap: 5px; align-items: center; }
.bzp-cast-more span { font-size: 15px; }
.bzp-sp-drawer { border-radius: 26px; padding: clamp(16px, 2.4vw, 24px); display: grid; grid-template-columns: 170px minmax(0, 1fr);
  gap: clamp(16px, 2.4vw, 28px); align-items: center; animation: bzp-drop .35s cubic-bezier(.22,.61,.36,1) both; }
@keyframes bzp-drop { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.bzp-sp-sets { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.bzp-sp-drawer .bzp-sp-grid { grid-template-columns: repeat(5, minmax(0, 84px)); gap: 10px; }
@media (max-width: 900px) { .bzp-sp-drawer .bzp-sp-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; } }
.bzp-sp-tabs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.bzp-sp-tab { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; min-height: 44px;
  border: 2px solid transparent; border-radius: 20px; padding: 14px 10px 12px; font: inherit; color: inherit;
  cursor: pointer; transition: border-color .25s, box-shadow .25s, transform .25s; }
.bzp-sp-tab:hover { transform: translateY(-2px); }
.bzp-sp-av { width: 76px; height: 76px; object-fit: contain; margin-bottom: 4px; transition: transform .3s cubic-bezier(.2,.8,.3,1.3); }
.bzp-sp-tab-on { box-shadow: 0 8px 20px rgba(23, 24, 28, 0.08); }
.bzp-sp-tab-on .bzp-sp-av { transform: scale(1.08) translateY(-2px); }
.bzp-sp-panel { border-radius: 30px; padding: clamp(18px, 2.6vw, 28px); display: grid; grid-template-columns: 220px minmax(0, 1fr);
  gap: 26px; border: 1px solid rgba(23, 24, 28, 0.06); }
.bzp-sp-hero { display: flex; flex-direction: column; align-items: center; text-align: center; }
.bzp-sp-circle { width: 150px; height: 150px; border-radius: 50%; background: #fff; display: flex; align-items: center; justify-content: center;
  box-shadow: 0 10px 24px rgba(23, 24, 28, 0.06); }
.bzp-sp-big { width: 78%; height: 78%; object-fit: contain; animation: bzp-in .35s cubic-bezier(.2,.8,.3,1.3) both; }
.bz-on .bzp-sp-circle { animation: bzp-float 3.4s ease-in-out infinite; }
.bzp-sp-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
.bzp-sp-tile { display: flex; flex-direction: column; align-items: center; gap: 8px; background: none; border: 0; padding: 0; cursor: pointer;
  animation: bzp-in .35s cubic-bezier(.2,.8,.3,1.3) both; }
.bzp-sp-img { width: 100%; aspect-ratio: 1; background: #fff; border-radius: 14px; border: 2px solid transparent; display: flex;
  align-items: center; justify-content: center; transition: transform .25s, border-color .25s; }
.bzp-sp-tile:hover .bzp-sp-img { transform: translateY(-3px); }
.bzp-sp-on .bzp-sp-img { border-color: inherit; }
.bzp-sp-img img { width: 78%; height: 78%; object-fit: contain; }
@keyframes bzp-in { 0% { opacity: 0; transform: scale(.85); } 100% { opacity: 1; transform: none; } }

.bzp-ia { position: relative; overflow: hidden; border: 1px solid rgb(206, 236, 244); border-radius: 28px; padding: clamp(14px, 3vw, 36px);
  background: linear-gradient(180deg, rgb(244, 252, 255) 0%, rgb(187, 245, 255) 38%); }
/* The game's own home screen (Figma: Homepage Background) as the ground the map sits on.
   The patch paints its logo out with the flat sky colour. */
.bzp-ia-scene { position: absolute; left: 0; right: 0; bottom: 0; aspect-ratio: 1280 / 832; pointer-events: none;
  background: url(/media/images/L4bpJAlekopQ8lKr7QSGk6BOY.webp) center bottom / 100% auto no-repeat; }
.bzp-ia-scene::after { content: ""; position: absolute; left: 29.5%; top: 1.5%; width: 41%; height: 30%; background: rgb(187, 245, 255); }
.bzp-ia svg { position: relative; z-index: 1; display: block; width: 100%; height: auto; max-width: 760px; margin: 0 auto; overflow: visible; }
.bzp-ia-node rect { stroke: #fff; stroke-width: 2.5; filter: drop-shadow(0 3px 6px rgba(23, 60, 80, 0.12)); }
.bzp-ia-edge { stroke-dasharray: 100; stroke-dashoffset: 0; }
.bz-on .bzp-ia-edge { animation: bzp-draw .7s ease both; }
@keyframes bzp-draw { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
.bz-on .bzp-ia-node { animation: bzp-in .45s cubic-bezier(.2,.8,.3,1.3) both; }
.bzp-ia-journey { stroke-dasharray: 0 100; opacity: .35; }
.bz-on .bzp-ia-journey { animation: bzp-journey 7s ease-in-out 2.4s infinite; }
@keyframes bzp-journey { 0% { stroke-dasharray: 0 100; } 70%, 88% { stroke-dasharray: 100 0; } 100% { stroke-dasharray: 100 0; opacity: 0; } }
.bzp-ia-dot { offset-distance: 0%; opacity: 0; }
.bz-on .bzp-ia-dot { animation: bzp-walk 7s ease-in-out 2.4s infinite; }
@keyframes bzp-walk { 0% { offset-distance: 0%; opacity: 1; } 70%, 88% { offset-distance: 100%; opacity: 1; } 100% { offset-distance: 100%; opacity: 0; } }

.bzp-beh { position: relative; }
.bzp-beh-box { position: absolute; border-radius: 9% / 28%; overflow: hidden; }
.bzp-fill { position: absolute; inset: 0; width: 100%; height: 100%; }
.bzp-bar { transform-box: fill-box; transform-origin: 50% 100%; }
.bz-on .bzp-bar { animation: bzp-bar 1.6s ease-in-out infinite; }
@keyframes bzp-bar { 0%, 100% { transform: scaleY(.35); } 50% { transform: scaleY(1); } }
.bz-on .bzp-spark { animation: bzp-blink .8s ease-in-out infinite; }
.bzp-dur { transform-box: fill-box; transform-origin: 0 50%; transform: scaleX(.72); }
.bz-on .bzp-dur { animation: bzp-dur 4s cubic-bezier(.4,0,.2,1) infinite; }
@keyframes bzp-dur { 0% { transform: scaleX(.06); } 75%, 90% { transform: scaleX(1); } 100% { transform: scaleX(.06); } }
.bz-on .bzp-hand { animation: bzp-spin 4s linear infinite; }
@keyframes bzp-spin { to { transform: rotate(360deg); } }
.bz-on .bzp-steady { animation: bzp-steady 2.2s linear infinite; }
@keyframes bzp-steady { to { transform: translateX(100px); } }
.bzp-dot { transform-box: fill-box; transform-origin: 50% 50%; }
.bz-on .bzp-dot { animation: bzp-dot 2.2s ease-in-out infinite; }
@keyframes bzp-dot { 0%, 36%, 100% { transform: scale(.75); opacity: .55; } 14% { transform: scale(1.12); opacity: 1; } }

/* market map */
.bzp-mm { background: #fff; border: 1px solid ${LINE}; border-radius: 28px; padding: clamp(10px, 2vw, 18px) clamp(12px, 2.2vw, 22px);
  display: flex; flex-direction: column; gap: 6px; }
.bzp-mm-row { display: grid; grid-template-columns: minmax(0, 1.7fr) repeat(4, minmax(0, 0.8fr)) minmax(0, 1.1fr); gap: 10px; align-items: center;
  padding: 12px 12px; border-radius: 16px; transition: background .25s; }
.bzp-mm-row:not(.bzp-mm-head):hover { background: rgb(247, 249, 253); }
.bzp-mm-head { font-family: ${BODY}; font-weight: 600; font-size: 13px; line-height: 1.3; color: ${INK_3}; text-align: center;
  border-bottom: 1px solid ${LINE}; border-radius: 0; padding-bottom: 14px; }
.bzp-mm-head span:first-child { text-align: left; }
.bzp-mm-name { display: flex; align-items: center; gap: 12px; min-width: 0; }
.bzp-mm-title { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; font-family: ${DISPLAY}; font-weight: 600; font-size: 17px;
  letter-spacing: -0.01em; color: ${INK}; }
.bzp-mm-title em { font-style: normal; font-family: ${BODY}; font-weight: 600; font-size: 11.5px; letter-spacing: .04em; text-transform: uppercase;
  color: ${AMBER}; background: ${TINT_AMBER}; padding: 2px 8px; border-radius: 99px; }
.bzp-mm-ctrl { display: block; font-family: ${BODY}; font-size: 13px; color: ${INK_3}; margin-top: 2px; }
.bzp-mm-cell { display: flex; justify-content: center; }
.bzp-mk { width: 28px; height: 28px; display: block; }
.bz-on .bzp-mk-arc { animation: bzp-arc .9s cubic-bezier(.22,.61,.36,1) both; }
@keyframes bzp-arc { from { stroke-dashoffset: var(--o); } to { stroke-dashoffset: 0; } }
.bzp-mm-score { display: flex; align-items: center; gap: 10px; }
.bzp-mm-track { flex: 1; height: 8px; border-radius: 99px; background: rgb(236, 240, 247); overflow: hidden; }
.bzp-mm-track i { display: block; height: 100%; border-radius: 99px; transform-origin: 0 50%; }
.bz-on .bzp-mm-track i { animation: bzp-grow 1s cubic-bezier(.22,.61,.36,1) both; }
@keyframes bzp-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.bzp-mm-score b { font-family: ${BODY}; font-size: 14px; min-width: 34px; text-align: right; }
.bzp-mm-me { background: linear-gradient(90deg, ${TINT_GREEN}, rgb(233, 243, 252)); border: 1.5px solid rgba(59, 143, 85, 0.35); margin-top: 6px; }
.bzp-mm-me:hover { background: linear-gradient(90deg, ${TINT_GREEN}, rgb(233, 243, 252)) !important; }
.bzp-mm-me .bzp-mm-title { font-size: 19px; color: ${GREEN}; }
.bzp-mm-av { width: 40px; height: 40px; flex: 0 0 40px; border-radius: 12px; background: #fff; display: flex; align-items: center; justify-content: center; }
.bzp-mm-av img { width: 32px; height: 32px; object-fit: contain; }
.bz-on .bzp-mm-av img { animation: bzp-float 2.6s ease-in-out infinite; }
.bzp-mm-legend { display: flex; flex-wrap: wrap; gap: 8px 18px; padding: 10px 12px 2px; font-family: ${BODY}; font-size: 13px; color: ${INK_3}; }
.bzp-mm-legend span { display: inline-flex; align-items: center; gap: 6px; }
.bzp-mm-legend .bzp-mk { width: 18px; height: 18px; }

/* research flow */
.bzp-rf { background: #fff; border: 1px solid ${LINE}; border-radius: 24px; padding: 6px clamp(14px, 2.4vw, 26px); }
.bzp-rf-row { display: grid; grid-template-columns: 38px minmax(0, 1.15fr) 30px minmax(0, 1.1fr) 30px minmax(0, .85fr);
  gap: 10px; align-items: center; padding: 18px 0; border-top: 1px solid rgb(236, 240, 246); }
.bzp-rf-head { border-top: 0; padding: 14px 0 12px; font-family: ${LABEL}; font-size: 12.5px; font-weight: 600; letter-spacing: .08em;
  text-transform: uppercase; color: ${INK_4}; }
.bzp-rf-no { width: 34px; height: 34px; border-radius: 11px; display: flex; align-items: center; justify-content: center;
  font-family: ${DISPLAY}; font-weight: 700; font-size: 14px; }
.bzp-rf-cell { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.bzp-rf-lab { display: none; font-family: ${LABEL}; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: ${INK_4}; }
.bzp-rf-arrow { color: var(--c); font-size: 18px; text-align: center; display: inline-block; }
.bz-on .bzp-rf-arrow { animation: bzp-rfnudge 2s ease-in-out infinite; animation-delay: var(--d); }
@keyframes bzp-rfnudge { 0%, 100% { transform: translateX(-2px); } 50% { transform: translateX(3px); } }
.bzp-rf-tag { align-self: flex-start; display: inline-flex; align-items: center; gap: 8px; border-radius: 99px; padding: 7px 14px;
  font-family: ${BODY}; font-weight: 600; font-size: 14.5px; line-height: 1.3; }
.bzp-rf-tag i { width: 7px; height: 7px; border-radius: 50%; flex: 0 0 7px; display: block; }

.bzp-sub { margin: 12px 0 0; font-family: ${DISPLAY}; font-weight: 600; font-size: clamp(22px, 2.8vw, 30px); line-height: 1.3;
  letter-spacing: -0.02em; color: rgb(12, 12, 19); }
.bzp-opp { position: relative; overflow: hidden; border: 1px solid rgb(214, 236, 224); border-radius: 30px; padding: clamp(20px, 3vw, 34px);
  background: linear-gradient(135deg, rgb(238, 248, 241) 0%, rgb(233, 243, 252) 100%); display: flex; flex-direction: column; gap: 22px; }
.bzp-opp-grid { display: grid; grid-template-columns: minmax(0, 1fr) 210px minmax(0, 1fr); align-items: center; gap: 14px; }
.bzp-opp-eyebrow { display: inline-flex; align-items: center; gap: 10px; font-family: ${BODY}; font-weight: 600; font-size: 15px; }
.bzp-opp-eyebrow i { width: 22px; height: 3px; border-radius: 2px; display: block; }
.bzp-opp-tension { background: #fff; border-radius: 22px; padding: 22px 24px; display: flex; flex-direction: column; gap: 12px;
  box-shadow: 0 10px 24px rgba(23, 24, 28, 0.05); }
.bzp-opp-big { margin: 0; font-family: ${DISPLAY}; font-weight: 600; font-size: clamp(18px, 1.8vw, 22px); line-height: 1.4;
  letter-spacing: -0.01em; color: ${INK}; }
.bzp-opp-mid { position: relative; display: flex; align-items: center; justify-content: center; aspect-ratio: 1; }
.bzp-opp-glow { position: absolute; width: 78%; aspect-ratio: 1; border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 214, 90, 0.55), rgba(255, 214, 90, 0) 70%); }
.bz-on .bzp-opp-glow { animation: bzp-glow 2.6s ease-in-out infinite; }
@keyframes bzp-glow { 0%, 100% { transform: scale(.85); opacity: .6; } 50% { transform: scale(1.12); opacity: 1; } }
.bzp-opp-kid { position: relative; width: 84%; height: auto; }
.bz-on .bzp-opp-kid { animation: bzp-float 3.4s ease-in-out infinite; }
.bzp-opp-arrow { position: absolute; top: 50%; width: 30px; height: 30px; margin-top: -15px; border-radius: 50%; background: #fff; color: ${GREEN};
  display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px; box-shadow: 0 4px 12px rgba(23, 24, 28, 0.08); z-index: 1; }
.bzp-opp-in { left: -14px; }
.bzp-opp-out { right: -14px; }
.bz-on .bzp-opp-arrow { animation: bzp-nudge 1.8s ease-in-out infinite; }
@keyframes bzp-nudge { 0%, 100% { translate: -2px 0; } 50% { translate: 3px 0; } }
.bzp-opp-qs { display: flex; flex-direction: column; gap: 12px; }
.bzp-opp-q { background: #fff; border-radius: 20px 20px 20px 6px; padding: 16px 20px; font-family: ${DISPLAY}; font-weight: 600;
  font-size: clamp(17px, 1.6vw, 20px); line-height: 1.4; letter-spacing: -0.01em; color: ${INK}; box-shadow: 0 10px 24px rgba(23, 24, 28, 0.05); }
.bzp-opp-q b { color: ${GREEN}; font-weight: 700; }
.bz-on .bzp-opp-q { animation: bzp-qfloat 4s ease-in-out infinite; }
@keyframes bzp-qfloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
.bzp-opp-flips { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.bzp-flip { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 10px; background: rgba(255, 255, 255, 0.7);
  border: 1.5px dashed rgba(59, 143, 85, 0.3); border-radius: 18px; padding: 14px 18px; font-family: ${BODY}; font-size: 15.5px; color: ${INK_2}; }
.bzp-flip-old { position: relative; color: ${INK_4}; padding: 4px 12px; border-radius: 99px; background: rgb(238, 240, 245); }
.bzp-flip-old::after { content: ""; position: absolute; left: 8px; right: 8px; top: 50%; height: 2px; margin-top: -1px; border-radius: 2px;
  background: ${RED}; transform-origin: 0 50%; }
.bz-on .bzp-flip-old::after { animation: bzp-strike 4s ease-in-out infinite; animation-delay: var(--d, 0s); }
@keyframes bzp-strike { 0%, 10% { transform: scaleX(0); } 28%, 100% { transform: scaleX(1); } }
.bzp-flip-arrow { color: ${GREEN}; font-weight: 700; }
.bzp-flip-new { padding: 4px 12px; border-radius: 99px; background: ${GREEN}; color: #fff; font-weight: 600; }
.bz-on .bzp-flip-new { animation: bzp-newpop 4s ease-in-out infinite; }
@keyframes bzp-newpop { 0%, 28% { transform: scale(.88); opacity: .35; } 38% { transform: scale(1.1); opacity: 1; } 46%, 100% { transform: scale(1); opacity: 1; } }
.bzp-opp-pill { align-self: center; display: inline-flex; align-items: center; gap: 10px; background: #fff; border-radius: 99px; padding: 12px 24px;
  font-family: ${DISPLAY}; font-weight: 600; font-size: 17px; color: ${GREEN}; text-align: center; box-shadow: 0 8px 20px rgba(59, 143, 85, 0.1); }
.bzp-opp-spark { display: inline-block; color: rgb(240, 180, 40); }
.bz-on .bzp-opp-spark { animation: bzp-spin 4s linear infinite; }

@media (prefers-reduced-motion: reduce) {
  .bzp-stack *, .bzp-panel *, .bzp-ia *, .bzp-beh *, .bzp-mech *, .bzp-rf *, .bzp-mbody, .bzp-mcard * { animation: none !important; transition: none !important; }
}
@media (max-width: 900px) {
  .bzp-2, .bzp-pair, .bzp-mech-foot { grid-template-columns: 1fr; }
  .bzp-pair-arrow { position: static; transform: rotate(90deg); margin: -6px auto; }
  .bzp-checks, .bzp-sp-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .bzp-sp-panel, .bzp-sp-drawer { grid-template-columns: 1fr; }
  .bzp-cast { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .bzp-crow { grid-template-columns: 1fr 1fr 1fr; padding: 11px 12px; }
  .bzp-opp-grid, .bzp-opp-flips { grid-template-columns: 1fr; }
  .bzp-mbody { grid-template-columns: 1fr; }
  .bzp-mtab { padding-right: 12px; }
  .bzp-rf-head { display: none; }
  .bzp-rf-row { grid-template-columns: 1fr; gap: 12px; padding: 20px 0; }
  .bzp-rf-lab { display: block; }
  .bzp-rf-arrow { display: none; }
  .bzp-mm-row { grid-template-columns: minmax(0, 1.4fr) repeat(4, minmax(0, 1fr)); gap: 6px; padding: 10px 6px; }
  .bzp-mm-score { grid-column: 1 / -1; }
  .bzp-mm-head span:last-child { display: none; }
  .bzp-opp-mid { width: 190px; margin: 6px auto; }
  .bzp-opp-in { left: 50%; top: -6px; margin: 0 0 0 -15px; transform: rotate(90deg); }
  .bzp-opp-out { left: 50%; right: auto; top: auto; bottom: -6px; margin: 0 0 0 -15px; transform: rotate(90deg); }
  .bz-on .bzp-opp-arrow { animation: none; }
  .bzp-opp-pill { font-size: 15.5px; padding: 12px 18px; }
}
@media (max-width: 520px) {
  .bzp-sp-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .bzp-doc-img { height: 190px; }
  .bzp-kid-img { height: 150px; }
  .bzp-quotes { margin-left: 44%; gap: 9px; }
  .bzp-quote { font-size: 13.5px; padding: 7px 11px; }
  .bzp-notes { max-width: 64%; }
  .bzp-note { font-size: 13px; }
  .bzp-seg button { padding: 7px 6px; font-size: 13.5px; }
  .bzp-seg { gap: 0; }
  .bzp-mech-img { height: 48px; }
  .bzp-mnav span { display: none; }
  .bzp-mchg-row { grid-template-columns: 1fr; gap: 2px; }
  .bzp-help-list { flex-direction: column; align-items: flex-start; }
  .bzp-piece-row { grid-template-columns: 1fr; gap: 2px; }
  .bzp-mm-head { font-size: 11px; }
  .bzp-mm-title { font-size: 15px; }
  .bzp-mm-av { display: none; }
  .bzp-mk { width: 24px; height: 24px; }
}
`}</style>
    )
}
