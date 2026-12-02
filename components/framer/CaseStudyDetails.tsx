"use client"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

/**
 * Shared project facts for the portfolio case studies.
 * Empty fields are omitted; solo projects do not show teammates.
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function CaseStudyDetails(props: {
    responsibilities?: string
    timeline?: string
    course?: string
    industry?: string
    teammates?: string
    accent?: string
    background?: string
    style?: React.CSSProperties
}) {
    const {
        responsibilities = "",
        timeline = "",
        course = "",
        industry = "",
        teammates = "",
        accent = "#141414",
        background = "transparent",
        style,
    } = props
    const facts = [
        ["Responsibilities", responsibilities],
        ["Timeline", timeline],
        ["Course", course],
        ["Industry", industry],
        ["Teammates", teammates],
    ].filter(([, value]) => String(value).trim())
    return (
        <div className="case-study-details" style={{ width: "100%", background, ...style }}>
            <style>{`
.case-study-details, .case-study-details * { box-sizing: border-box; }
.case-study-details .csd-grid { display: grid; grid-template-columns: repeat(var(--csd-count), minmax(0, 1fr)); gap: 20px; }
.case-study-details .csd-item { min-width: 0; border-top: 1px solid rgba(20,20,20,.18); padding-top: 14px; }
.case-study-details dt { margin: 0 0 8px; font: 700 12px/1.3 Inter, sans-serif; letter-spacing: .1em; text-transform: uppercase; color: var(--csd-accent); }
.case-study-details dd { margin: 0; font: 500 16px/1.45 Inter, sans-serif; color: #24262b; overflow-wrap: anywhere; }
@media (max-width: 850px) { .case-study-details .csd-grid { grid-template-columns: repeat(2,minmax(0,1fr)); } }
@media (max-width: 480px) { .case-study-details .csd-grid { grid-template-columns: 1fr; gap: 16px; } }
`}</style>
            <dl className="csd-grid" style={{ margin: 0, ["--csd-count" as any]: facts.length, ["--csd-accent" as any]: accent }} aria-label="Project details">
                {facts.map(([label, value]) => (
                    <div className="csd-item" key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    )
}

addPropertyControls(CaseStudyDetails, {
    responsibilities: { type: ControlType.String, title: "Responsibilities", displayTextArea: true, defaultValue: "" },
    timeline: { type: ControlType.String, title: "Timeline", defaultValue: "" },
    course: { type: ControlType.String, title: "Course", defaultValue: "" },
    industry: { type: ControlType.String, title: "Industry", defaultValue: "" },
    teammates: { type: ControlType.String, title: "Teammates", displayTextArea: true, defaultValue: "" },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "#141414" },
    background: { type: ControlType.Color, title: "Background", defaultValue: "#FFFFFF" },
})
