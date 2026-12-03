"use client"
// Wada Case Study - Hero Section (BG image + Title)
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface WadaHeroProps {
    eyebrow: string
    location: string
    titleLine1: string
    titleLine2: string
    subtitle: string
    heroImage: { src: string; alt?: string; srcSet?: string }
    bgColor: string
    maroonAccent: string
    inkColor: string
    mutedColor: string
    overlayColor: string
    overlayOpacity: number
    headingFont: CSSProperties
    subtitleFont: CSSProperties
    eyebrowFont: CSSProperties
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
export default function WadaHero(props: WadaHeroProps) {
    const {
        eyebrow = "UX Research & Concept Design",
        location = "Pune · Maharashtra · India",
        titleLine1 = "Reviving",
        titleLine2 = "Heritage",
        subtitle = "Pune's heartbeat, etched in stone and wood - and slowly fading from the public's everyday memory.",
        heroImage = { src: "/media/images/GfGkADagM4KEibNcIiRUWlfrR0.webp", alt: "Hero" },
        bgColor,
        maroonAccent,
        inkColor,
        mutedColor,
        overlayColor = "#000000",
        overlayOpacity = 0.45,
        headingFont,
        subtitleFont,
        eyebrowFont,
        maxWidth = 1280,
        paddingTop = 60,
        paddingBottom = 60,
        paddingX = 56,
    } = props

    return (
        <div className="wada-hero" style={{ ...props.style, width: "100%", overflow: "hidden", position: "relative" }}>
            <style>{`.wada-hero{container-type:inline-size;container-name:wada-hero}
@container wada-hero (max-width:1199px){
.wada-hero .wada-pad{padding-left:32px!important;padding-right:32px!important}
.wada-hero h1{font-size:clamp(64px,8cqi,96px)!important}}
@container wada-hero (max-width:799px){
.wada-hero h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-hero .wada-lede{font-size:18px!important}}
@container wada-hero (max-width:599px){
.wada-hero .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-hero h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-hero h1,.wada-hero h2,.wada-hero h3,.wada-hero p{overflow-wrap:break-word}
.wada-hero h1{font-size:clamp(42px,13.5cqi,64px)!important}.wada-hero p{font-size:18px!important}.wada-hero svg{max-width:100%;height:auto}}`}</style>
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: heroImage?.src ? `url(${heroImage.src})` : "none",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: overlayColor,
                    opacity: overlayOpacity,
                }}
            />
            <div className="wada-pad" style={{ position: "relative", zIndex: 1, maxWidth, margin: "0 auto", padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 16, marginBottom: 48 }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 12, ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em" }}>
                        <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                        {eyebrow}
                    </div>
                    <div style={{ ...eyebrowFont, color: mutedColor, textTransform: "uppercase" as const, letterSpacing: "0.18em" }}>{location}</div>
                </div>
                <h1 style={{ ...headingFont, color: inkColor, margin: 0, marginBottom: 32, lineHeight: 0.95, letterSpacing: "-0.045em" }}>
                    {titleLine1}<br />
                    <span>{titleLine2}</span>
                    <span style={{ fontWeight: 200, fontStyle: "italic", color: maroonAccent }}>.</span>
                </h1>
                <p style={{ ...subtitleFont, color: mutedColor, fontStyle: "italic", maxWidth: 720, marginBottom: 64 }}>{subtitle}</p>
                <div style={{ color: maroonAccent }}>
                    <svg viewBox="0 0 320 50" width={280} height={44} aria-hidden="true">
                        <g fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
                            <line x1="0" y1="25" x2="100" y2="25" strokeWidth="1"/>
                            <path d="M100 25 C 112 25, 118 20, 118 10 C 118 6, 122 6, 124 10" fill="none" strokeWidth="1.8"/>
                            <circle cx="130" cy="25" r="2"/>
                            <path d="M160 8 C 142 14, 142 38, 160 44 C 178 38, 178 14, 160 8 Z"/>
                            <circle cx="160" cy="28" r="3.5" fill={bgColor} stroke="none"/>
                            <path d="M160 24 C 157 26, 157 30, 160 32 C 163 30, 163 26, 160 24 Z" fill="currentColor" stroke="none"/>
                            <circle cx="190" cy="25" r="2"/>
                            <path d="M220 25 C 208 25, 202 20, 202 10 C 202 6, 198 6, 196 10" fill="none" strokeWidth="1.8"/>
                            <line x1="220" y1="25" x2="320" y2="25" strokeWidth="1"/>
                            <circle cx="145" cy="25" r="1.2"/>
                            <circle cx="175" cy="25" r="1.2"/>
                        </g>
                    </svg>
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaHero, {
    eyebrow: { type: ControlType.String, title: "Eyebrow", defaultValue: "UX Research & Concept Design" },
    location: { type: ControlType.String, title: "Location", defaultValue: "Pune · Maharashtra · India" },
    titleLine1: { type: ControlType.String, title: "Title Line 1", defaultValue: "Reviving" },
    titleLine2: { type: ControlType.String, title: "Title Line 2", defaultValue: "Heritage" },
    subtitle: { type: ControlType.String, title: "Subtitle", defaultValue: "Pune's heartbeat, etched in stone and wood - and slowly fading from the public's everyday memory.", displayTextArea: true },
    heroImage: { type: ControlType.ResponsiveImage, title: "Hero BG Image" },
    bgColor: { type: ControlType.Color, title: "Background", defaultValue: "#F4F1E8" },
    maroonAccent: { type: ControlType.Color, title: "Maroon Accent", defaultValue: "#6B1F2E" },
    inkColor: { type: ControlType.Color, title: "Ink Color", defaultValue: "#1F1A14" },
    mutedColor: { type: ControlType.Color, title: "Muted Color", defaultValue: "#6B5F4E" },
    overlayColor: { type: ControlType.Color, title: "Overlay Color", defaultValue: "#000000" },
    overlayOpacity: { type: ControlType.Number, title: "Overlay Opacity", defaultValue: 0.45, min: 0, max: 1, step: 0.05 },
    headingFont: { type: ControlType.Font, title: "Heading Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 96, variant: "Black", letterSpacing: "-0.045em", lineHeight: "0.95em" } },
    subtitleFont: { type: ControlType.Font, title: "Subtitle Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 22, variant: "Light", letterSpacing: "-0.01em", lineHeight: "1.4em" } },
    eyebrowFont: { type: ControlType.Font, title: "Eyebrow Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 12, variant: "Semibold", letterSpacing: "0.22em", lineHeight: "1em" } },
    maxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 1280, min: 800, max: 1600, step: 10 },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingX: { type: ControlType.Number, title: "Padding X", defaultValue: 56, min: 0, max: 200, step: 4 },
})