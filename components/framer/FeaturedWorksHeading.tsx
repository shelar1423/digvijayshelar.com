"use client"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

/**
 * FeaturedWorksHeading — "explore my work!" scribble, big title,
 * and a tilted sticky note. Sits right before the project cards.
 * Headings use Clash Display; body copy uses Open Sans, matching the
 * hero section's font pairing for page-wide consistency.
 *
 * Responsive: measures its own width; below 600px side padding drops
 * to 24px and the title/annotation/note scale down to fit the frame.
 */

const HEADING_FONT = "'Clash Display', 'Inter', sans-serif"
const BODY_FONT = "'Open Sans', sans-serif"
const HAND = "'Just Me Again Down Here','Comic Sans MS',cursive"
const FONT_CSS = ``

const FIT_OPTIONS = ["cover", "contain", "fill"]
const FIT_TITLES = ["Cover (Fill)", "Contain (Fit)", "Stretch"]
const MOBILE_BP = 600

export default function FeaturedWorksHeading(rawProps: any) {
    const props = { ...(FeaturedWorksHeading as any).defaultProps, ...rawProps }
    const { annotation, line1, line2, titleSize, note, paddingTop, paddingBottom, bg, bgImage, bgFit } =
        props

    const wrapRef = React.useRef<HTMLDivElement>(null)
    const [containerW, setContainerW] = React.useState(0)
    React.useEffect(() => {
        const el = wrapRef.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((entries) => {
            for (const e of entries) setContainerW(e.contentRect.width)
        })
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    const isMobile = containerW > 0 && containerW < MOBILE_BP

    const padH = isMobile ? 24 : 100
    // keep the longest title line inside the frame on small widths
    const effTitleSize = isMobile
        ? Math.min(titleSize, Math.max(34, (containerW - padH * 2) * 0.17))
        : titleSize

    return (
        <div
            ref={wrapRef}
            style={{
                width: "100%",
                position: "relative",
                backgroundColor: bg,
                backgroundImage: bgImage?.src ? `url(${bgImage.src})` : undefined,
                backgroundSize: bgImage?.src ? (bgFit === "fill" ? "100% 100%" : bgFit) : undefined,
                backgroundPosition: bgImage?.src ? "center" : undefined,
                backgroundRepeat: bgImage?.src ? "no-repeat" : undefined,
                padding: `${paddingTop}px ${padH}px ${paddingBottom}px`,
                textAlign: "center",
            }}
        >
            <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />

            {/* annotation */}
            <div
                style={{
                    fontFamily: HAND,
                    fontSize: isMobile ? 30 : 40,
                    color: "#111",
                    lineHeight: 1,
                }}
            >
                {annotation}
                <svg
                    width={isMobile ? 120 : 160}
                    height="16"
                    viewBox="0 0 160 16"
                    style={{ display: "block", margin: "2px auto 0" }}
                >
                    <path
                        d="M6 6c46-5 108-5 150 2M22 12c34-4 84-4 116 1"
                        stroke="#111"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                    />
                </svg>
            </div>

            {/* title */}
            <h2
                style={{
                    fontFamily: HEADING_FONT,
                    fontWeight: 600,
                    fontSize: effTitleSize,
                    lineHeight: 0.94,
                    letterSpacing: "-0.02em",
                    color: "#111",
                    textTransform: "uppercase",
                    margin: isMobile ? "20px 0 0" : "30px 0 0",
                }}
            >
                {line1}
                <br />
                {line2}
            </h2>

            {/* sticky note */}
            {note.show && (
                <div
                    style={{
                        display: "inline-block",
                        background: note.bg,
                        color: note.color,
                        fontFamily: BODY_FONT,
                        fontWeight: 500,
                        fontSize: isMobile ? 16 : 22,
                        lineHeight: 1.35,
                        padding: isMobile ? "14px 20px" : "18px 30px",
                        marginTop: isMobile ? 28 : 40,
                        transform: `rotate(${note.rotate}deg)`,
                        boxShadow: "0 4px 16px rgba(17,17,17,0.1)",
                        maxWidth: isMobile ? "100%" : 440,
                    }}
                >
                    {note.text}
                </div>
            )}
        </div>
    )
}

FeaturedWorksHeading.defaultProps = {
    paddingTop: 100,
    paddingBottom: 100,
    annotation: "explore my work!",
    line1: "FEATURED",
    line2: "WORKS",
    titleSize: 150,
    bg: "#ffffff",
    bgImage: null,
    bgFit: "cover",
    note: {
        show: true,
        text: "This is a showcase of what happens when curiosity drives the process.",
        bg: "#EFD08E",
        color: "#111111",
        rotate: -3,
    },
}

addPropertyControls(FeaturedWorksHeading, {
    bg: { type: ControlType.Color, title: "Background" },
    bgImage: { type: ControlType.ResponsiveImage, title: "Background Image" },
    bgFit: { type: ControlType.Enum, title: "BG Fit", options: FIT_OPTIONS, optionTitles: FIT_TITLES },
    paddingTop: { type: ControlType.Number, title: "Padding Top", min: 0, max: 200 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", min: 0, max: 200 },
    annotation: { type: ControlType.String, title: "Annotation" },
    line1: { type: ControlType.String, title: "Title Line 1" },
    line2: { type: ControlType.String, title: "Title Line 2" },
    titleSize: { type: ControlType.Number, title: "Title Size", min: 60, max: 240 },
    note: {
        type: ControlType.Object,
        title: "Sticky Note",
        controls: {
            show: { type: ControlType.Boolean },
            text: { type: ControlType.String, displayTextArea: true },
            bg: { type: ControlType.Color },
            color: { type: ControlType.Color },
            rotate: { type: ControlType.Number, min: -45, max: 45 },
        },
    },
} as any)
