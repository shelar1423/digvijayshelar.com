"use client"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

const MONO = "'DM Mono', ui-monospace, Menlo, monospace"

const FONT_CSS = ``

function ArcLogo() {
    return (
        <svg width="34" height="24" viewBox="0 0 34 24" fill="none">
            <path d="M4 22a13 13 0 0 1 26 0" stroke="#111" strokeWidth="3" />
            <path d="M10 22a7 7 0 0 1 14 0" stroke="#111" strokeWidth="3" />
            <path d="M15 22a2 2 0 0 1 4 0" stroke="#111" strokeWidth="3" />
        </svg>
    )
}

const ICONS: Record<string, React.ReactNode> = {
    home: (
        <svg width="14" height="14" viewBox="0 0 14 14">
            <path d="M1 7 7 1l6 6v6H9V9H5v4H1V7Z" fill="#111" />
        </svg>
    ),
    about: (
        <svg width="14" height="14" viewBox="0 0 14 14">
            <path
                d="M7 0c.6 2.6 1.6 4.2 3 5 1.2.7 2.5 1.2 4 1.5v1c-2.6.6-4.2 1.6-5 3-.7 1.2-1.2 2.5-1.5 4h-1c-.6-2.6-1.6-4.2-3-5-1.2-.7-2.5-1.2-4-1.5v-1c2.6-.6 4.2-1.6 5-3C5.2 2.8 5.7 1.5 6 0h1Z"
                fill="#111"
            />
        </svg>
    ),
    case: (
        <svg width="15" height="13" viewBox="0 0 15 13">
            <path
                d="M1 2c1.8 1 3 1 4.8 0v3.4C4 6.4 4 8.6 5.8 9.6V13C4 12 2.8 12 1 13V2Zm13 0c-1.8 1-3 1-4.8 0v3.4c1.8 1 1.8 3.2 0 4.2V13c1.8-1 3-1 4.8 0V2Z"
                fill="#111"
            />
        </svg>
    ),
    playground: (
        <svg width="14" height="14" viewBox="0 0 14 14">
            <rect x="1" y="8" width="3.4" height="5" fill="#111" />
            <rect x="5.3" y="5" width="3.4" height="8" fill="#111" />
            <rect x="9.6" y="1" width="3.4" height="12" fill="#111" />
        </svg>
    ),
}

export default function NudgeNav(rawProps: any) {
    const props = { ...(NudgeNav as any).defaultProps, ...rawProps }
    const { items, activeIndex, accent, contactText, contactLink, chips, navHeight } = props
    return (
        // Zero-height spacer reserves the bar's real estate in document
        // flow so content below never shifts. The bar itself is always
        // position:fixed to the viewport — this does NOT depend on any
        // ancestor being a "scrolling container" the way position:sticky
        // does, so it stays pinned even inside Framer's stack/auto-layout.
        <div style={{ width: "100%", height: navHeight }}>
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: navHeight,
                    zIndex: 9999,
                    background: "#ffffff",
                    borderBottom: "1px solid rgba(17,17,17,0.9)",
                    display: "flex",
                    alignItems: "stretch",
                    fontFamily: MONO,
                }}
            >
                <style>{FONT_CSS}</style>
                <style>{`
                    .nn-item{display:flex;align-items:center;gap:9px;padding:0 22px;text-decoration:none;color:#111;font-size:13px;letter-spacing:.08em;border-right:1px solid transparent;border-left:1px solid transparent;transition:background .2s ease}
                    .nn-item:hover{background:rgba(17,17,17,0.05)}
                    .nn-item.active{background:${accent};border-color:#111}
                    .nn-contact{display:flex;align-items:center;gap:9px;border:1px solid #111;border-radius:5px;padding:0 16px;height:33px;align-self:center;text-decoration:none;color:#111;font-size:13px;letter-spacing:.08em;background:#fff;transition:background .2s ease, transform .2s ease}
                    .nn-contact:hover{background:${accent};transform:translateY(-1px)}
                    .nn-chip{width:32px;height:32px;border-radius:50%;background:#ececec;display:flex;align-items:center;justify-content:center;font-size:12px;color:#111;text-decoration:none;transition:background .2s}
                    .nn-chip:hover{background:${accent}}
                `}</style>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "0 16px",
                    }}
                >
                    <ArcLogo />
                </div>
                {items.map((it: any, i: number) => (
                    <a
                        key={i}
                        className={"nn-item" + (i === activeIndex ? " active" : "")}
                        href={it.link || "#"}
                    >
                        {ICONS[it.icon] || ICONS.home}
                        {it.label}
                    </a>
                ))}
                <div style={{ flex: 1 }} />
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        paddingRight: 16,
                    }}
                >
                    {(chips || "")
                        .split(",")
                        .map((c: string) => c.trim())
                        .filter(Boolean)
                        .map((c: string, i: number) => (
                            <a key={i} className="nn-chip" href="#">
                                {c}
                            </a>
                        ))}
                    <a className="nn-contact" href={contactLink || "#"}>
                        <svg width="15" height="13" viewBox="0 0 15 13">
                            <path
                                d="M7.5 13 1.3 6.8a3.8 3.8 0 0 1 5.4-5.4l.8.8.8-.8a3.8 3.8 0 0 1 5.4 5.4L7.5 13Z"
                                fill="#111"
                            />
                        </svg>
                        {contactText}
                    </a>
                </div>
            </div>
        </div>
    )
}

NudgeNav.defaultProps = {
    navHeight: 49,
    activeIndex: 0,
    accent: "#5AB9EC",
    contactText: "CONTACT",
    contactLink: "#",
    chips: "EM, PH",
    items: [
        { label: "HOME", icon: "home", link: "/" },
        { label: "ABOUT", icon: "about", link: "/origin" },
        { label: "CASE STUDY", icon: "case", link: "/svaroots" },
        { label: "PLAYGROUND", icon: "playground", link: "/playground" },
    ],
}

addPropertyControls(NudgeNav, {
    navHeight: { type: ControlType.Number, title: "Height", defaultValue: 49, min: 40, max: 90 },
    items: {
        type: ControlType.Array,
        title: "Items",
        control: {
            type: ControlType.Object,
            controls: {
                label: { type: ControlType.String },
                icon: {
                    type: ControlType.Enum,
                    options: ["home", "about", "case", "playground"],
                },
                link: { type: ControlType.Link },
            },
        },
    },
    activeIndex: {
        type: ControlType.Number,
        title: "Active",
        defaultValue: 0,
        min: 0,
        max: 6,
        displayStepper: true,
    },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "#5AB9EC" },
    chips: { type: ControlType.String, title: "Chips", defaultValue: "EM, PH" },
    contactText: {
        type: ControlType.String,
        title: "Contact",
        defaultValue: "CONTACT",
    },
    contactLink: { type: ControlType.Link, title: "Contact Link" },
} as any)
