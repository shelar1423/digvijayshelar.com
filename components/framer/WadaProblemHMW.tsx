"use client"
// Wada Case Study - Problem Statement Quote + HMW Cards combined
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface WadaProblemHMWProps {
    problemEyebrow: string
    problemText: string
    problemHighlights: string
    problemSig: string
    hmwEyebrow: string
    hmwTitle: string
    hmwCards: { num: string; text: string }[]
    problemBg: string
    hmwBg: string
    cardBg: string
    maroonAccent: string
    terracotta: string
    inkColor: string
    mutedColor: string
    lineColor: string
    goldColor: string
    problemFont: CSSProperties
    headingFont: CSSProperties
    bodyFont: CSSProperties
    eyebrowFont: CSSProperties
    hmwFont: CSSProperties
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
export default function WadaProblemHMW(props: WadaProblemHMWProps) {
    const {
        problemEyebrow = "The problem, in one sentence",
        problemText = "Pune's Wadas have everything heritage tourism needs - history, architecture, community - and almost nothing visitors need: context, navigation, a reason to return.",
        problemHighlights = "history, architecture, community|context, navigation, a reason to return",
        problemSig = "Synthesised from 15+ interviews, three field visits & survey data",
        hmwEyebrow = "05 · Reframe",
        hmwTitle = "How might we…",
        hmwCards = [
            { num: "HMW 01", text: "create emotional connections between visitors and Wadas - not just photo opportunities?" },
            { num: "HMW 02", text: "make Wadas visible in the city - discoverable to someone who didn't come looking?" },
            { num: "HMW 03", text: "turn passive sightseeing into active participation, while keeping cultural integrity?" },
        ],
        problemBg, hmwBg, cardBg, maroonAccent, terracotta, inkColor, mutedColor, lineColor, goldColor,
        problemFont, headingFont, bodyFont, eyebrowFont, hmwFont,
        maxWidth = 1280, paddingTop = 60, paddingBottom = 60, paddingX = 56,
    } = props

    const highlights = problemHighlights.split("|").map(s => s.trim())

    const renderProblemText = () => {
        const parts: (string | { highlighted: string })[] = []
        let remaining = problemText
        highlights.forEach(h => {
            const idx = remaining.indexOf(h)
            if (idx >= 0) {
                if (idx > 0) parts.push(remaining.substring(0, idx))
                parts.push({ highlighted: h })
                remaining = remaining.substring(idx + h.length)
            }
        })
        if (remaining) parts.push(remaining)
        return parts.map((part, i) => {
            if (typeof part === "string") return <span key={i}>{part}</span>
            return <em key={i} style={{ fontStyle: "italic", fontWeight: 700, color: maroonAccent }}>{part.highlighted}</em>
        })
    }

    return (
        <div className="wada-problem" style={{ ...props.style, position: "relative", width: "100%" }}>
            <style>{`.wada-problem{container-type:inline-size;container-name:wada-problem}
@container wada-problem (max-width:1199px){
.wada-problem .wada-pad{padding-left:32px!important;padding-right:32px!important}
.wada-hmw-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
@container wada-problem (max-width:799px){
.wada-problem h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-problem .wada-lede{font-size:18px!important}}
@container wada-problem (max-width:599px){
.wada-problem .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-problem h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-problem h1,.wada-problem h2,.wada-problem h3,.wada-problem p{overflow-wrap:break-word}
.wada-hmw-grid{grid-template-columns:minmax(0,1fr)!important}.wada-problem-text{font-size:28px!important}}`}</style>
            <div className="wada-pad" style={{ background: problemBg, borderTop: `1px solid ${lineColor}`, borderBottom: `1px solid ${lineColor}`, padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ maxWidth: 980, margin: "0 auto" }}>
                    <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
                        <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                        {problemEyebrow}
                    </div>
                    <h2 className="wada-problem-text" style={{ ...problemFont, color: inkColor, fontWeight: 300, margin: 0, maxWidth: 1000, lineHeight: 1.15, letterSpacing: "-0.025em" }}>
                        {renderProblemText()}
                    </h2>
                    <div style={{ marginTop: 56, color: maroonAccent }}>
                        <svg viewBox="0 0 320 50" width={280} height={44} aria-hidden="true">
                            <g fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
                                <line x1="0" y1="25" x2="100" y2="25" strokeWidth="1"/>
                                <path d="M100 25 C 112 25, 118 20, 118 10 C 118 6, 122 6, 124 10" fill="none" strokeWidth="1.8"/>
                                <circle cx="130" cy="25" r="2"/>
                                <path d="M160 8 C 142 14, 142 38, 160 44 C 178 38, 178 14, 160 8 Z"/>
                                <circle cx="160" cy="28" r="3.5" fill={problemBg} stroke="none"/>
                                <path d="M160 24 C 157 26, 157 30, 160 32 C 163 30, 163 26, 160 24 Z" fill="currentColor" stroke="none"/>
                                <circle cx="190" cy="25" r="2"/>
                                <path d="M220 25 C 208 25, 202 20, 202 10 C 202 6, 198 6, 196 10" fill="none" strokeWidth="1.8"/>
                                <line x1="220" y1="25" x2="320" y2="25" strokeWidth="1"/>
                            </g>
                        </svg>
                    </div>
                    <div style={{ ...bodyFont, color: mutedColor, marginTop: 48, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase" as const }}>{problemSig}</div>
                </div>
            </div>
            <div className="wada-pad" style={{ background: hmwBg, padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ maxWidth, margin: "0 auto" }}>
                    <div style={{ marginBottom: 56, maxWidth: 920 }}>
                        <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                            <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                            {hmwEyebrow}
                        </div>
                        <h2 style={{ ...headingFont, color: inkColor, margin: 0 }}>{hmwTitle}</h2>
                    </div>
                    <div className="wada-hmw-grid" style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(hmwCards.length, 3)}, 1fr)`, gap: 24 }}>
                        {hmwCards.map((card, i) => (
                            <div key={i} style={{ border: `1px solid ${lineColor}`, background: cardBg, padding: "32px 28px" }}>
                                <div style={{ ...bodyFont, fontWeight: 700, color: terracotta, letterSpacing: "0.1em", marginBottom: 16, fontSize: 13 }}>{card.num}</div>
                                <p style={{ ...hmwFont, color: inkColor, margin: 0, lineHeight: 1.4 }}>{card.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaProblemHMW, {
    problemEyebrow: { type: ControlType.String, title: "Problem Eyebrow", defaultValue: "The problem, in one sentence" },
    problemText: { type: ControlType.String, title: "Problem Text", defaultValue: "Pune's Wadas have everything heritage tourism needs - history, architecture, community - and almost nothing visitors need: context, navigation, a reason to return.", displayTextArea: true },
    problemHighlights: { type: ControlType.String, title: "Highlights (pipe-separated)", defaultValue: "history, architecture, community|context, navigation, a reason to return" },
    problemSig: { type: ControlType.String, title: "Signature", defaultValue: "Synthesised from 15+ interviews, three field visits & survey data" },
    hmwEyebrow: { type: ControlType.String, title: "HMW Eyebrow", defaultValue: "05 · Reframe" },
    hmwTitle: { type: ControlType.String, title: "HMW Title", defaultValue: "How might we…" },
    hmwCards: {
        type: ControlType.Array, title: "HMW Cards", maxCount: 4,
        defaultValue: [
            { num: "HMW 01", text: "create emotional connections between visitors and Wadas?" },
            { num: "HMW 02", text: "make Wadas visible and discoverable in the city?" },
            { num: "HMW 03", text: "turn passive sightseeing into active participation?" },
        ],
        control: { type: ControlType.Object, controls: {
            num: { type: ControlType.String, defaultValue: "HMW 01" },
            text: { type: ControlType.String, defaultValue: "How might we question?", displayTextArea: true },
        }},
    },
    problemBg: { type: ControlType.Color, title: "Problem BG", defaultValue: "#FAF8F3" },
    hmwBg: { type: ControlType.Color, title: "HMW BG", defaultValue: "#FAF8F3" },
    cardBg: { type: ControlType.Color, title: "Card BG", defaultValue: "#F4F1E8" },
    maroonAccent: { type: ControlType.Color, title: "Accent", defaultValue: "#6B1F2E" },
    terracotta: { type: ControlType.Color, title: "Terracotta", defaultValue: "#A8654A" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#1F1A14" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#6B5F4E" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "#D6CFB8" },
    goldColor: { type: ControlType.Color, title: "Gold", defaultValue: "#A88F5E" },
    problemFont: { type: ControlType.Font, title: "Problem Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 44, variant: "Light", letterSpacing: "-0.025em", lineHeight: "1.15em" } },
    headingFont: { type: ControlType.Font, title: "Heading Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 64, variant: "Extra Bold", letterSpacing: "-0.035em", lineHeight: "1.02em" } },
    bodyFont: { type: ControlType.Font, title: "Body Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 15, variant: "Regular", lineHeight: "1.55em" } },
    eyebrowFont: { type: ControlType.Font, title: "Eyebrow Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 12, variant: "Semibold", letterSpacing: "0.22em", lineHeight: "1em" } },
    hmwFont: { type: ControlType.Font, title: "HMW Card Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 18, variant: "Medium", letterSpacing: "-0.01em", lineHeight: "1.4em" } },
    maxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 1280, min: 800, max: 1600, step: 10 },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingX: { type: ControlType.Number, title: "Padding X", defaultValue: 56, min: 0, max: 200, step: 4 },
})