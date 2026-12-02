"use client"
// Wada Case Study - TL;DR At a Glance Section with Stats
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface WadaTLDRProps {
    eyebrow: string
    description: string
    stats: { value: string; suffix: string; label: string }[]
    bgColor: string
    cardBg: string
    maroonAccent: string
    inkColor: string
    mutedColor: string
    lineColor: string
    headingFont: CSSProperties
    bodyFont: CSSProperties
    eyebrowFont: CSSProperties
    statFont: CSSProperties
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
export default function WadaTLDR(props: WadaTLDRProps) {
    const {
        eyebrow = "At a glance",
        description = "Pune's Wadas - ancestral courtyard mansions from the Maratha Peshwa era - are quietly disappearing in plain sight.",
        stats = [
            { value: "74", suffix: "%", label: "have visited a Wada - but mostly only once" },
            { value: "67", suffix: "%", label: "call preservation \"extremely important\"" },
            { value: "15", suffix: "+", label: "in-person interviews across three field visits" },
            { value: "3", suffix: "", label: "concepts developed; 1 hero solution shortlisted" },
        ],
        bgColor, cardBg, maroonAccent, inkColor, mutedColor, lineColor,
        headingFont, bodyFont, eyebrowFont, statFont,
        maxWidth = 1280, paddingTop = 60, paddingBottom = 60, paddingX = 56, gridGap = 96,
    } = props

    return (
        <div className="wada-tldr" style={{ ...props.style, position: "relative", width: "100%", background: bgColor, borderTop: `1px solid ${lineColor}`, borderBottom: `1px solid ${lineColor}` }}>
            <style>{`.wada-tldr{container-type:inline-size;container-name:wada-tldr}
@container wada-tldr (max-width:1199px){
.wada-tldr .wada-pad{padding-left:32px!important;padding-right:32px!important}
.wada-tldr-columns{grid-template-columns:minmax(0,1fr)!important;gap:32px!important}}
@container wada-tldr (max-width:799px){
.wada-tldr h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-tldr .wada-lede{font-size:18px!important}}
@container wada-tldr (max-width:599px){
.wada-tldr .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-tldr h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-tldr h1,.wada-tldr h2,.wada-tldr h3,.wada-tldr p{overflow-wrap:break-word}
.wada-stats{grid-template-columns:minmax(0,1fr)!important}}`}</style>
            <div className="wada-pad" style={{ maxWidth, margin: "0 auto", padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div className="wada-tldr-columns" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: gridGap, alignItems: "start" }}>
                    <div>
                        <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                            <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                            {eyebrow}
                        </div>
                        <p style={{ ...headingFont, color: inkColor, margin: 0 }}>{description}</p>
                    </div>
                    <div className="wada-stats" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 1, background: lineColor, border: `1px solid ${lineColor}` }}>
                        {stats.map((stat, i) => (
                            <div key={i} style={{ background: cardBg, padding: "32px 28px" }}>
                                <div style={{ ...statFont, color: maroonAccent, margin: 0, marginBottom: 12, lineHeight: 1, letterSpacing: "-0.04em" }}>
                                    {stat.value}
                                    {stat.suffix && <sup style={{ fontSize: "0.43em", verticalAlign: "super", fontWeight: 700 }}>{stat.suffix}</sup>}
                                </div>
                                <div style={{ ...bodyFont, color: mutedColor, lineHeight: 1.45 }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaTLDR, {
    eyebrow: { type: ControlType.String, title: "Eyebrow", defaultValue: "At a glance" },
    description: { type: ControlType.String, title: "Description", defaultValue: "Pune's Wadas - ancestral courtyard mansions from the Maratha Peshwa era - are quietly disappearing in plain sight.", displayTextArea: true },
    stats: {
        type: ControlType.Array, title: "Stats", maxCount: 6,
        defaultValue: [
            { value: "74", suffix: "%", label: "have visited a Wada - but mostly only once" },
            { value: "67", suffix: "%", label: "call preservation \"extremely important\"" },
            { value: "15", suffix: "+", label: "in-person interviews across three field visits" },
            { value: "3", suffix: "", label: "concepts developed; 1 hero solution shortlisted" },
        ],
        control: { type: ControlType.Object, controls: {
            value: { type: ControlType.String, title: "Value", defaultValue: "74" },
            suffix: { type: ControlType.String, title: "Suffix", defaultValue: "%" },
            label: { type: ControlType.String, title: "Label", defaultValue: "description here", displayTextArea: true },
        }},
    },
    bgColor: { type: ControlType.Color, title: "Background", defaultValue: "#FAF8F3" },
    cardBg: { type: ControlType.Color, title: "Card BG", defaultValue: "#FAF8F3" },
    maroonAccent: { type: ControlType.Color, title: "Accent", defaultValue: "#6B1F2E" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#1F1A14" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#6B5F4E" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "#D6CFB8" },
    headingFont: { type: ControlType.Font, title: "Heading Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 22, variant: "Regular", letterSpacing: "-0.01em", lineHeight: "1.5em" } },
    bodyFont: { type: ControlType.Font, title: "Body Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 13, variant: "Medium", lineHeight: "1.45em" } },
    eyebrowFont: { type: ControlType.Font, title: "Eyebrow Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 12, variant: "Semibold", letterSpacing: "0.22em", lineHeight: "1em" } },
    statFont: { type: ControlType.Font, title: "Stat Number Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 56, variant: "Black", letterSpacing: "-0.04em", lineHeight: "1em" } },
    maxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 1280, min: 800, max: 1600, step: 10 },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingX: { type: ControlType.Number, title: "Padding X", defaultValue: 56, min: 0, max: 200, step: 4 },
    gridGap: { type: ControlType.Number, title: "Grid Gap", defaultValue: 96, min: 24, max: 200, step: 4 },
})