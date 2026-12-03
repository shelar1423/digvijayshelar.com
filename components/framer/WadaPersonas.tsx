"use client"
// Wada Case Study - Define Section (Personas + Journey)
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface PersonaData { name: string; role: string; goals: string; frustrations: string; quote: string; avatar: { src: string; alt?: string; srcSet?: string } }

interface WadaPersonasProps {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    lede: string
    personas: PersonaData[]
    journeyEyebrow: string
    journeyTitle: string
    journeyDescription: string
    journeyImage: { src: string; alt?: string; srcSet?: string }
    journeyImageObjectFit: "cover" | "contain" | "fill" | "none" | "scale-down"
    journeyImageAspectRatio: string
    journeyImageBorderRadius: number
    bgColor: string
    cardBg: string
    maroonAccent: string
    terracotta: string
    inkColor: string
    mutedColor: string
    lineColor: string
    headingFont: CSSProperties
    bodyFont: CSSProperties
    eyebrowFont: CSSProperties
    ledeFont: CSSProperties
    maxWidth: number
    paddingTop: number
    paddingBottom: number
    paddingX: number
    cardGap: number
    style?: CSSProperties
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function WadaPersonas(props: WadaPersonasProps) {
    const {
        eyebrow = "04 · Define",
        titleLine1 = "The people",
        titleLine2 = "we are designing for.",
        lede = "We built four personas across the visitor and resident spectrum. Two of them carried the most tension.",
        personas = [
            { name: "Aarav, 23", role: "The Curious Student", goals: "Discover Pune's hidden cultural pockets\nShare visit on Instagram with a story\nLearn something for coursework", frustrations: "No idea what I'm looking at\nNo QR codes, no context\nVisits become 15-minute photo stops", quote: "I'd come back if there was a reason to. Right now there isn't.", avatar: { src: "" } },
            { name: "Mr. Joshi, 68", role: "The Neighbourhood Elder", goals: "See the Wada respected - not a backdrop\nPass stories to younger generations\nWalk through courtyards without obstruction", frustrations: "Decay, garbage, insensitive renovations\nTourists posing without acknowledging meaning\nYounger family no longer interested", quote: "They take photos. They don't ask why the door is shaped that way.", avatar: { src: "" } },
        ],
        journeyEyebrow = "User journey · Ganesh Utsav visit",
        journeyTitle = "Where curiosity dies - a tourist's journey through a Wada during Ganesh festival.",
        journeyDescription = "We mapped three journeys; the festival visit was the most revealing.",
        journeyImage = { src: "/media/images/GfGkADagM4KEibNcIiRUWlfrR0.webp", alt: "Journey map" },
        journeyImageObjectFit = "cover",
        journeyImageAspectRatio = "16/9",
        journeyImageBorderRadius = 4,
        bgColor, cardBg, maroonAccent, terracotta, inkColor, mutedColor, lineColor,
        headingFont, bodyFont, eyebrowFont, ledeFont,
        maxWidth = 1280, paddingTop = 60, paddingBottom = 60, paddingX = 56, cardGap = 32,
    } = props

    const defaultAvatar = "/media/images/aNsAT3jCvt4zglbWCUoFe33Q.webp"

    return (
        <div className="wada-personas" style={{ ...props.style, position: "relative", width: "100%", background: bgColor }}>
            <style>{`.wada-personas{container-type:inline-size;container-name:wada-personas}
@container wada-personas (max-width:1199px){
.wada-personas .wada-pad{padding-left:32px!important;padding-right:32px!important}
.wada-persona-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:24px!important}.wada-persona-grid>div{min-width:0}.wada-persona-header{grid-template-columns:80px minmax(0,1fr)!important}}
@container wada-personas (max-width:799px){
.wada-personas h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-personas .wada-lede{font-size:18px!important}}
@container wada-personas (max-width:599px){
.wada-personas .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-personas h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-personas h1,.wada-personas h2,.wada-personas h3,.wada-personas p{overflow-wrap:break-word}
.wada-persona-grid{grid-template-columns:minmax(0,1fr)!important}.wada-persona-grid>div{padding:24px 20px!important}.wada-persona-header{grid-template-columns:64px minmax(0,1fr)!important;gap:16px!important}.wada-persona-header>div:first-child{width:64px!important;height:64px!important}.wada-journey-image{padding:12px!important}.wada-personas h3{font-size:28px!important}}
@container wada-personas (max-width:699px){.wada-persona-grid{grid-template-columns:minmax(0,1fr)!important}}
`}</style>
            <div className="wada-pad" style={{ maxWidth, margin: "0 auto", padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ marginBottom: 64, maxWidth: 920 }}>
                    <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                        <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                        {eyebrow}
                    </div>
                    <h2 style={{ ...headingFont, color: inkColor, margin: 0 }}>{titleLine1}<br />{titleLine2}</h2>
                    <p className="wada-lede" style={{ ...ledeFont, color: mutedColor, marginTop: 24 }}>{lede}</p>
                </div>
                <div className="wada-persona-grid" style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(personas.length, 2)}, 1fr)`, gap: cardGap }}>
                    {personas.map((p, i) => (
                        <div key={i} style={{ background: cardBg, border: `1px solid ${lineColor}`, padding: "36px 32px", display: "flex", flexDirection: "column" as const, gap: 24 }}>
                            <div className="wada-persona-header" style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 20, alignItems: "center", paddingBottom: 24, borderBottom: `1px solid ${lineColor}` }}>
                                <div style={{ width: 80, height: 80, borderRadius: "50%", overflow: "hidden", background: bgColor }}>
                                    <img loading="lazy" decoding="async" src={p.avatar?.src || defaultAvatar} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </div>
                                <div>
                                    <div style={{ ...bodyFont, color: inkColor, fontWeight: 700, fontSize: 22, letterSpacing: "-0.02em" }}>{p.name}</div>
                                    <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.15em", marginTop: 4 }}>{p.role}</div>
                                </div>
                            </div>
                            {[{ label: "Goals", content: p.goals }, { label: "Frustrations", content: p.frustrations }].map((section, si) => (
                                <div key={si}>
                                    <h5 style={{ ...eyebrowFont, color: mutedColor, textTransform: "uppercase" as const, letterSpacing: "0.2em", marginBottom: 12, fontSize: 10 }}>{section.label}</h5>
                                    <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                                        {section.content.split("\n").map((item, li) => (
                                            <li key={li} style={{ ...bodyFont, color: mutedColor, fontSize: 14.5, lineHeight: 1.55, paddingLeft: 16, position: "relative" as const, marginBottom: 6 }}>
                                                <span style={{ width: 5, height: 5, background: terracotta, borderRadius: "50%", position: "absolute" as const, left: 0, top: 8 }} />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                            <div>
                                <h5 style={{ ...eyebrowFont, color: mutedColor, textTransform: "uppercase" as const, letterSpacing: "0.2em", marginBottom: 12, fontSize: 10 }}>Quote</h5>
                                <p style={{ ...bodyFont, color: mutedColor, fontStyle: "italic" as const, margin: 0, fontSize: 14.5 }}>"{p.quote}"</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div style={{ marginTop: 100 }}>
                    <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                        <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                        {journeyEyebrow}
                    </div>
                    <h3 style={{ ...headingFont, color: inkColor, fontSize: 32, margin: 0, maxWidth: 800, letterSpacing: "-0.02em" }}>{journeyTitle}</h3>
                    <p style={{ ...bodyFont, color: mutedColor, marginTop: 16, maxWidth: 700 }}>{journeyDescription}</p>
                    <div className="wada-journey-image" style={{ marginTop: 40, background: cardBg, border: `1px solid ${lineColor}`, padding: 40 }}>
                        <div style={{ width: "100%", aspectRatio: journeyImageAspectRatio, borderRadius: journeyImageBorderRadius, overflow: "hidden" }}>
                            <img loading="lazy" decoding="async" src={journeyImage.src} srcSet={journeyImage.srcSet} alt={journeyImage.alt || ""} style={{ width: "100%", height: "100%", objectFit: journeyImageObjectFit }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaPersonas, {
    eyebrow: { type: ControlType.String, title: "Eyebrow", defaultValue: "04 · Define" },
    titleLine1: { type: ControlType.String, title: "Title Line 1", defaultValue: "The people" },
    titleLine2: { type: ControlType.String, title: "Title Line 2", defaultValue: "we are designing for." },
    lede: { type: ControlType.String, title: "Lede", defaultValue: "We built four personas. Two carried the most tension.", displayTextArea: true },
    personas: {
        type: ControlType.Array, title: "Personas", maxCount: 4,
        defaultValue: [
            { name: "Aarav, 23", role: "The Curious Student", goals: "Discover hidden cultural pockets\nShare on Instagram with story\nLearn for coursework", frustrations: "No idea what I'm looking at\nNo QR codes or context\n15-minute photo stops", quote: "I'd come back if there was a reason to.", avatar: { src: "" } },
            { name: "Mr. Joshi, 68", role: "The Neighbourhood Elder", goals: "See the Wada respected\nPass stories down\nWalk courtyards freely", frustrations: "Decay and garbage\nTourists without respect\nYounger gen not interested", quote: "They take photos. They don't ask why the door is shaped that way.", avatar: { src: "" } },
        ],
        control: { type: ControlType.Object, controls: {
            name: { type: ControlType.String, defaultValue: "Name, Age" },
            role: { type: ControlType.String, defaultValue: "The Role" },
            goals: { type: ControlType.String, defaultValue: "Goal 1\nGoal 2\nGoal 3", displayTextArea: true },
            frustrations: { type: ControlType.String, defaultValue: "Pain 1\nPain 2\nPain 3", displayTextArea: true },
            quote: { type: ControlType.String, defaultValue: "A memorable quote.", displayTextArea: true },
            avatar: { type: ControlType.ResponsiveImage },
        }},
    },
    journeyEyebrow: { type: ControlType.String, title: "Journey Eyebrow", defaultValue: "User journey · Ganesh Utsav visit" },
    journeyTitle: { type: ControlType.String, title: "Journey Title", defaultValue: "Where curiosity dies - a tourist's journey through a Wada." },
    journeyDescription: { type: ControlType.String, title: "Journey Desc", defaultValue: "We mapped three journeys; the festival visit was the most revealing.", displayTextArea: true },
    journeyImage: { type: ControlType.ResponsiveImage, title: "Journey Map Image" },
    journeyImageObjectFit: {
        type: ControlType.Enum,
        title: "Journey Image Fit",
        options: ["cover", "contain", "fill", "none", "scale-down"],
        optionTitles: ["Cover", "Contain", "Fill (Stretch)", "None", "Scale Down"],
        defaultValue: "cover",
    },
    journeyImageAspectRatio: {
        type: ControlType.Enum,
        title: "Journey Aspect Ratio",
        options: ["21/5", "16/6", "16/7", "16/9", "4/3", "1/1"],
        optionTitles: ["Ultra Wide (21:5)", "Wide (16:6)", "Landscape (16:7)", "Widescreen (16:9)", "Standard (4:3)", "Square (1:1)"],
        defaultValue: "16/9",
    },
    journeyImageBorderRadius: { type: ControlType.Number, title: "Journey Corner Radius", defaultValue: 4, min: 0, max: 32, step: 1 },
    bgColor: { type: ControlType.Color, title: "Background", defaultValue: "#F4F1E8" },
    cardBg: { type: ControlType.Color, title: "Card BG", defaultValue: "#FAF8F3" },
    maroonAccent: { type: ControlType.Color, title: "Accent", defaultValue: "#6B1F2E" },
    terracotta: { type: ControlType.Color, title: "Terracotta", defaultValue: "#A8654A" },
    inkColor: { type: ControlType.Color, title: "Ink", defaultValue: "#1F1A14" },
    mutedColor: { type: ControlType.Color, title: "Muted", defaultValue: "#6B5F4E" },
    lineColor: { type: ControlType.Color, title: "Line", defaultValue: "#D6CFB8" },
    headingFont: { type: ControlType.Font, title: "Heading Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 64, variant: "Extra Bold", letterSpacing: "-0.035em", lineHeight: "1.02em" } },
    bodyFont: { type: ControlType.Font, title: "Body Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 15, variant: "Regular", lineHeight: "1.55em" } },
    eyebrowFont: { type: ControlType.Font, title: "Eyebrow Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 12, variant: "Semibold", letterSpacing: "0.22em", lineHeight: "1em" } },
    ledeFont: { type: ControlType.Font, title: "Lede Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 22, variant: "Regular", lineHeight: "1.5em" } },
    maxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 1280, min: 800, max: 1600, step: 10 },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 60, min: 0, max: 300, step: 4 },
    paddingX: { type: ControlType.Number, title: "Padding X", defaultValue: 56, min: 0, max: 200, step: 4 },
    cardGap: { type: ControlType.Number, title: "Card Gap", defaultValue: 32, min: 8, max: 80, step: 4 },
})