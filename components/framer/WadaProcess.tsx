"use client"
// Wada Case Study - Process Double Diamond Section
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface WadaProcessProps {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    lede: string
    stages: { num: string; title: string; description: string; chips: string }[]
    bgColor: string
    maroonAccent: string
    inkColor: string
    mutedColor: string
    goldColor: string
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
export default function WadaProcess(props: WadaProcessProps) {
    const {
        eyebrow = "02 · Process",
        titleLine1 = "Double Diamond,",
        titleLine2 = "walked twice.",
        lede = "We structured our work along the four stages of the Double Diamond - discovering broadly, defining sharply, developing many ideas, then converging on three concepts.",
        stages = [
            { num: "01 · DISCOVER", title: "Field & context", description: "Three site visits, conversations with 15+ residents, locals, caretakers and tourists.", chips: "Contextual inquiry, Affinity mapping, 5 CI models" },
            { num: "02 · DEFINE", title: "Synthesis", description: "From scattered field notes to clear personas, journeys and a sharp problem statement.", chips: "Personas, Empathy maps, Journey mapping, HMW" },
            { num: "03 · DEVELOP", title: "Ideation", description: "Wide-net brainstorming, structured ideation, dot voting and shortlisting.", chips: "Brainstorm, SCAMPER, Affinity, Dot voting" },
            { num: "04 · DELIVER", title: "Concepts", description: "Three concepts developed in detail; one selected as the lead direction.", chips: "Concept design, User flows, Storyboarding" },
        ],
        bgColor, maroonAccent, inkColor, mutedColor, goldColor,
        headingFont, bodyFont, eyebrowFont, ledeFont,
        maxWidth = 1280, paddingTop = 60, paddingBottom = 60, paddingX = 56,
    } = props

    return (
        <div className="wada-process" style={{ ...props.style, position: "relative", width: "100%", background: bgColor }}>
            <style>{`.wada-process{container-type:inline-size;container-name:wada-process}
@container wada-process (max-width:1199px){
.wada-process .wada-pad{padding-left:32px!important;padding-right:32px!important}
.wada-stages{grid-template-columns:repeat(2,minmax(0,1fr))!important}.wada-stages>div:nth-child(2n){border-right:none!important}.wada-stages>div:nth-child(n+3){border-top:inherit}}
@container wada-process (max-width:799px){
.wada-process h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-process .wada-lede{font-size:18px!important}}
@container wada-process (max-width:599px){
.wada-process .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-process h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-process h1,.wada-process h2,.wada-process h3,.wada-process p{overflow-wrap:break-word}
.wada-stages{grid-template-columns:minmax(0,1fr)!important}.wada-stages>div{border-right:none!important}.wada-stages>div:nth-child(n+2){border-top:inherit}}`}</style>
            <div className="wada-pad" style={{ maxWidth, margin: "0 auto", padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ marginBottom: 64, maxWidth: 920 }}>
                    <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                        <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                        {eyebrow}
                    </div>
                    <h2 style={{ ...headingFont, color: inkColor, margin: 0 }}>{titleLine1}<br />{titleLine2}</h2>
                    <p className="wada-lede" style={{ ...ledeFont, color: mutedColor, marginTop: 24 }}>{lede}</p>
                </div>
                <div className="wada-stages" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, borderTop: `1px solid ${goldColor}`, borderBottom: `1px solid ${goldColor}` }}>
                    {stages.map((stage, i) => (
                        <div key={i} style={{ padding: "40px 28px", borderRight: i < stages.length - 1 ? `1px solid rgba(184, 153, 104, 0.45)` : "none" }}>
                            <div style={{ ...eyebrowFont, color: maroonAccent, letterSpacing: "0.2em", textTransform: "uppercase" as const, marginBottom: 16 }}>{stage.num}</div>
                            <h4 style={{ ...bodyFont, color: inkColor, fontWeight: 600, fontSize: 22, margin: 0, marginBottom: 12, letterSpacing: "-0.02em" }}>{stage.title}</h4>
                            <p style={{ ...bodyFont, color: mutedColor, margin: 0, fontSize: 14, lineHeight: 1.55 }}>{stage.description}</p>
                            <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap" as const, gap: 6 }}>
                                {stage.chips.split(", ").map((chip, ci) => (
                                    <span key={ci} style={{ fontSize: 10.5, padding: "5px 10px", borderRadius: 999, border: `1px solid ${maroonAccent}`, color: maroonAccent, background: "rgba(255,255,255,0.25)", fontWeight: 600, letterSpacing: "0.04em" }}>{chip}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaProcess, {
    eyebrow: { type: ControlType.String, title: "Eyebrow", defaultValue: "02 · Process" },
    titleLine1: { type: ControlType.String, title: "Title Line 1", defaultValue: "Double Diamond," },
    titleLine2: { type: ControlType.String, title: "Title Line 2", defaultValue: "walked twice." },
    lede: { type: ControlType.String, title: "Lede", defaultValue: "We structured our work along the four stages of the Double Diamond.", displayTextArea: true },
    stages: {
        type: ControlType.Array, title: "Stages", maxCount: 6,
        defaultValue: [
            { num: "01 · DISCOVER", title: "Field & context", description: "Three site visits, conversations with 15+ residents.", chips: "Contextual inquiry, Affinity mapping, 5 CI models" },
            { num: "02 · DEFINE", title: "Synthesis", description: "From scattered field notes to clear personas and journeys.", chips: "Personas, Empathy maps, Journey mapping, HMW" },
            { num: "03 · DEVELOP", title: "Ideation", description: "Wide-net brainstorming, structured ideation, dot voting.", chips: "Brainstorm, SCAMPER, Affinity, Dot voting" },
            { num: "04 · DELIVER", title: "Concepts", description: "Three concepts developed; one selected as lead direction.", chips: "Concept design, User flows, Storyboarding" },
        ],
        control: { type: ControlType.Object, controls: {
            num: { type: ControlType.String, defaultValue: "01 · DISCOVER" },
            title: { type: ControlType.String, defaultValue: "Stage title" },
            description: { type: ControlType.String, defaultValue: "Stage description.", displayTextArea: true },
            chips: { type: ControlType.String, defaultValue: "Method 1, Method 2" },
        }},
    },
    bgColor: { type: ControlType.Color, title: "Background", defaultValue: "#EAE5D5" },
    maroonAccent: { type: ControlType.Color, title: "Accent", defaultValue: "#6B1F2E" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#1F1A14" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#6B5F4E" },
    goldColor: { type: ControlType.Color, title: "Gold Line", defaultValue: "#A88F5E" },
    headingFont: { type: ControlType.Font, title: "Heading Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 64, variant: "Extra Bold", letterSpacing: "-0.035em", lineHeight: "1.02em" } },
    bodyFont: { type: ControlType.Font, title: "Body Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 14, variant: "Regular", lineHeight: "1.55em" } },
    eyebrowFont: { type: ControlType.Font, title: "Eyebrow Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 11, variant: "Bold", letterSpacing: "0.2em", lineHeight: "1em" } },
    ledeFont: { type: ControlType.Font, title: "Lede Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 22, variant: "Regular", letterSpacing: "-0.01em", lineHeight: "1.5em" } },
    maxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 1280, min: 800, max: 1600, step: 10 },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingX: { type: ControlType.Number, title: "Padding X", defaultValue: 56, min: 0, max: 200, step: 4 },
})