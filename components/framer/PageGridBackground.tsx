"use client"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

/**
 * Reuses the home page grid at a stable scale on pages of any length.
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 800
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function PageGridBackground({ image, tileWidth = 1200, style }: { image?: { src: string }, tileWidth?: number, style?: React.CSSProperties }) {
    return <div aria-hidden="true" style={{
        width: "100%", height: "100%", ...style,
        pointerEvents: "none",
        backgroundImage: `url("${image?.src || "/media/images/FG8mlvDxt9bFwrDSJcxt9YaD6tk.webp"}")`,
        backgroundSize: `${tileWidth}px auto`,
        backgroundPosition: "center top",
        backgroundRepeat: "repeat",
    }} />
}
addPropertyControls(PageGridBackground, {
    image: { type: ControlType.ResponsiveImage, title: "Grid Image" },
    tileWidth: { type: ControlType.Number, title: "Image Width", defaultValue: 1200, min: 100, max: 3000, unit: "px" },
})
