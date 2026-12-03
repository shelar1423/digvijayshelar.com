"use client"
// Wada Case Study - Reflection / Learnings + Alt Concepts combined
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface Learning { num: string; title: string; description: string }
interface AltConcept { tag: string; title: string; description: string; mode: string; bestFor: string; image: { src: string; alt?: string; srcSet?: string } }

interface WadaReflectionProps {
    reflectionEyebrow: string
    reflectionTitle: string
    learnings: Learning[]
    altEyebrow: string
    altTitle: string
    altLede: string
    altConcepts: AltConcept[]
    reflectionBg: string
    altBg: string
    cardBg: string
    maroonAccent: string
    inkColor: string
    mutedColor: string
    lineColor: string
    headingFont: CSSProperties
    bodyFont: CSSProperties
    eyebrowFont: CSSProperties
    maxWidth: number
    paddingTop: number
    paddingBottom: number
    paddingX: number
    style?: CSSProperties
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function WadaReflection(props: WadaReflectionProps) {
    const {
        reflectionEyebrow = "09 · Reflection",
        reflectionTitle = "What this project taught us.",
        learnings = [
            { num: "01", title: "Heritage doesn't need preservation - it needs participation.", description: "Sites that ask nothing of their visitors get forgotten." },
            { num: "02", title: "The brief is hiding in the field, not the brief document.", description: "Three visits and 15 conversations completely reframed the work." },
            { num: "03", title: "Respect first, design second.", description: "Every 'fun' idea had to be stress-tested against whether it would make the elder feel proud or insulted." },
            { num: "04", title: "Phygital wins where pure digital flattens.", description: "The charm - a small, tangible object - turns interaction into memory." },
        ],
        altEyebrow = "08 · The other two",
        altTitle = "What we also explored.",
        altLede = "Two further concepts emerged from ideation. The Wada Marathon led in dot voting, but these stayed on the table.",
        altConcepts = [
            { tag: "Concept 02", title: "The Speaking Artifacts", description: "Statues, weapons and objects inside Wadas become storytellers via gesture-activated sensors.", mode: "Phygital, in-situ", bestFor: "Families, school groups", image: { src: "" } },
            { tag: "Concept 03", title: "Mehfil at the Wada", description: "Reactivate courtyards as living cultural hubs through classical music baithaks and artisan workshops.", mode: "Event-led, ticketed", bestFor: "Cultural audiences, weekend tourists", image: { src: "" } },
        ],
        reflectionBg, altBg, cardBg, maroonAccent, inkColor, mutedColor, lineColor,
        headingFont, bodyFont, eyebrowFont,
        maxWidth = 1280, paddingTop = 60, paddingBottom = 60, paddingX = 56,
    } = props

    const defaultImg = "/media/images/BYnxEV1zjYb9bhWh1IwBZ1ZoS60.webp"

    return (
        <div className="wada-reflection" style={{ ...props.style, position: "relative", width: "100%" }}>
            <style>{`.wada-reflection{container-type:inline-size;container-name:wada-reflection}
@container wada-reflection (max-width:1199px){
.wada-reflection .wada-pad{padding-left:32px!important;padding-right:32px!important}
.wada-alt-grid,.wada-lessons{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:32px!important}}
@container wada-reflection (max-width:799px){
.wada-reflection h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-reflection .wada-lede{font-size:18px!important}}
@container wada-reflection (max-width:599px){
.wada-reflection .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-reflection h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-reflection h1,.wada-reflection h2,.wada-reflection h3,.wada-reflection p{overflow-wrap:break-word}
.wada-alt-grid,.wada-lessons{grid-template-columns:minmax(0,1fr)!important}}`}</style>
            <div className="wada-pad" style={{ background: altBg, padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ maxWidth, margin: "0 auto" }}>
                    <div style={{ marginBottom: 56, maxWidth: 920 }}>
                        <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                            <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                            {altEyebrow}
                        </div>
                        <h2 style={{ ...headingFont, color: inkColor, margin: 0 }}>{altTitle}</h2>
                        <p style={{ ...bodyFont, color: mutedColor, marginTop: 24, maxWidth: 760, fontSize: 20, lineHeight: 1.5 }}>{altLede}</p>
                    </div>
                    <div className="wada-alt-grid" style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(altConcepts.length, 2)}, 1fr)`, gap: 32 }}>
                        {altConcepts.map((c, i) => (
                            <div key={i} style={{ background: cardBg, border: `1px solid ${lineColor}`, overflow: "hidden" }}>
                                <div style={{ width: "100%", aspectRatio: "4/3", overflow: "hidden" }}>
                                    <img loading="lazy" decoding="async" src={c.image?.src || defaultImg} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </div>
                                <div style={{ padding: "36px 32px 40px" }}>
                                    <span style={{ ...eyebrowFont, fontWeight: 700, color: maroonAccent, letterSpacing: "0.2em", textTransform: "uppercase" as const, marginBottom: 16, display: "block", fontSize: 11 }}>{c.tag}</span>
                                    <h3 style={{ ...headingFont, color: inkColor, fontSize: 28, margin: 0, marginBottom: 14, letterSpacing: "-0.02em" }}>{c.title}</h3>
                                    <p style={{ ...bodyFont, color: mutedColor, margin: 0, fontSize: 15, lineHeight: 1.6 }}>{c.description}</p>
                                    <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${lineColor}`, display: "flex", gap: 24, flexWrap: "wrap" as const, fontSize: 11, color: mutedColor, letterSpacing: "0.08em", textTransform: "uppercase" as const, fontWeight: 600 }}>
                                        <span><strong style={{ color: maroonAccent, fontWeight: 700 }}>Mode</strong> {c.mode}</span>
                                        <span><strong style={{ color: maroonAccent, fontWeight: 700 }}>Best for</strong> {c.bestFor}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="wada-pad" style={{ background: reflectionBg, borderTop: `1px solid ${lineColor}`, padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ maxWidth, margin: "0 auto" }}>
                    <div style={{ marginBottom: 80, maxWidth: 920 }}>
                        <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                            <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                            {reflectionEyebrow}
                        </div>
                        <h2 style={{ ...headingFont, color: inkColor, margin: 0 }}>{reflectionTitle}</h2>
                    </div>
                    <div className="wada-lessons" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "64px 80px" }}>
                        {learnings.map((l, i) => (
                            <div key={i}>
                                <span style={{ ...eyebrowFont, fontWeight: 700, color: maroonAccent, letterSpacing: "0.2em", marginBottom: 16, display: "block", fontSize: 14 }}>{l.num}</span>
                                <h3 style={{ ...headingFont, color: inkColor, fontSize: 26, margin: 0, marginBottom: 14, letterSpacing: "-0.02em" }}>{l.title}</h3>
                                <p style={{ ...bodyFont, color: mutedColor, margin: 0, fontSize: 15.5, lineHeight: 1.6 }}>{l.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaReflection, {
    altEyebrow: { type: ControlType.String, title: "Alt Eyebrow", defaultValue: "08 · The other two" },
    altTitle: { type: ControlType.String, title: "Alt Title", defaultValue: "What we also explored." },
    altLede: { type: ControlType.String, title: "Alt Lede", defaultValue: "Two further concepts from ideation.", displayTextArea: true },
    altConcepts: {
        type: ControlType.Array, title: "Alt Concepts", maxCount: 4,
        defaultValue: [
            { tag: "Concept 02", title: "The Speaking Artifacts", description: "Objects become storytellers via gesture-activated sensors.", mode: "Phygital, in-situ", bestFor: "Families, school groups", image: { src: "" } },
            { tag: "Concept 03", title: "Mehfil at the Wada", description: "Courtyards become cultural hubs with music and workshops.", mode: "Event-led, ticketed", bestFor: "Cultural audiences", image: { src: "" } },
        ],
        control: { type: ControlType.Object, controls: {
            tag: { type: ControlType.String, defaultValue: "Concept" },
            title: { type: ControlType.String, defaultValue: "Title" },
            description: { type: ControlType.String, defaultValue: "Description.", displayTextArea: true },
            mode: { type: ControlType.String, defaultValue: "Mode" },
            bestFor: { type: ControlType.String, defaultValue: "Audience" },
            image: { type: ControlType.ResponsiveImage },
        }},
    },
    reflectionEyebrow: { type: ControlType.String, title: "Reflection Eyebrow", defaultValue: "09 · Reflection" },
    reflectionTitle: { type: ControlType.String, title: "Reflection Title", defaultValue: "What this project taught us." },
    learnings: {
        type: ControlType.Array, title: "Learnings", maxCount: 6,
        defaultValue: [
            { num: "01", title: "Heritage needs participation.", description: "Sites that ask nothing get forgotten." },
            { num: "02", title: "The brief is hiding in the field.", description: "Three visits reframed the work." },
            { num: "03", title: "Respect first, design second.", description: "Every idea tested against the elder's pride." },
            { num: "04", title: "Phygital wins where digital flattens.", description: "The charm turns interaction into memory." },
        ],
        control: { type: ControlType.Object, controls: {
            num: { type: ControlType.String, defaultValue: "01" },
            title: { type: ControlType.String, defaultValue: "Learning title." },
            description: { type: ControlType.String, defaultValue: "Description.", displayTextArea: true },
        }},
    },
    reflectionBg: { type: ControlType.Color, title: "Reflection BG", defaultValue: "#EAE5D5" },
    altBg: { type: ControlType.Color, title: "Alt Concepts BG", defaultValue: "#FAF8F3" },
    cardBg: { type: ControlType.Color, title: "Card BG", defaultValue: "#F4F1E8" },
    maroonAccent: { type: ControlType.Color, title: "Accent", defaultValue: "#6B1F2E" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#1F1A14" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#6B5F4E" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "#D6CFB8" },
    headingFont: { type: ControlType.Font, title: "Heading Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 64, variant: "Extra Bold", letterSpacing: "-0.035em", lineHeight: "1.02em" } },
    bodyFont: { type: ControlType.Font, title: "Body Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 15, variant: "Regular", lineHeight: "1.6em" } },
    eyebrowFont: { type: ControlType.Font, title: "Eyebrow Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 12, variant: "Semibold", letterSpacing: "0.22em", lineHeight: "1em" } },
    maxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 1280, min: 800, max: 1600, step: 10 },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingX: { type: ControlType.Number, title: "Padding X", defaultValue: 56, min: 0, max: 200, step: 4 },
})