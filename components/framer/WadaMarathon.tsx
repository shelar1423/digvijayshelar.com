"use client"
// Wada Case Study - Hero Concept: The Wada Marathon (Pillars + 7-Step Journey)
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface Pillar { layer: string; title: string; description: string }
interface JourneyStep { num: string; tag: string; title: string; description: string }

interface WadaMarathonProps {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    lede: string
    pillars: Pillar[]
    conceptImage: { src: string; alt?: string; srcSet?: string }
    conceptImageObjectFit: "cover" | "contain" | "fill" | "none" | "scale-down"
    conceptImageAspectRatio: string
    conceptImageBorderRadius: number
    journeyEyebrow: string
    journeyTitle: string
    steps: JourneyStep[]
    bgColor: string
    cardBg: string
    maroonAccent: string
    emerald: string
    inkColor: string
    mutedColor: string
    lineColor: string
    headingFont: CSSProperties
    bodyFont: CSSProperties
    eyebrowFont: CSSProperties
    ledeFont: CSSProperties
    maxWidth: number
    paddingTop: number
    paddingBottom: number
    paddingX: number
    style?: CSSProperties
}

const pillarSvgs = [
    `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><circle cx="24" cy="6" r="3" fill="none" stroke-width="2"/><path d="M24 11 C 11 14, 11 34, 24 44 C 37 34, 37 14, 24 11 Z"/><circle cx="24" cy="27" r="6" fill="#FAF8F3" stroke="none"/><path d="M24 23 C 21 25, 21 29, 24 31 C 27 29, 27 25, 24 23 Z" fill="currentColor" stroke="none"/></g></svg>`,
    `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="13" y="5" width="22" height="38" rx="3"/><rect x="16" y="10" width="16" height="26" fill="#FAF8F3" stroke="none"/><path d="M24 16 C 19 19, 19 27, 24 30 C 29 27, 29 19, 24 16 Z" fill="currentColor" stroke="none"/><circle cx="24" cy="23" r="1.5" fill="#FAF8F3" stroke="none"/><line x1="21" y1="40" x2="27" y2="40" stroke="#FAF8F3" stroke-width="2"/></g></svg>`,
    `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M15 28 L11 44 L18 39 L20 44 L22 35 Z"/><path d="M33 28 L37 44 L30 39 L28 44 L26 35 Z"/><circle cx="24" cy="20" r="14"/><circle cx="24" cy="20" r="10" fill="#FAF8F3" stroke="none"/><path d="M24 11 L25.6 17.4 L32 19 L25.6 20.6 L24 27 L22.4 20.6 L16 19 L22.4 17.4 Z" fill="currentColor" stroke="none"/></g></svg>`,
]

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function WadaMarathon(props: WadaMarathonProps) {
    const {
        eyebrow = "07 · The Service",
        titleLine1 = "The Wada",
        titleLine2 = "Marathon.",
        lede = "Not just an app or a campaign - a three-layered service that turns visiting Pune's Wadas into a playful achievement journey.",
        pillars = [
            { layer: "LAYER 01", title: "Physical", description: "A charm - keychain or phone tag - acts as the visitor's passport. Selfie-mirror kiosks offer a tactile check-in moment." },
            { layer: "LAYER 02", title: "Digital", description: "A companion app with map, stamps, AR frames, audio stories and a growing scrapbook collage." },
            { layer: "LAYER 03", title: "Gamification", description: "Passport, badges, hidden trails and seasonal collectibles create a pride > share > return loop." },
        ],
        conceptImage = { src: "/media/images/GfGkADagM4KEibNcIiRUWlfrR0.webp", alt: "Concept" },
        journeyEyebrow = "How it works",
        journeyTitle = "A seven-step ritual - designed to feel like joining a scavenger myth, not installing another tourism app.",
        steps = [
            { num: "01", tag: "Begin", title: "The passport", description: "Download the app - or pick up a physical charm from a partner shop." },
            { num: "02", tag: "Arrive", title: "Recognition at the gate", description: "Each Wada is a checkpoint. Tap your charm or scan a QR." },
            { num: "03", tag: "Capture", title: "The selfie mirror", description: "Step into a mirror frame - AR adds motifs from the Wada's carvings." },
            { num: "04", tag: "Collect", title: "Stamp the passport", description: "Each visit adds a stamp + selfie to your digital passport." },
            { num: "05", tag: "Progress", title: "Badges & unlocks", description: "More Wadas visited > themed badges unlock." },
            { num: "06", tag: "Celebrate", title: "The completion ritual", description: "Finishing a trail earns a certificate and limited-edition charm." },
            { num: "07", tag: "Return", title: "Hidden layers", description: "Revisiting reveals behind-the-scenes workshops and seasonal overlays." },
        ],
        conceptImageObjectFit = "cover",
        conceptImageAspectRatio = "16/9",
        conceptImageBorderRadius = 4,
        bgColor, cardBg, maroonAccent, emerald, inkColor, mutedColor, lineColor,
        headingFont, bodyFont, eyebrowFont, ledeFont,
        maxWidth = 1280, paddingTop = 60, paddingBottom = 60, paddingX = 56,
    } = props

    return (
        <div className="wada-marathon" style={{ ...props.style, position: "relative", width: "100%", background: bgColor, borderTop: `6px solid ${maroonAccent}`, overflow: "hidden" }}>
            <style>{`.wada-marathon{container-type:inline-size;container-name:wada-marathon}
@container wada-marathon (max-width:1199px){
.wada-marathon .wada-pad{padding-left:32px!important;padding-right:32px!important}
.wada-pillars{grid-template-columns:repeat(2,minmax(0,1fr))!important}.wada-pillars>div:last-child:nth-child(odd){grid-column:1/-1}.wada-step{grid-template-columns:56px minmax(0,1fr)!important;gap:24px!important}.wada-step>p{grid-column:2}.wada-step-number{font-size:44px!important}}
@container wada-marathon (max-width:799px){
.wada-marathon h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-marathon .wada-lede{font-size:18px!important}}
@container wada-marathon (max-width:599px){
.wada-marathon .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-marathon h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-marathon h1,.wada-marathon h2,.wada-marathon h3,.wada-marathon p{overflow-wrap:break-word}
.wada-pillars{grid-template-columns:minmax(0,1fr)!important}.wada-step{grid-template-columns:40px minmax(0,1fr)!important;gap:16px!important}.wada-step-number{font-size:32px!important}}`}</style>
            <div className="wada-pad" style={{ maxWidth, margin: "0 auto", padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ marginBottom: 64, maxWidth: 920 }}>
                    <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
                        <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                        {eyebrow}
                    </div>
                    <h2 style={{ ...headingFont, color: inkColor, margin: 0 }}>
                        {titleLine1}<br /><span style={{ fontStyle: "italic", fontWeight: 300, color: maroonAccent }}>{titleLine2}</span>
                    </h2>
                    <p className="wada-lede" style={{ ...ledeFont, color: mutedColor, marginTop: 24, maxWidth: 760 }}>{lede}</p>
                </div>
                <div className="wada-pillars" style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(pillars.length, 3)}, 1fr)`, gap: 1, background: lineColor, border: `1px solid ${lineColor}` }}>
                    {pillars.map((p, i) => (
                        <div key={i} style={{ background: cardBg, padding: "40px 32px" }}>
                            <div style={{ marginBottom: 22, color: maroonAccent, lineHeight: 0, width: 46, height: 46 }} dangerouslySetInnerHTML={{ __html: pillarSvgs[i] || pillarSvgs[0] }} />
                            <span style={{ ...eyebrowFont, color: maroonAccent, letterSpacing: "0.2em", marginBottom: 24, display: "block", fontSize: 10, textTransform: "uppercase" as const }}>{p.layer}</span>
                            <h4 style={{ ...bodyFont, color: inkColor, fontWeight: 600, fontSize: 24, margin: 0, marginBottom: 14, letterSpacing: "-0.02em" }}>{p.title}</h4>
                            <p style={{ ...bodyFont, color: mutedColor, margin: 0, fontSize: 14.5, lineHeight: 1.6 }}>{p.description}</p>
                        </div>
                    ))}
                </div>
                <div style={{ marginTop: 80, width: "100%", aspectRatio: conceptImageAspectRatio, borderRadius: conceptImageBorderRadius, overflow: "hidden" }}>
                    <img loading="lazy" decoding="async" src={conceptImage.src} srcSet={conceptImage.srcSet} alt={conceptImage.alt || ""} style={{ width: "100%", height: "100%", objectFit: conceptImageObjectFit }} />
                </div>
                <div style={{ marginTop: 120 }}>
                    <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                        <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                        {journeyEyebrow}
                    </div>
                    <h3 style={{ ...headingFont, color: inkColor, fontSize: 32, margin: 0, maxWidth: 800, marginBottom: 56, letterSpacing: "-0.02em" }}>{journeyTitle}</h3>
                    {steps.map((step, i) => (
                        <div className="wada-step" key={i} style={{ display: "grid", gridTemplateColumns: "80px 1fr 2fr", gap: 40, padding: "40px 0", borderTop: `1px solid ${lineColor}`, alignItems: "start", ...(i === steps.length - 1 ? { borderBottom: `1px solid ${lineColor}` } : {}) }}>
                            <div className="wada-step-number" style={{ ...headingFont, fontSize: 60, fontWeight: 200, lineHeight: 1, color: maroonAccent, letterSpacing: "-0.03em" }}>{step.num}</div>
                            <div>
                                <span style={{ ...eyebrowFont, color: emerald, letterSpacing: "0.2em", fontSize: 10, marginBottom: 10, display: "block", textTransform: "uppercase" as const }}>{step.tag}</span>
                                <h4 style={{ ...bodyFont, color: inkColor, fontWeight: 600, fontSize: 22, margin: 0, letterSpacing: "-0.02em" }}>{step.title}</h4>
                            </div>
                            <p style={{ ...bodyFont, color: mutedColor, margin: 0, fontSize: 15, lineHeight: 1.65 }}>{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaMarathon, {
    eyebrow: { type: ControlType.String, title: "Eyebrow", defaultValue: "07 · The Service" },
    titleLine1: { type: ControlType.String, title: "Title Line 1", defaultValue: "The Wada" },
    titleLine2: { type: ControlType.String, title: "Title Line 2", defaultValue: "Marathon." },
    lede: { type: ControlType.String, title: "Lede", defaultValue: "Not just an app or a campaign - a three-layered service.", displayTextArea: true },
    pillars: {
        type: ControlType.Array, title: "Pillars", maxCount: 4,
        defaultValue: [
            { layer: "LAYER 01", title: "Physical", description: "A charm acts as the visitor's passport." },
            { layer: "LAYER 02", title: "Digital", description: "A companion app with map, stamps, AR, audio stories." },
            { layer: "LAYER 03", title: "Gamification", description: "Badges, hidden trails, seasonal collectibles." },
        ],
        control: { type: ControlType.Object, controls: {
            layer: { type: ControlType.String, defaultValue: "LAYER 01" },
            title: { type: ControlType.String, defaultValue: "Pillar" },
            description: { type: ControlType.String, defaultValue: "Description.", displayTextArea: true },
        }},
    },
    conceptImage: { type: ControlType.ResponsiveImage, title: "Concept Image" },
    conceptImageObjectFit: {
        type: ControlType.Enum,
        title: "Image Fit",
        options: ["cover", "contain", "fill", "none", "scale-down"],
        optionTitles: ["Cover", "Contain", "Fill (Stretch)", "None", "Scale Down"],
        defaultValue: "cover",
    },
    conceptImageAspectRatio: {
        type: ControlType.Enum,
        title: "Aspect Ratio",
        options: ["21/5", "16/6", "16/7", "16/9", "4/3", "1/1"],
        optionTitles: ["Ultra Wide (21:5)", "Wide (16:6)", "Landscape (16:7)", "Widescreen (16:9)", "Standard (4:3)", "Square (1:1)"],
        defaultValue: "16/9",
    },
    conceptImageBorderRadius: { type: ControlType.Number, title: "Corner Radius", defaultValue: 4, min: 0, max: 32, step: 1 },
    journeyEyebrow: { type: ControlType.String, title: "Journey Eyebrow", defaultValue: "How it works" },
    journeyTitle: { type: ControlType.String, title: "Journey Title", defaultValue: "A seven-step ritual." },
    steps: {
        type: ControlType.Array, title: "Steps", maxCount: 10,
        defaultValue: [
            { num: "01", tag: "Begin", title: "The passport", description: "Download the app or pick up a charm." },
            { num: "02", tag: "Arrive", title: "Recognition at the gate", description: "Tap your charm or scan a QR." },
            { num: "03", tag: "Capture", title: "The selfie mirror", description: "AR adds motifs from the Wada's carvings." },
            { num: "04", tag: "Collect", title: "Stamp the passport", description: "Each visit adds a stamp to your passport." },
            { num: "05", tag: "Progress", title: "Badges & unlocks", description: "Themed badges unlock as you visit more." },
            { num: "06", tag: "Celebrate", title: "Completion ritual", description: "Finish a trail, earn a certificate." },
            { num: "07", tag: "Return", title: "Hidden layers", description: "Revisiting reveals new content and seasonal overlays." },
        ],
        control: { type: ControlType.Object, controls: {
            num: { type: ControlType.String, defaultValue: "01" },
            tag: { type: ControlType.String, defaultValue: "Tag" },
            title: { type: ControlType.String, defaultValue: "Step title" },
            description: { type: ControlType.String, defaultValue: "Step description.", displayTextArea: true },
        }},
    },
    bgColor: { type: ControlType.Color, title: "Background", defaultValue: "#FAF8F3" },
    cardBg: { type: ControlType.Color, title: "Card BG", defaultValue: "#FAF8F3" },
    maroonAccent: { type: ControlType.Color, title: "Accent", defaultValue: "#6B1F2E" },
    emerald: { type: ControlType.Color, title: "Emerald", defaultValue: "#2A4D3E" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#1F1A14" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#6B5F4E" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "#D6CFB8" },
    headingFont: { type: ControlType.Font, title: "Heading Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 64, variant: "Extra Bold", letterSpacing: "-0.035em", lineHeight: "1.02em" } },
    bodyFont: { type: ControlType.Font, title: "Body Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 15, variant: "Regular", lineHeight: "1.55em" } },
    eyebrowFont: { type: ControlType.Font, title: "Eyebrow Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 12, variant: "Semibold", letterSpacing: "0.22em", lineHeight: "1em" } },
    ledeFont: { type: ControlType.Font, title: "Lede Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 22, variant: "Regular", lineHeight: "1.5em" } },
    maxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 1280, min: 800, max: 1600, step: 10 },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingX: { type: ControlType.Number, title: "Padding X", defaultValue: 56, min: 0, max: 200, step: 4 },
})