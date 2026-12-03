"use client"
// User instructions: make these cards EXACTLY like the /work page cards — no curves, nothing
// rounded — and make the WHOLE card clickable (not just the VIEW link).
//
// So this is a direct port of WorkGridCards' Card with one structural change: the panel itself
// is an <a>, and VIEW is a plain <span> inside it. That avoids an anchor nested in an anchor,
// which is invalid HTML and is why the Work card only links from VIEW.
//
// Zero border-radius anywhere, which also brings back the slanted folder tab — the slant needs
// clip-path, and clip-path only ever conflicted with rounding.
//
// Two "Preset" dropdowns exist because Framer's MCP cannot read or write Array control values,
// so an agent can never set the per-page pair. Presets are the fallback; anything added to the
// Projects array wins and the presets are ignored.
//
// The "JPG / FILENAME.JPG" badge that used to sit on the image was removed: it read as an
// unfinished placeholder to anyone scanning the site, and on /svaroots the Sync card was
// mislabelled SVAROOTS.JPG. The fileName data + control are kept so existing Array overrides
// on pages don't break, they are just no longer rendered.

import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    startTransition,
    type CSSProperties,
} from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

// Clash Display, DM Mono and Open Sans are loaded once in the site <head>, so no per-component @import.
const MONO = "'DM Mono', ui-monospace, Menlo, monospace"
const HEADING_FONT = "'Clash Display', 'Inter', sans-serif"
const BODY_FONT = "'Open Sans', sans-serif"

// Geometry copied verbatim from WorkGridCards so the two read as one family.
const TAB_H = 48
const SL = 58 // slant run of tab edges
const TAB_PAD_L = 26
const TAB_GAP = 9
const ICON_W = 14
const TAB_PAD_R = 16
const MOBILE_BP = 600
const ONE_COL_BP = 760

// Descriptions are each case study's own line, lifted from the page.
const CASES: Record<string, any> = {
    sync: {
        title: "Sync",
        description:
            "Aims to ease the daily booking ritual, and return the space nobody is using.",
        tags: "Product Design, Workplace",
        fileName: "SYNC.JPG",
        link: "/sync",
        background: "#5AB9EC",
        textColor: "#111111",
        chipBg: "#111111",
        chipText: "#ffffff",
        image: { src: "/media/images/lM1MHBgpS7cG6PJZiyrD3hBlIw.webp" },
    },
    breezy: {
        title: "Breezy",
        description: "Each breathing behaviour became a different game mechanic.",
        tags: "Interaction Design, Game Design",
        fileName: "BREEZY.JPG",
        link: "/breezy",
        background: "#9FC25E",
        textColor: "#111111",
        chipBg: "#111111",
        chipText: "#ffffff",
        image: { src: "/media/images/asjfi0mAbGikEFKN6No7iOXfH0.webp" },
    },
    svaroots: {
        title: "Svaroots",
        description:
            "Aims to cut the time an operator spends working out what needs attention.",
        tags: "Product Design, Dashboard",
        fileName: "SVAROOTS.JPG",
        link: "/svaroots",
        background: "#191919",
        textColor: "#F5F5F5",
        chipBg: "#ffffff",
        chipText: "#111111",
        image: { src: "/media/images/OLP0fHzV0EgKrVbDywckzcz0x8.webp" },
    },
    hdfc: {
        title: "HDFC MyCards",
        description: "Pulling spending and EMIs into one place on the MyCards home screen.",
        tags: "Product Design, Fintech",
        fileName: "MYCARDS.JPG",
        link: "/hdfc",
        background: "#004C8F",
        textColor: "#ffffff",
        chipBg: "#ffffff",
        chipText: "#004C8F",
        image: { src: "/media/images/m3qr72m2ikVNBervkO1x8XFXjvY.webp" },
    },
}

const SLUGS = ["sync", "breezy", "svaroots", "hdfc"]
const SLUG_TITLES = ["Sync", "Breezy", "Svaroots", "HDFC MyCards"]

function StepIcon({ color, s = 1 }: { color: string; s?: number }) {
    return (
        <svg width={15 * s} height={12 * s} viewBox="0 0 15 12" style={{ flexShrink: 0 }} aria-hidden="true">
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
                padding: small ? "5px 11px 5px 9px" : "6px 13px 6px 11px",
                fontFamily: MONO,
                fontSize: small ? 11 : 12,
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

function Card({ project, index, heightCss, tabWidth, labelPrefix, isMobile }: any) {
    if (!project) return null

    const rootRef = useRef<HTMLDivElement>(null)
    const labelRef = useRef<HTMLSpanElement>(null)
    const [shown, setShown] = useState(false)
    const [tabW, setTabW] = useState(tabWidth)

    const bg = project.background
    const tc = project.textColor
    const imgSrc = project.image?.src || project.image
    const label = `${labelPrefix} ${String(index + 1).padStart(2, "0")}`

    // auto-size the tab to fit the label — long prefixes never clip
    useLayoutEffect(() => {
        const w = labelRef.current?.offsetWidth || 0
        const needed = TAB_PAD_L + ICON_W + TAB_GAP + w + TAB_PAD_R
        startTransition(() => setTabW(Math.max(tabWidth, needed)))
    }, [tabWidth, label])

    // reveal-on-scroll
    useEffect(() => {
        const el = rootRef.current
        if (!el || typeof IntersectionObserver === "undefined") {
            startTransition(() => setShown(true))
            return
        }
        const io = new IntersectionObserver(
            (es) => es.forEach((e) => e.intersectionRatio > 0.25 && startTransition(() => setShown(true))),
            { threshold: [0, 0.25, 1] }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])

    // individual cards: every tab sits at the left (index-0 shape)
    const clip = `polygon(0 0, ${tabW}px 0, ${tabW + SL}px ${TAB_H}px, 100% ${TAB_H}px, 100% 100%, 0 100%)`

    const rev = (d: number): CSSProperties => ({
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .6s ${d}s cubic-bezier(.2,.7,.2,1), transform .6s ${d}s cubic-bezier(.2,.7,.2,1)`,
    })

    return (
        <div ref={rootRef} style={{ position: "relative", height: heightCss, minWidth: 0 }}>
            {/* whole card is the link — VIEW below is a span, not a nested anchor */}
            <a
                href={project.link || "#"}
                className="wgc-panel"
                aria-label={project.title}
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
                        left: 0,
                        width: tabW + SL,
                        height: TAB_H,
                        display: "flex",
                        alignItems: "center",
                        gap: TAB_GAP,
                        paddingLeft: TAB_PAD_L,
                    }}
                >
                    <StepIcon color={tc} s={0.9} />
                    <span
                        ref={labelRef}
                        style={{
                            fontFamily: MONO,
                            fontSize: 13,
                            fontWeight: 500,
                            letterSpacing: "0.1em",
                            color: tc,
                            whiteSpace: "nowrap",
                        }}
                    >
                        {label}
                    </span>
                </div>

                {/* body — compact vertical layout for grid cards */}
                <div
                    style={{
                        position: "absolute",
                        top: TAB_H,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: "flex",
                        flexDirection: "column",
                        padding: isMobile ? "12px 18px 18px 18px" : "14px 26px 22px 26px",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
                        <h2
                            style={{
                                fontFamily: HEADING_FONT,
                                fontSize: isMobile ? 25 : 30,
                                lineHeight: 1.05,
                                fontWeight: 600,
                                letterSpacing: "-0.02em",
                                margin: 0,
                                color: tc,
                                ...rev(0.05),
                            }}
                        >
                            {project.title}
                        </h2>
                        <span
                            className="wgc-view"
                            style={{
                                fontFamily: MONO,
                                fontSize: 12,
                                fontWeight: 500,
                                letterSpacing: "0.1em",
                                color: tc,
                                borderBottom: `1.5px solid ${tc}`,
                                paddingBottom: 4,
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 7,
                                whiteSpace: "nowrap",
                                marginTop: 6,
                                flexShrink: 0,
                                ...rev(0.12),
                            }}
                        >
                            VIEW
                            <span className="wgc-arrow">↗</span>
                        </span>
                    </div>

                    <p
                        style={{
                            fontFamily: BODY_FONT,
                            fontSize: isMobile ? 13.5 : 14.5,
                            lineHeight: 1.4,
                            fontWeight: 400,
                            margin: "10px 0 0 0",
                            maxWidth: 420,
                            color: tc,
                            ...rev(0.1),
                        }}
                    >
                        {project.description}
                    </p>

                    {/* image */}
                    <div
                        className="wgc-imgwrap"
                        style={{ position: "relative", flex: 1, minHeight: 0, overflow: "hidden", marginTop: 16, ...rev(0.16) }}
                    >
                        {imgSrc ? (
                            <img
                                src={imgSrc}
                                alt={project.title}
                                loading="lazy"
                                decoding="async"
                                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                            />
                        ) : (
                            <div style={{ width: "100%", height: "100%", background: "rgba(0,0,0,0.18)" }} />
                        )}
                    </div>

                    {/* tags */}
                    <div style={{ marginTop: 14, display: "flex", gap: 9, flexWrap: "wrap", ...rev(0.2) }}>
                        {String(project.tags || "")
                            .split(",")
                            .map((t: string) => t.trim())
                            .filter(Boolean)
                            .map((t: string, i: number) => (
                                <TagChip
                                    key={i}
                                    text={t}
                                    bg={project.chipBg || "#111111"}
                                    color={project.chipText || "#ffffff"}
                                    small={isMobile}
                                />
                            ))}
                    </div>
                </div>
            </a>
        </div>
    )
}

/**
 * Case Next Two
 *
 * @framerIntrinsicWidth 1080
 * @framerIntrinsicHeight 640
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
import ProjectChapterRail from "@/components/framer/ProjectChapterRail"

export default function CaseNextTwo(rawProps: any) {
    const props = { ...(CaseNextTwo as any).defaultProps, ...rawProps }
    const {
        projects,
        first,
        second,
        heading,
        kicker,
        tabPrefix,
        sectionBg,
        headingColor,
        kickerColor,
        lineColor,
        showDivider,
        contentMaxWidth,
        cardGap,
        cardHeight,
        tabWidth,
        paddingTop,
        paddingBottom,
        style,
    } = props

    const wrapRef = useRef<HTMLDivElement>(null)
    const [containerW, setContainerW] = useState(0)

    useEffect(() => {
        const el = wrapRef.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((entries) => {
            for (const e of entries) {
                const w = e.contentRect.width
                startTransition(() => setContainerW(w))
            }
        })
        ro.observe(el)
        return () => ro.disconnect()
    }, [])

    const isMobile = containerW > 0 && containerW < MOBILE_BP
    const oneCol = containerW > 0 && containerW < ONE_COL_BP

    // Anything in the Projects array wins; otherwise fall back to the presets.
    const custom = Array.isArray(projects) ? projects.filter(Boolean) : []
    const list =
        custom.length > 0
            ? custom.slice(0, 2)
            : [CASES[first] || CASES.breezy, CASES[second] || CASES.svaroots]

    return (
        <div
            ref={wrapRef}
            style={{
                position: "relative",
                width: "100%",
                background: sectionBg,
                boxSizing: "border-box",
                ...style,
            }}
        >
            <ProjectChapterRail ownerRef={wrapRef} />
            <style dangerouslySetInnerHTML={{ __html: `
                .wgc-arrow{display:inline-block;transition:transform .25s ease}
                .wgc-panel:hover .wgc-arrow{transform:translate(3px,-3px)}
                .wgc-panel{transition:box-shadow .4s ease}
                .wgc-panel:hover{box-shadow:0 30px 60px rgba(17,17,17,0.28)}
                .wgc-imgwrap img{transition:transform .55s cubic-bezier(.22,1,.36,1)}
                .wgc-panel:hover .wgc-imgwrap img{transform:scale(1.06)}
                @media (prefers-reduced-motion:reduce){
                  .wgc-imgwrap img,.wgc-arrow{transform:none !important;transition:none !important}
                }
            ` }} />

            <div
                style={{
                    width: "100%",
                    maxWidth: Number(contentMaxWidth) || undefined,
                    margin: "0 auto",
                    paddingInline: "clamp(20px,5vw,48px)",
                    paddingTop,
                    paddingBottom,
                    boxSizing: "border-box",
                }}
            >
                {showDivider ? (
                    <div style={{ borderTop: `1px solid ${lineColor}`, marginBottom: 36 }} />
                ) : null}

                {kicker ? (
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 12,
                            fontWeight: 500,
                            letterSpacing: "0.16em",
                            textTransform: "uppercase",
                            color: kickerColor,
                        }}
                    >
                        {kicker}
                    </div>
                ) : null}

                <h2
                    style={{
                        fontFamily: HEADING_FONT,
                        fontSize: isMobile ? 32 : 44,
                        lineHeight: 1.05,
                        fontWeight: 600,
                        letterSpacing: "-0.02em",
                        color: headingColor,
                        margin: kicker ? "12px 0 32px" : "0 0 32px",
                    }}
                >
                    {heading}
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: oneCol ? "1fr" : "1fr 1fr",
                        gap: cardGap,
                    }}
                >
                    {list.map((project: any, i: number) => (
                        <Card
                            key={i}
                            project={project}
                            index={i}
                            heightCss={`${cardHeight}px`}
                            tabWidth={tabWidth}
                            labelPrefix={tabPrefix}
                            isMobile={isMobile}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

const projectControls = {
    type: ControlType.Object,
    controls: {
        title: { type: ControlType.String, title: "Title" },
        description: { type: ControlType.String, title: "Description", displayTextArea: true },
        tags: { type: ControlType.String, title: "Tags", description: "Comma separated" },
        image: { type: ControlType.ResponsiveImage, title: "Image" },
        fileName: { type: ControlType.String, title: "File Label", description: "No longer displayed" },
        link: { type: ControlType.Link, title: "Link" },
        background: { type: ControlType.Color, title: "Background" },
        textColor: { type: ControlType.Color, title: "Text" },
        chipBg: { type: ControlType.Color, title: "Chip BG" },
        chipText: { type: ControlType.Color, title: "Chip Text" },
    },
}

CaseNextTwo.defaultProps = {
    heading: "View these too",
    kicker: "MORE WORK",
    tabPrefix: "NEXT",
    first: "breezy",
    second: "svaroots",
    sectionBg: "transparent",
    headingColor: "#111111",
    kickerColor: "#8A8F98",
    lineColor: "rgba(20,20,20,0.12)",
    showDivider: true,
    contentMaxWidth: 1080,
    cardGap: 32,
    cardHeight: 460,
    tabWidth: 160,
    paddingTop: 64,
    paddingBottom: 80,
    projects: [],
}

addPropertyControls(CaseNextTwo, {
    kicker: { type: ControlType.String, title: "Kicker" },
    heading: { type: ControlType.String, title: "Heading" },
    tabPrefix: { type: ControlType.String, title: "Tab Prefix" },

    first: {
        type: ControlType.Enum,
        title: "Preset 1",
        options: SLUGS,
        optionTitles: SLUG_TITLES,
        defaultValue: "breezy",
        description: "Used only while Projects below is empty",
    },
    second: {
        type: ControlType.Enum,
        title: "Preset 2",
        options: SLUGS,
        optionTitles: SLUG_TITLES,
        defaultValue: "svaroots",
    },

    projects: {
        type: ControlType.Array,
        title: "Projects",
        maxCount: 2,
        description: "Add items to override the presets entirely",
        control: projectControls,
    },

    sectionBg: { type: ControlType.Color, title: "Section BG" },
    headingColor: { type: ControlType.Color, title: "Heading Color" },
    kickerColor: { type: ControlType.Color, title: "Kicker Color" },
    lineColor: { type: ControlType.Color, title: "Divider Color" },
    showDivider: { type: ControlType.Boolean, title: "Divider above" },
    contentMaxWidth: { type: ControlType.Number, title: "Max Width", min: 600, max: 1600, step: 10 },
    cardGap: { type: ControlType.Number, title: "Card Gap", min: 0, max: 160, unit: "px" },
    cardHeight: { type: ControlType.Number, title: "Card Height", min: 320, max: 800, unit: "px" },
    tabWidth: { type: ControlType.Number, title: "Min Tab Width", min: 100, max: 320, unit: "px" },
    paddingTop: { type: ControlType.Number, title: "Padding Top", min: 0, max: 300, unit: "px" },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", min: 0, max: 300, unit: "px" },
} as any)
