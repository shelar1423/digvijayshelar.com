"use client"
// Wada Case Study - Discover Section (Field images + Observations + Survey)
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { type CSSProperties } from "react"

interface Observation { num: string; title: string; description: string }
interface SurveyInsight { label: string; text: string }

interface WadaDiscoverProps {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    lede: string
    fieldImages: { src: string; alt?: string; srcSet?: string }[]
    obsTitle: string
    observations: Observation[]
    surveyEyebrow: string
    surveyTitle: string
    surveyDescription: string
    surveyCharts: { src: string; alt?: string; srcSet?: string }[]
    surveyChartObjectFit: "cover" | "contain" | "fill" | "none" | "scale-down"
    surveyChartAspectRatio: string
    surveyChartBorderRadius: number
    surveyChartGap: number
    surveyInsights: SurveyInsight[]
    bgColor: string
    cardBg: string
    surveyBg: string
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
    fieldImageHeight: number
    style?: CSSProperties
}

const obsSvgs = [
    `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M8 42 L8 22 C 8 12, 14 8, 24 8 C 34 8, 40 12, 40 22 L40 42 Z"/><ellipse cx="24" cy="25" rx="10" ry="6" fill="#FAF8F3" stroke="none"/><circle cx="24" cy="25" r="3.5" fill="currentColor" stroke="none"/><circle cx="24.5" cy="24.5" r="0.8" fill="#FAF8F3" stroke="none"/><line x1="4" y1="42" x2="44" y2="42" stroke-width="2.5"/></g></svg>`,
    `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M8 10 L40 10 L40 32 L26 32 L21 40 L21 32 L8 32 Z"/><path d="M20 18 C 20 14, 23 13, 25 13 C 28 13, 30 15, 30 18 C 30 21, 27 22, 25 24 L25 26" stroke="#FAF8F3" stroke-width="2.5" fill="none"/><circle cx="25" cy="29" r="1.5" fill="#FAF8F3" stroke="none"/></g></svg>`,
    `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="6" y="14" width="36" height="26" rx="2"/><path d="M18 14 L19 8 L29 8 L30 14 Z"/><circle cx="24" cy="27" r="8" fill="#FAF8F3" stroke="none"/><circle cx="24" cy="27" r="5" fill="currentColor" stroke="none"/><circle cx="22" cy="25" r="1.5" fill="#FAF8F3" stroke="none"/></g></svg>`,
    `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><circle cx="11" cy="18" r="3.5"/><path d="M6 38 L6 28 C 6 25, 8 24, 11 24 C 14 24, 16 25, 16 28 L16 38 Z"/><circle cx="37" cy="18" r="3.5"/><path d="M32 38 L32 28 C 32 25, 34 24, 37 24 C 40 24, 42 25, 42 28 L42 38 Z"/><circle cx="24" cy="14" r="4.5"/><path d="M16 42 L16 30 C 16 26, 19 24, 24 24 C 29 24, 32 26, 32 30 L32 42 Z"/></g></svg>`,
]

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function WadaDiscover(props: WadaDiscoverProps) {
    const {
        eyebrow = "03 · Discover",
        titleLine1 = "What the",
        titleLine2 = "field told us.",
        lede = "We immersed ourselves in three Wadas - observing how visitors moved, where they paused, and where they walked away.",
        fieldImages = [],
        obsTitle = "Four observations that shaped everything after",
        observations = [
            { num: "01", title: "Hidden in plain sight", description: "Entrances are obscured or share frontage with shops. What should be a landmark becomes invisible." },
            { num: "02", title: "No context, no connection", description: "Renovated wings sit beside crumbling ones with no signage or story to bridge them." },
            { num: "03", title: "Photos without meaning", description: "Young visitors treat courtyards as backdrops. The heritage becomes wallpaper." },
            { num: "04", title: "Community, but quietly", description: "Families, elders, vendors still gather inside. The community is the asset." },
        ],
        surveyEyebrow = "Survey snapshot",
        surveyTitle = "What people actually said.",
        surveyDescription = "We supplemented contextual inquiry with a bilingual survey of Pune residents and visitors.",
        surveyCharts = [],
        surveyInsights = [
            { label: "Top motivator", text: "Historical importance - story is the hook, not aesthetics alone." },
            { label: "Top friction", text: "Poor upkeep and missing information - basic infrastructure, not concepts." },
            { label: "The surprise", text: "Strong appetite for adaptive reuse - cafes, galleries, community hubs." },
        ],
        surveyChartObjectFit = "cover",
        surveyChartAspectRatio = "16/6",
        surveyChartBorderRadius = 4,
        surveyChartGap = 20,
        bgColor, cardBg, surveyBg, maroonAccent, terracotta, inkColor, mutedColor, lineColor,
        headingFont, bodyFont, eyebrowFont, ledeFont,
        maxWidth = 1280, paddingTop = 60, paddingBottom = 60, paddingX = 56, fieldImageHeight = 240,
    } = props

    const defaultImg = { src: "/media/images/GfGkADagM4KEibNcIiRUWlfrR0.webp", alt: "Field" }

    return (
        <div className="wada-discover" style={{ ...props.style, position: "relative", width: "100%", background: bgColor }}>
            <style>{`.wada-discover{container-type:inline-size;container-name:wada-discover}
@container wada-discover (max-width:1199px){
.wada-discover .wada-pad{padding-left:32px!important;padding-right:32px!important}
.wada-survey-columns{grid-template-columns:minmax(0,1fr)!important;gap:24px!important}.wada-photo-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:auto!important}.wada-photo-grid>div{grid-row:auto!important;aspect-ratio:4/3}.wada-photo-grid>div:first-child{grid-column:1/-1;aspect-ratio:16/9}}
@container wada-discover (max-width:799px){
.wada-discover h2{font-size:clamp(32px,6.5cqi,52px)!important}
.wada-discover .wada-lede{font-size:18px!important}}
@container wada-discover (max-width:599px){
.wada-discover .wada-pad{padding-left:20px!important;padding-right:20px!important}
.wada-discover h2{font-size:clamp(32px,8.2cqi,44px)!important}
.wada-discover h1,.wada-discover h2,.wada-discover h3,.wada-discover p{overflow-wrap:break-word}
.wada-photo-grid{grid-template-columns:minmax(0,1fr)!important}.wada-observations,.wada-survey-insights{grid-template-columns:minmax(0,1fr)!important}.wada-survey{padding:24px 20px!important}.wada-observations>div{padding:24px 20px!important}.wada-survey h3{font-size:26px!important}}`}</style>
            <div className="wada-pad" style={{ maxWidth, margin: "0 auto", padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px` }}>
                <div style={{ marginBottom: 64, maxWidth: 920 }}>
                    <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                        <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                        {eyebrow}
                    </div>
                    <h2 style={{ ...headingFont, color: inkColor, margin: 0 }}>{titleLine1}<br />{titleLine2}</h2>
                    <p className="wada-lede" style={{ ...ledeFont, color: mutedColor, marginTop: 24 }}>{lede}</p>
                </div>
                <div className="wada-photo-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: `${fieldImageHeight}px ${fieldImageHeight}px`, gap: 16, marginBottom: 80 }}>
                    {[0,1,2,3,4].map(i => {
                        const img = fieldImages[i] || defaultImg
                        return (
                            <div key={i} style={{ borderRadius: 4, overflow: "hidden", ...(i === 0 ? { gridRow: "span 2" } : {}) }}>
                                <img loading="lazy" decoding="async" src={img.src} srcSet={img.srcSet} alt={img.alt || ""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            </div>
                        )
                    })}
                </div>
                <h3 style={{ ...headingFont, color: inkColor, fontSize: 28, marginBottom: 32, letterSpacing: "-0.02em" }}>{obsTitle}</h3>
                <div className="wada-observations" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 1, background: lineColor, border: `1px solid ${lineColor}` }}>
                    {observations.map((obs, i) => (
                        <div key={i} style={{ background: cardBg, padding: "36px 32px" }}>
                            <div style={{ marginBottom: 22, color: maroonAccent, lineHeight: 0 }} dangerouslySetInnerHTML={{ __html: obsSvgs[i] || obsSvgs[0] }} />
                            <div style={{ ...bodyFont, fontWeight: 700, color: maroonAccent, marginBottom: 16, letterSpacing: "-0.01em", fontSize: 14 }}>
                                <span style={{ color: terracotta }}>- </span>{obs.num}
                            </div>
                            <h4 style={{ ...bodyFont, color: inkColor, fontWeight: 600, fontSize: 18, margin: 0, marginBottom: 12 }}>{obs.title}</h4>
                            <p style={{ ...bodyFont, color: mutedColor, margin: 0, fontSize: 14.5, lineHeight: 1.55 }}>{obs.description}</p>
                        </div>
                    ))}
                </div>
                <div className="wada-survey" style={{ background: surveyBg, marginTop: 80, padding: `${paddingX}px ${paddingX - 8}px`, borderRadius: 4 }}>
                    <div className="wada-survey-columns" style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 56, alignItems: "end", marginBottom: 56 }}>
                        <div>
                            <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                                <span style={{ width: 28, height: 1, background: maroonAccent, display: "inline-block" }} />
                                {surveyEyebrow}
                            </div>
                            <h3 style={{ ...headingFont, color: inkColor, fontSize: 32, margin: 0, letterSpacing: "-0.02em" }}>{surveyTitle}</h3>
                        </div>
                        <p style={{ ...bodyFont, color: inkColor, margin: 0, fontSize: 16 }}>{surveyDescription}</p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: surveyChartGap, marginBottom: 56 }}>
                        {[0,1].map(i => {
                            const img = surveyCharts[i] || defaultImg
                            return (
                                <div key={i} style={{ width: "100%", aspectRatio: surveyChartAspectRatio, borderRadius: surveyChartBorderRadius, overflow: "hidden" }}>
                                    <img loading="lazy" decoding="async" src={img.src} srcSet={img.srcSet} alt={img.alt || ""} style={{ width: "100%", height: "100%", objectFit: surveyChartObjectFit }} />
                                </div>
                            )
                        })}
                    </div>
                    <div className="wada-survey-insights" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32 }}>
                        {surveyInsights.map((insight, i) => (
                            <div key={i}>
                                <div style={{ ...eyebrowFont, color: maroonAccent, textTransform: "uppercase" as const, letterSpacing: "0.22em", marginBottom: 12 }}>{insight.label}</div>
                                <p style={{ ...bodyFont, color: inkColor, margin: 0, fontSize: 16 }}>{insight.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

addPropertyControls(WadaDiscover, {
    eyebrow: { type: ControlType.String, title: "Eyebrow", defaultValue: "03 · Discover" },
    titleLine1: { type: ControlType.String, title: "Title Line 1", defaultValue: "What the" },
    titleLine2: { type: ControlType.String, title: "Title Line 2", defaultValue: "field told us." },
    lede: { type: ControlType.String, title: "Lede", defaultValue: "We immersed ourselves in three Wadas - observing how visitors moved.", displayTextArea: true },
    fieldImages: { type: ControlType.Array, title: "Field Images", maxCount: 5, control: { type: ControlType.ResponsiveImage } },
    obsTitle: { type: ControlType.String, title: "Observations Title", defaultValue: "Four observations that shaped everything after" },
    observations: {
        type: ControlType.Array, title: "Observations", maxCount: 6,
        defaultValue: [
            { num: "01", title: "Hidden in plain sight", description: "Entrances are obscured or share frontage with shops." },
            { num: "02", title: "No context, no connection", description: "Renovated wings sit beside crumbling ones with no signage." },
            { num: "03", title: "Photos without meaning", description: "Young visitors treat courtyards as backdrops." },
            { num: "04", title: "Community, but quietly", description: "Families, elders, vendors still gather inside." },
        ],
        control: { type: ControlType.Object, controls: {
            num: { type: ControlType.String, defaultValue: "01" },
            title: { type: ControlType.String, defaultValue: "Observation" },
            description: { type: ControlType.String, defaultValue: "Description.", displayTextArea: true },
        }},
    },
    surveyEyebrow: { type: ControlType.String, title: "Survey Eyebrow", defaultValue: "Survey snapshot" },
    surveyTitle: { type: ControlType.String, title: "Survey Title", defaultValue: "What people actually said." },
    surveyDescription: { type: ControlType.String, title: "Survey Desc", defaultValue: "We supplemented contextual inquiry with a bilingual survey.", displayTextArea: true },
    surveyCharts: { type: ControlType.Array, title: "Survey Charts", maxCount: 2, control: { type: ControlType.ResponsiveImage } },
    surveyChartObjectFit: {
        type: ControlType.Enum,
        title: "Image Fit",
        options: ["cover", "contain", "fill", "none", "scale-down"],
        optionTitles: ["Cover", "Contain", "Fill (Stretch)", "None", "Scale Down"],
        defaultValue: "cover",
    },
    surveyChartAspectRatio: {
        type: ControlType.Enum,
        title: "Aspect Ratio",
        options: ["21/5", "16/6", "16/7", "16/9", "4/3", "1/1"],
        optionTitles: ["Ultra Wide (21:5)", "Wide (16:6)", "Landscape (16:7)", "Widescreen (16:9)", "Standard (4:3)", "Square (1:1)"],
        defaultValue: "16/6",
    },
    surveyChartBorderRadius: { type: ControlType.Number, title: "Corner Radius", defaultValue: 4, min: 0, max: 32, step: 1 },
    surveyChartGap: { type: ControlType.Number, title: "Gap Between", defaultValue: 20, min: 0, max: 80, step: 4 },
    surveyInsights: {
        type: ControlType.Array, title: "Survey Insights", maxCount: 4,
        defaultValue: [
            { label: "Top motivator", text: "Historical importance - story is the hook." },
            { label: "Top friction", text: "Poor upkeep and missing information." },
            { label: "The surprise", text: "Strong appetite for adaptive reuse." },
        ],
        control: { type: ControlType.Object, controls: {
            label: { type: ControlType.String, defaultValue: "Label" },
            text: { type: ControlType.String, defaultValue: "Insight text.", displayTextArea: true },
        }},
    },
    bgColor: { type: ControlType.Color, title: "Background", defaultValue: "#F4F1E8" },
    cardBg: { type: ControlType.Color, title: "Card BG", defaultValue: "#FAF8F3" },
    surveyBg: { type: ControlType.Color, title: "Survey BG", defaultValue: "#DBD2BC" },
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
    fieldImageHeight: { type: ControlType.Number, title: "Field Image Row Height", defaultValue: 240, min: 150, max: 400, step: 10 },
})