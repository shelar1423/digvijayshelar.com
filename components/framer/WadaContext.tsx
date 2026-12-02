"use client"
import { useRef } from "react"
// @ts-ignore Framer-hosted code component
import ProjectChapterRail from "@/components/framer/ProjectChapterRail"
// Wada Case Study - Context / Why Wadas Section
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface WadaContextProps {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    bodyText: string
    bodyText2: string
    reasonsTitle: string
    reasons: { num: string; bold: string; text: string }[]
    bgColor: string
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
    gridGap: number
    style?: CSSProperties
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function WadaContext(props: WadaContextProps) {
    const railHost = useRef<HTMLDivElement>(null)
    const {
        eyebrow = "01 · The Brief",
        titleLine1 = "Why",
        titleLine2 = "Wadas?",
        bodyText = "During pilot research across Maharashtra's heritage sites, we noticed a clear imbalance. Temples thrive - institutionally maintained, ritually attended.",
        bodyText2 = "So we picked the underdog. Not because they're prettier, but because they're the most at-risk and the least understood.",
        reasonsTitle = "Three reasons we chose Wadas",
        reasons = [
            { num: "01", bold: "Hidden in plain sight.", text: "Entrances are unmarked, often shared with shops or homes - outsiders can pass them without ever knowing." },
            { num: "02", bold: "No institutional patron.", text: "Unlike forts (UNESCO) or temples (trusts), Wadas have no dedicated preservation body." },
            { num: "03", bold: "A living typology, not a ruin.", text: "Many Wadas still house families, shops, or offices - the challenge is participation, not just conservation." },
        ],
        bgColor, maroonAccent, inkColor, mutedColor, lineColor,
        headingFont, bodyFont, eyebrowFont,
        maxWidth = 1280, paddingTop = 60, paddingBottom = 60, paddingX = 56, gridGap = 80,
    } = props

    return (
        <div ref={railHost} className="wada-context" style={{ ...props.style, position: "relative", width: "100%", background: bgColor }}>
            <ProjectChapterRail theme="wada" visibilityRef={railHost} />
            <style>{`.wada-context{container-type:inline-size;container-name:wada-context}
@container wada-context (max-width:1199px){
.wada-context .wada-pad{padding-left:32px!important;padding-right:32px!important}
.wada-context-columns{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:32px!important}}
@container wada-context (max-width:799px){
.wada-context h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-context .wada-lede{font-size:18px!important}}
@container wada-context (max-width:599px){
.wada-context .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-context h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-context h1,.wada-context h2,.wada-context h3,.wada-context p{overflow-wrap:break-word}
.wada-context-columns{grid-template-columns:minmax(0,1fr)!important}}`}</style>
            <div className="wada-pad" style={{ maxWidth, margin: "0 auto", padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ marginBottom: 64, maxWidth: 920 }}>
                    <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                        <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                        {eyebrow}
                    </div>
                    <h2 style={{ ...headingFont, color: inkColor, margin: 0, lineHeight: 1.02, letterSpacing: "-0.035em" }}>{titleLine1}<br />{titleLine2}</h2>
                </div>
                <div className="wada-context-columns" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: gridGap, alignItems: "start" }}>
                    <div>
                        <p style={{ ...bodyFont, color: mutedColor, margin: 0, fontSize: 18, lineHeight: 1.7 }}>{bodyText}</p>
                        <p style={{ ...bodyFont, color: mutedColor, margin: 0, marginTop: "1em" }}>{bodyText2}</p>
                    </div>
                    <div>
                        <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", marginBottom: 16 }}>{reasonsTitle}</div>
                        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                            {reasons.map((r, i) => (
                                <li key={i} style={{ padding: "20px 0", borderTop: `1px solid ${lineColor}`, display: "grid", gridTemplateColumns: "32px 1fr", gap: 20, alignItems: "baseline", ...(i === reasons.length - 1 ? { borderBottom: `1px solid ${lineColor}` } : {}) }}>
                                    <span style={{ ...eyebrowFont, color: maroonAccent, letterSpacing: "0.15em" }}>{r.num}</span>
                                    <span style={{ ...bodyFont, color: mutedColor, lineHeight: 1.55 }}>
                                        <strong style={{ fontWeight: 600, color: inkColor }}>{r.bold}</strong> {r.text}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaContext, {
    eyebrow: { type: ControlType.String, title: "Eyebrow", defaultValue: "01 · The Brief" },
    titleLine1: { type: ControlType.String, title: "Title Line 1", defaultValue: "Why" },
    titleLine2: { type: ControlType.String, title: "Title Line 2", defaultValue: "Wadas?" },
    bodyText: { type: ControlType.String, title: "Body Text", defaultValue: "During pilot research across Maharashtra's heritage sites, we noticed a clear imbalance. Temples thrive - institutionally maintained, ritually attended.", displayTextArea: true },
    bodyText2: { type: ControlType.String, title: "Body Text 2", defaultValue: "So we picked the underdog. Not because they're prettier, but because they're the most at-risk and the least understood.", displayTextArea: true },
    reasonsTitle: { type: ControlType.String, title: "Reasons Title", defaultValue: "Three reasons we chose Wadas" },
    reasons: {
        type: ControlType.Array, title: "Reasons", maxCount: 6,
        defaultValue: [
            { num: "01", bold: "Hidden in plain sight.", text: "Entrances are unmarked, often shared with shops or homes." },
            { num: "02", bold: "No institutional patron.", text: "Unlike forts (UNESCO) or temples (trusts), Wadas have no dedicated preservation body." },
            { num: "03", bold: "A living typology, not a ruin.", text: "Many Wadas still house families, shops, or offices." },
        ],
        control: { type: ControlType.Object, controls: {
            num: { type: ControlType.String, defaultValue: "01" },
            bold: { type: ControlType.String, defaultValue: "Title." },
            text: { type: ControlType.String, defaultValue: "Description text here.", displayTextArea: true },
        }},
    },
    bgColor: { type: ControlType.Color, title: "Background", defaultValue: "#F4F1E8" },
    maroonAccent: { type: ControlType.Color, title: "Accent", defaultValue: "#6B1F2E" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#1F1A14" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#6B5F4E" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "#D6CFB8" },
    headingFont: { type: ControlType.Font, title: "Heading Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 64, variant: "Extra Bold", letterSpacing: "-0.035em", lineHeight: "1.02em" } },
    bodyFont: { type: ControlType.Font, title: "Body Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 16, variant: "Regular", lineHeight: "1.55em" } },
    eyebrowFont: { type: ControlType.Font, title: "Eyebrow Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 12, variant: "Semibold", letterSpacing: "0.22em", lineHeight: "1em" } },
    maxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 1280, min: 800, max: 1600, step: 10 },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingX: { type: ControlType.Number, title: "Padding X", defaultValue: 56, min: 0, max: 200, step: 4 },
    gridGap: { type: ControlType.Number, title: "Grid Gap", defaultValue: 80, min: 24, max: 200, step: 4 },
})