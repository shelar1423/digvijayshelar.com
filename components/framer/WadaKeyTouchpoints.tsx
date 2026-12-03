"use client"
// Key Touchpoints section for the Wada case study
// Shows 4 mobile screen tiles + "Why it works" insight→solution mapping
// Matches the HTML "Key screens" section with light cream background

import { useRef, type CSSProperties } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"
/* ─── types ─── */
interface InsightRow {
    insight: string
    solution: string
}

interface Props {
    eyebrowText: string
    sectionTitle: string
    whyEyebrow: string
    whyTitle: string
    bgColor: string
    cardBg: string
    maroonAccent: string
    inkColor: string
    mutedColor: string
    lineColor: string
    headingFont: any
    bodyFont: any
    eyebrowFont: any
    maxWidth: number
    paddingTop: number
    paddingBottom: number
    paddingX: number
    s1Caption: string
    s1Image: string
    s1Video: string
    s2Caption: string
    s2Image: string
    s2Video: string
    s3Caption: string
    s3Image: string
    s3Video: string
    s4Caption: string
    s4Image: string
    s4Video: string
    screenObjectFit: "cover" | "contain" | "fill" | "none" | "scale-down"
    screenAspectRatio: string
    screenBorderRadius: number
    insights: InsightRow[]
    style?: CSSProperties
}

const defaultInsights: InsightRow[] = [
    {
        insight: '"I have no idea what I\'m looking at."',
        solution: "Charm-triggered audio stories at every Wada - narrated, not signposted.",
    },
    {
        insight: "74% visit only once.",
        solution: "Layered unlocks & seasonal trails reward return - not just first arrival.",
    },
    {
        insight: "Young visitors treat courtyards as photo backdrops.",
        solution: "Selfie-mirror frames make photography a ritual that *delivers* story, not just takes one.",
    },
    {
        insight: "Wadas hide in plain sight.",
        solution: "City-wide trail creates wayfinding the city itself never built.",
    },
    {
        insight: "Pride and ownership matter to locals.",
        solution: "Physical charm + shareable collage turn visitors into ambassadors.",
    },
]

/* ─── CSS ─── */
const css = `
.wkt-root { position:relative; width:100%; font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif; }
.wkt-container { margin:0 auto; }
.wkt-eyebrow { display:inline-flex; align-items:center; gap:12px; margin-bottom:24px; font-size:12px; font-weight:600; letter-spacing:0.22em; text-transform:uppercase; }
.wkt-eyebrow::before { content:''; width:28px; height:1px; display:inline-block; }
.wkt-screens { display:grid; grid-template-columns:repeat(4,1fr); gap:24px; margin-top:56px; }
@media(max-width:760px){ .wkt-screens{ grid-template-columns:repeat(2,1fr); } }
.wkt-screen-tile { text-align:center; }
.wkt-screen-media {
    aspect-ratio:9/19; max-width:220px; margin:0 auto;
    overflow:hidden; border-radius:4px; position:relative;
}
.wkt-screen-media img, .wkt-screen-media video {
    width:100%; height:100%; object-fit:cover; display:block;
}
.wkt-screen-placeholder {
    aspect-ratio:9/19; max-width:220px; margin:0 auto;
    display:flex; flex-direction:column; justify-content:center; align-items:center;
    text-align:center; padding:24px 16px; position:relative; overflow:hidden;
    border-radius:4px;
}
.wkt-screen-placeholder::before {
    content:''; position:absolute; inset:8px; border-radius:2px; pointer-events:none;
}
.wkt-screen-icon {
    width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center;
    margin-bottom:12px; font-weight:700; font-size:13px;
}
.wkt-screen-label { font-size:10px; font-weight:700; letter-spacing:0.18em; text-transform:uppercase; margin-bottom:6px; }
.wkt-screen-name { font-size:12px; font-weight:500; font-family:ui-monospace,'SF Mono',monospace; letter-spacing:-0.005em; line-height:1.4; word-break:break-word; }
.wkt-screen-dim { font-size:10px; letter-spacing:0.05em; font-family:ui-monospace,'SF Mono',monospace; margin-top:4px; }
.wkt-caption { margin-top:16px; font-size:12px; letter-spacing:0.06em; text-transform:uppercase; font-weight:600; }
.wkt-why { margin-top:120px; }
.wkt-why-eyebrow { display:inline-flex; align-items:center; gap:12px; margin-bottom:20px; font-size:12px; font-weight:600; letter-spacing:0.22em; text-transform:uppercase; }
.wkt-why-eyebrow::before { content:''; width:28px; height:1px; display:inline-block; }
.wkt-insight-map { margin-top:64px; }
.wkt-insight-row {
    display:grid; grid-template-columns:1fr 60px 1fr; gap:32px; padding:32px 0; align-items:center;
}
@media(max-width:760px){
    .wkt-insight-row{ grid-template-columns:1fr; gap:12px; padding:24px 0; }
    .wkt-insight-row .wkt-arrow{ transform:rotate(90deg); justify-self:start; }
}
.wkt-from { font-size:15.5px; font-style:italic; line-height:1.55; }
.wkt-from strong { font-style:normal; font-weight:600; }
.wkt-arrow { font-size:24px; text-align:center; font-weight:200; }
.wkt-to { font-size:16px; font-weight:500; letter-spacing:-0.005em; line-height:1.55; }
.wkt-to em { font-style:italic; font-weight:600; }
`

function Styles(override?: string) {
    return <style>{css + (override || "")}</style>
}

/* helper: pick only fontFamily from a Framer font object */
function fontFamilyOnly(f: any) {
    if (!f) return {}
    const out: any = {}
    if (f.fontFamily) out.fontFamily = f.fontFamily
    if (f.fontWeight) out.fontWeight = f.fontWeight
    return out
}

/* helper: render rich text with *italic* markers */
function rich(text: string) {
    if (!text || !text.includes("*")) return text
    return text.split("*").map((part, i) =>
        i % 2 === 1 ? <em key={i}>{part}</em> : part
    )
}

/* Screen tile component */
function ScreenTile({
    image, video, caption, cardBg, lineColor, maroonAccent, inkColor, mutedColor, bgColor, label,
    objectFit, aspectRatio, borderRadius,
}: {
    image?: string; video?: string; caption: string; cardBg: string; lineColor: string;
    maroonAccent: string; inkColor: string; mutedColor: string; bgColor: string; label: string;
    objectFit?: string; aspectRatio?: string; borderRadius?: number;
}) {
    const hasMedia = image || video

    if (hasMedia) {
        return (
            <div className="wkt-screen-tile">
                <div
                    className="wkt-screen-media"
                    style={{
                        aspectRatio: aspectRatio || "9/19",
                        borderRadius: borderRadius ?? 4,
                        overflow: "hidden",
                    }}
                >
                    {video ? (
                        <video
                            src={video}
                            autoPlay loop muted playsInline
                            poster={image || undefined}
                            style={{ width: "100%", height: "100%", objectFit: (objectFit as any) || "cover", display: "block" }}
                        />
                    ) : (
                        <img loading="lazy" decoding="async"
                            src={image}
                            alt={caption}
                            style={{ width: "100%", height: "100%", objectFit: (objectFit as any) || "cover", display: "block" }}
                        />
                    )}
                </div>
                <div className="wkt-caption" style={{ color: mutedColor }}>{caption}</div>
            </div>
        )
    }

    return (
        <div className="wkt-screen-tile">
            <div
                className="wkt-screen-placeholder"
                style={{
                    background: cardBg,
                    border: `1.5px dashed ${lineColor}`,
                    aspectRatio: aspectRatio || "9/19",
                    borderRadius: borderRadius ?? 4,
                }}
            >
                <div className="wkt-screen-icon" style={{ border: `1.5px solid ${maroonAccent}`, color: maroonAccent, background: bgColor }}>◆</div>
                <div className="wkt-screen-label" style={{ color: maroonAccent }}>Screen</div>
                <div className="wkt-screen-name" style={{ color: inkColor }}>{label}</div>
                <div className="wkt-screen-dim" style={{ color: mutedColor }}>9:19 mobile</div>
            </div>
            <div className="wkt-caption" style={{ color: mutedColor }}>{caption}</div>
        </div>
    )
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function WadaKeyTouchpoints(props: Props) {
    const {
        eyebrowText = "Key touchpoints",
        sectionTitle = "The four moments\nthat carry the experience",
        whyEyebrow = "Why it works",
        whyTitle = "Every choice traces back to a field insight.",
        bgColor = "#FAF5E5",
        cardBg = "#E8D9B5",
        maroonAccent = "#6B1F2E",
        inkColor = "#2A1F1A",
        mutedColor = "#6B5D4A",
        lineColor = "#D6C594",
        headingFont,
        bodyFont,
        eyebrowFont,
        maxWidth = 1280,
        paddingTop = 60,
        paddingBottom = 60,
        paddingX = 56,
        s1Caption = "01 · Onboarding",
        s1Image,
        s1Video,
        s2Caption = "02 · The map",
        s2Image,
        s2Video,
        s3Caption = "03 · The passport",
        s3Image,
        s3Video,
        s4Caption = "04 · Completion",
        s4Image,
        s4Video,
        screenObjectFit = "cover",
        screenAspectRatio = "9/19",
        screenBorderRadius = 4,
        insights = defaultInsights,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas

    // Only extract fontFamily from font controls - sizes are hardcoded to match the HTML
    const hf = fontFamilyOnly(headingFont)
    const ef = fontFamilyOnly(eyebrowFont)

    // Build override CSS
    let ov = ""
    ov += `.wkt-root{background:${bgColor};}`
    ov += `.wkt-eyebrow{color:${maroonAccent};}`
    ov += `.wkt-eyebrow::before{background:${maroonAccent};}`
    ov += `.wkt-screen-placeholder::before{border:1px solid ${lineColor};}`
    ov += `.wkt-why-eyebrow{color:${maroonAccent};}`
    ov += `.wkt-why-eyebrow::before{background:${maroonAccent};}`
    ov += `.wkt-insight-map{border-top:1px solid ${lineColor};}`
    ov += `.wkt-insight-row{border-bottom:1px solid ${lineColor};}`
    ov += `.wkt-from{color:${mutedColor};}`
    ov += `.wkt-from strong{color:${inkColor};}`
    ov += `.wkt-arrow{color:${maroonAccent};}`
    ov += `.wkt-to{color:${inkColor};}`
    ov += `.wkt-to em{color:${maroonAccent};}`
    if (maxWidth) ov += `.wkt-container{max-width:${maxWidth}px;}`

    const screens = [
        { image: s1Image, video: s1Video, caption: s1Caption, label: "screen_01_onboarding.png" },
        { image: s2Image, video: s2Video, caption: s2Caption, label: "screen_02_wada-map.png" },
        { image: s3Image, video: s3Video, caption: s3Caption, label: "screen_03_passport-collage.png" },
        { image: s4Image, video: s4Video, caption: s4Caption, label: "screen_04_completion.png" },
    ]

    /* ─── Title style: always large clamp, only fontFamily from control ─── */
    const titleStyle: CSSProperties = {
        ...hf,
        fontSize: "clamp(36px, 5.5vw, 72px)",
        fontWeight: 800,
        lineHeight: 1.02,
        letterSpacing: "-0.035em",
        color: inkColor,
        marginBottom: 0,
    }

    /* ─── Why-title style ─── */
    const whyTitleStyle: CSSProperties = {
        ...hf,
        fontSize: "clamp(24px, 3vw, 38px)",
        fontWeight: 700,
        lineHeight: 1.15,
        letterSpacing: "-0.02em",
        color: inkColor,
        maxWidth: 760,
    }

    /* ─── Eyebrow style ─── */
    const eyebrowStyle: CSSProperties = {
        ...ef,
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 24,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: "0.22em",
        textTransform: "uppercase" as const,
        color: maroonAccent,
    }

    const whyEyebrowStyle: CSSProperties = {
        ...ef,
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 20,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: "0.22em",
        textTransform: "uppercase" as const,
        color: maroonAccent,
    }

    return (
        <div className="wada-key" style={{ ...props.style, width: "100%" }}>
            <style>{`.wada-key{container-type:inline-size;container-name:wada-key}
@container wada-key (max-width:1199px){.wada-key .wkt-root{padding-left:32px!important;padding-right:32px!important}}
@container wada-key (max-width:799px){
.wada-key h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-key .wkt-screens{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 16px}
.wada-key .wkt-insight-row{grid-template-columns:minmax(0,1fr);gap:12px;padding:24px 0}
.wada-key .wkt-arrow{transform:rotate(90deg);justify-self:start}
.wada-key .wkt-why{margin-top:80px}}
@container wada-key (max-width:599px){
.wada-key .wkt-root{padding-left:20px!important;padding-right:20px!important}
.wada-key h2{font-size:32px!important;overflow-wrap:break-word}
.wada-key .wkt-screen-placeholder{padding:20px 8px}}`}</style>
        <section
            className="wkt-root"
            style={{
                width: "100%",
                padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px`,
            }}
        >
            {Styles(ov)}
            <div className="wkt-container">
                {/* ─── Section head ─── */}
                <div style={{ maxWidth: 920, marginBottom: 0 }}>
                    <div className="wkt-eyebrow" style={eyebrowStyle}>
                        {eyebrowText}
                    </div>
                    <h2 style={titleStyle}>
                        {sectionTitle.split("\n").map((line, i) => (
                            <span key={i}>
                                {i > 0 && <br />}
                                {rich(line)}
                            </span>
                        ))}
                        <span style={{ color: maroonAccent, fontWeight: 200, fontStyle: "italic" }}>.</span>
                    </h2>
                </div>

                {/* ─── Screens grid ─── */}
                <div className="wkt-screens">
                    {screens.map((screen, i) => (
                        <div
                            key={i}
                        >
                            <ScreenTile
                                image={screen.image}
                                video={screen.video}
                                caption={screen.caption}
                                label={screen.label}
                                cardBg={cardBg}
                                lineColor={lineColor}
                                maroonAccent={maroonAccent}
                                inkColor={inkColor}
                                mutedColor={mutedColor}
                                bgColor={bgColor}
                                objectFit={screenObjectFit}
                                aspectRatio={screenAspectRatio}
                                borderRadius={screenBorderRadius}
                            />
                        </div>
                    ))}
                </div>

                {/* ─── Why it works ─── */}
                <div className="wkt-why">
                    <div className="wkt-why-eyebrow" style={whyEyebrowStyle}>
                        {whyEyebrow}
                    </div>
                    <h3 style={whyTitleStyle}>
                        {whyTitle}
                    </h3>

                    <div className="wkt-insight-map">
                        {insights.map((row, i) => (
                            <div
                                className="wkt-insight-row"
                                key={i}
                            >
                                <div className="wkt-from">
                                    <strong>Insight · </strong>
                                    {row.insight}
                                </div>
                                <div className="wkt-arrow">→</div>
                                <div className="wkt-to">{rich(row.solution)}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
        </div>
    )
}

addPropertyControls(WadaKeyTouchpoints, {
    eyebrowText: {
        type: ControlType.String,
        title: "Eyebrow",
        defaultValue: "Key touchpoints",
    },
    sectionTitle: {
        type: ControlType.String,
        title: "Section Title",
        defaultValue: "The four moments\nthat carry the experience",
        displayTextArea: true,
    },
    whyEyebrow: {
        type: ControlType.String,
        title: "Why Eyebrow",
        defaultValue: "Why it works",
    },
    whyTitle: {
        type: ControlType.String,
        title: "Why Title",
        defaultValue: "Every choice traces back to a field insight.",
    },
    bgColor: {
        type: ControlType.Color,
        title: "Background",
        defaultValue: "#FAF5E5",
    },
    cardBg: {
        type: ControlType.Color,
        title: "Card Bg",
        defaultValue: "#E8D9B5",
    },
    maroonAccent: {
        type: ControlType.Color,
        title: "Maroon Accent",
        defaultValue: "#6B1F2E",
    },
    inkColor: {
        type: ControlType.Color,
        title: "Ink Color",
        defaultValue: "#2A1F1A",
    },
    mutedColor: {
        type: ControlType.Color,
        title: "Muted Color",
        defaultValue: "#6B5D4A",
    },
    lineColor: {
        type: ControlType.Color,
        title: "Line Color",
        defaultValue: "#D6C594",
    },
    headingFont: {
        type: ControlType.Font,
        title: "Heading Font",
        controls: "extended",
        defaultFontType: "sans-serif",
    },
    bodyFont: {
        type: ControlType.Font,
        title: "Body Font",
        controls: "extended",
        defaultFontType: "sans-serif",
    },
    eyebrowFont: {
        type: ControlType.Font,
        title: "Eyebrow Font",
        controls: "extended",
        defaultFontType: "sans-serif",
    },
    maxWidth: {
        type: ControlType.Number,
        title: "Max Width",
        defaultValue: 1280,
        min: 600,
        max: 1920,
        step: 10,
    },
    paddingTop: {
        type: ControlType.Number,
        title: "Pad Top",
        defaultValue: 60,
        min: 0,
        max: 300,
        step: 8,
    },
    paddingBottom: {
        type: ControlType.Number,
        title: "Pad Bottom",
        defaultValue: 60,
        min: 0,
        max: 300,
        step: 8,
    },
    paddingX: {
        type: ControlType.Number,
        title: "Pad X",
        defaultValue: 56,
        min: 0,
        max: 120,
        step: 4,
    },
    s1Caption: {
        type: ControlType.String,
        title: "S1 Caption",
        defaultValue: "01 · Onboarding",
    },
    s1Image: {
        type: ControlType.Image,
        title: "S1 Image",
    },
    s1Video: {
        type: ControlType.File,
        title: "S1 Video",
        allowedFileTypes: ["mp4", "webm", "mov"],
    },
    s2Caption: {
        type: ControlType.String,
        title: "S2 Caption",
        defaultValue: "02 · The map",
    },
    s2Image: {
        type: ControlType.Image,
        title: "S2 Image",
    },
    s2Video: {
        type: ControlType.File,
        title: "S2 Video",
        allowedFileTypes: ["mp4", "webm", "mov"],
    },
    s3Caption: {
        type: ControlType.String,
        title: "S3 Caption",
        defaultValue: "03 · The passport",
    },
    s3Image: {
        type: ControlType.Image,
        title: "S3 Image",
    },
    s3Video: {
        type: ControlType.File,
        title: "S3 Video",
        allowedFileTypes: ["mp4", "webm", "mov"],
    },
    s4Caption: {
        type: ControlType.String,
        title: "S4 Caption",
        defaultValue: "04 · Completion",
    },
    s4Image: {
        type: ControlType.Image,
        title: "S4 Image",
    },
    s4Video: {
        type: ControlType.File,
        title: "S4 Video",
        allowedFileTypes: ["mp4", "webm", "mov"],
    },
    screenObjectFit: {
        type: ControlType.Enum,
        title: "Image Fit",
        options: ["cover", "contain", "fill", "none", "scale-down"],
        optionTitles: ["Cover", "Contain", "Fill (Stretch)", "None", "Scale Down"],
        defaultValue: "cover",
    },
    screenAspectRatio: {
        type: ControlType.Enum,
        title: "Screen Aspect Ratio",
        options: ["9/19", "9/16", "3/4", "1/1", "4/3", "16/9"],
        optionTitles: ["Mobile Tall (9:19)", "Mobile (9:16)", "Portrait (3:4)", "Square (1:1)", "Standard (4:3)", "Widescreen (16:9)"],
        defaultValue: "9/19",
    },
    screenBorderRadius: {
        type: ControlType.Number,
        title: "Corner Radius",
        defaultValue: 4,
        min: 0,
        max: 48,
        step: 1,
    },
    insights: {
        type: ControlType.Array,
        title: "Insights",
        maxCount: 10,
        defaultValue: defaultInsights,
        control: {
            type: ControlType.Object,
            controls: {
                insight: {
                    type: ControlType.String,
                    title: "Insight",
                    defaultValue: "Field insight here.",
                },
                solution: {
                    type: ControlType.String,
                    title: "Solution",
                    defaultValue: "Design solution that addresses it.",
                    displayTextArea: true,
                },
            },
        },
    },
})
