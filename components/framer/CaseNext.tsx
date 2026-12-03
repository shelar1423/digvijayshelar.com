"use client"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

/**
 * CaseNext — the "next case study" band that closes every case-study page.
 *
 * Reusable across all case studies: set the label, title, blurb, thumbnail and
 * link. Responsive without relying on the canvas breakpoints (clamp + a real
 * media query on a scoped class), so it works full-bleed, in a column, or on a
 * phone.
 *
 * `band` paints the full-width strip behind the card. Leave it transparent to
 * inherit the page, or set it to the colour of the section above so the card
 * doesn't sit on a different-coloured page background.
 */

const INK = "#141414"
const MUTED = "#5B5F66"
const FAINT = "#8A8F98"
const LINE = "rgba(20,20,20,0.12)"
const PAPER = "#FFFFFF"
const ACCENT = "#004C8F"

const CSS = `
.cn-band{width:100%;box-sizing:border-box}
.cn-card{display:grid;gap:clamp(20px,4vw,44px);align-items:center;box-sizing:border-box;text-decoration:none;
  transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s cubic-bezier(.2,.7,.2,1),border-color .35s}
.cn-card:hover{transform:translateY(-3px)}
.cn-arrow{transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.cn-card:hover .cn-arrow{transform:translateX(4px)}
.cn-thumb{width:100%;aspect-ratio:1.4;overflow:hidden}
.cn-thumb img{width:100%;height:100%;display:block;transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.cn-card:hover .cn-thumb img{transform:scale(1.03)}
@media (max-width:760px){
  .cn-card{grid-template-columns:1fr !important;gap:20px !important}
  .cn-thumb{aspect-ratio:1.7}
}
@media (prefers-reduced-motion:reduce){
  .cn-card,.cn-card:hover,.cn-thumb img,.cn-arrow{transform:none !important;transition:none !important}
}
`

function normalizeHref(href?: string) {
    const raw = String(href == null ? "" : href).trim()
    if (!raw) return ""
    if (/^(https?:|mailto:|tel:|\/|#|\.)/i.test(raw)) return raw
    if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(raw)) return "https://" + raw
    return raw
}

function Arrow({ c, s = 26 }: any) {
    return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

/**
 * @framerIntrinsicWidth 1080
 * @framerIntrinsicHeight 420
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function CaseNext(props: any) {
    const {
        label = "Next case study",
        title = "The next project",
        blurb = "",
        meta = "",
        image,
        imageFit = "cover",
        link,
        newTab = false,

        theme = "light",
        band = "transparent",
        accent = ACCENT,
        ink = INK,
        muted = MUTED,
        faint = FAINT,
        line = LINE,
        paper = PAPER,

        fontFamily = "'Inter', sans-serif",
        fontImport = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
        maxWidth = 1080,
        showDivider = true,
        radius = 20,
        style,
    } = props

    const dark = theme === "dark"
    const bg = dark ? "#131820" : paper
    const titleColor = dark ? "#F5F7FA" : ink
    const bodyColor = dark ? "rgba(245,247,250,0.62)" : muted
    const labelColor = dark ? "rgba(245,247,250,0.55)" : faint
    const borderColor = dark ? "rgba(255,255,255,0.12)" : line
    const src = image?.src

    const inner = (
        <div
            className="cn-card"
            style={{
                gridTemplateColumns: src ? "minmax(0,1fr) minmax(180px, 320px)" : "minmax(0,1fr) auto",
                background: bg,
                border: `1px solid ${borderColor}`,
                borderRadius: radius,
                padding: "clamp(22px,3.4vw,34px)",
                cursor: link ? "pointer" : "default",
                boxShadow: "0 1px 2px rgba(15,16,36,.04)",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = link ? "0 18px 44px -22px rgba(10,40,80,0.35)" : "0 1px 2px rgba(15,16,36,.04)" }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 2px rgba(15,16,36,.04)" }}
        >
            <div style={{ minWidth: 0 }}>
                <div style={{ fontFamily, fontSize: 11.5, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: labelColor }}>
                    {label}
                </div>
                <div
                    style={{
                        fontFamily,
                        fontWeight: 600,
                        fontSize: "clamp(24px,3.4vw,40px)",
                        lineHeight: 1.1,
                        letterSpacing: "-0.02em",
                        color: titleColor,
                        margin: "14px 0 0",
                        overflowWrap: "break-word",
                    }}
                >
                    {title}
                </div>
                {blurb ? (
                    <p style={{ fontFamily, fontSize: 16, lineHeight: 1.7, color: bodyColor, margin: "14px 0 0", maxWidth: 520 }}>{blurb}</p>
                ) : null}

                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
                    <span
                        className="cn-arrow"
                        style={{
                            width: 44,
                            height: 44,
                            borderRadius: 999,
                            background: accent,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
                        <Arrow c="#FFFFFF" s={20} />
                    </span>
                    {meta ? <span style={{ fontFamily, fontSize: 13.5, color: bodyColor }}>{meta}</span> : null}
                </div>
            </div>

            {src ? (
                <div className="cn-thumb" style={{ borderRadius: Math.max(radius - 6, 8), border: `1px solid ${borderColor}` }}>
                    <img loading="lazy" decoding="async" src={src} srcSet={image?.srcSet} alt={image?.alt || title} style={{ objectFit: imageFit }} />
                </div>
            ) : null}
        </div>
    )

    const href = normalizeHref(link)

    return (
        <div className="cn-band" style={{ background: band, ...style }}>
            {fontImport ? <style>{`@import url('${fontImport}');`}</style> : null}
            <style>{CSS}</style>
            <div style={{ width: "100%", maxWidth, margin: "0 auto", paddingInline: "clamp(24px,5vw,48px)", paddingTop: showDivider ? 64 : 0, paddingBottom: 80, boxSizing: "border-box" }}>
                {showDivider ? <div style={{ borderTop: `1px solid ${line}`, marginBottom: 40 }} /> : null}
                {href ? (
                    <a href={href} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener noreferrer" : undefined} style={{ textDecoration: "none", display: "block" }}>
                        {inner}
                    </a>
                ) : (
                    inner
                )}
            </div>
        </div>
    )
}

export default CaseNext

addPropertyControls(CaseNext, {
    label: { type: ControlType.String, title: "Label", defaultValue: "Next case study" },
    title: { type: ControlType.String, title: "Title", displayTextArea: true, defaultValue: "The next project" },
    blurb: { type: ControlType.String, title: "Blurb", displayTextArea: true, defaultValue: "" },
    meta: { type: ControlType.String, title: "Meta line", defaultValue: "" },

    image: { type: ControlType.ResponsiveImage, title: "Thumbnail" },
    imageFit: { type: ControlType.Enum, title: "Thumbnail fit", options: ["cover", "contain", "fill", "none", "scale-down"], optionTitles: ["Cover", "Contain", "Fill", "None", "Scale down"], defaultValue: "cover" },

    link: { type: ControlType.Link, title: "Link" },
    newTab: { type: ControlType.Boolean, title: "Open in new tab", defaultValue: false },

    theme: { type: ControlType.Enum, title: "Theme", options: ["light", "dark"], optionTitles: ["Light", "Dark"], defaultValue: "light" },
    band: { type: ControlType.Color, title: "Band background", defaultValue: "transparent" },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: ACCENT },
    ink: { type: ControlType.Color, title: "Title colour", defaultValue: INK },
    muted: { type: ControlType.Color, title: "Body colour", defaultValue: MUTED },
    faint: { type: ControlType.Color, title: "Label colour", defaultValue: FAINT },
    line: { type: ControlType.Color, title: "Border", defaultValue: LINE },
    paper: { type: ControlType.Color, title: "Card background", defaultValue: PAPER },

    fontFamily: { type: ControlType.String, title: "Font", defaultValue: "'Inter', sans-serif" },
    fontImport: { type: ControlType.String, title: "Font import URL", defaultValue: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" },
    maxWidth: { type: ControlType.Number, title: "Max width", defaultValue: 1080, min: 600, max: 1600, step: 10 },
    showDivider: { type: ControlType.Boolean, title: "Divider above", defaultValue: true },
    radius: { type: ControlType.Number, title: "Radius", defaultValue: 20, min: 0, max: 32, step: 1 },
})
