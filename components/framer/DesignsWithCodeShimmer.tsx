"use client"
import { type CSSProperties } from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "@/lib/framer-compat"

interface Props {
    enabled: boolean
    duration: number
    brightness: number
    style?: CSSProperties
}

// Scoped to the original homepage hero paragraph's inline link.
// No text replacement or DOM mutation: native typography and breakpoints stay editable.
const css = `
@keyframes dvCodeIridescence {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
}
[data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a {
    color: var(--dv-code-violet, #6c49cc) !important;
}
@supports ((background-clip: text) or (-webkit-background-clip: text)) {
    [data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a {
        background-image: linear-gradient(110deg,
            var(--dv-code-violet, #6c49cc) 0%, var(--dv-code-violet, #6c49cc) 22%, var(--dv-code-pink, #b348bd) 35%,
            var(--dv-code-periwinkle, #6371df) 45%, var(--dv-code-highlight, #8b68e0) 48%, var(--dv-code-blue, #397bd1) 52%,
            var(--dv-code-cyan, #18869c) 63%, var(--dv-code-violet, #6c49cc) 80%, var(--dv-code-violet, #6c49cc) 100%);
        background-size: 240% 100%;
        background-position: 0% 50%;
        background-repeat: no-repeat;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        box-decoration-break: clone;
        -webkit-box-decoration-break: clone;
        animation: dvCodeIridescence 12s ease-in-out infinite;
    }
    [data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a * {
        -webkit-text-fill-color: transparent;
    }
}
[data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a:focus-visible {
    outline: 2px solid var(--dv-code-pink, #b348bd);
    outline-offset: 3px;
    border-radius: 2px;
}
@media (prefers-reduced-motion: reduce) {
    [data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a { animation: none !important; background-position: 45% 50%; }
}
@media (forced-colors: active) {
    [data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a, [data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a * {
        background: none !important;
        -webkit-text-fill-color: LinkText !important;
        color: LinkText !important;
    }
}
/* Native sparkle cursor stays confined to the intro link. */
@media (hover: hover) and (pointer: fine) {
    [data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a, [data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a * {
        cursor: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2232%22%20height%3D%2232%22%20viewBox%3D%220%200%2032%2032%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22ai%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23a855f7%22%2F%3E%3Cstop%20offset%3D%22.55%22%20stop-color%3D%22%236366f1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2306b6d4%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20d%3D%22M13%205C14.8%2013.4%2017.6%2016.2%2026%2018C17.6%2019.8%2014.8%2022.6%2013%2031C11.2%2022.6%208.4%2019.8%200%2018C8.4%2016.2%2011.2%2013.4%2013%205Z%22%20fill%3D%22url(%23ai)%22%20stroke%3D%22white%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M26%201C26.7%204.2%2027.8%205.3%2031%206C27.8%206.7%2026.7%207.8%2026%2011C25.3%207.8%2024.2%206.7%2021%206C24.2%205.3%2025.3%204.2%2026%201Z%22%20fill%3D%22%23a855f7%22%20stroke%3D%22white%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E") 13 18, pointer !important;
    }
}

`

const palette = {
    "#6c49cc": "--dv-code-violet",
    "#b348bd": "--dv-code-pink",
    "#6371df": "--dv-code-periwinkle",
    "#8b68e0": "--dv-code-highlight",
    "#397bd1": "--dv-code-blue",
    "#18869c": "--dv-code-cyan"
}

function brightnessVariables(brightness: number): string {
    const level = Number.isFinite(brightness) ? Math.min(150, Math.max(50, brightness)) / 100 : 1
    return Object.entries(palette).map(([hex, name]) => {
        const channels = [1, 3, 5].map(offset =>
            Math.round(Math.min(255, parseInt(hex.slice(offset, offset + 2), 16) * level))
        )
        return name + ": rgb(" + channels.join(", ") + ");"
    }).join(" ")
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 * @framerIntrinsicWidth 1
 * @framerIntrinsicHeight 1
 */
export default function DesignsWithCodeShimmer({ enabled = true, duration = 12, brightness = 100, style }: Props) {
    const isStatic = useIsStaticRenderer()
    const timing = `[data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a { animation-duration: ${Math.max(6, duration)}s !important; }`
    const brightnessStyle = `[data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a { ${brightnessVariables(brightness)} }`
    const staticStyle = isStatic ? `[data-framer-name="Sections / Hero"] [data-framer-name="Texts"] > [data-framer-name="Paragraph"] a { animation: none !important; background-position: 45% 50%; }` : ""
    return (
        <div aria-hidden="true" style={{ ...style, pointerEvents: "none" }}>
            {enabled && <style dangerouslySetInnerHTML={{ __html: css + timing + brightnessStyle + staticStyle }} />}
        </div>
    )
}

addPropertyControls(DesignsWithCodeShimmer, {
    enabled: { type: ControlType.Boolean, title: "Shimmer", defaultValue: true },
    duration: { type: ControlType.Number, title: "Cycle", defaultValue: 12, min: 6, max: 30, step: 1, unit: "s" },
    brightness: {
        type: ControlType.Number,
        title: "Brightness",
        defaultValue: 100,
        min: 50,
        max: 150,
        step: 1,
        unit: "%",
        description: "100% keeps the current colors. Lower values darken the text; higher values brighten it.",
    },
})
