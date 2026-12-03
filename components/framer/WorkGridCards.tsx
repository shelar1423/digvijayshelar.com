"use client"
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"

/**
 * WorkGridCards — the /work page showcase. Same folder-tab card design
 * as StackedProjectCards (Nudge style) but cards are INDIVIDUAL and
 * compact, laid out in a 2-column grid. Includes a Main Work / Side
 * Projects folder-tab toggle (border drawn with layered clip-paths so
 * it follows the slanted folder shape); each mode has its own list.
 * The card tab auto-sizes to its label so long prefixes never clip.
 * The Image field accepts GIFs, which play as animated thumbnails.
 *
 * The two toggle options carry different glyphs: the main option keeps the
 * bar-chart StepIcon, the side option uses an archive box.
 *
 * Typography follows the site system: Clash Display headings,
 * Open Sans body copy, DM Mono labels.
 *
 * Responsive: measures its own width — below 760px the grid collapses
 * to one column; below 600px side padding clamps and type scales down.
 *
 * --- Four audit fixes, Sept 2026 ---
 * 1. Empty cards are dropped. The Archive tab was rendering a card with no
 *    title, no description and a "#" link — an unfinished slot that read as a
 *    broken site. Any entry without a title is now skipped, so a half-filled
 *    row in the Projects array can never reach the page.
 * 2. The "JPG / FILENAME.JPG" badge on each image was removed. It read as a
 *    placeholder, not a design detail. fileName is kept on the data so
 *    existing arrays don't break; it just isn't rendered.
 * 3. CANONICAL_TITLES gives each project ONE name across the whole site —
 *    /work was showing "HDFC My Cards" and "When Breathing becomes play"
 *    while the home page said "HDFC MyCards" and "When Breathing Becomes
 *    Play". Keyed by link, so it holds whatever a page's array says. Turn it
 *    off with the "Canonical Titles" toggle.
 * 4. Tab prefixes are uppercased at render. The featured tab said
 *    "PROJECT 01" and the archive tab "Project 01".
 */

const MONO = "'DM Mono', ui-monospace, Menlo, monospace"
const HEADING_FONT = "'Clash Display', 'Inter', sans-serif"
const BODY_FONT = "'Open Sans', sans-serif"
const FONT_CSS = ``

const TAB_H = 48
const SL = 58 // slant run of tab edges
const TAB_PAD_L = 26 // left padding inside tab
const TAB_GAP = 9 // gap between icon and label
const ICON_W = 14 // StepIcon width at s=0.9
const TAB_PAD_R = 16 // breathing room before the slant starts
const MOBILE_BP = 600
const ONE_COL_BP = 760

/** One name per project, used on the home grid, /work and the next-project cards. */
const CANONICAL_TITLES: Record<string, string> = {
    "/hdfc": "HDFC MyCards",
    "/breezy": "Breezy",
    "/sync": "Sync",
    "/svaroots": "Svaroots",
    "/wada": "Reviving Heritage",
    "/matkarma": "Matkarma",
}


// Kept alongside the configured archive entries so existing Framer instances
// receive this case study without replacing their project arrays.
const CONDUCTOR_PROJECT = {
    title: "PMPL Conductor’s Companion",
    description: "Redesigning the conductor’s ticket machine to simplify fare selection, passenger entry, and payments on a moving bus.",
    tags: "Product Design, UX Research",
    background: "#E9F5EE",
    textColor: "#0D543B",
    chipBg: "#0D7A52",
    chipText: "#FFFFFF",
    link: "/conductor-companion",
    thumbnail: "conductor-generated",
    image: { src: "/media/images/rdMet7RiLnSt4poWt7KIrMNISY.webp" },
}

// Injected the same way, right after the PMPL card. /matkarma replaces the
// /broken-pots and /phase2 trial pages, so any card still pointing at those is dropped.
const MATKARMA_PROJECT = {
    title: "Matkarma",
    description: "A recovery service that turns broken pottery into income for potters, without asking them to use an app.",
    tags: "Service Design, UX Research",
    background: "#FBEDE5",
    textColor: "#7A2E1B",
    chipBg: "#B24A2E",
    chipText: "#FFFFFF",
    link: "/matkarma",
    image: { src: "/media/images/u6CcJybWA8DZ3i5OnYPa85nTC6w.webp" },
}

const linkKey = (project: any) => String(project?.link || "").replace(/\/+$/, "")
const isMatkarmaDraft = (project: any) =>
    /^\/(broken-pots|phase2)/.test(linkKey(project)) ||
    (/matkarma/i.test(String(project?.title || "")) && linkKey(project) !== MATKARMA_PROJECT.link)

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

function StepIcon({ color, s = 1 }: { color: string; s?: number }) {
    return (
        <svg width={15 * s} height={12 * s} viewBox="0 0 15 12" style={{ flexShrink: 0 }}>
            <rect x="0" y="8" width="4" height="4" fill={color} />
            <rect x="5" y="4" width="4" height="8" fill={color} />
            <rect x="10" y="0" width="4" height="12" fill={color} />
        </svg>
    )
}

/** Archive box — lid on top, body with a pull handle. Sized to sit on the
 *  same optical baseline as StepIcon so the two toggle buttons stay aligned. */
function ArchiveIcon({ color, s = 1 }: { color: string; s?: number }) {
    return (
        <svg width={15 * s} height={13 * s} viewBox="0 0 15 13" fill="none" style={{ flexShrink: 0 }}>
            <rect x="0.8" y="0.8" width="13.4" height="3.4" stroke={color} strokeWidth="1.6" />
            <path
                d="M2.2 4.2v6.9c0 .6.5 1.1 1.1 1.1h8.4c.6 0 1.1-.5 1.1-1.1V4.2"
                stroke={color}
                strokeWidth="1.6"
                strokeLinecap="square"
            />
            <path d="M5.9 7.1h3.2" stroke={color} strokeWidth="1.6" strokeLinecap="square" />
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


function Card({ project, index, heightCss, tabWidth, labelPrefix, isMobile, canonicalTitles }: any) {
    const rootRef = React.useRef<HTMLAnchorElement>(null)
    const labelRef = React.useRef<HTMLSpanElement>(null)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [shown, setShown] = React.useState(isCanvas)
    const [tabW, setTabW] = React.useState(tabWidth)

    const bg = project.background
    const tc = project.textColor
    const configuredImgSrc = project.image?.src || (typeof project.image === "string" ? project.image : undefined)
        || (project.link === CONDUCTOR_PROJECT.link ? CONDUCTOR_PROJECT.image.src : undefined)
        || (linkKey(project) === MATKARMA_PROJECT.link ? MATKARMA_PROJECT.image.src : undefined)
    const imgSrc = typeof configuredImgSrc === "string" && configuredImgSrc.includes("5CltPrjcuUhHhDM5C4CYiCtnA") ? CONDUCTOR_PROJECT.image.src : configuredImgSrc
    const rawTitle = displayTitle(project, canonicalTitles)
    const title = rawTitle === "PMPL — Conductor’s Companion" ? "PMPL Conductor’s Companion" : rawTitle
    const label = `${String(labelPrefix || "").toUpperCase()} ${String(index + 1).padStart(2, "0")}`

    // auto-size the tab to fit the label — long prefixes never clip
    React.useLayoutEffect(() => {
        const w = labelRef.current?.offsetWidth || 0
        const needed = TAB_PAD_L + ICON_W + TAB_GAP + w + TAB_PAD_R
        setTabW(Math.max(tabWidth, needed))
    }, [tabWidth, label])

    // reveal-on-scroll
    React.useEffect(() => {
        const el = rootRef.current
        if (!el || typeof IntersectionObserver === "undefined") {
            setShown(true)
            return
        }
        const io = new IntersectionObserver(
            (es) => es.forEach((e) => e.intersectionRatio > 0.25 && setShown(true)),
            { threshold: [0, 0.25, 1] }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])

    // individual cards: every tab sits at the left (index-0 shape)
    const clip = `polygon(0 0, ${tabW}px 0, ${tabW + SL}px ${TAB_H}px, 100% ${TAB_H}px, 100% 100%, 0 100%)`

    const rev = (d: number): React.CSSProperties => ({
        opacity: isCanvas || shown ? 1 : 0,
        transform: isCanvas || shown ? "translateY(0)" : "translateY(28px)",
        transition: `opacity .6s ${d}s cubic-bezier(.2,.7,.2,1), transform .6s ${d}s cubic-bezier(.2,.7,.2,1)`,
    })

    return (
        <a
            ref={rootRef}
            className="wgc-card"
            href={project.link || "#"}
            aria-label={title}
            style={{ position: "relative", display: "block", height: heightCss, minWidth: 0, color: tc, textDecoration: "none" }}
        >
            <div
                className="wgc-panel"
                style={{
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
                            {title}
                        </h2>
                        <span
                            className="wgc-view"
                            aria-hidden="true"
                            style={{
                                fontFamily: MONO,
                                fontSize: 12,
                                fontWeight: 500,
                                letterSpacing: "0.1em",
                                color: tc,
                                textDecoration: "none",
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
                        {displayDescription(project, canonicalTitles) === "Redesigning bus ticketing for one thumb, a moving aisle and full sun." ? CONDUCTOR_PROJECT.description : displayDescription(project, canonicalTitles)}
                    </p>

                    {/* image */}
                    <div
                        className="wgc-imgwrap"
                        style={{ position: "relative", flex: 1, minHeight: 0, overflow: "hidden", marginTop: 16, ...rev(0.16) }}
                    >
                        {!project.video && (project.thumbnail === "conductor-generated" || project.link === CONDUCTOR_PROJECT.link) ? <img loading="lazy" decoding="async" src={imgSrc} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block", background: "#D3E9DF" }} /> : !project.video && linkKey(project) === MATKARMA_PROJECT.link ? <img loading="lazy" decoding="async" src={imgSrc} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block", background: "#F6E2D6" }} /> : project.video ? (
                                <ProjectThumbnailVideo src={project.video} poster={imgSrc} alt={title} />
                            ) : imgSrc && String(imgSrc).includes("CL6n25mhHo2a0y9hox8jqUwOeWs") ? (
                                <HdfcThumbnailMotion image={imgSrc} alt={title} />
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

                    {/* tags */}
                    <div style={{ marginTop: 14, display: "flex", gap: 9, flexWrap: "wrap", ...rev(0.2) }}>
                        {(project.tags || "")
                            .split(",")
                            .map((t: string) => t.trim())
                            .filter(Boolean)
                            .map((t: string, i: number) => (
                                <TagChip key={i} text={t} bg={project.chipBg || "#111111"} color={project.chipText || "#ffffff"} small={isMobile} />
                            ))}
                    </div>
                </div>
            </div>
        </a>
    )
}

/**
 * Folder-tab styled toggle. The border is drawn by layering two
 * clip-pathed divs (outer = ink "border" fill, inner inset by the
 * border width with the same polygon) so the border follows the
 * slanted folder edge — a normal CSS border gets cut off by clip-path.
 *
 * Main option = bar-chart glyph, side option = archive box.
 */
function ModeToggle({ mode, setMode, mainLabel, sideLabel, ink, paper, compact }: any) {
    const opts = [
        { key: "main", label: mainLabel, Icon: StepIcon },
        { key: "side", label: sideLabel, Icon: ArchiveIcon },
    ]
    const clip =
        "polygon(0 0, calc(100% - 26px) 0, calc(100% - 17px) 9px, 100% 9px, 100% 100%, 0 100%)"
    const bw = 1.6
    return (
        <div style={{ display: "inline-flex", gap: 10, flexWrap: "wrap" }}>
            {opts.map((o) => {
                const active = mode === o.key
                const Icon = o.Icon
                return (
                    <button
                        key={o.key}
                        onClick={() => setMode(o.key)}
                        className="wgc-toggle"
                        style={{
                            appearance: "none",
                            border: "none",
                            padding: 0,
                            background: "transparent",
                            cursor: "pointer",
                        }}
                    >
                        {/* outer = border fill, clipped to folder shape */}
                        <div style={{ background: ink, clipPath: clip }}>
                            {/* inner = face, same clip, inset by border width */}
                            <div
                                style={{
                                    clipPath: clip,
                                    margin: bw,
                                    background: active ? ink : paper,
                                    color: active ? paper : ink,
                                    fontFamily: MONO,
                                    fontSize: compact ? 12 : 13,
                                    fontWeight: 500,
                                    letterSpacing: "0.1em",
                                    textTransform: "uppercase",
                                    padding: compact ? "10px 22px 10px 14px" : "12px 26px 12px 18px",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 9,
                                    transition: "background .25s ease, color .25s ease",
                                }}
                            >
                                <Icon color={active ? paper : ink} s={0.9} />
                                {o.label}
                            </div>
                        </div>
                    </button>
                )
            })}
        </div>
    )
}

export default function WorkGridCards(rawProps: any) {
    const props = { ...(WorkGridCards as any).defaultProps, ...rawProps }
    const {
        projects,
        sideProjects,
        sideInset,
        paddingTop,
        paddingBottom,
        cardHeight,
        cardGap,
        columns,
        bg,
        ink,
        heading,
        subheading,
        mainLabel,
        sideLabel,
        mainTabLabel,
        sideTabLabel,
        tabWidth,
        showHeader,
        canonicalTitles,
    } = props

    const [mode, setMode] = React.useState<"main" | "side">("main")
    // Framer may supply a partial object with an empty ResponsiveImage value.
    const configuredConductor = props.conductorProject || {}
    const conductorProject = {
        ...CONDUCTOR_PROJECT,
        ...configuredConductor,
        image: configuredConductor.image?.src || (typeof configuredConductor.image === "string" && configuredConductor.image)
            ? configuredConductor.image : CONDUCTOR_PROJECT.image,
    }
    const sideBase = (sideProjects || []).filter((project: any) => !isMatkarmaDraft(project))
    const withConductor = sideBase.some((project: any) => linkKey(project) === CONDUCTOR_PROJECT.link)
        ? sideBase : [conductorProject, ...sideBase]
    const conductorAt = withConductor.findIndex((project: any) => linkKey(project) === CONDUCTOR_PROJECT.link)
    const archiveProjects = withConductor.some((project: any) => linkKey(project) === MATKARMA_PROJECT.link)
        ? withConductor
        : [...withConductor.slice(0, conductorAt + 1), MATKARMA_PROJECT, ...withConductor.slice(conductorAt + 1)]
    const mainProjects = (projects || []).filter(
        (project: any) => !isMatkarmaDraft(project) && linkKey(project) !== MATKARMA_PROJECT.link
    )
    const raw = mode === "main" ? mainProjects : archiveProjects
    const labelPrefix = mode === "main" ? mainTabLabel : sideTabLabel

    // A card with no title is an unfinished slot — never render it.
    const list = (raw || []).filter(
        (p: any) => p && String(displayTitle(p, canonicalTitles) || "").trim().length > 0
    )

    // measure own width so the layout adapts to the frame it lives in
    const wrapRef = React.useRef<HTMLDivElement>(null)
    const [containerW, setContainerW] = React.useState(0)
    React.useEffect(() => {
        const el = wrapRef.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((entries) => {
            for (const e of entries) setContainerW(e.contentRect.width)
        })
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    const isMobile = containerW > 0 && containerW < MOBILE_BP
    const oneCol = containerW > 0 && containerW < ONE_COL_BP

    const inset = isMobile ? Math.min(sideInset, 16) : sideInset
    const cols = oneCol ? 1 : Math.max(1, Math.min(3, columns))

    return (
        <div
            ref={wrapRef}
            style={{
                width: "100%",
                position: "relative",
                padding: `${paddingTop}px ${inset}px ${paddingBottom}px`,
                backgroundColor: "transparent",
                boxSizing: "border-box",
            }}
        >
            <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />
            <style dangerouslySetInnerHTML={{ __html: `
                .wgc-arrow{display:inline-block;transition:transform .25s ease}
                .wgc-card:hover .wgc-arrow,.wgc-card:focus-visible .wgc-arrow{transform:translate(3px,-3px)}
                .wgc-card:focus-visible{outline:3px solid #111;outline-offset:4px}
                .wgc-panel{transition:box-shadow .4s ease}
                .wgc-panel:hover{box-shadow:0 30px 60px rgba(17,17,17,0.28)}
                .wgc-imgwrap img{transition:transform .55s cubic-bezier(.22,1,.36,1)}
                .wgc-imgwrap:hover img{transform:scale(1.06)}
                .wgc-toggle:hover{opacity:.85}
                .wgc-fade{animation:wgcIn .45s cubic-bezier(.2,.7,.2,1)}
                @keyframes wgcIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
            ` }} />

            {/* header: title + toggle */}
            {showHeader && (
                <div
                    style={{
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 24,
                        marginBottom: isMobile ? 36 : 56,
                    }}
                >
                    <div>
                        <h1
                            style={{
                                fontFamily: HEADING_FONT,
                                fontSize: isMobile ? 44 : "clamp(44px,6vw,76px)",
                                lineHeight: 1.02,
                                fontWeight: 600,
                                letterSpacing: "-0.02em",
                                margin: 0,
                                color: ink,
                            }}
                        >
                            {heading}
                        </h1>
                        {subheading ? (
                            <p
                                style={{
                                    fontFamily: BODY_FONT,
                                    fontSize: isMobile ? 15 : 17,
                                    lineHeight: 1.5,
                                    color: ink,
                                    opacity: 0.65,
                                    margin: "14px 0 0",
                                    maxWidth: 520,
                                }}
                            >
                                {subheading}
                            </p>
                        ) : null}
                    </div>
                    <ModeToggle
                        mode={mode}
                        setMode={setMode}
                        mainLabel={mainLabel}
                        sideLabel={/^(archive|side projects)$/i.test(String(sideLabel).trim()) ? "Other Projects" : sideLabel}
                        ink={ink}
                        paper={bg}
                        compact={isMobile}
                    />
                </div>
            )}

            {/* 2-up card grid */}
            <div
                key={mode}
                className="wgc-fade wgc-grid"
                style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${cols}, 1fr)`,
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
                        labelPrefix={labelPrefix}
                        isMobile={isMobile}
                        canonicalTitles={canonicalTitles}
                    />
                ))}
                {list.length === 0 && (
                    <div
                        style={{
                            fontFamily: MONO,
                            fontSize: 14,
                            letterSpacing: "0.08em",
                            color: ink,
                            opacity: 0.5,
                            padding: "60px 0",
                            textAlign: "center",
                            gridColumn: "1 / -1",
                        }}
                    >
                        NOTHING HERE YET — ADD PROJECTS IN THE PROPERTY PANEL
                    </div>
                )}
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
        image: { type: ControlType.ResponsiveImage, title: "Image", description: "JPG, PNG or animated GIF" },
                video: { type: ControlType.File, title: "Video Thumbnail", allowedFileTypes: ["mp4", "webm", "mov"], description: "Loops silently in Preview and on the site. Overrides Image; Image is the poster." },
        fileName: { type: ControlType.String, title: "File Label", description: "No longer displayed" },
        link: { type: ControlType.Link, title: "Link" },
        background: { type: ControlType.Color, title: "Background" },
        textColor: { type: ControlType.Color, title: "Text" },
        chipBg: { type: ControlType.Color, title: "Chip BG" },
        chipText: { type: ControlType.Color, title: "Chip Text" },
    },
}

WorkGridCards.defaultProps = {
    conductorProject: CONDUCTOR_PROJECT,
    heading: "Work",
    subheading: "Case studies and experiments — the projects that taught me the most.",
    mainLabel: "Case Studies",
    sideLabel: "Other Projects",
    mainTabLabel: "PROJECT",
    sideTabLabel: "PROJECT",
    showHeader: true,
    canonicalTitles: true,
    tabWidth: 160,
    sideInset: 100,
    paddingTop: 140,
    paddingBottom: 120,
    cardHeight: 460,
    cardGap: 32,
    columns: 2,
    bg: "#ffffff",
    ink: "#111111",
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
    sideProjects: [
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
            title: "Nudge",
            description: "A playground of interaction experiments and micro-details.",
            tags: "Interaction, Playground",
            background: "#7E80F2",
            textColor: "#111111",
            chipBg: "#111111",
            chipText: "#ffffff",
            fileName: "NUDGE.JPG",
            link: "/nudge",
            image: { src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&q=80" },
        },
    ],
}

addPropertyControls(WorkGridCards, {
    heading: { type: ControlType.String, title: "Heading" },
    subheading: { type: ControlType.String, title: "Subheading", displayTextArea: true },
    showHeader: { type: ControlType.Boolean, title: "Show Header", defaultValue: true },
    canonicalTitles: {
        type: ControlType.Boolean,
        title: "Canonical Titles",
        defaultValue: true,
        description: "One name per project across the whole site, matched on the card's link",
    },
    mainLabel: { type: ControlType.String, title: "Main Toggle Label" },
    sideLabel: { type: ControlType.String, title: "Side Toggle Label" },
    mainTabLabel: { type: ControlType.String, title: "Main Tab Prefix" },
    sideTabLabel: { type: ControlType.String, title: "Side Tab Prefix" },
    bg: { type: ControlType.Color, title: "Background" },
    ink: { type: ControlType.Color, title: "Ink (header/toggle)" },
    columns: { type: ControlType.Number, title: "Columns", min: 1, max: 3, step: 1, defaultValue: 2 },
    tabWidth: { type: ControlType.Number, title: "Min Tab Width", min: 100, max: 320, unit: "px" },
    cardHeight: { type: ControlType.Number, title: "Card Height", min: 320, max: 800, unit: "px" },
    cardGap: { type: ControlType.Number, title: "Card Gap", min: 0, max: 160, unit: "px" },
    sideInset: { type: ControlType.Number, title: "Side Padding", min: 0, max: 200, unit: "px" },
    paddingTop: { type: ControlType.Number, title: "Padding Top", min: 0, max: 300, unit: "px" },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", min: 0, max: 300, unit: "px" },
    projects: { type: ControlType.Array, title: "Case Studies", control: projectControls },
    sideProjects: { type: ControlType.Array, title: "Side Projects", control: projectControls },
    conductorProject: { ...projectControls, title: "PMPL Card", defaultValue: CONDUCTOR_PROJECT },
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



