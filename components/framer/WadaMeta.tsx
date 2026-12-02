"use client"
// Wada Case Study - Meta Strip Section (Role, Team, Duration, Methods, Domain)
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface WadaMetaProps {
    items: { label: string; value: string }[]
    bgColor: string
    inkColor: string
    mutedColor: string
    lineColor: string
    bodyFont: CSSProperties
    eyebrowFont: CSSProperties
    maxWidth: number
    paddingTop: number
    paddingBottom: number
    paddingX: number
    gap: number
    style?: CSSProperties
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function WadaMeta(props: WadaMetaProps) {
    const {
        items = [
            { label: "Role", value: "Co-led research,\nsynthesis & concept design" },
            { label: "Team", value: "4 designers\n+ 2 faculty mentors" },
            { label: "Duration", value: "12 weeks\nTerm 7 · 2025" },
            { label: "Methods", value: "Contextual inquiry,\nethnography, ideation" },
            { label: "Domain", value: "Heritage,\ncultural tourism" },
        ],
        bgColor,
        inkColor,
        mutedColor,
        lineColor,
        bodyFont,
        eyebrowFont,
        maxWidth = 1280,
        paddingTop = 60,
        paddingBottom = 60,
        paddingX = 56,
        gap = 48,
    } = props

    return (
        <div className="wada-meta" style={{ ...props.style, width: "100%", background: bgColor }}>
            <style>{`.wada-meta{container-type:inline-size;container-name:wada-meta}
@container wada-meta (max-width:1199px){
.wada-meta .wada-pad{padding-left:32px!important;padding-right:32px!important}
}
@container wada-meta (max-width:799px){
.wada-meta h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-meta .wada-lede{font-size:18px!important}}
@container wada-meta (max-width:599px){
.wada-meta .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-meta h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-meta h1,.wada-meta h2,.wada-meta h3,.wada-meta p{overflow-wrap:break-word}
.wada-meta-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:24px 20px!important}}`}</style>
            <div className="wada-pad" style={{ maxWidth, margin: "0 auto", padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div className="wada-meta-grid"
                    style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(auto-fit, minmax(140px, 1fr))`,
                        gap: `32px ${gap}px`,
                        paddingTop: 56,
                        borderTop: `1px solid ${lineColor}`,
                    }}
                >
                    {items.map((item, i) => (
                        <div key={i}>
                            <span
                                style={{
                                    ...eyebrowFont,
                                    color: mutedColor,
                                    textTransform: "uppercase" as const,
                                    letterSpacing: "0.2em",
                                    marginBottom: 10,
                                    display: "block",
                                }}
                            >
                                {item.label}
                            </span>
                            <span style={{ ...bodyFont, color: inkColor, whiteSpace: "pre-line" as const }}>
                                {item.value}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaMeta, {
    items: {
        type: ControlType.Array,
        title: "Meta Items",
        maxCount: 8,
        defaultValue: [
            { label: "Role", value: "Co-led research,\nsynthesis & concept design" },
            { label: "Team", value: "4 designers\n+ 2 faculty mentors" },
            { label: "Duration", value: "12 weeks\nTerm 7 · 2025" },
            { label: "Methods", value: "Contextual inquiry,\nethnography, ideation" },
            { label: "Domain", value: "Heritage,\ncultural tourism" },
        ],
        control: {
            type: ControlType.Object,
            controls: {
                label: { type: ControlType.String, title: "Label", defaultValue: "Label" },
                value: { type: ControlType.String, title: "Value", defaultValue: "Value text", displayTextArea: true },
            },
        },
    },
    bgColor: { type: ControlType.Color, title: "Background", defaultValue: "#F4F1E8" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#1F1A14" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#6B5F4E" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "#D6CFB8" },
    bodyFont: { type: ControlType.Font, title: "Body Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 15, variant: "Medium", letterSpacing: "-0.005em", lineHeight: "1.4em" } },
    eyebrowFont: { type: ControlType.Font, title: "Eyebrow Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 12, variant: "Semibold", letterSpacing: "0.22em", lineHeight: "1em" } },
    maxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 1280, min: 800, max: 1600, step: 10 },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 60, min: 0, max: 200, step: 4 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 60, min: 0, max: 200, step: 4 },
    paddingX: { type: ControlType.Number, title: "Padding X", defaultValue: 56, min: 0, max: 200, step: 4 },
    gap: { type: ControlType.Number, title: "Column Gap", defaultValue: 48, min: 16, max: 120, step: 4 },
})