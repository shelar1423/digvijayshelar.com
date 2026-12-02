"use client"
// Origin personal mode: photo composition, journey and audio-only movie cues.
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"
import { motion } from "motion/react"
import OriginPageContent, { useOriginPageMode } from "@/components/framer/OriginPageContent"

/**
 * EducationTimeline — animated vertical timeline for education / certifications.
 * Typography follows the home page system: Clash Display headings,
 * Open Sans body copy, DM Mono for the year chip.
 * Fonts are loaded once in the site <head>, so no per-component @import.
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */

const HEADING_FONT = "'Clash Display', 'Inter', sans-serif"
const BODY_FONT = "'Open Sans', sans-serif"
const MONO = "'DM Mono', ui-monospace, Menlo, monospace"

type EducationItem = {
    degree: string
    institution: string
    year: string
    description: string
    logo?: any
}

const DEFAULT_ITEMS: EducationItem[] = [
    {
        degree: "Master of Science in HCI",
        institution: "University of Design",
        year: "2021 — 2023",
        description: "Specialized in user experience research and interactive systems. Graduated with honors.",
    },
    {
        degree: "Bachelor of Arts in Graphic Design",
        institution: "Creative Arts College",
        year: "2017 — 2021",
        description: "Focused on visual communication, typography, and digital media design.",
    }
]

export default function EducationTimeline(props: any) {
    const { items = [], accentColor = "#111111", title = "Education", paddingTop = 40, paddingBottom = 40, contentMaxWidth = 800 } = props
    
    // Framer canvas doesn't always trigger scroll animations nicely, so we disable them in the editor.
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    
    // If user hasn't added items yet, show defaults so it's not blank
    const displayItems = items.length > 0 ? items : DEFAULT_ITEMS
    const personal = useOriginPageMode()
    if (props.followOriginMode && personal) return <OriginPageContent section="movies" spiderAudio={props.spiderAudio} endgameAudio={props.endgameAudio} noWayHomeAudio={props.noWayHomeAudio} endgameStart={props.endgameStart ?? 100} style={{maxWidth:contentMaxWidth > 0 ? `${contentMaxWidth}px` : "100%", margin:"0 auto", padding:`${paddingTop}px 20px ${paddingBottom}px`}}/>

    return (
        <div style={{ 
            width: "100%", 
            maxWidth: contentMaxWidth > 0 ? `${contentMaxWidth}px` : "100%", 
            margin: "0 auto", 
            padding: `${paddingTop}px 20px ${paddingBottom}px 20px`,
            fontFamily: BODY_FONT,
            boxSizing: "border-box"
        }}>
            {title && (
                <h3 style={{ 
                    fontFamily: HEADING_FONT,
                    fontSize: "32px", 
                    fontWeight: 600, 
                    marginBottom: "40px", 
                    color: "#111",
                    letterSpacing: "-0.02em" 
                }}>
                    {title}
                </h3>
            )}
            
            <div style={{ display: "flex", flexDirection: "column", gap: "40px", position: "relative" }}>
                {/* Vertical Line */}
                <div style={{
                    position: "absolute",
                    top: "8px",
                    bottom: "16px",
                    left: "24px",
                    width: "2px",
                    background: "rgba(17,17,17,0.1)",
                    zIndex: 0
                }} />

                {displayItems.map((item: EducationItem, idx: number) => {
                    const logoSrc = item.logo?.src || ""
                    
                    return (
                        <motion.div 
                            key={idx} 
                            initial={isCanvas ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            whileInView={isCanvas ? {} : { opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            style={{ 
                                display: "flex", 
                                gap: "24px",
                                position: "relative",
                                zIndex: 1
                            }}
                        >
                            {/* Icon / Dot */}
                            <div style={{ flexShrink: 0, width: "50px", display: "flex", justifyContent: "center" }}>
                                {logoSrc ? (
                                    <div style={{ 
                                        width: "48px", 
                                        height: "48px", 
                                        borderRadius: "50%", 
                                        background: "#fff",
                                        border: "1px solid rgba(17,17,17,0.1)",
                                        padding: "4px",
                                        boxShadow: "0 4px 12px rgba(17,17,17,0.05)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        overflow: "hidden",
                                        marginTop: "4px"
                                    }}>
                                        <img src={logoSrc} alt={item.institution} width={40} height={40} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: "50%" }} />
                                    </div>
                                ) : (
                                    <div style={{ 
                                        width: "16px", 
                                        height: "16px", 
                                        borderRadius: "50%", 
                                        background: accentColor || "#111",
                                        boxShadow: `0 0 0 4px #fff, 0 0 0 5px rgba(17,17,17,0.08)`,
                                        marginTop: "8px"
                                    }} />
                                )}
                            </div>

                            {/* Content */}
                            <div style={{ paddingTop: logoSrc ? "6px" : "0", paddingBottom: "16px" }}>
                                <div style={{ 
                                    display: "inline-block",
                                    padding: "5px 12px", 
                                    background: "rgba(17,17,17,0.05)", 
                                    fontFamily: MONO,
                                    fontSize: "12px",
                                    fontWeight: 500,
                                    letterSpacing: "0.08em",
                                    textTransform: "uppercase",
                                    color: "rgba(17,17,17,0.65)",
                                    marginBottom: "12px"
                                }}>
                                    {item.year}
                                </div>
                                <h4 style={{ 
                                    margin: "0 0 4px 0", 
                                    fontFamily: HEADING_FONT,
                                    fontSize: "22px", 
                                    fontWeight: 600, 
                                    color: "#111",
                                    letterSpacing: "-0.02em",
                                    lineHeight: 1.15
                                }}>
                                    {item.degree}
                                </h4>
                                <h5 style={{ 
                                    margin: "0 0 12px 0", 
                                    fontFamily: BODY_FONT,
                                    fontSize: "15px", 
                                    fontWeight: 600, 
                                    color: accentColor || "#111" 
                                }}>
                                    {item.institution}
                                </h5>
                                {item.description && (
                                    <p style={{ 
                                        margin: 0, 
                                        fontFamily: BODY_FONT,
                                        fontSize: "15px", 
                                        lineHeight: 1.55, 
                                        color: "rgba(17,17,17,0.65)",
                                        maxWidth: "600px"
                                    }}>
                                        {item.description}
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}

addPropertyControls(EducationTimeline, {
    spiderAudio:{type:ControlType.File,title:"Spider-Man audio",allowedFileTypes:["mp3","m4a","wav","ogg"],hidden:p=>!p.followOriginMode},
    endgameAudio:{type:ControlType.File,title:"Endgame audio",allowedFileTypes:["mp3","m4a","wav","ogg"],hidden:p=>!p.followOriginMode},
    noWayHomeAudio:{type:ControlType.File,title:"No Way Home audio",allowedFileTypes:["mp3","m4a","wav","ogg"],hidden:p=>!p.followOriginMode},
    endgameStart:{type:ControlType.Number,title:"Endgame start",defaultValue:100,min:0,max:600,unit:"s",description:"100 seconds = 1:40. Use 0 for an already-trimmed clip.",hidden:p=>!p.followOriginMode},
    followOriginMode: { type: ControlType.Boolean, title: "Origin toggle", defaultValue: false },
    contentMaxWidth: { type: ControlType.Number, title: "Max Width", defaultValue: 800, min: 0, max: 2000, description: "Set to 0 for full width" },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 40, min: 0, max: 200, displayStepper: true },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 40, min: 0, max: 200, displayStepper: true },
    title: { type: ControlType.String, title: "Title", defaultValue: "Education" },
    accentColor: { type: ControlType.Color, title: "Accent Color", defaultValue: "#111111" },
    items: {
        type: ControlType.Array,
        title: "Items",
        defaultValue: DEFAULT_ITEMS,
        control: {
            type: ControlType.Object,
            controls: {
                degree: { type: ControlType.String, title: "Degree" },
                institution: { type: ControlType.String, title: "Institution" },
                year: { type: ControlType.String, title: "Year/Duration" },
                description: { type: ControlType.String, title: "Description", displayTextArea: true },
                logo: { type: ControlType.ResponsiveImage, title: "Logo (Optional)" }
            }
        }
    }
})
