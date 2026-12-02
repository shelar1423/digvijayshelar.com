"use client"
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"
import { motion, useInView, type Transition } from "motion/react"

/**
 * @framerIntrinsicWidth 560
 * @framerIntrinsicHeight 400
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function BhagyammaPersonaCard(props: {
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
            "Pots break during transport — losses with no recovery",
            "Seasonal demand dips leave her with unsold stock",
            "Heavy competition from plastic alternatives",
            "Customers bargain aggressively, shrinking margins",
        ],
        goals = [
            "Stand out with unique, quality earthen pottery",
            "Find ways to upcycle or resell broken pots",
            "Maximise earnings during peak festive seasons",
        ],
        needs = [
            "A system to recover losses from breakage",
            "Storage and stocking structure between seasons",
            "Tools to plan supply around peak demand periods",
        ],
        habits = [
            "Wakes before dawn to prep and stack pots",
            "Tracks daily sales mentally — no written records",
            "Relies on repeat customers and word-of-mouth",
        ],
        accentColor = "rgb(168, 50, 80)",
        bgColor = "rgb(252, 243, 245)",
        style,
    } = props

    const isCanvas =
        RenderTarget.current() === RenderTarget.canvas ||
        RenderTarget.current() === RenderTarget.export

    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { amount: 0.1, once: true })
    const show = isCanvas || inView

    const initial = isCanvas ? false : { opacity: 0, y: 16 }
    const initX = isCanvas ? false : { opacity: 0, x: -10 }

    const spr = (delay: number): Transition => ({
        type: "spring", stiffness: 380, damping: 32, delay,
    })

    const BasketIcon = ({ size = 28 }: { size?: number }) => (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
            <path d="M8 14 C8 14 6 12 5 10 L7 9 C8 11 9 12 9 12" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M24 14 C24 14 26 12 27 10 L25 9 C24 11 23 12 23 12" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M8 14 L9 25 C9 26 10 27 11 27 L21 27 C22 27 23 26 23 25 L24 14 Z" stroke={accentColor} strokeWidth="1.5" />
            <line x1="8" y1="18" x2="24" y2="18" stroke={accentColor} strokeWidth="1.2" opacity={0.5} />
            <ellipse cx="16" cy="14" rx="8" ry="2" stroke={accentColor} strokeWidth="1.5" />
            <path d="M12 14 Q14 8 16 6 Q18 8 20 14" stroke={accentColor} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
    )

    const CoinIcon = ({ size = 28 }: { size?: number }) => (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="9" stroke={accentColor} strokeWidth="1.6" />
            <circle cx="16" cy="16" r="5.5" stroke={accentColor} strokeWidth="1.1" opacity={0.5} />
            <path d="M14 13.5 C14 13.5 14 12 16 12 C18 12 18 13.5 16 14.5 C14 15.5 14 17 16 17 C18 17 18 18.5 18 18.5" stroke={accentColor} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
    )

    const SunIcon = ({ size = 28 }: { size?: number }) => (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="5.5" stroke={accentColor} strokeWidth="1.6" />
            <line x1="16" y1="4" x2="16" y2="7" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="16" y1="25" x2="16" y2="28" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="4" y1="16" x2="7" y2="16" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="25" y1="16" x2="28" y2="16" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="7.8" y1="7.8" x2="9.9" y2="9.9" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="22.1" y1="22.1" x2="24.2" y2="24.2" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="24.2" y1="7.8" x2="22.1" y2="9.9" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="9.9" y1="22.1" x2="7.8" y2="24.2" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    )

    const PotStackIcon = ({ size = 28 }: { size?: number }) => (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
            <ellipse cx="16" cy="10" rx="6" ry="2" stroke={accentColor} strokeWidth="1.4" />
            <path d="M10 10 C9 13 9 16 10 18 C11 20 13 21 16 21 C19 21 21 20 22 18 C23 16 23 13 22 10" stroke={accentColor} strokeWidth="1.4" />
            <ellipse cx="16" cy="21" rx="6" ry="1.5" stroke={accentColor} strokeWidth="1.2" opacity={0.4} />
            <ellipse cx="16" cy="24" rx="7.5" ry="2" stroke={accentColor} strokeWidth="1.3" opacity={0.25} />
        </svg>
    )

    const sections = [
        { id: "pain",   label: "PAIN POINTS", icon: <BasketIcon size={22} />, items: painPoints, dot: "rgb(239,68,68)" },
        { id: "goals",  label: "GOALS",        icon: <SunIcon size={22} />,    items: goals,      dot: "rgb(34,197,94)" },
        { id: "needs",  label: "NEEDS",        icon: <CoinIcon size={22} />,   items: needs,      dot: "rgb(59,130,246)" },
        { id: "habits", label: "HABITS",       icon: <PotStackIcon size={22} />, items: habits,   dot: "rgb(168,85,247)" },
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
                <ellipse cx="16" cy="10" rx="8" ry="3" stroke={accentColor} strokeWidth="1.2" />
                <path d="M8 10 C6 15 5 19 6 23 C7 27 11 29 16 29 C21 29 25 27 26 23 C27 19 26 15 24 10" stroke={accentColor} strokeWidth="1.2" fill={accentColor} fillOpacity={0.5} />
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
                                        <span style={{ fontSize: 12.5, lineHeight: 1.55, color: "rgba(30,10,18,0.7)", letterSpacing: "-0.01em" }}>{item}</span>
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

addPropertyControls(BhagyammaPersonaCard, {
    painPoints: {
        type: ControlType.Array, title: "Pain Points", control: { type: ControlType.String },
        defaultValue: [
            "Pots break during transport — losses with no recovery",
            "Seasonal demand dips leave her with unsold stock",
            "Heavy competition from plastic alternatives",
            "Customers bargain aggressively, shrinking margins",
        ],
    },
    goals: {
        type: ControlType.Array, title: "Goals", control: { type: ControlType.String },
        defaultValue: [
            "Stand out with unique, quality earthen pottery",
            "Find ways to upcycle or resell broken pots",
            "Maximise earnings during peak festive seasons",
        ],
    },
    needs: {
        type: ControlType.Array, title: "Needs", control: { type: ControlType.String },
        defaultValue: [
            "A system to recover losses from breakage",
            "Storage and stocking structure between seasons",
            "Tools to plan supply around peak demand periods",
        ],
    },
    habits: {
        type: ControlType.Array, title: "Habits", control: { type: ControlType.String },
        defaultValue: [
            "Wakes before dawn to prep and stack pots",
            "Tracks daily sales mentally — no written records",
            "Relies on repeat customers and word-of-mouth",
        ],
    },
    accentColor: { type: ControlType.Color, title: "Accent",     defaultValue: "rgb(168, 50, 80)" },
    bgColor:     { type: ControlType.Color, title: "Background", defaultValue: "rgb(252, 243, 245)" },
})
