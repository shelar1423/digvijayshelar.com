"use client"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

/**
 * MyCardsCaseStudy : confidentiality-safe case study about the OVERVIEW SECTION
 * Digvijay designed during his HDFC internship.
 *
 * CHAPTER ORDER (settled 2026-07-25, do not regress):
 *   01 starting point · 02 understanding the problem · 03 what I worked on
 *   04 structuring the 3 tab views · 05 the result · 06 what I took away
 *   07 beyond this project (Chapter8Collapsible)
 * Cross-refs to keep in sync: §03 points forward to §05, §05 points back to §03.
 *
 * There is NO separate subscriptions chapter, on purpose. §02 already carries
 * the whole argument (outside-look line, IA note, community evidence) and a
 * dedicated chapter only repeated it. The initiative signal, "the brief never
 * asked for this one, I proposed it", lives in the ConceptDiagram entry for
 * Subscriptions. Auto-pay reasoning lives in §04, beside the prioritisation
 * call, because that is what it argues about. Do not reinstate a §03 for
 * subscriptions, and do not reinstate the 24h pre-debit stat: MyCards sends
 * no notifications, so it never justified the tab.
 *
 * §02 SHAPE: head → short validation note → outside look (competitor tiles +
 * ONE public-fact line that plants subscriptions) → inside look (PublicIAMap)
 * → secondary evidence (public forum threads, PARAPHRASED, links must be
 * click-checked) → DESIGN DIRECTIONS & STAKEHOLDER REVIEWS → THE INSIGHT
 * (ConceptDiagram). Evidence before conclusions.
 *
 * EVIDENCE POLICY (revised 2026-07-28): NO usability testing was run and the
 * page says so. Never add usability tests, participant counts or claims that
 * anything was validated with end users. What DID exist: regular design
 * reviews with designers, product managers, engineering and business
 * stakeholders, which Digvijay attended and presented into, plus peer
 * critique from other interns. §04 lede records the real iteration: first
 * version used product names on EMI rows, review corrected it, that drove the
 * PDF research. Community threads are secondary signal only; never quote a
 * user verbatim, never screenshot, never name a username.
 *
 * DIRECTIONS SECTION (§02, added 2026-07-28): three directions, each as
 * initial assumption → stakeholder discussion → outcome, followed by the
 * cross-functional summary. The constraints named are real ones visible in
 * the shipped design: Smart EMI eligibility decided by backend rules, and
 * recurring payments owned across multiple banking systems rather than
 * MyCards alone. A fourth direction covering the spend summary was removed
 * on request; the spend-summary story now lives only in §03 DECISIONS.
 * These are Digvijay's account of reviews he took part in. If any detail is
 * remembered differently, change the copy rather than leaving it: this is the
 * most interview-attractive block on the page and every line in it will be
 * asked about.
 *
 * NDA AUDIT: subscriptions framing stays HYPOTHETICAL ("would", never
 * "solved"). Status line "carried forward" kept deliberately. Competitor
 * findings limited to publicly checkable facts; the team's own competitive
 * study stays private. "₹ ——" placeholders are intentional glyphs; prose
 * stays em-dash free.
 *
 * IA MAP POLICY: CURRENT structure as a real tree, expanded only along
 * Transactions + EMI branches. The dashed Subscriptions box is scoped to
 * MyCards and notes that HDFC manages one elsewhere, so the page does not
 * overclaim. PROPOSED IA never shown beyond the 3-tab concept.
 *
 * INTERACTIVITY: §03 WLivePhone (clickable tabs) · §04 WStatesDemo (one
 * control, three phones) · §05 WJourneyDemo (auto loop).
 * No count-up numbers remain: every animated stat was cut, so nothing on the
 * page can render "0" at rest in a screenshot or PDF export.
 *
 * SPACING: GAP=96 / RULE_PAD=48 / HEAD_GAP=48 / SPLIT=64 / BLOCK=32.
 *
 * VISUAL SYSTEM (settled 2026-07-25). The page was 82% white with the brand
 * colour on 0.4% of painted area, which read pale and blocky. Fixed WITHOUT
 * touching the wireframes: they stay grey on purpose so they read as process
 * rather than as attempts at final UI. NEVER colour the artefact; colour the
 * surface behind it. Three devices only:
 *   Canvas  deep navy panel every low-fi wireframe sits on. Captions inside a
 *           Canvas must be passed captionColor={ON_DARK} or they vanish.
 *   Band    full-bleed navy act divider. ONLY ever carries a line already
 *           earned on the page; a band with weak copy is worse than no band.
 *           There is exactly one, between §02 and §03. Do not add filler bands.
 *   GHOST   large translucent chapter numeral in the Head left column.
 *
 * LENGTH (settled, trimmed repeatedly for interview use). Removed and NOT to
 * be reinstated: "expected outcomes" incl. the animated 80% (arithmetic on an
 * untested design), journey notes that restated their own diagrams, §01 market
 * stats (borrowed HDFC scale), the three "rules that followed" (already shown
 * by the IA map and concept diagram), the constraints block, the whole
 * subscriptions chapter, and the closing one-liner. Say those out loud in the
 * interview instead. TAP COUNTS are real: spends 2→0, EMI list 3→1, subs
 * nowhere→1. SPEND-PROFILE CARD (§03): stakeholder direction, he designed the
 * UI only, and the copy says so. TONE: no self-praise, no em dashes.
 */
const INK = "#141414"
const MUTED = "#5B5F66"
const FAINT = "#8A8F98"
const LINE = "rgba(20,20,20,0.10)"
const META_LINE = "rgba(20,20,20,0.14)"
const PAPER = "#FFFFFF"
const WASH = "#F6F8FB"
const HDFC = "#004C8F"
const HDFC_SOFT = "rgba(0,76,143,0.06)"
const CANVAS = "#D0DDFC" // soft shade of HDFC blue canvas the low-fi wireframes sit on
const CANVAS_LINE = "rgba(0,76,143,0.10)"
const ON_DARK = "#1E2638" // caption text on CANVAS
const GHOST = "rgba(0,76,143,0.14)" // ghosted chapter numeral

const WB = "#EBEFF4"
const WB2 = "#DCE3EB"
const WLN = "#E4E9EF"
const WINK = "#7C8896"
const WSUB = "#A9B4C0"

const HEAD = "'Inter', sans-serif"
const BODY = "'Inter', sans-serif"
const MONO = "'Inter', sans-serif"
const FONTS = ``

const GAP = 96
const RULE_PAD = 48
const HEAD_GAP = 56
const SPLIT = 64
const BLOCK = 42

const FIT_OPTIONS = ["contain", "cover", "fill", "none", "scale-down"]
const FIT_TITLES = ["Contain", "Cover", "Fill", "None", "Scale down"]
const FIT_OPTIONS_I = [
    "inherit",
    "contain",
    "cover",
    "fill",
    "none",
    "scale-down",
]
const FIT_TITLES_I = [
    "Default",
    "Contain",
    "Cover",
    "Fill",
    "None",
    "Scale down",
]

const PLATFORM = [
    [
        "phone",
        "Built for the phone",
        "A progressive web app: it runs in a phone browser, not as something you download and not on desktop. There is no install, so nothing here can send a push notification either.",
    ],
    [
        "lock",
        "Card number and an OTP",
        "That is the only way in. There is no saved session to come back to, so people arrive, check one thing and leave.",
    ],
]

// §02 insight: why these exact three, each broken in its own way
const CONCEPT = [
    [
        "The most needed",
        "Transactions",
        "Not why people open MyCards, but what they need once they do. Most of the apps I studied put recent spends on the first screen. Here it sat two taps deep.",
    ],
    [
        "The most scattered",
        "EMIs",
        "One subject living in three separate places.",
    ],
    [
        "The missing",
        "Subscriptions",
        "A growing spending habit with no screen at all. The brief never asked for this one. I proposed it.",
    ],
]

const DECISIONS = [
    [
        "find",
        "Zero-tap transaction access",
        "Recent transactions are visible immediately on the home screen, removing the extra navigation previously required.",
    ],
    [
        "layers",
        "Single section with 3 tabs",
        "Equal access decided it: no tab is buried under another, and the section stays short enough to sit above the fold.",
    ],
    [
        "spark",
        "A spend summary with personality",
        "During stakeholder reviews the team explored ways to make spending insights more engaging without overwhelming the interface. I translated those discussions into a lightweight spend summary that highlights top spending categories and reflects the kind of spender you have been that month, while fitting naturally within the Overview experience.",
    ],
    [
        "context",
        "Contextual cross-selling for Smart EMI",
        "Eligible spends get a small inline banner, ‘Turn a spend into an EMI’, right in the list instead of a popup. The offer lives where the spending is.",
    ],
]

/* §02 directions. Each: what I assumed going in, what the review changed,
   where it landed. See DIRECTIONS SECTION note at the top of this file. */
const DIRECTIONS = [
    {
        n: "01",
        name: "Bring transactions to the home screen",
        who: "Product discussion",
        assumption:
            "Recent transactions should be immediately visible, because checking a spend is the main reason people open MyCards.",
        discussion:
            "In product discussions we aligned on reducing navigation without adding cognitive load to the home screen. That reinforced prioritising recent transactions over secondary features, and it ruled out simply stacking more onto the page.",
        outcome:
            "Transaction history became one of the primary tabs inside the Overview.",
    },
    {
        n: "02",
        name: "Subscription management",
        who: "Product discussion",
        assumption:
            "A dedicated subscriptions page with controls to manage recurring payments.",
        discussion:
            "Product discussions established that recurring payments are owned across multiple banking systems rather than by MyCards alone. Rather than exposing controls the product could not honour, the design focused on making subscriptions visible while respecting those platform boundaries.",
        outcome:
            "A discoverability layer rather than a full subscription management experience.",
    },
    {
        n: "03",
        name: "Smart EMI placement",
        who: "Engineering and product",
        assumption:
            "A promotional banner for Smart EMI, shown on the screen regardless of the spend.",
        discussion:
            "Discussions with engineering and product established that eligibility depends on backend business rules, so the offer could not be shown universally without advertising something a given transaction might not qualify for.",
        outcome:
            "A contextual inline Smart EMI recommendation, against eligible transactions only.",
    },
]

/* Cross-functional summary that closes the directions block. */
const CROSS_FUNCTIONAL = [
    [
        "Product managers",
        "Refined feature prioritisation for the Overview experience.",
    ],
    [
        "Engineering",
        "Adjusted interactions to align with technical constraints.",
    ],
    [
        "Business stakeholders",
        "Balanced discoverability with cross-selling opportunities.",
    ],
    ["Design team", "Improved information hierarchy and interaction patterns."],
]

/* §02 secondary evidence. PARAPHRASED at pattern level on purpose: these are
   public forum threads, cited as corroboration of the audit, never as research.
   Never quote a user verbatim, never screenshot, never name a username.
   Every url MUST be click-checked before publishing; drop any row that 404s. */
const COMMUNITY = [
    [
        "Recurring payments",
        "Cardholders describing a hunt for where to stop a recurring charge, trying net banking, mobile banking and MyCards in turn before finding it under a separate merchant standing instruction portal.",
        "recur",
    ],
    [
        "Transaction history",
        "Cardholders reporting they could see unbilled and unsettled amounts but could not find a plain list of what they had already spent.",
        "card",
    ],
    [
        "Subscription management",
        "People expecting subscription controls to sit inside MyCards, and being pointed instead to a standing instruction screen somewhere else.",
        "layers",
    ],
]

/* §05: show the row, chip what earned a place on it, one line on why.
   Replaces three paragraphs of description with the artefact itself. */
const ROW_ANATOMY = [
    [
        "Transactions",
        { label: "Online store", sub: "5 Jun", amount: "₹8,620", pill: "EMI" },
        ["Merchant", "Amount", "Date", "On EMI"],
        "In bank records this is a registered merchant string with codes and reference IDs. The row keeps only the part people recognise.",
    ],
    [
        "EMIs",
        {
            label: "Purchase EMI",
            sub: "Next due 5 Jul",
            amount: "₹ ——",
            pill: "4 of 8",
        },
        ["This month, not the total", "Next due", "Instalments left"],
        "An EMI is not one number. Statement PDFs decided which one belongs on the row.",
    ],
    [
        "Subscriptions",
        {
            label: "Service",
            sub: "3 days left",
            amount: "₹ ——",
            pill: "Auto pay",
        },
        ["Service", "Amount", "Days to renewal", "Auto-pay"],
        "Nothing existed to borrow from, so the row answers what someone checks first.",
    ],
]

const JOURNEYS = [
    {
        icon: "find",
        name: "See a recent spend",
        metric: "2 taps → 0 taps",
        before: ["Home", "Manage Card", "Transactions"],
        after: ["Home (Overview)"],
    },
    {
        icon: "card",
        name: "See what you owe on EMIs",
        metric: "3 taps → 1 tap",
        before: ["Home", "Manage Card", "Linked EMI", "EMI List"],
        after: ["Home (Overview)", "EMIs tab"],
    },
    {
        icon: "recur",
        name: "Check a subscription",
        metric: "nowhere → 1 tap",
        before: ["No screen for this"],
        after: ["Home (Overview)", "Subscriptions tab"],
    },
]

const TXN_ROWS = [
    { label: "Online store", sub: "5 Jun", amount: "₹8,620", pill: "EMI" },
    { label: "Food delivery", sub: "5 Jun", amount: "₹1,240" },
    { label: "Streaming", sub: "4 Jun", amount: "₹649" },
    { label: "Fuel", sub: "3 Jun", amount: "₹2,100" },
]

const EMI_ROWS = [
    {
        label: "Purchase EMI",
        sub: "Next due 5 Jul",
        amount: "₹ ——",
        pill: "4 of 8",
    },
    {
        label: "Purchase EMI",
        sub: "Next due 12 Jul",
        amount: "₹ ——",
        pill: "5 of 10",
    },
    {
        label: "Purchase EMI",
        sub: "Next due 18 Jul",
        amount: "₹ ——",
        pill: "3 of 6",
    },
    {
        label: "Purchase EMI",
        sub: "Next due 26 Jul",
        amount: "₹ ——",
        pill: "2 of 6",
    },
]

const SUB_ROWS = [
    { label: "Service", sub: "3 days left", amount: "₹ ——", pill: "Auto pay" },
    { label: "Service", sub: "12 days left", amount: "₹ ——", pill: "Auto pay" },
    { label: "Service", sub: "18 days left", amount: "₹ ——" },
    { label: "Service", sub: "26 days left", amount: "₹ ——", pill: "Auto pay" },
]

const APPS = [
    { name: "CRED", fit: "inherit", pad: -1 },
    { name: "Axis", fit: "inherit", pad: -1 },
    { name: "Kotak", fit: "inherit", pad: -1 },
    { name: "IND Money", fit: "inherit", pad: -1 },
    { name: "AU Small Finance Bank", fit: "inherit", pad: -1 },
    { name: "ICICI", fit: "inherit", pad: -1 },
]

const ALSO = [
    [
        "Digital banking journeys",
        "Mapped how people withdraw and transfer money, including the awkward cases like several accounts on one card.",
    ],
    [
        "Web statements",
        "Worked out the structure, then designed listing and detail pages for savings, current, fixed and recurring deposits.",
    ],
    [
        "Email statements",
        "Redesigned the template and replaced dense blocks of text with simple graphics.",
    ],
    ["Design system", "Documented the icon set and how it should be used."],
    [
        "AI in the workflow",
        "Tried AI tools for early prototyping and for keeping documentation up to date.",
    ],
]

function initials(name: string = "") {
    const clean = String(name).trim()
    if (!clean) return "?"
    return clean.slice(0, 2).toUpperCase()
}

// ── scroll reveal ─────────────────────────────────────────────
function Reveal({ children, delay = 0, style }: any) {
    const ref = React.useRef<HTMLDivElement>(null)
    const [shown, setShown] = React.useState(false)
    React.useEffect(() => {
        const el = ref.current
        if (!el || typeof IntersectionObserver === "undefined") {
            setShown(true)
            return
        }
        const io = new IntersectionObserver(
            (es) =>
                es.forEach((e) => e.intersectionRatio > 0.1 && setShown(true)),
            { threshold: [0, 0.1] }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])
    return (
        <div
            ref={ref}
            style={{
                opacity: shown ? 1 : 0,
                transform: shown ? "translateY(0)" : "translateY(20px)",
                transition: `opacity .6s ${delay}s cubic-bezier(.2,.7,.2,1), transform .6s ${delay}s cubic-bezier(.2,.7,.2,1)`,
                ...style,
            }}
        >
            {children}
        </div>
    )
}

function Head({ n, kicker, title, body, accent }: any) {
    return (
        <Reveal>
            <header className="mch">
                <div>
                    {n ? (
                        <div
                            aria-hidden
                            style={{
                                fontFamily: HEAD,
                                fontWeight: 700,
                                fontSize: "clamp(46px,6.2vw,76px)",
                                lineHeight: 0.82,
                                letterSpacing: "-0.05em",
                                color: GHOST,
                                marginBottom: 14,
                            }}
                        >
                            {n}
                        </div>
                    ) : null}
                    <span className="mch-l mch-num" style={{ color: accent }}>
                        {n ? `Chapter ${n}` : kicker}
                    </span>
                    {n && kicker ? (
                        <span
                            className="mch-l mch-sub"
                            style={{ color: FAINT }}
                        >
                            {kicker}
                        </span>
                    ) : null}
                </div>
                <div className="mch-copy">
                    <h2
                        className="mch-h2"
                        style={{ fontFamily: HEAD, color: INK }}
                    >
                        {title}
                    </h2>
                    {body ? (
                        <p
                            className="mch-p"
                            style={{
                                fontFamily: BODY,
                                color: MUTED,
                                maxWidth: 680,
                            }}
                        >
                            {body}
                        </p>
                    ) : null}
                </div>
            </header>
        </Reveal>
    )
}

function Sec({ children, accent, hero, first }: any) {
    return (
        <section style={{ paddingTop: first ? 0 : GAP }}>
            <div className="mc-wrap">
                <div
                    style={{
                        borderTop: hero
                            ? `2px solid ${accent}`
                            : `1px solid ${LINE}`,
                        paddingTop: RULE_PAD,
                    }}
                >
                    {children}
                </div>
            </div>
        </section>
    )
}

function MetaRow({
    items,
    fontFamily = BODY,
    itemMinWidth = 150,
    gap = 16,
}: any) {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: `repeat(auto-fill, minmax(${itemMinWidth}px, 1fr))`,
                gridAutoRows: "1fr",
                gap,
                alignItems: "stretch",
                width: "100%",
            }}
        >
            {items.map((it: any, i: number) => (
                <div
                    key={i}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        minWidth: 0,
                    }}
                >
                    <div
                        style={{
                            width: 56,
                            height: 14,
                            flexShrink: 0,
                            background: PAPER,
                            borderRadius: "8px 8px 0px 0px",
                            borderTop: `1px solid ${META_LINE}`,
                            borderLeft: `1px solid ${META_LINE}`,
                            borderRight: `1px solid ${META_LINE}`,
                            boxSizing: "border-box",
                        }}
                    />
                    <div
                        style={{
                            flex: 1,
                            background: PAPER,
                            border: `1px solid ${META_LINE}`,
                            borderRadius: "0px 12px 12px 12px",
                            padding: "14px 16px",
                            boxSizing: "border-box",
                            minWidth: 0,
                        }}
                    >
                        <div
                            style={{
                                fontFamily,
                                fontSize: 11,
                                fontWeight: 600,
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                                color: FAINT,
                                marginBottom: 8,
                            }}
                        >
                            {it.label}
                        </div>
                        <div
                            style={{
                                fontFamily,
                                fontSize: 16,
                                fontWeight: 500,
                                lineHeight: 1.3,
                                letterSpacing: "-0.01em",
                                color: INK,
                                overflowWrap: "break-word",
                            }}
                        >
                            {it.value}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

function AppTile({ app, size = 72, fit = "contain", pad = 0, accent }: any) {
    const src = app?.logo?.src
    const itemFit = app?.fit && app.fit !== "inherit" ? app.fit : fit
    const itemPad = typeof app?.pad === "number" && app.pad >= 0 ? app.pad : pad
    const radius = Math.round(size * 0.26)
    const innerRadius = Math.max(radius - itemPad, 4)
    return (
        <div
            style={{
                width: Math.max(size + 36, 104),
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
            }}
        >
            <div
                style={{
                    width: size,
                    height: size,
                    borderRadius: radius,
                    border: `1px solid ${LINE}`,
                    background: PAPER,
                    boxShadow: "0 2px 10px rgba(20,30,50,0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    flexShrink: 0,
                    boxSizing: "border-box",
                    padding: src ? itemPad : 0,
                }}
            >
                {src ? (
                    <img loading="lazy" decoding="async"
                        src={src}
                        srcSet={app.logo.srcSet}
                        alt=""
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: itemFit,
                            borderRadius: innerRadius,
                            display: "block",
                        }}
                    />
                ) : (
                    <span
                        style={{
                            fontFamily: HEAD,
                            fontSize: Math.round(size * 0.32),
                            fontWeight: 600,
                            letterSpacing: "-0.01em",
                            color: accent,
                        }}
                    >
                        {initials(app?.name)}
                    </span>
                )}
            </div>
            <span
                style={{
                    fontFamily: BODY,
                    fontSize: 13,
                    lineHeight: 1.35,
                    fontWeight: 500,
                    color: MUTED,
                    textAlign: "center",
                    overflowWrap: "break-word",
                }}
            >
                {app?.name}
            </span>
        </div>
    )
}

function Eyebrow({ children, accent }: any) {
    return (
        <span
            style={{
                fontFamily: MONO,
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: accent,
            }}
        >
            {children}
        </span>
    )
}
function SubHead({ title, body, accent, eyebrow }: any) {
    return (
        <>
            {eyebrow ? <Eyebrow accent={accent}>{eyebrow}</Eyebrow> : null}
            <h3
                style={{
                    fontFamily: HEAD,
                    fontWeight: 600,
                    fontSize: "clamp(19px,2.4vw,25px)",
                    color: INK,
                    margin: "14px 0 12px",
                    letterSpacing: "-0.02em",
                    maxWidth: 820,
                    lineHeight: 1.2,
                }}
            >
                {title}
            </h3>
            {body ? (
                <p
                    style={{
                        fontFamily: BODY,
                        fontSize: 16.5,
                        lineHeight: 1.75,
                        color: MUTED,
                        margin: 0,
                        maxWidth: 680,
                    }}
                >
                    {body}
                </p>
            ) : null}
        </>
    )
}

function Glyph({ name, c = HDFC, s = 22 }: any) {
    const p: any = {
        nav: (
            <>
                <path
                    d="M4 6h16M6 12h12M9 18h6"
                    stroke={c}
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            </>
        ),
        find: (
            <>
                <circle
                    cx="10.5"
                    cy="10.5"
                    r="6.5"
                    stroke={c}
                    strokeWidth="2"
                />
                <path
                    d="M15.5 15.5L21 21"
                    stroke={c}
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            </>
        ),
        context: (
            <>
                <path
                    d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"
                    stroke={c}
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
                <circle cx="12" cy="10" r="2.4" fill={c} />
            </>
        ),
        check: (
            <>
                <path
                    d="M5 12.5l4 4 10-10.5"
                    stroke={c}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </>
        ),
        card: (
            <>
                <rect
                    x="3"
                    y="6"
                    width="18"
                    height="12"
                    rx="2.5"
                    stroke={c}
                    strokeWidth="2"
                />
                <path d="M3 10h18" stroke={c} strokeWidth="2" />
            </>
        ),
        empty: (
            <>
                <rect
                    x="4"
                    y="4"
                    width="16"
                    height="16"
                    rx="3"
                    stroke={c}
                    strokeWidth="2"
                    strokeDasharray="3 3"
                />
            </>
        ),
        recur: (
            <>
                <path
                    d="M19.5 12a7.5 7.5 0 11-2.2-5.3"
                    stroke={c}
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <path
                    d="M18 3.2v3.8h-3.8"
                    stroke={c}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </>
        ),
        lock: (
            <>
                <rect
                    x="4"
                    y="10"
                    width="16"
                    height="10"
                    rx="2"
                    stroke={c}
                    strokeWidth="1.9"
                />
                <path d="M8 10V7a4 4 0 018 0v3" stroke={c} strokeWidth="1.9" />
            </>
        ),
        layers: (
            <>
                <path
                    d="M12 3l9 5-9 5-9-5 9-5z"
                    stroke={c}
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                />
                <path
                    d="M3 13l9 5 9-5"
                    stroke={c}
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                />
            </>
        ),
        image: (
            <>
                <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2.5"
                    stroke={c}
                    strokeWidth="1.9"
                />
                <circle cx="8.5" cy="10" r="1.6" fill={c} />
                <path
                    d="M4 17l5-4.5 4 3 3-2.5 4 4"
                    stroke={c}
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                />
            </>
        ),
        bell: (
            <>
                <path
                    d="M18 15v-4a6 6 0 10-12 0v4l-1.5 3h15L18 15z"
                    stroke={c}
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                />
                <path
                    d="M10 21h4"
                    stroke={c}
                    strokeWidth="1.9"
                    strokeLinecap="round"
                />
            </>
        ),
        phone: (
            <>
                <rect
                    x="6.5"
                    y="2.5"
                    width="11"
                    height="19"
                    rx="2.6"
                    stroke={c}
                    strokeWidth="1.9"
                />
                <path
                    d="M10.5 5.5h3"
                    stroke={c}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                />
                <path
                    d="M10.8 18.8h2.4"
                    stroke={c}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                />
            </>
        ),
        spark: (
            <>
                <path
                    d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"
                    stroke={c}
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                />
                <circle cx="18.5" cy="17.5" r="1.6" fill={c} />
            </>
        ),
        doc: (
            <>
                <path
                    d="M7 3h7l4 4v14H7V3z"
                    stroke={c}
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                />
                <path
                    d="M14 3v4h4"
                    stroke={c}
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                />
                <path
                    d="M9.5 12h5M9.5 15.5h5"
                    stroke={c}
                    strokeWidth="1.7"
                    strokeLinecap="round"
                />
            </>
        ),
    }
    return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
            {p[name]}
        </svg>
    )
}

function IconSlot({
    img,
    fit = "contain",
    pad = 0,
    name,
    accent,
    box = 44,
    s = 22,
}: any) {
    const src = img?.src
    const radius = 12
    return (
        <div
            style={{
                width: box,
                height: box,
                borderRadius: radius,
                background: HDFC_SOFT,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                flexShrink: 0,
                boxSizing: "border-box",
                padding: src ? pad : 0,
            }}
        >
            {src ? (
                <img loading="lazy" decoding="async"
                    src={src}
                    srcSet={img?.srcSet}
                    alt=""
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: fit,
                        borderRadius: Math.max(radius - pad, 3),
                        display: "block",
                    }}
                />
            ) : (
                <Glyph name={name} c={accent} s={s} />
            )}
        </div>
    )
}

/* ══════ LOW-FIDELITY WIREFRAME KIT ══════ */

function WL({ children, s = 8.5, c = WSUB, w = 600, mt = 0 }: any) {
    return (
        <div
            style={{
                fontFamily: MONO,
                fontSize: s,
                fontWeight: w,
                color: c,
                letterSpacing: "0.03em",
                marginTop: mt,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
            }}
        >
            {children}
        </div>
    )
}
function WSq({ s = 26, c = WB, r = 8 }: any) {
    return (
        <div
            style={{
                width: s,
                height: s,
                background: c,
                borderRadius: r,
                flexShrink: 0,
            }}
        />
    )
}
function WPill({ label, active, onClick }: any) {
    return (
        <div
            onClick={onClick}
            style={{
                flex: 1,
                height: 24,
                borderRadius: 999,
                background: active ? "#8D98A5" : WB,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: onClick ? "pointer" : "default",
                transition: "background .25s ease",
            }}
        >
            <span
                style={{
                    fontFamily: MONO,
                    fontSize: 7.5,
                    fontWeight: 700,
                    color: active ? "#fff" : "#96A2AF",
                    whiteSpace: "nowrap",
                }}
            >
                {label}
            </span>
        </div>
    )
}
function WRow({ label, sub, amount, pill, first }: any) {
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "8px 0",
                borderTop: first ? "none" : `1px solid ${WLN}`,
            }}
        >
            <WSq s={24} />
            <div style={{ flex: 1, minWidth: 0 }}>
                <WL s={9.5} c={WINK} w={700}>
                    {label}
                </WL>
                <WL s={8} mt={3}>
                    {sub}
                </WL>
            </div>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: 4,
                }}
            >
                <WL s={9.5} c={WINK} w={700}>
                    {amount}
                </WL>
                {pill ? (
                    <div
                        style={{
                            height: 13,
                            borderRadius: 999,
                            background: WB,
                            border: `1px solid ${WB2}`,
                            padding: "0 6px",
                            display: "flex",
                            alignItems: "center",
                        }}
                    >
                        <span
                            style={{
                                fontFamily: MONO,
                                fontSize: 7,
                                fontWeight: 700,
                                color: WINK,
                                whiteSpace: "nowrap",
                            }}
                        >
                            {pill}
                        </span>
                    </div>
                ) : null}
            </div>
        </div>
    )
}
/* Rich canvas for the low-fi wireframes. The wireframes stay grey on purpose,
   so they read as process, not as attempts at final UI. The contrast comes
   from the surface behind them, never from colouring the artefact. */
function Canvas({ children }: any) {
    return (
        <div
            style={{
                background: CANVAS,
                border: `1px solid ${CANVAS_LINE}`,
                borderRadius: 20,
                padding: "clamp(18px,3vw,30px)",
                boxSizing: "border-box",
            }}
        >
            {children}
        </div>
    )
}

/* Full-bleed act divider. Only ever carries a line already earned on the page. */
function Band({ accent, children }: any) {
    return (
        <section
            style={{ width: "100%", background: "#0A1E33", marginTop: GAP }}
        >
            <div
                className="mc-wrap"
                style={{
                    paddingTop: "clamp(52px,7vw,88px)",
                    paddingBottom: "clamp(52px,7vw,88px)",
                }}
            >
                <div
                    style={{
                        borderLeft: `3px solid ${accent}`,
                        paddingLeft: 24,
                        maxWidth: 820,
                    }}
                >
                    {children}
                </div>
            </div>
        </section>
    )
}

function WPhone({
    children,
    tag,
    caption,
    accent,
    height = 540,
    live,
    captionColor,
}: any) {
    const fill = height === "fill"
    return (
        <figure
            style={{
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                height: fill ? "100%" : undefined,
            }}
        >
            <div
                style={{
                    position: "relative",
                    height: fill ? undefined : height,
                    flex: fill ? 1 : undefined,
                    minHeight: fill ? 480 : undefined,
                    borderRadius: 24,
                    border: `1px solid ${live ? "rgba(0,76,143,0.35)" : LINE}`,
                    background: PAPER,
                    padding: "16px 13px 14px",
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                {children}
                {tag ? (
                    <span
                        style={{
                            position: "absolute",
                            top: 10,
                            right: 10,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            fontFamily: MONO,
                            fontSize: 8.5,
                            fontWeight: 700,
                            letterSpacing: "0.07em",
                            textTransform: "uppercase",
                            color: accent,
                            background: HDFC_SOFT,
                            borderRadius: 999,
                            padding: "3px 8px",
                        }}
                    >
                        {live ? (
                            <span
                                style={{
                                    width: 5,
                                    height: 5,
                                    borderRadius: 999,
                                    background: accent,
                                    animation:
                                        "mcpulse 1.6s ease-in-out infinite",
                                }}
                            />
                        ) : null}
                        {tag}
                    </span>
                ) : null}
            </div>
            {caption ? (
                <figcaption
                    style={{
                        fontFamily: BODY,
                        fontSize: 13,
                        color: captionColor || FAINT,
                        lineHeight: 1.5,
                    }}
                >
                    {caption}
                </figcaption>
            ) : null}
        </figure>
    )
}

// interactive phone: real Transactions / EMIs / Subscriptions tab switching
function WLivePhone({ accent }: any) {
    const [tab, setTab] = React.useState("txn")
    return (
        <>
            <div
                style={{
                    display: "flex",
                    gap: 16,
                    borderBottom: `1px solid ${WLN}`,
                    paddingBottom: 8,
                    marginBottom: 11,
                }}
            >
                <div>
                    <WL s={9} c={WINK} w={700}>
                        Overview
                    </WL>
                    <div
                        style={{
                            height: 2,
                            background: "#8D98A5",
                            borderRadius: 2,
                            marginTop: 6,
                        }}
                    />
                </div>
                <WL s={9}>Milestones</WL>
                <WL s={9}>Privileges</WL>
            </div>

            <div
                style={{
                    border: `1px solid ${WLN}`,
                    borderRadius: 12,
                    padding: 11,
                    marginBottom: 10,
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                }}
            >
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                        style={{
                            display: "inline-flex",
                            background: WB,
                            borderRadius: 999,
                            padding: "3px 8px",
                            marginBottom: 7,
                        }}
                    >
                        <WL s={7.5}>Spender profile</WL>
                    </div>
                    <WL s={10} c={WINK} w={700}>
                        A category is up
                    </WL>
                    <WL s={10} c={WINK} w={700} mt={2}>
                        this month
                    </WL>
                    <WL s={8} mt={7}>
                        View full analysis ›
                    </WL>
                </div>
                <div
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: 999,
                        background: WB,
                        flexShrink: 0,
                    }}
                />
            </div>
            <div style={{ display: "flex", gap: 6, marginBottom: 11 }}>
                {["Category", "Category", "Category"].map((l, i) => (
                    <div
                        key={i}
                        style={{
                            flex: 1,
                            background: WB,
                            borderRadius: 9,
                            padding: "8px 7px",
                            minWidth: 0,
                        }}
                    >
                        <WL s={7.5}>{l}</WL>
                        <WL s={9} c={WINK} w={700} mt={4}>
                            ₹ ——
                        </WL>
                    </div>
                ))}
            </div>

            <div style={{ display: "flex", gap: 5, marginBottom: 5 }}>
                <WPill
                    label="Transactions"
                    active={tab === "txn"}
                    onClick={() => setTab("txn")}
                />
                <WPill
                    label="EMIs"
                    active={tab === "emis"}
                    onClick={() => setTab("emis")}
                />
                <WPill
                    label="Subscriptions"
                    active={tab === "subs"}
                    onClick={() => setTab("subs")}
                />
            </div>

            {tab === "txn" ? (
                <>
                    <div style={{ flex: 1 }}>
                        {TXN_ROWS.slice(0, 3).map((r, i) => (
                            <WRow key={i} first={i === 0} {...r} />
                        ))}
                    </div>
                    <div
                        style={{
                            border: `1px solid ${WLN}`,
                            borderRadius: 11,
                            padding: 10,
                            display: "flex",
                            gap: 9,
                            alignItems: "center",
                            marginTop: 8,
                        }}
                    >
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <WL s={9} c={WINK} w={700}>
                                Turn a spend into an EMI
                            </WL>
                            <WL s={7.5} mt={4}>
                                Eligible purchases
                            </WL>
                        </div>
                        <div
                            style={{
                                width: 22,
                                height: 22,
                                borderRadius: 999,
                                background: WB,
                            }}
                        />
                    </div>
                </>
            ) : null}

            {tab === "emis" ? (
                <div
                    style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <div style={{ flex: 1 }}>
                        {EMI_ROWS.slice(0, 3).map((r, i) => (
                            <WRow key={i} first={i === 0} {...r} />
                        ))}
                    </div>
                    <div
                        style={{
                            borderTop: `1px solid ${WLN}`,
                            paddingTop: 9,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 5,
                        }}
                    >
                        <WL s={8.5} c={WINK} w={700}>
                            3 active · ₹ —— / month
                        </WL>
                        <WL s={8} c={WINK} w={700}>
                            View all ›
                        </WL>
                    </div>
                </div>
            ) : null}

            {tab === "subs" ? (
                <div
                    style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <div style={{ flex: 1 }}>
                        {SUB_ROWS.slice(0, 3).map((r, i) => (
                            <WRow key={i} first={i === 0} {...r} />
                        ))}
                    </div>
                    <div
                        style={{
                            borderTop: `1px solid ${WLN}`,
                            paddingTop: 9,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 5,
                        }}
                    >
                        <WL s={8.5} c={WINK} w={700}>
                            3 active · ₹ —— / month
                        </WL>
                        <WL s={8} c={WINK} w={700}>
                            View all ›
                        </WL>
                    </div>
                </div>
            ) : null}
        </>
    )
}

function WStackedOverview() {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 2,
                }}
            >
                <WSq s={16} r={5} />
                <WL s={9} c={WINK} w={700}>
                    My cards
                </WL>
                <div style={{ flex: 1 }} />
                <WSq s={16} r={5} />
            </div>
            <div
                style={{
                    height: 44,
                    borderRadius: 10,
                    background: WB2,
                    padding: "7px 10px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                }}
            >
                <WL s={8.5} c="#8A97A5" w={700}>
                    Card
                </WL>
                <WL s={7.5} c="#9BA7B4">
                    •••• ••••
                </WL>
            </div>
            <div
                style={{
                    border: `1px solid ${WLN}`,
                    borderRadius: 9,
                    padding: 7,
                    background: WASH,
                }}
            >
                <WL s={8} c={WINK} w={700}>
                    1. Transactions
                </WL>
                <WRow label="Online store" sub="5 Jun" amount="₹ ——" first />
                <WRow label="Food delivery" sub="5 Jun" amount="₹ ——" />
            </div>
            <div
                style={{
                    border: `1px solid ${WLN}`,
                    borderRadius: 9,
                    padding: 7,
                    background: WASH,
                }}
            >
                <WL s={8} c={WINK} w={700}>
                    2. Active EMIs
                </WL>
                <WRow
                    label="Purchase EMI"
                    sub="Next due"
                    amount="₹ ——"
                    pill="4 of 8"
                    first
                />
            </div>
            <div
                style={{
                    border: `1px solid ${WLN}`,
                    borderRadius: 9,
                    padding: 7,
                    background: WASH,
                }}
            >
                <WL s={8} c={WINK} w={700}>
                    3. Subscriptions
                </WL>
                <WRow
                    label="Service"
                    sub="3 days left"
                    amount="₹ ——"
                    pill="Auto pay"
                    first
                />
            </div>
        </div>
    )
}

function WOverview({ variant = "a" }: any) {
    const isA = variant === "a"
    return (
        <>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 10,
                }}
            >
                <WSq s={16} r={5} />
                <WL s={9} c={WINK} w={700}>
                    My cards
                </WL>
                <div style={{ flex: 1 }} />
                <WSq s={16} r={5} />
            </div>
            <div
                style={{
                    height: isA ? 80 : 46,
                    borderRadius: 12,
                    background: WB2,
                    border: `1px solid ${WB2}`,
                    padding: "10px 12px",
                    marginBottom: 10,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                }}
            >
                <WL s={9} c="#8A97A5" w={700}>
                    Card
                </WL>
                <WL s={8} c="#9BA7B4">
                    •••• ••••
                </WL>
            </div>
            {isA ? (
                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                    {[
                        ["Amount due", "₹ ——"],
                        ["Available limit", "₹ ——"],
                    ].map(([l, v], i) => (
                        <div
                            key={i}
                            style={{
                                flex: 1,
                                background: WB,
                                borderRadius: 10,
                                padding: "9px 10px",
                            }}
                        >
                            <WL s={8}>{l}</WL>
                            <WL s={11} c={WINK} w={700} mt={5}>
                                {v}
                            </WL>
                        </div>
                    ))}
                </div>
            ) : (
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        background: WB,
                        borderRadius: 9,
                        padding: "7px 10px",
                        marginBottom: 10,
                    }}
                >
                    <WL s={8}>Amount due</WL>
                    <WL s={8}>Available limit</WL>
                </div>
            )}
            <div style={{ display: "flex", gap: 5, marginBottom: 5 }}>
                <WPill label="Transactions" active />
                <WPill label="EMIs" />
                <WPill label="Subscriptions" />
            </div>
            <div style={{ flex: 1, overflow: "hidden" }}>
                {(isA ? TXN_ROWS.slice(0, 3) : TXN_ROWS).map((r, i) => (
                    <WRow key={i} first={i === 0} {...r} />
                ))}
            </div>
        </>
    )
}

// one tab view at a chosen state (0 / 1 / many). Pills are fixed per tab;
// the shared control in WStatesDemo drives `count` for all three at once.
const STATE_CFG: any = {
    txn: {
        pills: ["Transactions", "EMIs", "Subscriptions"],
        activeIdx: 0,
        rows: TXN_ROWS,
        emptyTitle: "No spends yet",
        emptyBody: "Transactions on this card will show up here.",
        cta: null,
        footer: (n: number) => `${n} spends this month`,
    },
    emis: {
        pills: ["Transactions", "EMIs", "Subscriptions"],
        activeIdx: 1,
        rows: EMI_ROWS,
        emptyTitle: "No active plans yet",
        emptyBody: "Eligible purchases can be split into monthly instalments.",
        cta: "See options",
        footer: (n: number) => `${n} active · ₹ —— / month`,
    },
    subs: {
        pills: ["Transactions", "EMIs", "Subscriptions"],
        activeIdx: 2,
        rows: SUB_ROWS,
        emptyTitle: "Nothing here yet",
        emptyBody: "Anything that bills you regularly will show up here.",
        cta: "How it works",
        footer: (n: number) => `${n} active · ₹ —— / month`,
    },
}

function WStateTab({ tab, count }: any) {
    const cfg = STATE_CFG[tab] || STATE_CFG.emis
    return (
        <>
            <WL s={10} c={WINK} w={700}>
                Overview
            </WL>
            <div style={{ display: "flex", gap: 5, margin: "11px 0 10px" }}>
                {cfg.pills.map((p: string, i: number) => (
                    <WPill key={p} label={p} active={i === cfg.activeIdx} />
                ))}
            </div>
            {count === 0 ? (
                <div
                    style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 7,
                        padding: "0 10px",
                        textAlign: "center",
                    }}
                >
                    <div
                        style={{
                            width: 50,
                            height: 40,
                            borderRadius: 10,
                            border: `1.5px dashed #C6D0DB`,
                            marginBottom: 5,
                        }}
                    />
                    <WL s={10} c={WINK} w={700}>
                        {cfg.emptyTitle}
                    </WL>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 8,
                            color: WSUB,
                            lineHeight: 1.5,
                            whiteSpace: "normal",
                        }}
                    >
                        {cfg.emptyBody}
                    </div>
                    {cfg.cta ? (
                        <div
                            style={{
                                height: 24,
                                borderRadius: 999,
                                background: "#8D98A5",
                                padding: "0 13px",
                                display: "flex",
                                alignItems: "center",
                                marginTop: 7,
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: MONO,
                                    fontSize: 7.5,
                                    fontWeight: 700,
                                    color: "#fff",
                                }}
                            >
                                {cfg.cta}
                            </span>
                        </div>
                    ) : null}
                </div>
            ) : (
                <div style={{ flex: 1 }}>
                    {cfg.rows.slice(0, count).map((r: any, i: number) => (
                        <WRow key={i} first={i === 0} {...r} />
                    ))}
                    {count === 1 ? (
                        <div
                            style={{
                                marginTop: 11,
                                border: `1px dashed #D5DCE4`,
                                borderRadius: 10,
                                padding: "12px 10px",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                gap: 5,
                                textAlign: "center",
                            }}
                        >
                            <div
                                style={{
                                    width: 30,
                                    height: 24,
                                    borderRadius: 6,
                                    border: `1.5px dashed #CBD5DF`,
                                    marginBottom: 2,
                                }}
                            />
                            <WL s={8.5} c={WINK} w={700}>
                                That's the only one
                            </WL>
                            <div
                                style={{
                                    fontFamily: MONO,
                                    fontSize: 7.5,
                                    color: WSUB,
                                    lineHeight: 1.5,
                                    whiteSpace: "normal",
                                }}
                            >
                                More will appear here as you add them.
                            </div>
                        </div>
                    ) : null}
                </div>
            )}
            {count > 0 ? (
                <div
                    style={{
                        borderTop: `1px solid ${WLN}`,
                        marginTop: 8,
                        paddingTop: 9,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 5,
                    }}
                >
                    <WL s={8.5} c={WINK} w={700}>
                        {cfg.footer(count)}
                    </WL>
                    <WL s={8} c={WINK} w={700}>
                        View all ›
                    </WL>
                </div>
            ) : null}
        </>
    )
}

// one shared control, three phones: every tab adapts to the chosen state
function WStatesDemo({ accent }: any) {
    const [count, setCount] = React.useState(0)
    const options = [
        { n: 0, label: "Nothing yet" },
        { n: 1, label: "One item" },
        { n: 4, label: "A full list" },
    ]
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div
                style={{
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap",
                    justifyContent: "center",
                }}
            >
                {options.map((o) => (
                    <button
                        key={o.n}
                        onClick={() => setCount(o.n)}
                        style={{
                            fontFamily: MONO,
                            fontSize: 12.5,
                            fontWeight: 600,
                            color: count === o.n ? "#FFFFFF" : INK,
                            background: count === o.n ? accent : PAPER,
                            border: `1px solid ${count === o.n ? accent : META_LINE}`,
                            borderRadius: 999,
                            padding: "8px 16px",
                            cursor: "pointer",
                            transition: "all .25s ease",
                        }}
                    >
                        {o.label}
                    </button>
                ))}
            </div>
            <div className="mc-3">
                <WPhone accent={accent} height={460} tag="Transactions">
                    <WStateTab tab="txn" count={count} />
                </WPhone>
                <WPhone accent={accent} height={460} tag="EMIs">
                    <WStateTab tab="emis" count={count} />
                </WPhone>
                <WPhone accent={accent} height={460} tag="Subscriptions">
                    <WStateTab tab="subs" count={count} />
                </WPhone>
            </div>
            <div
                style={{
                    fontFamily: BODY,
                    fontSize: 13,
                    color: ON_DARK,
                    textAlign: "center",
                    lineHeight: 1.5,
                }}
            >
                One control, three tabs: every view was designed for all three
                moments.
            </div>
        </div>
    )
}

/* ── auto-playing journey demo: old 3-tap path vs new 1-tap path ── */

function WNavRow({ label, hot, accent, first }: any) {
    return (
        <div
            style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "12px 2px",
                borderTop: first ? "none" : `1px solid ${WLN}`,
                background: hot ? "rgba(0,76,143,0.05)" : "transparent",
                borderRadius: 6,
                transition: "background .3s ease",
            }}
        >
            <WSq s={20} r={6} />
            <WL s={9.5} c={hot ? "#5B6B7C" : WINK} w={700}>
                {label}
            </WL>
            <div style={{ flex: 1 }} />
            <WL s={9} c={WSUB}>
                ›
            </WL>
            {hot ? (
                <span
                    style={{
                        position: "absolute",
                        right: 22,
                        top: "50%",
                        marginTop: -7,
                        width: 14,
                        height: 14,
                        borderRadius: 999,
                        background: "rgba(0,76,143,0.25)",
                        border: `2px solid ${accent}`,
                        animation: "mctap .9s ease-in-out infinite",
                    }}
                />
            ) : null}
        </div>
    )
}

function WJourneyDemo({ accent }: any) {
    const [step, setStep] = React.useState(0)
    const [running, setRunning] = React.useState(false)
    const hostRef = React.useRef<HTMLDivElement>(null)

    // 0 home(old) 1 manage card 2 linked emi 3 emi list · 4 new home 5 emis tab
    const DUR = [1700, 1700, 1700, 2600, 2000, 3000]

    React.useEffect(() => {
        const el = hostRef.current
        if (!el || typeof IntersectionObserver === "undefined") {
            setRunning(true)
            return
        }
        const io = new IntersectionObserver(
            (es) => {
                es.forEach((e) => setRunning(e.intersectionRatio > 0.2))
            },
            { threshold: [0, 0.2] }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])

    React.useEffect(() => {
        if (!running) return
        const t = setTimeout(() => setStep((s) => (s + 1) % 6), DUR[step])
        return () => clearTimeout(t)
    }, [step, running])

    const old = step <= 3
    const taps = step <= 2 ? step : step === 3 ? 3 : step === 4 ? 0 : 1

    return (
        <div ref={hostRef}>
            <WPhone
                accent={accent}
                height={560}
                tag="Auto demo"
                live
                caption="On loop: the old path to the EMI list (3 taps), then the same job in the new structure (1 tap)."
                captionColor={ON_DARK}
            >
                <div
                    key={step}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        flex: 1,
                        animation: "mcslide .38s cubic-bezier(.2,.7,.2,1)",
                    }}
                >
                    {step === 0 ? (
                        <>
                            <WL s={10} c={WINK} w={700}>
                                MyCards · Home
                            </WL>
                            <div
                                style={{
                                    height: 52,
                                    borderRadius: 10,
                                    background: WB2,
                                    margin: "12px 0",
                                    padding: "8px 10px",
                                }}
                            >
                                <WL s={8.5} c="#8A97A5" w={700}>
                                    Card
                                </WL>
                                <WL s={7.5} c="#9BA7B4" mt={4}>
                                    •••• ••••
                                </WL>
                            </div>
                            <WNavRow
                                label="Manage Card"
                                hot
                                accent={accent}
                                first
                            />
                            <WNavRow label="Bills and Benefits" />
                            <WNavRow label="Rewards" />
                            <WNavRow label="Offers" />
                        </>
                    ) : null}
                    {step === 1 ? (
                        <>
                            <WL s={10} c={WINK} w={700}>
                                ‹ Manage Card
                            </WL>
                            <div style={{ marginTop: 12 }}>
                                <WNavRow label="Card Controls" first />
                                <WNavRow label="Statement" />
                                <WNavRow label="Transactions" />
                                <WNavRow label="Smart EMI" />
                                <WNavRow
                                    label="Linked EMI"
                                    hot
                                    accent={accent}
                                />
                                <WNavRow label="Services" />
                            </div>
                        </>
                    ) : null}
                    {step === 2 ? (
                        <>
                            <WL s={10} c={WINK} w={700}>
                                ‹ Linked EMI
                            </WL>
                            <div style={{ marginTop: 12 }}>
                                <WNavRow label="Spent and Available" first />
                                <WNavRow label="Card number" />
                                <WNavRow label="Fees and Charges" />
                                <WNavRow label="EMI List" hot accent={accent} />
                            </div>
                        </>
                    ) : null}
                    {step === 3 ? (
                        <>
                            <WL s={10} c={WINK} w={700}>
                                ‹ EMI List
                            </WL>
                            <div style={{ flex: 1, marginTop: 8 }}>
                                {EMI_ROWS.map((r, i) => (
                                    <WRow key={i} first={i === 0} {...r} />
                                ))}
                            </div>
                        </>
                    ) : null}
                    {step >= 4 ? (
                        <>
                            <div
                                style={{
                                    display: "flex",
                                    gap: 16,
                                    borderBottom: `1px solid ${WLN}`,
                                    paddingBottom: 8,
                                    marginBottom: 12,
                                }}
                            >
                                <div>
                                    <WL s={9} c={WINK} w={700}>
                                        Overview
                                    </WL>
                                    <div
                                        style={{
                                            height: 2,
                                            background: "#8D98A5",
                                            borderRadius: 2,
                                            marginTop: 6,
                                        }}
                                    />
                                </div>
                                <WL s={9}>Milestones</WL>
                                <WL s={9}>Privileges</WL>
                            </div>
                            <div
                                style={{
                                    height: 52,
                                    borderRadius: 10,
                                    background: WB2,
                                    marginBottom: 12,
                                    padding: "8px 10px",
                                }}
                            >
                                <WL s={8.5} c="#8A97A5" w={700}>
                                    Card
                                </WL>
                                <WL s={7.5} c="#9BA7B4" mt={4}>
                                    •••• ••••
                                </WL>
                            </div>
                            <div
                                style={{
                                    position: "relative",
                                    display: "flex",
                                    gap: 5,
                                    marginBottom: 5,
                                }}
                            >
                                <WPill
                                    label="Transactions"
                                    active={step === 4}
                                />
                                <WPill label="EMIs" active={step === 5} />
                                <WPill label="Subscriptions" />
                                {step === 4 ? (
                                    <span
                                        style={{
                                            position: "absolute",
                                            left: "50%",
                                            top: "50%",
                                            marginTop: -7,
                                            marginLeft: -7,
                                            width: 14,
                                            height: 14,
                                            borderRadius: 999,
                                            background: "rgba(0,76,143,0.25)",
                                            border: `2px solid ${accent}`,
                                            animation:
                                                "mctap .9s ease-in-out infinite",
                                        }}
                                    />
                                ) : null}
                            </div>
                            <div style={{ flex: 1 }}>
                                {(step === 4 ? TXN_ROWS : EMI_ROWS)
                                    .slice(0, 3)
                                    .map((r, i) => (
                                        <WRow key={i} first={i === 0} {...r} />
                                    ))}
                            </div>
                        </>
                    ) : null}
                </div>
                <div
                    style={{
                        position: "absolute",
                        bottom: 12,
                        left: 0,
                        right: 0,
                        display: "flex",
                        justifyContent: "center",
                        pointerEvents: "none",
                    }}
                >
                    <span
                        style={{
                            fontFamily: MONO,
                            fontSize: 9,
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: old ? MUTED : accent,
                            background: old ? "rgba(20,20,20,0.06)" : HDFC_SOFT,
                            borderRadius: 999,
                            padding: "4px 10px",
                        }}
                    >
                        {old
                            ? `Old structure · ${taps} of 3 taps`
                            : step === 4
                              ? "New structure · already home"
                              : "New structure · 1 tap"}
                    </span>
                </div>
            </WPhone>
        </div>
    )
}

function RowAnatomy({ accent }: any) {
    return (
        <div className="mc-3">
            {ROW_ANATOMY.map(([tab, row, parts, note]: any, i: number) => (
                <Reveal key={i} delay={i * 0.06}>
                    <div
                        style={{
                            border: `1px solid ${LINE}`,
                            borderRadius: 16,
                            padding: "18px 16px",
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: 14,
                            boxSizing: "border-box",
                        }}
                    >
                        <div
                            style={{
                                fontFamily: MONO,
                                fontSize: 10,
                                fontWeight: 700,
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                color: accent,
                            }}
                        >
                            {tab}
                        </div>
                        <div
                            style={{
                                border: `1px solid ${WLN}`,
                                borderRadius: 12,
                                padding: "2px 11px 6px",
                                background: PAPER,
                            }}
                        >
                            <WRow first {...row} />
                        </div>
                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 6,
                            }}
                        >
                            {parts.map((p: string, j: number) => (
                                <span
                                    key={j}
                                    style={{
                                        fontFamily: MONO,
                                        fontSize: 10.5,
                                        color: MUTED,
                                        background: WASH,
                                        border: `1px solid ${LINE}`,
                                        borderRadius: 999,
                                        padding: "4px 9px",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    {p}
                                </span>
                            ))}
                        </div>
                        <p
                            style={{
                                fontFamily: BODY,
                                fontSize: 13,
                                lineHeight: 1.6,
                                color: MUTED,
                                margin: 0,
                            }}
                        >
                            {note}
                        </p>
                    </div>
                </Reveal>
            ))}
        </div>
    )
}

/* §02 block: each direction as assumption → stakeholder discussion → outcome,
   closing with the cross-functional summary. See notes at top of file. */
function DirectionStep({ label, body, accent, tone }: any) {
    const isOutcome = tone === "outcome"
    return (
        <div
            style={{
                flex: "1 1 220px",
                minWidth: 210,
                borderLeft: isOutcome
                    ? `2px solid ${accent}`
                    : `1px solid ${LINE}`,
                paddingLeft: 16,
            }}
        >
            <div
                style={{
                    fontFamily: MONO,
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: isOutcome ? accent : FAINT,
                    marginBottom: 8,
                }}
            >
                {label}
            </div>
            <div
                style={{
                    fontFamily: BODY,
                    fontSize: 14.5,
                    lineHeight: 1.62,
                    color: isOutcome ? INK : MUTED,
                }}
            >
                {body}
            </div>
        </div>
    )
}

function DirectionShifts({ accent }: any) {
    return (
        <div>
            {DIRECTIONS.map((d, i) => (
                <Reveal key={d.n} delay={i * 0.05}>
                    <div
                        style={{
                            padding: "28px 0",
                            borderTop: `1px solid ${LINE}`,
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "baseline",
                                gap: 12,
                                flexWrap: "wrap",
                                marginBottom: 18,
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: MONO,
                                    fontSize: 10.5,
                                    letterSpacing: "0.1em",
                                    color: accent,
                                    fontWeight: 700,
                                }}
                            >
                                {d.n}
                            </span>
                            <span
                                style={{
                                    fontFamily: HEAD,
                                    fontSize: 20,
                                    fontWeight: 600,
                                    lineHeight: 1.28,
                                    letterSpacing: "-0.02em",
                                    color: INK,
                                }}
                            >
                                {d.name}
                            </span>
                            <span
                                style={{
                                    marginLeft: "auto",
                                    fontFamily: MONO,
                                    fontSize: 10,
                                    fontWeight: 600,
                                    letterSpacing: "0.08em",
                                    textTransform: "uppercase",
                                    color: accent,
                                    background: HDFC_SOFT,
                                    border: `1px solid rgba(0,76,143,0.20)`,
                                    borderRadius: 999,
                                    padding: "4px 11px",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                {d.who}
                            </span>
                        </div>
                        <div
                            style={{
                                display: "flex",
                                gap: 22,
                                flexWrap: "wrap",
                            }}
                        >
                            <DirectionStep
                                accent={accent}
                                label="Initial assumption"
                                body={d.assumption}
                            />
                            <DirectionStep
                                accent={accent}
                                label="Stakeholder discussion"
                                body={d.discussion}
                            />
                            <DirectionStep
                                accent={accent}
                                tone="outcome"
                                label="Outcome"
                                body={d.outcome}
                            />
                        </div>
                    </div>
                </Reveal>
            ))}
        </div>
    )
}

function CrossFunctional({ accent }: any) {
    return (
        <div
            style={{
                border: `1px solid rgba(0,76,143,0.22)`,
                borderRadius: 16,
                background: HDFC_SOFT,
                padding: "clamp(20px,3vw,28px)",
            }}
        >
            <div
                style={{
                    fontFamily: MONO,
                    fontSize: 10.5,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: accent,
                    marginBottom: 10,
                }}
            >
                Cross-functional collaboration
            </div>
            <p
                style={{
                    fontFamily: BODY,
                    fontSize: 15,
                    lineHeight: 1.7,
                    color: MUTED,
                    margin: "0 0 20px",
                    maxWidth: 640,
                }}
            >
                Throughout the project I presented design explorations in review
                and folded the feedback back into the work.
            </p>
            <div
                style={{
                    border: `1px solid rgba(0,76,143,0.18)`,
                    borderRadius: 12,
                    overflow: "hidden",
                    background: PAPER,
                }}
            >
                {CROSS_FUNCTIONAL.map(([who, what]: any, i: number) => (
                    <div
                        key={i}
                        className="mc-con"
                        style={{
                            padding: "14px 18px",
                            borderTop: i ? `1px solid ${LINE}` : "none",
                        }}
                    >
                        <div
                            style={{
                                fontFamily: HEAD,
                                fontWeight: 600,
                                fontSize: 15,
                                color: INK,
                                letterSpacing: "-0.01em",
                            }}
                        >
                            {who}
                        </div>
                        <div
                            style={{
                                fontFamily: BODY,
                                fontSize: 14,
                                lineHeight: 1.6,
                                color: MUTED,
                            }}
                        >
                            {what}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function Priority({ accent, upfront, detail }: any) {
    return (
        <div className="mc-2e">
            <div
                style={{
                    border: `1px solid rgba(0,76,143,0.22)`,
                    borderRadius: 14,
                    padding: "20px",
                    background: HDFC_SOFT,
                }}
            >
                <div
                    style={{
                        fontFamily: MONO,
                        fontSize: 10.5,
                        fontWeight: 600,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: accent,
                        marginBottom: 12,
                    }}
                >
                    Shown up front
                </div>
                {upfront.map((t: string, i: number) => (
                    <div
                        key={i}
                        style={{
                            display: "flex",
                            gap: 10,
                            alignItems: "flex-start",
                            padding: "7px 0",
                        }}
                    >
                        <span style={{ marginTop: 2, flexShrink: 0 }}>
                            <Glyph name="check" c={accent} s={16} />
                        </span>
                        <span
                            style={{
                                fontFamily: BODY,
                                fontSize: 14.5,
                                lineHeight: 1.5,
                                color: INK,
                            }}
                        >
                            {t}
                        </span>
                    </div>
                ))}
            </div>
            <div
                style={{
                    border: `1px solid ${LINE}`,
                    borderRadius: 14,
                    padding: "20px",
                }}
            >
                <div
                    style={{
                        fontFamily: MONO,
                        fontSize: 10.5,
                        fontWeight: 600,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: FAINT,
                        marginBottom: 12,
                    }}
                >
                    Kept for the detail view
                </div>
                {detail.map((t: string, i: number) => (
                    <div
                        key={i}
                        style={{
                            display: "flex",
                            gap: 10,
                            alignItems: "flex-start",
                            padding: "7px 0",
                        }}
                    >
                        <span
                            style={{
                                marginTop: 7,
                                width: 5,
                                height: 5,
                                borderRadius: 999,
                                background: FAINT,
                                flexShrink: 0,
                            }}
                        />
                        <span
                            style={{
                                fontFamily: BODY,
                                fontSize: 14.5,
                                lineHeight: 1.6,
                                color: MUTED,
                            }}
                        >
                            {t}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

/* ── the current web app's structure as a REAL TREE, traced from the audited
     current-state IA. Expanded only along Transactions + EMI branches;
     everything else collapsed. All labels are customer-visible. ── */

function IANode({ label, hl, accent, dim, note }: any) {
    return (
        <div style={{ position: "relative", paddingLeft: 18, marginTop: 7 }}>
            <span
                style={{
                    position: "absolute",
                    left: 0,
                    top: "50%",
                    width: 12,
                    height: 1,
                    background: "rgba(20,20,20,0.18)",
                }}
            />
            <span
                style={{
                    fontFamily: BODY,
                    fontSize: 13,
                    fontWeight: hl ? 600 : 400,
                    color: hl ? accent : dim ? FAINT : MUTED,
                    background: hl ? HDFC_SOFT : "transparent",
                    border: hl
                        ? `1px solid rgba(0,76,143,0.35)`
                        : "1px solid transparent",
                    borderRadius: 7,
                    padding: hl ? "3px 9px" : "3px 0",
                    display: "inline-block",
                }}
            >
                {label}
            </span>
            {note ? (
                <span
                    style={{
                        fontFamily: MONO,
                        fontSize: 10,
                        color: FAINT,
                        marginLeft: 8,
                    }}
                >
                    {note}
                </span>
            ) : null}
        </div>
    )
}

function IABranch({ title, children }: any) {
    return (
        <div
            style={{
                border: `1px solid ${LINE}`,
                borderRadius: 12,
                padding: "14px 16px 16px",
                background: PAPER,
            }}
        >
            <div
                style={{
                    fontFamily: MONO,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: INK,
                    background: WB,
                    borderRadius: 7,
                    padding: "5px 10px",
                    display: "inline-block",
                }}
            >
                {title}
            </div>
            <div
                style={{
                    borderLeft: "1px solid rgba(20,20,20,0.18)",
                    marginLeft: 7,
                    marginTop: 4,
                    paddingBottom: 2,
                }}
            >
                {children}
            </div>
        </div>
    )
}

function PublicIAMap({ accent }: any) {
    return (
        <div
            style={{
                border: `1px solid ${LINE}`,
                borderRadius: 18,
                background: WASH,
                padding: "clamp(18px,3vw,30px)",
            }}
        >
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                }}
            >
                <span
                    style={{
                        fontFamily: MONO,
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#FFFFFF",
                        background: accent,
                        borderRadius: 8,
                        padding: "7px 16px",
                    }}
                >
                    MyCards · Home
                </span>
                <span
                    style={{
                        width: 1,
                        height: 18,
                        background: "rgba(20,20,20,0.22)",
                    }}
                />
            </div>
            <div className="mc-2e" style={{ alignItems: "start" }}>
                <IABranch title="Manage Card">
                    <IANode label="Card Controls" dim />
                    <IANode label="Statement" dim />
                    <IANode label="Set PIN" dim />
                    <IANode label="Transactions" hl accent={accent} />
                    <div
                        style={{
                            borderLeft: "1px solid rgba(20,20,20,0.14)",
                            marginLeft: 26,
                        }}
                    >
                        <IANode
                            label="Transaction List"
                            note="full merchant name, amounts"
                        />
                    </div>
                    <IANode label="Services" dim />
                    <IANode label="Smart EMI" hl accent={accent} />
                    <div
                        style={{
                            borderLeft: "1px solid rgba(20,20,20,0.14)",
                            marginLeft: 26,
                        }}
                    >
                        <IANode label="Eligible Transactions" />
                    </div>
                    <IANode label="Linked EMI" hl accent={accent} />
                    <div
                        style={{
                            borderLeft: "1px solid rgba(20,20,20,0.14)",
                            marginLeft: 26,
                        }}
                    >
                        <IANode label="Fees and Charges" />
                        <IANode label="EMI List" />
                    </div>
                    <IANode label="Block Card" dim />
                </IABranch>
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 16,
                    }}
                >
                    <IABranch title="Bills and Benefits">
                        <IANode label="Bill Pay" dim />
                        <IANode label="Exclusive Benefits" dim />
                        <IANode label="Shop and Redeem" dim />
                        <IANode label="EMI Calculator" hl accent={accent} />
                        <IANode label="Insurance" dim />
                    </IABranch>
                    <IABranch title="Also at top level">
                        <IANode label="My Cards" dim />
                        <IANode label="Offers" dim />
                        <IANode label="Profile" dim />
                        <IANode
                            label="… more sections, audited in full"
                            dim
                            note="private"
                        />
                    </IABranch>
                    <div
                        style={{
                            border: `1px dashed rgba(20,20,20,0.3)`,
                            borderRadius: 12,
                            padding: "13px 16px",
                        }}
                    >
                        <span
                            style={{
                                fontFamily: BODY,
                                fontSize: 13,
                                fontWeight: 600,
                                color: FAINT,
                            }}
                        >
                            Subscriptions
                        </span>
                        <span
                            style={{
                                fontFamily: BODY,
                                fontSize: 13,
                                color: FAINT,
                            }}
                        >
                            {" "}
                            · no home anywhere in the tree
                        </span>
                        <div
                            style={{
                                fontFamily: BODY,
                                fontSize: 12,
                                lineHeight: 1.5,
                                color: FAINT,
                                marginTop: 7,
                            }}
                        >
                            Managed elsewhere as a standing instruction, in
                            NetBanking and a separate mandate service, never
                            from the card itself.
                        </div>
                    </div>
                </div>
            </div>
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 18,
                    alignItems: "center",
                    marginTop: 20,
                    paddingTop: 14,
                    borderTop: `1px solid ${LINE}`,
                }}
            >
                <span
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 7,
                        fontFamily: BODY,
                        fontSize: 12.5,
                        color: MUTED,
                    }}
                >
                    <span
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: 3,
                            background: HDFC_SOFT,
                            border: `1px solid rgba(0,76,143,0.35)`,
                            display: "inline-block",
                        }}
                    />
                    Where everyday spending lived: four places, three of them
                    EMI
                </span>
                <span
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 7,
                        fontFamily: BODY,
                        fontSize: 12.5,
                        color: MUTED,
                    }}
                >
                    <span
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: 3,
                            border: `1px dashed rgba(20,20,20,0.35)`,
                            display: "inline-block",
                        }}
                    />
                    Not anywhere in MyCards
                </span>
            </div>
        </div>
    )
}

/* ── §02 insight: three problems, each broken differently → one home ── */
function ConceptDiagram({ accent }: any) {
    return (
        <div
            style={{
                border: `1px solid ${LINE}`,
                borderRadius: 18,
                background: WASH,
                padding: "clamp(18px,3vw,30px)",
            }}
        >
            <div className="mc-3">
                {CONCEPT.map(([tag, name, note], i) => (
                    <div
                        key={i}
                        style={{
                            border: `1px solid ${LINE}`,
                            borderRadius: 12,
                            padding: "16px 16px",
                            background: PAPER,
                        }}
                    >
                        <div
                            style={{
                                fontFamily: MONO,
                                fontSize: 10,
                                fontWeight: 700,
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                color: accent,
                                marginBottom: 6,
                            }}
                        >
                            {tag}
                        </div>
                        <div
                            style={{
                                fontFamily: HEAD,
                                fontWeight: 600,
                                fontSize: 16.5,
                                color: INK,
                                letterSpacing: "-0.02em",
                                marginBottom: 5,
                            }}
                        >
                            {name}
                        </div>
                        <div
                            style={{
                                fontFamily: BODY,
                                fontSize: 13,
                                lineHeight: 1.55,
                                color: MUTED,
                            }}
                        >
                            {note}
                        </div>
                    </div>
                ))}
            </div>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    marginTop: 14,
                }}
            >
                <span
                    style={{
                        color: accent,
                        fontFamily: HEAD,
                        fontSize: 20,
                        fontWeight: 700,
                        lineHeight: 1,
                    }}
                >
                    ↓
                </span>
                <div
                    style={{
                        marginTop: 12,
                        background: HDFC_SOFT,
                        border: `1.5px solid rgba(0,76,143,0.30)`,
                        borderRadius: 12,
                        padding: "14px 22px",
                        textAlign: "center",
                        maxWidth: 560,
                    }}
                >
                    <div
                        style={{
                            fontFamily: HEAD,
                            fontWeight: 600,
                            fontSize: 15.5,
                            color: INK,
                            letterSpacing: "-0.01em",
                        }}
                    >
                        Three problems, one shared job: checking your money.
                    </div>
                    <div
                        style={{
                            fontFamily: BODY,
                            fontSize: 13.5,
                            color: MUTED,
                            marginTop: 5,
                        }}
                    >
                        So they got one shared home on the home screen, with a
                        tab each.
                    </div>
                </div>
            </div>
        </div>
    )
}

function PathChip({ children, tone, accent = HDFC }: any) {
    const after = tone === "after"
    return (
        <span
            style={{
                fontFamily: MONO,
                fontSize: 11.5,
                fontWeight: 500,
                lineHeight: 1.4,
                color: after ? accent : MUTED,
                background: after ? HDFC_SOFT : PAPER,
                border: `1px solid ${after ? "rgba(0,76,143,0.28)" : LINE}`,
                borderRadius: 8,
                padding: "6px 10px",
                display: "inline-block",
            }}
        >
            {children}
        </span>
    )
}

function Path({ steps, tone, accent }: any) {
    return (
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                alignItems: "center",
            }}
        >
            {steps.map((s: string, i: number) => (
                <React.Fragment key={i}>
                    {i > 0 ? (
                        <span
                            style={{
                                fontFamily: MONO,
                                fontSize: 12,
                                color: FAINT,
                            }}
                        >
                            ›
                        </span>
                    ) : null}
                    <PathChip tone={tone} accent={accent}>
                        {s}
                    </PathChip>
                </React.Fragment>
            ))}
        </div>
    )
}

function Journey({ icon, name, metric, before, after, note, accent }: any) {
    return (
        <div
            style={{
                border: `1px solid ${LINE}`,
                borderRadius: 16,
                padding: "20px 22px",
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 16,
                    flexWrap: "wrap",
                }}
            >
                <IconSlot name={icon} accent={accent} box={34} s={18} />
                <span
                    style={{
                        fontFamily: HEAD,
                        fontWeight: 600,
                        fontSize: 16.5,
                        color: INK,
                        letterSpacing: "-0.02em",
                    }}
                >
                    {name}
                </span>
                <span
                    style={{
                        marginLeft: "auto",
                        fontFamily: MONO,
                        fontSize: 10.5,
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        color: accent,
                        background: HDFC_SOFT,
                        borderRadius: 999,
                        padding: "4px 11px",
                    }}
                >
                    {metric}
                </span>
            </div>
            <div className="mc-ba">
                <div>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 10,
                            fontWeight: 600,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            color: FAINT,
                            marginBottom: 9,
                        }}
                    >
                        Before
                    </div>
                    <Path steps={before} tone="before" accent={accent} />
                </div>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: accent,
                        fontFamily: HEAD,
                        fontSize: 20,
                        fontWeight: 700,
                    }}
                >
                    →
                </div>
                <div>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 10,
                            fontWeight: 600,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            color: accent,
                            marginBottom: 9,
                        }}
                    >
                        After
                    </div>
                    <Path steps={after} tone="after" accent={accent} />
                </div>
            </div>
            {note ? (
                <p
                    style={{
                        fontFamily: BODY,
                        fontSize: 13.5,
                        lineHeight: 1.6,
                        color: FAINT,
                        margin: "16px 0 0",
                        paddingTop: 14,
                        borderTop: `1px solid ${LINE}`,
                    }}
                >
                    {note}
                </p>
            ) : null}
        </div>
    )
}

function GroupBox({ title, items, dashed }: any) {
    return (
        <div
            style={{
                border: `1px ${dashed ? "dashed" : "solid"} ${dashed ? "rgba(20,20,20,0.22)" : LINE}`,
                borderRadius: 12,
                padding: "13px 14px",
                background: PAPER,
            }}
        >
            <div
                style={{
                    fontFamily: MONO,
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: FAINT,
                    marginBottom: 9,
                }}
            >
                {title}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {items.map((t: string, i: number) => (
                    <span
                        key={i}
                        style={{
                            fontFamily: BODY,
                            fontSize: 13,
                            color: MUTED,
                            background: WASH,
                            border: `1px solid ${LINE}`,
                            borderRadius: 8,
                            padding: "6px 10px",
                        }}
                    >
                        {t}
                    </span>
                ))}
            </div>
        </div>
    )
}

function StructureDiagram({ accent }: any) {
    return (
        <div
            style={{
                border: `1px solid ${LINE}`,
                borderRadius: 18,
                background: WASH,
                padding: "clamp(18px,3vw,30px)",
            }}
        >
            <div className="mc-ba">
                <div>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            color: FAINT,
                            marginBottom: 12,
                        }}
                    >
                        Before · spread out
                    </div>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 10,
                        }}
                    >
                        <GroupBox
                            title="Under Manage Card"
                            items={["Transactions", "Smart EMI", "Linked EMI"]}
                        />
                        <GroupBox
                            title="Under Bills and Benefits"
                            items={["EMI Calculator"]}
                        />
                        <GroupBox
                            title="Nowhere at all"
                            items={["Subscriptions"]}
                            dashed
                        />
                    </div>
                </div>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: accent,
                        fontFamily: HEAD,
                        fontSize: 22,
                        fontWeight: 700,
                    }}
                >
                    →
                </div>
                <div>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            color: accent,
                            marginBottom: 12,
                        }}
                    >
                        After · one overview section
                    </div>
                    <div
                        style={{
                            border: `1.5px solid rgba(0,76,143,0.30)`,
                            borderRadius: 14,
                            padding: "16px",
                            background: PAPER,
                        }}
                    >
                        <div
                            style={{
                                height: 46,
                                borderRadius: 10,
                                background: WB2,
                                marginBottom: 13,
                                display: "flex",
                                alignItems: "center",
                                padding: "0 14px",
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: MONO,
                                    fontSize: 10,
                                    fontWeight: 700,
                                    color: WINK,
                                    letterSpacing: "0.08em",
                                }}
                            >
                                CARD · KEY NUMBERS
                            </span>
                        </div>
                        <div
                            style={{
                                display: "flex",
                                gap: 8,
                                flexWrap: "wrap",
                            }}
                        >
                            {["Transactions", "EMIs", "Subscriptions"].map(
                                (t, i) => (
                                    <span
                                        key={i}
                                        style={{
                                            fontFamily: BODY,
                                            fontSize: 13,
                                            fontWeight: 600,
                                            color: accent,
                                            background: HDFC_SOFT,
                                            border: `1px solid rgba(0,76,143,0.28)`,
                                            borderRadius: 999,
                                            padding: "7px 13px",
                                        }}
                                    >
                                        {t}
                                    </span>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Chapter8Collapsible({ accent }: any) {
    const [open, setOpen] = React.useState(false)
    const [hovered, setHovered] = React.useState(false)
    return (
        <section style={{ paddingTop: GAP }}>
            <div className="mc-wrap">
                <div
                    style={{
                        borderTop: `1px solid ${LINE}`,
                        paddingTop: RULE_PAD,
                    }}
                >
                    <div
                        onClick={() => setOpen(!open)}
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                        style={{
                            cursor: "pointer",
                            userSelect: "none",
                            padding: "16px 20px",
                            margin: "-16px -20px",
                            borderRadius: 16,
                            background: hovered
                                ? "rgba(0,76,143,0.035)"
                                : "transparent",
                            transition: "background 0.25s ease",
                        }}
                        role="button"
                        aria-expanded={open}
                    >
                        <header
                            className="mch"
                            style={{ alignItems: "center" }}
                        >
                            <div>
                                <span
                                    className="mch-l mch-num"
                                    style={{ color: accent }}
                                >
                                    Chapter 07
                                </span>
                                <span
                                    className="mch-l mch-sub"
                                    style={{ color: FAINT }}
                                >
                                    Beyond this project
                                </span>
                            </div>
                            <div
                                className="mch-copy"
                                style={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: 16,
                                }}
                            >
                                <h2
                                    className="mch-h2"
                                    style={{
                                        fontFamily: HEAD,
                                        color: INK,
                                        margin: 0,
                                    }}
                                >
                                    Other things I worked on.
                                </h2>
                                <div
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 999,
                                        background: hovered
                                            ? accent
                                            : HDFC_SOFT,
                                        border: `1px solid ${hovered ? accent : "rgba(0,76,143,0.20)"}`,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        transform: `${open ? "rotate(180deg)" : "rotate(0deg)"} ${hovered ? "scale(1.08)" : "scale(1)"}`,
                                        transition:
                                            "all 0.25s cubic-bezier(.2,.7,.2,1)",
                                        boxShadow: hovered
                                            ? "0 4px 14px rgba(0,76,143,0.20)"
                                            : "none",
                                        flexShrink: 0,
                                    }}
                                >
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke={hovered ? "#FFFFFF" : accent}
                                        strokeWidth="2.4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </div>
                            </div>
                        </header>
                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 8,
                                marginTop: 20,
                            }}
                        >
                            {ALSO.map(([h]: any, i: number) => (
                                <span
                                    key={i}
                                    style={{
                                        fontFamily: MONO,
                                        fontSize: 12,
                                        fontWeight: 500,
                                        color: MUTED,
                                        border: `1px solid ${LINE}`,
                                        borderRadius: 999,
                                        padding: "6px 13px",
                                        background: PAPER,
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    {h}
                                </span>
                            ))}
                        </div>
                    </div>

                    {open ? (
                        <div style={{ marginTop: HEAD_GAP }}>
                            <p
                                style={{
                                    fontFamily: BODY,
                                    fontSize: 16.5,
                                    lineHeight: 1.75,
                                    color: MUTED,
                                    margin: "0 0 24px",
                                    maxWidth: 740,
                                }}
                            >
                                This case study focuses on the new home screen
                                Overview section, because that's the piece I
                                took from start to finish. Alongside it, I
                                worked on:
                            </p>
                            <div className="mc-3">
                                {ALSO.map(([h, b]: any, i: number) => (
                                    <div
                                        key={i}
                                        style={{
                                            border: `1px solid ${LINE}`,
                                            borderRadius: 14,
                                            padding: "20px 18px",
                                            height: "100%",
                                            background: PAPER,
                                        }}
                                    >
                                        <div
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 9,
                                                marginBottom: 8,
                                            }}
                                        >
                                            <Glyph
                                                name="layers"
                                                c={accent}
                                                s={17}
                                            />
                                            <div
                                                style={{
                                                    fontFamily: HEAD,
                                                    fontWeight: 600,
                                                    fontSize: 15.5,
                                                    color: INK,
                                                    letterSpacing: "-0.02em",
                                                }}
                                            >
                                                {h}
                                            </div>
                                        </div>
                                        <p
                                            style={{
                                                fontFamily: BODY,
                                                fontSize: 14,
                                                lineHeight: 1.6,
                                                color: MUTED,
                                                margin: 0,
                                            }}
                                        >
                                            {b}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : null}
                </div>
            </div>
        </section>
    )
}

export default function MyCardsCaseStudy(props: any) {
    const {
        accent = HDFC,
        eyebrow = "HDFC Bank · Product Design · Internship 2026",
        title = "Helping cardholders find what matters most, faster.",
        subtitle = "As a Product Design Intern, I designed a new Overview section on the MyCards home screen, pulling spending and EMIs into one place, and proposing a subscriptions view that didn't exist before.",
        ndaNote = "This case study has been adapted to respect confidentiality. Final visual designs, internal documentation, research findings and business metrics have been omitted or abstracted. The wireframes shown illustrate my design process rather than the final interface.",
        role = "Product Design Intern",
        duration = "2 months · 2026",
        teamLabel = "A team of 3 designers",
        platform = "Mobile web app",
        toolsLabel = "Figma, Claude",
        heroImage,
        heroRatio = 1.6,
        heroFit = "cover",
        heroCaption = "",
        apps = APPS,
        logoFit = "contain",
        tileSize = 72,
        logoPad = 0,
        status = "Parts of this work are being carried forward by the team. Nothing is public yet, so I can't share implementation details or outcomes.",
        maxWidth = 1080,
    } = props

    const heroSrc = heroImage?.src
    const appList = Array.isArray(apps) && apps.length ? apps : APPS

    return (
        <div
            style={{
                width: "100%",
                background: PAPER,
                color: INK,
                boxSizing: "border-box",
            }}
        >
            <style>{FONTS}</style>
            <style>{`
                @keyframes mcpulse { 0%,100% { opacity: 1 } 50% { opacity: .35 } }
                @keyframes mctap { 0%,100% { transform: scale(1); opacity: 1 } 50% { transform: scale(1.35); opacity: .55 } }
                @keyframes mcslide { from { opacity: 0; transform: translateX(16px) } to { opacity: 1; transform: translateX(0) } }
                .mc-wrap{width:100%;max-width:${maxWidth}px;margin:0 auto;padding-inline:clamp(24px,5vw,48px)}
                .mch{display:grid;grid-template-columns:190px minmax(0,1fr);gap:clamp(24px,5vw,72px);align-items:start}
                .mch-l{display:block;font-size:11px;font-weight:650;letter-spacing:.16em;text-transform:uppercase}
                .mch-num{position:relative;padding-left:22px}
                .mch-num::before{content:"";position:absolute;left:0;top:7px;width:6px;height:6px;border-radius:99px;background:${HDFC}}
                .mch-sub{margin-top:7px;letter-spacing:.12em}
                .mch-copy{display:grid;gap:22px}
                .mch-h2{margin:0;font-weight:600;line-height:1.06;font-size:clamp(32px,4.6vw,54px);letter-spacing:-0.02em;max-width:820px}
                .mch-p{margin:0;max-width:740px;font-size:16.5px;line-height:1.75}
                .mc-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
                .mc-4{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}
                .mc-apps{display:flex;flex-wrap:wrap;gap:30px 24px;align-items:flex-start}
                .mc-2e{display:grid;grid-template-columns:1fr 1fr;gap:24px}
                .mc-txn{display:grid;grid-template-columns:0.72fr 1fr;gap:36px;align-items:center}
                .mc-ba{display:grid;grid-template-columns:1fr 34px 1fr;gap:14px;align-items:center}
                .mc-con{display:grid;grid-template-columns:210px 1fr;gap:22px;align-items:baseline}
                @media (max-width:820px){
                    .mc-2e,.mc-txn{grid-template-columns:1fr !important;gap:26px !important}
                    .mc-3{grid-template-columns:1fr !important;gap:20px !important}
                    .mc-ba{grid-template-columns:1fr !important;gap:14px !important}
                    .mc-ba > div:nth-child(2){transform:rotate(90deg)}
                    .mc-con{grid-template-columns:1fr !important;gap:7px !important}
                }
                @media (max-width:640px){
                    .mch{grid-template-columns:1fr;gap:14px}
                    .mch-h2{font-size:28px;line-height:1.15}
                    .mc-apps{gap:24px 16px}
                }
            `}</style>

            {/* ── HERO ─────────────────────────────────────────── */}
            <section style={{ paddingTop: 48 }}>
                <div className="mc-wrap">
                    <Reveal>
                        <Eyebrow accent={accent}>{eyebrow}</Eyebrow>
                        <h1
                            style={{
                                fontFamily: HEAD,
                                fontWeight: 600,
                                fontSize: "clamp(34px,5.6vw,68px)",
                                lineHeight: 1.04,
                                letterSpacing: "-0.03em",
                                color: INK,
                                margin: "18px 0 0",
                                maxWidth: 900,
                                overflowWrap: "break-word",
                            }}
                        >
                            {title}
                        </h1>
                        <p
                            style={{
                                fontFamily: BODY,
                                fontSize: 17,
                                lineHeight: 1.85,
                                color: MUTED,
                                margin: "18px 0 0",
                                maxWidth: 760,
                            }}
                        >
                            {subtitle}
                        </p>
                    </Reveal>
                    <Reveal delay={0.06}>
                        <div
                            style={{
                                display: "flex",
                                gap: 13,
                                alignItems: "flex-start",
                                marginTop: BLOCK,
                                padding: "18px 20px",
                                borderRadius: 14,
                                background: WASH,
                                border: `1px solid ${LINE}`,
                                maxWidth: 760,
                                boxSizing: "border-box",
                            }}
                        >
                            <span style={{ marginTop: 1, flexShrink: 0 }}>
                                <Glyph name="lock" c={accent} s={17} />
                            </span>
                            <p
                                style={{
                                    fontFamily: BODY,
                                    fontSize: 14,
                                    lineHeight: 1.7,
                                    color: MUTED,
                                    margin: 0,
                                }}
                            >
                                {ndaNote}
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ── META ─────────────────────────────────────────── */}
            <section style={{ paddingTop: SPLIT }}>
                <div className="mc-wrap">
                    <Reveal>
                        <div
                            style={{
                                borderTop: `1px solid ${LINE}`,
                                paddingTop: RULE_PAD,
                            }}
                        >
                            <MetaRow
                                items={[
                                    { label: "Role", value: role },
                                    { label: "Timeline", value: duration },
                                    { label: "Team", value: teamLabel },
                                    { label: "Platform", value: platform },
                                    { label: "Tools", value: toolsLabel },
                                ]}
                            />
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ── COVER ────────────────────────────────────────── */}
            <section style={{ paddingTop: BLOCK }}>
                <div className="mc-wrap">
                    <Reveal>
                        <figure style={{ margin: 0 }}>
                            <div
                                style={{
                                    width: "100%",
                                    aspectRatio: String(heroRatio),
                                    borderRadius: 20,
                                    overflow: "hidden",
                                    border: `1px solid ${LINE}`,
                                    background: WASH,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                {heroSrc ? (
                                    <img loading="lazy" decoding="async"
                                        src={heroSrc}
                                        srcSet={heroImage?.srcSet}
                                        alt={heroImage?.alt || title}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: heroFit,
                                            display: "block",
                                        }}
                                    />
                                ) : (
                                    <div
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            gap: 10,
                                            color: FAINT,
                                        }}
                                    >
                                        <Glyph name="image" c={FAINT} s={26} />
                                        <span
                                            style={{
                                                fontFamily: MONO,
                                                fontSize: 11,
                                                fontWeight: 600,
                                                letterSpacing: "0.12em",
                                                textTransform: "uppercase",
                                            }}
                                        >
                                            Add a cover image
                                        </span>
                                    </div>
                                )}
                            </div>
                            {heroCaption ? (
                                <figcaption
                                    style={{
                                        fontFamily: BODY,
                                        fontSize: 13,
                                        color: FAINT,
                                        lineHeight: 1.5,
                                        marginTop: 12,
                                    }}
                                >
                                    {heroCaption}
                                </figcaption>
                            ) : null}
                        </figure>
                    </Reveal>
                </div>
            </section>

            {/* ── 01 ───────────────────────────────────────────── */}
            <Sec accent={accent}>
                <Head
                    accent={accent}
                    n="01"
                    kicker="The starting point"
                    title="A useful product that had become hard to move around."
                    body="MyCards is where HDFC customers manage their cards on mobile web. As features grew over time, everyday actions required digging through sub-menus. During my internship, I designed the new Overview section on the home screen to bring core answers upfront."
                />

                <Reveal delay={0.05} style={{ marginTop: HEAD_GAP }}>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 10.5,
                            fontWeight: 600,
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            color: FAINT,
                            marginBottom: 16,
                        }}
                    >
                        What MyCards is
                    </div>
                    <div className="mc-4">
                        {PLATFORM.map(([ic, h, b], i) => (
                            <div
                                key={i}
                                style={{
                                    border: `1px solid ${LINE}`,
                                    borderRadius: 14,
                                    padding: "20px 18px",
                                    height: "100%",
                                }}
                            >
                                <div style={{ marginBottom: 13 }}>
                                    <IconSlot
                                        name={ic}
                                        accent={accent}
                                        box={38}
                                        s={19}
                                    />
                                </div>
                                <div
                                    style={{
                                        fontFamily: HEAD,
                                        fontWeight: 600,
                                        fontSize: 15.5,
                                        color: INK,
                                        letterSpacing: "-0.02em",
                                        marginBottom: 6,
                                    }}
                                >
                                    {h}
                                </div>
                                <p
                                    style={{
                                        fontFamily: BODY,
                                        fontSize: 13.5,
                                        lineHeight: 1.6,
                                        color: MUTED,
                                        margin: 0,
                                    }}
                                >
                                    {b}
                                </p>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </Sec>

            {/* ── 02 ── evidence first, insight, then the rules ── */}
            <Sec accent={accent}>
                <Head
                    accent={accent}
                    n="02"
                    kicker="Understanding the problem"
                    title="A broad brief, and the specific problem I found in it."
                    body="The team's brief was to simplify MyCards and make its features easier to discover. It never mentioned an overview. That idea came from two looks: outside, at how leading card apps organise the same job, and inside, at where our own structure created friction."
                />

                <Reveal delay={0.03} style={{ marginTop: BLOCK }}>
                    <div
                        style={{
                            display: "flex",
                            gap: 13,
                            alignItems: "flex-start",
                            padding: "18px 20px",
                            borderRadius: 14,
                            background: WASH,
                            border: `1px solid ${LINE}`,
                            maxWidth: 780,
                            boxSizing: "border-box",
                        }}
                    >
                        <span style={{ marginTop: 1, flexShrink: 0 }}>
                            <Glyph name="find" c={accent} s={17} />
                        </span>
                        <p
                            style={{
                                fontFamily: BODY,
                                fontSize: 14,
                                lineHeight: 1.7,
                                color: MUTED,
                                margin: 0,
                            }}
                        >
                            A note on validation: this project did not include
                            formal usability testing. Instead, design directions
                            were reviewed through regular discussions with
                            designers, product managers, engineering and
                            business stakeholders. I participated in these
                            reviews, using their feedback to validate
                            assumptions, identify technical constraints and
                            refine the proposed experience before moving
                            forward. Where that feedback changed the design, I
                            have said so.
                        </p>
                    </div>
                </Reveal>

                <Reveal delay={0.05} style={{ marginTop: HEAD_GAP }}>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 10.5,
                            fontWeight: 600,
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            color: FAINT,
                            marginBottom: 16,
                        }}
                    >
                        The outside look · card apps I studied
                    </div>
                    <div className="mc-apps">
                        {appList.map((a: any, i: number) => (
                            <AppTile
                                key={i}
                                app={a}
                                size={tileSize}
                                fit={logoFit}
                                pad={logoPad}
                                accent={accent}
                            />
                        ))}
                    </div>
                    <p
                        style={{
                            fontFamily: BODY,
                            fontSize: 15.5,
                            lineHeight: 1.75,
                            color: MUTED,
                            margin: "22px 0 0",
                            maxWidth: 720,
                        }}
                    >
                        One pattern held across all of them: recurring payments
                        already existed, but under a compliance name like
                        e-mandate or standing instruction, and parked in card
                        settings rather than anywhere near everyday spending.
                    </p>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 10.5,
                            color: FAINT,
                            marginTop: 10,
                        }}
                    >
                        From each bank's own public product pages.
                    </div>
                </Reveal>

                <Reveal delay={0.08} style={{ marginTop: SPLIT }}>
                    <SubHead
                        accent={accent}
                        eyebrow="The inside look"
                        title="Mapping where everything actually lived."
                        body="Auditing the existing MyCards navigation showed where the structure was creating friction: transactions sat two taps deep, EMI was split across three separate places, and subscriptions had no home here at all."
                    />
                    <div style={{ marginTop: BLOCK }}>
                        <PublicIAMap accent={accent} />
                    </div>
                    <p
                        style={{
                            fontFamily: BODY,
                            fontSize: 13.5,
                            color: FAINT,
                            lineHeight: 1.6,
                            marginTop: 14,
                            maxWidth: 860,
                        }}
                    >
                        Redrawn from our audit of the live web app, expanded
                        only along the transactions and EMI branches. Every
                        label is one any customer can see by tapping through
                        MyCards; the full audit went far deeper and stays
                        private.
                    </p>
                </Reveal>

                <Reveal delay={0.085} style={{ marginTop: SPLIT }}>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 10.5,
                            fontWeight: 600,
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            color: accent,
                            marginBottom: 20,
                        }}
                    >
                        Secondary research · community discussions
                    </div>
                    <p
                        style={{
                            fontFamily: BODY,
                            fontSize: 15.5,
                            lineHeight: 1.75,
                            color: MUTED,
                            margin: "0 0 22px",
                            maxWidth: 780,
                        }}
                    >
                        Before proposing a solution, I checked whether public
                        cardholder communities reported the same friction
                        points. The same three friction points appeared
                        repeatedly across community discussions, reinforcing the
                        patterns identified in the IA audit.
                    </p>
                    <div
                        style={{
                            border: `1px solid ${LINE}`,
                            borderRadius: 16,
                            overflow: "hidden",
                        }}
                    >
                        {COMMUNITY.map(
                            ([tag, finding, icon]: any, i: number) => (
                                <div
                                    key={i}
                                    className="mc-con"
                                    style={{
                                        padding: "18px 20px",
                                        borderTop: i
                                            ? `1px solid ${LINE}`
                                            : "none",
                                        background: i % 2 ? WASH : PAPER,
                                    }}
                                >
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 10,
                                            fontFamily: HEAD,
                                            fontWeight: 600,
                                            fontSize: 15.5,
                                            color: INK,
                                            letterSpacing: "-0.01em",
                                        }}
                                    >
                                        <span
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                color: accent,
                                            }}
                                        >
                                            <Glyph
                                                name={icon}
                                                c={accent}
                                                s={18}
                                            />
                                        </span>
                                        {tag}
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: BODY,
                                            fontSize: 14,
                                            lineHeight: 1.65,
                                            color: MUTED,
                                            marginTop: 6,
                                            paddingLeft: 28,
                                        }}
                                    >
                                        {finding}
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 11,
                            color: MUTED,
                            marginTop: 12,
                            maxWidth: 720,
                            lineHeight: 1.65,
                        }}
                    >
                        <span style={{ color: INK, fontWeight: 600 }}>
                            Secondary sources:
                        </span>{" "}
                        Discussions from r/CreditCardsIndia (2024–2026) and HDFC
                        community forums. Used only to identify recurring
                        discoverability patterns, not as a substitute for
                        usability testing.
                    </div>
                </Reveal>

                <Reveal delay={0.09} style={{ marginTop: SPLIT }}>
                    <SubHead
                        accent={accent}
                        eyebrow="Design directions & stakeholder reviews"
                        title="Three directions, and what the reviews changed."
                        body="Each direction went into review with designers, product managers, engineering and business stakeholders. None of them came out the way they went in: what changed, and why, is below."
                    />
                    <div style={{ marginTop: BLOCK }}>
                        <DirectionShifts accent={accent} />
                    </div>
                    <div style={{ marginTop: BLOCK }}>
                        <CrossFunctional accent={accent} />
                    </div>
                </Reveal>

                <Reveal delay={0.1} style={{ marginTop: SPLIT }}>
                    <SubHead
                        accent={accent}
                        eyebrow="Where the overview came from"
                        title="Three problems that turned out to be one."
                        body="Looking across the IA audit and community discussions, the pattern became clear: people weren't struggling with three separate features; they were struggling to complete one everyday job."
                    />
                    <div style={{ marginTop: BLOCK }}>
                        <ConceptDiagram accent={accent} />
                    </div>
                </Reveal>
            </Sec>

            {/* ── 03 ───────────────────────────────────────────── */}
            <Sec accent={accent}>
                <Head
                    accent={accent}
                    n="03"
                    kicker="What I worked on"
                    title="Designing a unified Overview"
                    body="The Overview section brings everyday answers directly onto the home screen: spending, EMIs, and subscriptions consolidated into a single 3-tab layout below the card."
                />

                <Reveal delay={0.05} style={{ marginTop: HEAD_GAP }}>
                    <SubHead
                        accent={accent}
                        eyebrow="Structural change"
                        title="From scattered tabs to one overview section"
                        body="Where each piece moved, and what it moved out of. Chapter 05 walks the same journeys again in the new structure."
                    />
                    <div style={{ marginTop: BLOCK }}>
                        <StructureDiagram accent={accent} />
                    </div>
                </Reveal>

                <Reveal delay={0.06} style={{ marginTop: SPLIT }}>
                    <SubHead
                        accent={accent}
                        eyebrow="Layout exploration"
                        title="Stacked sections vs a single 3-tab layout"
                        body="Before settling on tabs I built the alternative, with Transactions, EMIs and Subscriptions stacked as three separate sections."
                    />
                    <div style={{ marginTop: BLOCK }}>
                        <Canvas>
                            <div className="mc-2e">
                                <WPhone
                                    accent={accent}
                                    height={540}
                                    tag="Stacked sections"
                                    captionColor={ON_DARK}
                                    caption="Stacked: the section runs long, pushing the card's key numbers below the fold."
                                >
                                    <WStackedOverview />
                                </WPhone>
                                <WPhone
                                    accent={accent}
                                    height={540}
                                    tag="3-tab layout"
                                    captionColor={ON_DARK}
                                    caption="Tabs: one compact section, all three one tap apart, key answers above the fold."
                                >
                                    <WOverview variant="a" />
                                </WPhone>
                            </div>
                        </Canvas>
                    </div>
                </Reveal>

                <Reveal delay={0.12} style={{ marginTop: SPLIT }}>
                    <SubHead
                        accent={accent}
                        eyebrow="Selected direction"
                        title="The final section structure"
                        body="Multiple layout explorations were reviewed with designers, product managers and engineering stakeholders. While the stacked layout provided complete visibility, discussions consistently favoured the tabbed approach because it reduced scrolling, preserved key information above the fold and aligned better with technical constraints. I iterated on the wireframes based on this feedback before finalising the direction. This one works: switch the tabs yourself."
                    />
                    <div style={{ marginTop: BLOCK }} className="mc-txn">
                        <Canvas>
                            <WPhone
                                tag="Interactive · tap the tabs"
                                live
                                captionColor={ON_DARK}
                                caption="A working version of the final wireframe: Transactions, EMIs and Subscriptions are real tabs."
                                accent={accent}
                                height={580}
                            >
                                <WLivePhone accent={accent} />
                            </WPhone>
                        </Canvas>
                        <div>
                            <div
                                style={{
                                    fontFamily: MONO,
                                    fontSize: 10.5,
                                    fontWeight: 700,
                                    letterSpacing: "0.12em",
                                    textTransform: "uppercase",
                                    color: accent,
                                    marginBottom: 4,
                                }}
                            >
                                Key Decisions
                            </div>
                            {DECISIONS.map(([ic, h, b], i) => (
                                <div
                                    key={i}
                                    style={{
                                        display: "flex",
                                        gap: 14,
                                        alignItems: "flex-start",
                                        padding: "16px 0",
                                        borderBottom:
                                            i === DECISIONS.length - 1
                                                ? "none"
                                                : `1px solid ${LINE}`,
                                    }}
                                >
                                    <IconSlot
                                        name={ic}
                                        accent={accent}
                                        box={38}
                                        s={19}
                                    />
                                    <div>
                                        <h4
                                            style={{
                                                fontFamily: HEAD,
                                                fontWeight: 600,
                                                fontSize: 16.5,
                                                color: INK,
                                                margin: "0 0 5px",
                                                letterSpacing: "-0.02em",
                                            }}
                                        >
                                            {h}
                                        </h4>
                                        <p
                                            style={{
                                                fontFamily: BODY,
                                                fontSize: 14,
                                                lineHeight: 1.6,
                                                color: MUTED,
                                                margin: 0,
                                            }}
                                        >
                                            {b}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </Sec>

            {/* ── 04 ── research first, then the states demo ───── */}
            <Sec accent={accent}>
                <Head
                    accent={accent}
                    n="04"
                    kicker="Structuring the 3 tab views"
                    title="Designing for real bank data, not happy scenarios."
                    body="My first version used the names people would recognise, an EMI row labelled with the product someone had bought. Review feedback was blunt, and correct: banks do not show it that way, because a card EMI carries a reference of its own rather than a product name. That sent me into card statement PDFs and MyCards itself to see how this data is actually recorded, and it changed every row in this section."
                />

                <Reveal delay={0.05} style={{ marginTop: HEAD_GAP }}>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 10.5,
                            fontWeight: 600,
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            color: FAINT,
                            marginBottom: 16,
                        }}
                    >
                        How each row was decided
                    </div>
                    <RowAnatomy accent={accent} />
                </Reveal>

                <Reveal delay={0.07} style={{ marginTop: SPLIT }}>
                    <SubHead
                        accent={accent}
                        eyebrow="Data prioritisation"
                        title="Deciding what earns a place on the row"
                        body="The hardest call here was not layout, it was which number wins. On an EMI, is the useful figure the total outstanding or this month's instalment? Anything that did not make the row still had to be reachable one tap deeper."
                    />
                    <div style={{ marginTop: BLOCK }}>
                        <Priority
                            accent={accent}
                            upfront={[
                                "The monthly instalment, not the total outstanding",
                                "Next due date",
                                "How many instalments are left",
                                "Whether auto-pay is on, for a subscription",
                            ]}
                            detail={[
                                "Everything the row did not need, and that differs by tab",
                                "The rule ran one way only: decide what is essential on the row, then let the detail view carry the remainder",
                            ]}
                        />
                    </div>
                </Reveal>

                <Reveal delay={0.09} style={{ marginTop: SPLIT }}>
                    <SubHead
                        accent={accent}
                        eyebrow="State variations"
                        title="A view is only finished when it works empty"
                        body="Not everyone has active EMIs or recurring subscriptions. Every tab was designed for its emptiest moment too. Switch the state below and watch all three views adapt."
                    />
                    <div style={{ marginTop: BLOCK }}>
                        <Canvas>
                            <WStatesDemo accent={accent} />
                        </Canvas>
                    </div>
                </Reveal>
            </Sec>

            {/* ── 05 ── results only: callback, not re-explanation ── */}
            <Sec accent={accent}>
                <Head
                    accent={accent}
                    n="05"
                    kicker="The result"
                    title="What the new structure adds up to."
                    body="Chapter 03 moved transactions, EMIs and subscriptions into one place. This is what that move does to the three everyday journeys."
                />

                <Reveal delay={0.05} style={{ marginTop: HEAD_GAP }}>
                    <SubHead
                        accent={accent}
                        eyebrow="Journey metrics"
                        title="Fewer steps to complete everyday tasks"
                        body="The same three journeys from the old structure, walked again in the new one. The demo on the left replays the longest of them."
                    />
                    <div
                        style={{ marginTop: BLOCK, alignItems: "start" }}
                        className="mc-txn"
                    >
                        <Canvas>
                            <WJourneyDemo accent={accent} />
                        </Canvas>
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 16,
                            }}
                        >
                            {JOURNEYS.map((j: any, i: number) => (
                                <Journey key={i} {...j} accent={accent} />
                            ))}
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={0.11} style={{ marginTop: SPLIT }}>
                    <SubHead
                        accent={accent}
                        eyebrow="What I would test first"
                        title="The three things I would put in front of users"
                        body="None of this was tested with customers. If the work carries on, this is the order I would validate it in."
                    />
                    <div
                        style={{
                            marginTop: BLOCK,
                            borderTop: `1px solid ${LINE}`,
                        }}
                    >
                        {[
                            [
                                "Can people find an EMI without a menu?",
                                "Five people, one task. Time to the first correct tap, against the old three-tap path.",
                            ],
                            [
                                "Does the spend summary read as useful or as noise?",
                                "Five seconds on the Overview, then take it away and ask what they remember.",
                            ],
                            [
                                "Is the inline Smart EMI banner noticed, or ignored as an ad?",
                                "Against the popup it replaces, on both noticing it and how intrusive it felt.",
                            ],
                        ].map(([h, b], i) => (
                            <div
                                key={i}
                                style={{
                                    display: "flex",
                                    gap: 16,
                                    alignItems: "baseline",
                                    padding: "14px 0",
                                    borderBottom: `1px solid ${LINE}`,
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: MONO,
                                        fontSize: 11,
                                        fontWeight: 700,
                                        letterSpacing: "0.1em",
                                        color: accent,
                                        flexShrink: 0,
                                    }}
                                >
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <p style={{ margin: 0 }}>
                                    <span
                                        style={{
                                            fontFamily: HEAD,
                                            fontWeight: 600,
                                            fontSize: 15.5,
                                            color: INK,
                                            letterSpacing: "-0.01em",
                                        }}
                                    >
                                        {h}
                                    </span>
                                    <span
                                        style={{
                                            fontFamily: BODY,
                                            fontSize: 14,
                                            lineHeight: 1.65,
                                            color: MUTED,
                                        }}
                                    >
                                        {" "}
                                        {b}
                                    </span>
                                </p>
                            </div>
                        ))}
                    </div>
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 10.5,
                            color: FAINT,
                            marginTop: 12,
                        }}
                    >
                        Untested. This is the plan, not a result.
                    </div>
                </Reveal>
            </Sec>

            {/* ── 06 ───────────────────────────────────────────── */}
            <Sec accent={accent}>
                <Head
                    accent={accent}
                    n="06"
                    kicker="What I took away"
                    title="What this project taught me."
                />
                <div className="mc-3" style={{ marginTop: HEAD_GAP }}>
                    {[
                        [
                            "Real data is messier than the mockup.",
                            "Designing for the tidy example hides the problem. Once I understood everything that sits behind one row, the job became deciding what to leave out.",
                        ],
                        [
                            "Business goals and people can both win.",
                            "Making relevant services easier to find was one of the goals; my job was to place them where they help rather than interrupt.",
                        ],
                        [
                            "Design for what people already do.",
                            "The subscriptions idea came from a gap in the structure, not from inventing a new habit. Recurring payments were already happening on these cards. Nothing in MyCards let anyone see them.",
                        ],
                    ].map(([h, b], i) => (
                        <Reveal key={i} delay={i * 0.06}>
                            <div
                                style={{
                                    borderTop: `2px solid ${accent}`,
                                    paddingTop: 20,
                                }}
                            >
                                <h4
                                    style={{
                                        fontFamily: HEAD,
                                        fontWeight: 600,
                                        fontSize: 18.5,
                                        lineHeight: 1.25,
                                        color: INK,
                                        margin: "0 0 10px",
                                        letterSpacing: "-0.02em",
                                    }}
                                >
                                    {h}
                                </h4>
                                <p
                                    style={{
                                        fontFamily: BODY,
                                        fontSize: 14.5,
                                        lineHeight: 1.7,
                                        color: MUTED,
                                        margin: 0,
                                    }}
                                >
                                    {b}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
                <Reveal delay={0.1} style={{ marginTop: SPLIT }}>
                    <div
                        style={{
                            display: "flex",
                            gap: 12,
                            alignItems: "flex-start",
                            background: WASH,
                            border: `1px solid ${LINE}`,
                            borderRadius: 12,
                            padding: "16px 18px",
                        }}
                    >
                        <span
                            style={{
                                marginTop: 6,
                                width: 8,
                                height: 8,
                                borderRadius: 999,
                                background: accent,
                                flexShrink: 0,
                            }}
                        />
                        <span
                            style={{
                                fontFamily: BODY,
                                fontSize: 14.5,
                                lineHeight: 1.7,
                                color: MUTED,
                            }}
                        >
                            {status}
                        </span>
                    </div>
                </Reveal>
                <Reveal delay={0.15} style={{ marginTop: 36 }}>
                    <div
                        style={{
                            borderLeft: `4px solid ${accent}`,
                            background: `linear-gradient(135deg, ${WASH} 0%, ${PAPER} 100%)`,
                            borderTopRightRadius: 16,
                            borderBottomRightRadius: 16,
                            padding: "24px 28px",
                            borderTop: `1px solid ${LINE}`,
                            borderRight: `1px solid ${LINE}`,
                            borderBottom: `1px solid ${LINE}`,
                            maxWidth: 720,
                        }}
                    >
                        <div
                            style={{
                                fontFamily: MONO,
                                fontSize: 11,
                                fontWeight: 700,
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                                color: accent,
                                marginBottom: 10,
                            }}
                        >
                            Key Takeaway
                        </div>
                        <p
                            style={{
                                fontFamily: HEAD,
                                fontSize: 17.5,
                                lineHeight: 1.65,
                                color: INK,
                                fontWeight: 500,
                                margin: 0,
                                letterSpacing: "-0.01em",
                            }}
                        >
                            This project changed how I think about information
                            architecture. Simplifying a product isn’t about
                            removing features; it is about organising them
                            around the user’s everyday jobs.
                        </p>
                    </div>
                </Reveal>
            </Sec>

            {/* ── 07 ───────────────────────────────────────────── */}
            <Chapter8Collapsible accent={accent} />
        </div>
    )
}

addPropertyControls(MyCardsCaseStudy, {
    accent: { type: ControlType.Color, title: "Accent", defaultValue: HDFC },
    eyebrow: {
        type: ControlType.String,
        title: "Eyebrow",
        defaultValue: "HDFC Bank · Product Design · Internship 2026",
    },
    title: {
        type: ControlType.String,
        title: "Title",
        displayTextArea: true,
        defaultValue: "Helping cardholders find what matters most, faster.",
    },
    subtitle: {
        type: ControlType.String,
        title: "Subtitle",
        displayTextArea: true,
        defaultValue:
            "As a Product Design Intern, I designed a new Overview section on the MyCards home screen, pulling spending and EMIs into one place, and proposing a subscriptions view that didn't exist before.",
    },
    ndaNote: {
        type: ControlType.String,
        title: "Confidentiality note",
        displayTextArea: true,
        defaultValue:
            "This case study has been adapted to respect confidentiality. Final visual designs, internal documentation, research findings and business metrics have been omitted or abstracted. The wireframes shown illustrate my design process rather than the final interface.",
    },
    role: {
        type: ControlType.String,
        title: "Role",
        defaultValue: "Product Design Intern",
    },
    duration: {
        type: ControlType.String,
        title: "Timeline",
        defaultValue: "2 months · 2026",
    },
    teamLabel: {
        type: ControlType.String,
        title: "Team",
        defaultValue: "A team of 3 designers",
    },
    platform: {
        type: ControlType.String,
        title: "Platform",
        defaultValue: "Mobile web app",
    },
    toolsLabel: {
        type: ControlType.String,
        title: "Tools",
        defaultValue: "Figma, Claude",
    },

    heroImage: { type: ControlType.ResponsiveImage, title: "Cover image" },
    heroRatio: {
        type: ControlType.Number,
        title: "Cover ratio",
        defaultValue: 1.6,
        min: 0.6,
        max: 2.6,
        step: 0.05,
    },
    heroFit: {
        type: ControlType.Enum,
        title: "Cover fit",
        options: FIT_OPTIONS,
        optionTitles: FIT_TITLES,
        defaultValue: "cover",
    },
    heroCaption: {
        type: ControlType.String,
        title: "Cover caption",
        defaultValue: "",
    },

    apps: {
        type: ControlType.Array,
        title: "Card apps",
        control: {
            type: ControlType.Object,
            controls: {
                name: {
                    type: ControlType.String,
                    title: "Name",
                    defaultValue: "CRED",
                },
                logo: { type: ControlType.ResponsiveImage, title: "Logo" },
                fit: {
                    type: ControlType.Enum,
                    title: "Fit",
                    options: FIT_OPTIONS_I,
                    optionTitles: FIT_TITLES_I,
                    defaultValue: "inherit",
                },
                pad: {
                    type: ControlType.Number,
                    title: "Inset",
                    defaultValue: -1,
                    min: -1,
                    max: 32,
                    step: 1,
                },
            },
        },
        defaultValue: APPS,
    },
    tileSize: {
        type: ControlType.Number,
        title: "Tile size",
        defaultValue: 72,
        min: 48,
        max: 140,
        step: 2,
    },
    logoFit: {
        type: ControlType.Enum,
        title: "Default logo fit",
        options: FIT_OPTIONS,
        optionTitles: FIT_TITLES,
        defaultValue: "contain",
    },
    logoPad: {
        type: ControlType.Number,
        title: "Default logo inset",
        defaultValue: 0,
        min: 0,
        max: 24,
        step: 1,
    },

    status: {
        type: ControlType.String,
        title: "Status line",
        displayTextArea: true,
        defaultValue:
            "Parts of this work are being carried forward by the team. Nothing is public yet, so I can't share implementation details or outcomes.",
    },
    maxWidth: {
        type: ControlType.Number,
        title: "Max Width",
        defaultValue: 1080,
        min: 800,
        max: 1400,
        step: 10,
    },
})
