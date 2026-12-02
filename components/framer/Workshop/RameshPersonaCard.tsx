"use client"
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"
import { motion, useInView, type Transition } from "motion/react"

/**
 * @framerIntrinsicWidth 560
 * @framerIntrinsicHeight 400
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function RameshPersonaCard(props: {
    painPoints: string[]
    goals: string[]
    needs: string[]
    habits: string[]
    accentColor: string
    bgColor: string
    style?: React.CSSProperties
}) {
    const {
        painPoints = [
            "25–30% breakage rate during firing and transport",
            "Fully dependent on middlemen — margins are paper thin",
            "No route to urban buyers that doesn't run through someone else",
            "Seasonal demand dips cause months of income loss",
        ],
        goals = [
            "Get paid for the pots that break, not only the ones that survive",
            "Reach beyond the two vendors he has sold through for 20 years",
            "Fair, consistent pricing for his craft",
        ],
        needs = [
            "Recovery on the 25–30% he loses, with no new work on his side",
            "A route to urban buyers that doesn't turn him into a seller",
            "Pricing he can verify on the spot, in front of him",
        ],
        habits = [
            "Works the wheel from dawn to noon, fires in the afternoon",
            "Piles broken pots aside — no system to deal with them",
            "Sells through the same two vendors for 20+ years",
        ],
        accentColor = "rgb(180, 83, 9)",
        bgColor = "rgb(250, 245, 238)",
        style,
    } = props

    const isCanvas =
        RenderTarget.current() === RenderTarget.canvas ||
        RenderTarget.current() === RenderTarget.export

    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { amount: 0.1, once: true })
    const show = isCanvas || inView

    const initial = isCanvas ? false : { opacity: 0, y: 16 }
    const initX   = isCanvas ? false : { opacity: 0, x: -10 }

    const spr = (delay: number): Transition => ({
        type: "spring", stiffness: 380, damping: 32, delay,
    })

    const PotIcon = ({ cracked = false, size = 28 }: { cracked?: boolean; size?: number }) => (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
            <ellipse cx="16" cy="9" rx="8" ry="3" stroke={accentColor} strokeWidth="1.6" />
            <path d="M8 9 C6 14 5 18 6 22 C7 26 11 28 16 28 C21 28 25 26 26 22 C27 18 26 14 24 9" stroke={accentColor} strokeWidth="1.6" />
            {cracked && (
                <path d="M16 14 L14 18 L17 20 L15 25" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
            )}
            <path d="M8 11 Q5 11 4 13 Q3 15 5 16" stroke={accentColor} strokeWidth="1.4" strokeLinecap="round" />
            <path d="M24 11 Q27 11 28 13 Q29 15 27 16" stroke={accentColor} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
    )

    const WheelIcon = ({ size = 28 }: { size?: number }) => (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
            <ellipse cx="16" cy="16" rx="11" ry="4" stroke={accentColor} strokeWidth="1.6" />
            <ellipse cx="16" cy="16" rx="5" ry="2" stroke={accentColor} strokeWidth="1.2" />
            <line x1="16" y1="14" x2="16" y2="6" stroke={accentColor} strokeWidth="1.4" strokeLinecap="round" />
            <ellipse cx="16" cy="24" rx="11" ry="4" stroke={accentColor} strokeWidth="1.6" opacity={0.35} />
            <path d="M5 16 L5 24" stroke={accentColor} strokeWidth="1.4" opacity={0.35} />
            <path d="M27 16 L27 24" stroke={accentColor} strokeWidth="1.4" opacity={0.35} />
        </svg>
    )

    const HandsIcon = ({ size = 28 }: { size?: number }) => (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
            <path d="M6 20 C5 17 5 13 7 11 C8 10 10 10 11 11 L11 16" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M26 20 C27 17 27 13 25 11 C24 10 22 10 21 11 L21 16" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M9 22 C9 24 10 26 16 26 C22 26 23 24 23 22 L23 16 C23 15 22 14 21 14 L11 14 C10 14 9 15 9 16 Z" stroke={accentColor} strokeWidth="1.5" />
            <ellipse cx="16" cy="14" rx="3.5" ry="2" stroke={accentColor} strokeWidth="1.3" />
        </svg>
    )

    const sections = [
        { id: "pain",   label: "PAIN POINTS", icon: <PotIcon cracked size={22} />, items: painPoints, dot: "rgb(239,68,68)" },
        { id: "goals",  label: "GOALS",        icon: <PotIcon size={22} />,          items: goals,      dot: "rgb(34,197,94)" },
        { id: "needs",  label: "NEEDS",        icon: <HandsIcon size={22} />,        items: needs,      dot: "rgb(59,130,246)" },
        { id: "habits", label: "HABITS",       icon: <WheelIcon size={22} />,        items: habits,     dot: "rgb(168,85,247)" },
    ]

    return (
        <div
            ref={ref}
            style={{
                ...style,
                position: "relative",
                width: "100%",
                height: "auto",
                background: bgColor,
                borderRadius: 16,
                overflow: "hidden",
                fontFamily: "Inter, DM Sans, sans-serif",
            }}
        >
            <svg style={{ position: "absolute", right: -20, bottom: -20, opacity: 0.05, pointerEvents: "none", zIndex: 0 }} width="180" height="180" viewBox="0 0 32 32" fill="none">
                <ellipse cx="16" cy="9" rx="8" ry="3" stroke={accentColor} strokeWidth="1.2" />
                <path d="M8 9 C6 14 5 18 6 22 C7 26 11 28 16 28 C21 28 25 26 26 22 C27 18 26 14 24 9" stroke={accentColor} strokeWidth="1.2" fill={accentColor} fillOpacity={0.5} />
                <path d="M8 11 Q5 11 4 13 Q3 15 5 16" stroke={accentColor} strokeWidth="1" />
                <path d="M24 11 Q27 11 28 13 Q29 15 27 16" stroke={accentColor} strokeWidth="1" />
            </svg>

            <div style={{ position: "relative", zIndex: 1, padding: "24px 28px 24px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px 22px" }}>
                    {sections.map((sec, si) => (
                        <motion.div
                            key={sec.id}
                            initial={initial}
                            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                            transition={spr(si * 0.07)}
                            style={{ display: "flex", flexDirection: "column", gap: 9 }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <div style={{
                                    width: 32, height: 32, borderRadius: 9,
                                    background: `${accentColor}12`,
                                    border: `1px solid ${accentColor}22`,
                                    display: "flex", alignItems: "center",
                                    justifyContent: "center", flexShrink: 0,
                                }}>
                                    {sec.icon}
                                </div>
                                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: accentColor }}>{sec.label}</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                                {sec.items.map((item, ii) => (
                                    <motion.div
                                        key={ii}
                                        initial={initX}
                                        animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                                        transition={spr(0.08 + si * 0.07 + ii * 0.05)}
                                        style={{ display: "flex", alignItems: "flex-start", gap: 7 }}
                                    >
                                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: sec.dot, flexShrink: 0, marginTop: 7 }} />
                                        <span style={{ fontSize: 12.5, lineHeight: 1.55, color: "rgba(28,18,8,0.7)", letterSpacing: "-0.01em" }}>{item}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}

addPropertyControls(RameshPersonaCard, {
    painPoints: {
        type: ControlType.Array, title: "Pain Points", control: { type: ControlType.String },
        defaultValue: [
            "25–30% breakage rate during firing and transport",
            "Fully dependent on middlemen — margins are paper thin",
            "No route to urban buyers that doesn't run through someone else",
            "Seasonal demand dips cause months of income loss",
        ],
    },
    goals: {
        type: ControlType.Array, title: "Goals", control: { type: ControlType.String },
        defaultValue: [
            "Get paid for the pots that break, not only the ones that survive",
            "Reach beyond the two vendors he has sold through for 20 years",
            "Fair, consistent pricing for his craft",
        ],
    },
    needs: {
        type: ControlType.Array, title: "Needs", control: { type: ControlType.String },
        defaultValue: [
            "Recovery on the 25–30% he loses, with no new work on his side",
            "A route to urban buyers that doesn't turn him into a seller",
            "Pricing he can verify on the spot, in front of him",
        ],
    },
    habits: {
        type: ControlType.Array, title: "Habits", control: { type: ControlType.String },
        defaultValue: [
            "Works the wheel from dawn to noon, fires in the afternoon",
            "Piles broken pots aside — no system to deal with them",
            "Sells through the same two vendors for 20+ years",
        ],
    },
    accentColor: { type: ControlType.Color, title: "Accent",     defaultValue: "rgb(180, 83, 9)" },
    bgColor:     { type: ControlType.Color, title: "Background", defaultValue: "rgb(250, 245, 238)" },
})
