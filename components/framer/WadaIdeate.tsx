"use client"
// Wada Case Study - Ideate Flow Section
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface FlowStep { num: string; title: string; description: string; count: string }

interface WadaIdeateProps {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    lede: string
    flowSteps: FlowStep[]
    ideationImage: { src: string; alt?: string; srcSet?: string }
    bgColor: string
    cardBg: string
    maroonAccent: string
    terracotta: string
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

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function WadaIdeate(props: WadaIdeateProps) {
    const {
        eyebrow = "06 · Ideate",
        titleLine1 = "From 40 ideas",
        titleLine2 = "to 3 directions.",
        lede = "We diverged wide using brainstorming, SCAMPER and analogous-domain probes - then clustered, voted, and converged.",
        flowSteps = [
            { num: "01", title: "Brainstorm", description: "Open ideation across heritage, gamification, storytelling, infrastructure.", count: "40+ ideas" },
            { num: "02", title: "SCAMPER", description: "Substitute, combine, adapt, modify, put-to-use, eliminate, reverse.", count: "7 categories" },
            { num: "03", title: "Affinity", description: "Grouped overlapping ideas; surfaced themes around participation.", count: "9 clusters" },
            { num: "04", title: "Dot voting", description: "Team voted on impact & feasibility. Three concepts emerged.", count: "3 winners" },
        ],
        ideationImage = { src: "/media/images/GfGkADagM4KEibNcIiRUWlfrR0.webp", alt: "Ideation" },
        bgColor, cardBg, maroonAccent, terracotta, inkColor, mutedColor, lineColor,
        headingFont, bodyFont, eyebrowFont, ledeFont,
        maxWidth = 1280, paddingTop = 60, paddingBottom = 60, paddingX = 56,
    } = props

    return (
        <div className="wada-ideate" style={{ ...props.style, position: "relative", width: "100%", background: bgColor }}>
            <style>{`.wada-ideate{container-type:inline-size;container-name:wada-ideate}
@container wada-ideate (max-width:1199px){
.wada-ideate .wada-pad{padding-left:32px!important;padding-right:32px!important}
.wada-ideation-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@container wada-ideate (max-width:799px){
.wada-ideate h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-ideate .wada-lede{font-size:18px!important}}
@container wada-ideate (max-width:599px){
.wada-ideate .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-ideate h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-ideate h1,.wada-ideate h2,.wada-ideate h3,.wada-ideate p{overflow-wrap:break-word}
.wada-ideation-grid{grid-template-columns:minmax(0,1fr)!important}}`}</style>
            <div className="wada-pad" style={{ maxWidth, margin: "0 auto", padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ marginBottom: 64, maxWidth: 920 }}>
                    <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                        <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                        {eyebrow}
                    </div>
                    <h2 style={{ ...headingFont, color: inkColor, margin: 0 }}>{titleLine1}<br />{titleLine2}</h2>
                    <p className="wada-lede" style={{ ...ledeFont, color: mutedColor, marginTop: 24 }}>{lede}</p>
                </div>
                <div className="wada-ideation-grid" style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(flowSteps.length, 4)}, 1fr)`, gap: 16 }}>
                    {flowSteps.map((step, i) => (
                        <div key={i} style={{ background: cardBg, border: `1px solid ${lineColor}`, padding: "28px 24px", position: "relative" as const }}>
                            <div style={{ position: "absolute" as const, top: 28, right: 24, ...eyebrowFont, color: terracotta, fontSize: 11, letterSpacing: "0.08em" }}>{step.count}</div>
                            <div style={{ ...eyebrowFont, color: maroonAccent, letterSpacing: "0.2em", textTransform: "uppercase" as const, marginBottom: 16, fontSize: 11 }}>{step.num}</div>
                            <h4 style={{ ...bodyFont, color: inkColor, fontWeight: 600, fontSize: 17, margin: 0, marginBottom: 10 }}>{step.title}</h4>
                            <p style={{ ...bodyFont, color: mutedColor, margin: 0, fontSize: 13.5, lineHeight: 1.5 }}>{step.description}</p>
                        </div>
                    ))}
                </div>
                <div style={{ marginTop: 56, width: "100%", aspectRatio: "16/9", borderRadius: 4, overflow: "hidden" }}>
                    <img loading="lazy" decoding="async" src={ideationImage.src} srcSet={ideationImage.srcSet} alt={ideationImage.alt || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaIdeate, {
    eyebrow: { type: ControlType.String, title: "Eyebrow", defaultValue: "06 · Ideate" },
    titleLine1: { type: ControlType.String, title: "Title Line 1", defaultValue: "From 40 ideas" },
    titleLine2: { type: ControlType.String, title: "Title Line 2", defaultValue: "to 3 directions." },
    lede: { type: ControlType.String, title: "Lede", defaultValue: "We diverged wide then clustered, voted, and converged.", displayTextArea: true },
    flowSteps: {
        type: ControlType.Array, title: "Flow Steps", maxCount: 6,
        defaultValue: [
            { num: "01", title: "Brainstorm", description: "Open ideation across domains.", count: "40+ ideas" },
            { num: "02", title: "SCAMPER", description: "Seven prompts applied to the experience.", count: "7 categories" },
            { num: "03", title: "Affinity", description: "Grouped overlapping ideas.", count: "9 clusters" },
            { num: "04", title: "Dot voting", description: "Team voted on impact & feasibility.", count: "3 winners" },
        ],
        control: { type: ControlType.Object, controls: {
            num: { type: ControlType.String, defaultValue: "01" },
            title: { type: ControlType.String, defaultValue: "Step" },
            description: { type: ControlType.String, defaultValue: "Description.", displayTextArea: true },
            count: { type: ControlType.String, defaultValue: "40+ ideas" },
        }},
    },
    ideationImage: { type: ControlType.ResponsiveImage, title: "Ideation Image" },
    bgColor: { type: ControlType.Color, title: "Background", defaultValue: "#F4F1E8" },
    cardBg: { type: ControlType.Color, title: "Card BG", defaultValue: "#FAF8F3" },
    maroonAccent: { type: ControlType.Color, title: "Accent", defaultValue: "#6B1F2E" },
    terracotta: { type: ControlType.Color, title: "Terracotta", defaultValue: "#A8654A" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#1F1A14" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#6B5F4E" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "#D6CFB8" },
    headingFont: { type: ControlType.Font, title: "Heading Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 64, variant: "Extra Bold", letterSpacing: "-0.035em", lineHeight: "1.02em" } },
    bodyFont: { type: ControlType.Font, title: "Body Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 14, variant: "Regular", lineHeight: "1.55em" } },
    eyebrowFont: { type: ControlType.Font, title: "Eyebrow Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 11, variant: "Bold", letterSpacing: "0.2em", lineHeight: "1em" } },
    ledeFont: { type: ControlType.Font, title: "Lede Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 22, variant: "Regular", lineHeight: "1.5em" } },
    maxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 1280, min: 800, max: 1600, step: 10 },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingX: { type: ControlType.Number, title: "Padding X", defaultValue: 56, min: 0, max: 200, step: 4 },
})