"use client"
import * as React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"

/**
 * PortfolioFooter — simple "Get in touch" contact footer. Heading in
 * Clash Display, body in Open Sans (matching the rest of the site),
 * an email row with a real copy-to-clipboard button, and a row of
 * nav links top-right that underline-slide on hover. Links with no real
 * URL (empty or "#") are hidden so there are never dead links.
 *
 * The copy button is folder-tab shaped (notch out of the top-right) to match
 * the FEATURED PROJECTS toggle. clip-path discards border-radius, so the pill
 * radius is gone; hover uses scale rather than shadow since box-shadow is
 * clipped away too.
 */

const BLUE = "#5AB9EC"
const YELLOW = "#E9A93C"
const PINK = "#D93E63"
const GREEN = "#2FB380"
const VIOLET = "#7C6BFF"

const HEADING_FONT = "'Clash Display', 'Inter', sans-serif"
const BODY_FONT = "'Open Sans', sans-serif"
const MONO = "'DM Mono', ui-monospace, Menlo, monospace"

// notch stepped out of the top-right corner
const FOLDER_CLIP =
    "polygon(0 0, calc(100% - 24px) 0, calc(100% - 16px) 8px, 100% 8px, 100% 100%, 0 100%)"

// a link only counts if it has a real destination
function isRealUrl(u?: string) {
    return !!u && u.trim() !== "" && u.trim() !== "#"
}

function useWindowWidth() {
    const [w, setW] = useState(1280)
    useEffect(() => {
        const handler = () => setW(window.innerWidth)
        handler()
        window.addEventListener("resize", handler)
        return () => window.removeEventListener("resize", handler)
    }, [])
    return w
}

function NavLink({ label, href, color }: { label: string; href: string; color: string }) {
    const [hov, setHov] = useState(false)
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none", position: "relative", display: "inline-block" }}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
        >
            <span style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 500, color: hov ? color : "rgba(245,243,234,0.75)", transition: "color .18s ease" }}>{label}</span>
            <motion.span
                style={{ position: "absolute", left: 0, right: 0, bottom: -3, height: 1.5, background: color, transformOrigin: "left" }}
                initial={false}
                animate={{ scaleX: hov ? 1 : 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            />
        </a>
    )
}

function CopyEmailButton({ email, accent }: { email: string; accent: string }) {
    const [copied, setCopied] = useState(false)
    const handleCopy = () => {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
            navigator.clipboard.writeText(email).catch(() => {})
        }
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
    }
    return (
        <motion.button
            onClick={handleCopy}
            style={{
                border: "none", cursor: "pointer",
                padding: "12px 36px 12px 24px",
                clipPath: FOLDER_CLIP,
                fontFamily: BODY_FONT, fontSize: 14, fontWeight: 600,
                display: "inline-flex", alignItems: "center", gap: 8,
                whiteSpace: "nowrap",
            }}
            animate={{ background: copied ? accent : "#F5F3EA", color: copied ? "#ffffff" : "#111111" }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.2 }}
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={copied ? "copied" : "copy"}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
                >
                    {copied ? "Copied ✓" : "Copy Email"}
                </motion.span>
            </AnimatePresence>
        </motion.button>
    )
}

export default function PortfolioFooter(rawProps: any) {
    const props = { ...(PortfolioFooter as any).defaultProps, ...rawProps }
    const {
        heading = "Get in touch",
        body = "Whether you have a question, a project idea, or just want to say hello, I'd love to hear from you. Reach out and let's start a conversation.",
        email = "hi@digvijay.design",
        copyrightYear = 2026, designerName = "Digvijay",
        xUrl = "#", instagramUrl = "#", linkedinUrl = "#", githubUrl = "#",
        bg = "#0D1117", accent = VIOLET,
        showClock = true, location = "India",
    } = props

    const windowWidth = useWindowWidth()
    const isMobile = windowWidth < 640
    const isCanvas = RenderTarget.current() === RenderTarget.canvas

    const [mounted, setMounted] = useState(false)
    useEffect(() => { setMounted(true) }, [])

    const [time, setTime] = useState("")
    useEffect(() => {
        if (isCanvas || !showClock) return
        const tick = () => setTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }))
        tick(); const id = setInterval(tick, 1000); return () => clearInterval(id)
    }, [isCanvas, showClock])

    // Only render social links that actually point somewhere real.
    const links = [
        { label: "X", href: xUrl, color: BLUE },
        { label: "Instagram", href: instagramUrl, color: YELLOW },
        { label: "LinkedIn", href: linkedinUrl, color: PINK },
        { label: "GitHub", href: githubUrl, color: GREEN },
    ].filter(l => isRealUrl(l.href))

    return (
        <div role="contentinfo" style={{ width: "100%", background: bg, position: "relative", boxSizing: "border-box" }}>
            <style>{`
                
                
            `}</style>

            <div style={{ maxWidth: 1200, margin: "0 auto", padding: isMobile ? "28px 24px 40px" : "32px 40px 56px" }}>
                {/* nav row — hidden entirely if no real links */}
                {links.length > 0 && (
                    <div style={{ display: "flex", justifyContent: "flex-end", gap: isMobile ? 18 : 28, marginBottom: isMobile ? 28 : 40, flexWrap: "wrap" }}>
                        {links.map(l => (
                            <NavLink key={l.label} label={l.label} href={l.href} color={l.color} />
                        ))}
                    </div>
                )}

                {/* heading — simple fade-in on mount, always ends up visible */}
                <motion.div
                    initial={isCanvas ? false : { opacity: 0, y: 16 }}
                    animate={mounted || isCanvas ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    style={{ fontFamily: HEADING_FONT, fontWeight: 600, fontSize: "clamp(36px, 6vw, 64px)", letterSpacing: "-0.02em", color: "#F5F3EA", marginBottom: 16 }}
                >
                    {heading}
                </motion.div>

                <p style={{ fontFamily: BODY_FONT, fontSize: 17, lineHeight: 1.6, color: "rgba(245,243,234,0.55)", maxWidth: 460, marginBottom: isMobile ? 28 : 36 }}>
                    {body}
                </p>

                {/* email + copy */}
                <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: isMobile ? 32 : 48 }}>
                    <span style={{ fontFamily: BODY_FONT, fontSize: 17, color: "#F5F3EA" }}>{email}</span>
                    <CopyEmailButton email={email} accent={accent} />
                </div>

                {/* bottom bar */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, paddingTop: 20, borderTop: "1px solid rgba(245,243,234,0.1)" }}>
                    <span style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.05em", color: "rgba(245,243,234,0.32)" }}>© {copyrightYear} {designerName}</span>
                    {showClock && time && !isMobile && (
                        <span style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.05em", color: "rgba(245,243,234,0.32)", fontVariantNumeric: "tabular-nums" }}>{location} · {time}</span>
                    )}
                </div>
            </div>
        </div>
    )
}

PortfolioFooter.defaultProps = {
    heading: "Get in touch",
    body: "Whether you have a question, a project idea, or just want to say hello, I'd love to hear from you. Reach out and let's start a conversation.",
    email: "hi@digvijay.design",
    copyrightYear: 2026,
    designerName: "Digvijay",
    xUrl: "#", instagramUrl: "#", linkedinUrl: "#", githubUrl: "#",
    bg: "#0D1117", accent: VIOLET,
    showClock: true, location: "India",
}

addPropertyControls(PortfolioFooter, {
    heading: { type: ControlType.String, title: "Heading" },
    body: { type: ControlType.String, title: "Body", displayTextArea: true },
    email: { type: ControlType.String, title: "Email" },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: VIOLET },
    bg: { type: ControlType.Color, title: "Background", defaultValue: "#0D1117" },
    designerName: { type: ControlType.String, title: "Name", defaultValue: "Digvijay" },
    copyrightYear: { type: ControlType.Number, title: "© Year", defaultValue: 2026, min: 2020, max: 2035, step: 1, displayStepper: true },
    location: { type: ControlType.String, title: "Location", defaultValue: "India" },
    showClock: { type: ControlType.Boolean, title: "Live Clock", defaultValue: true },
    xUrl: { type: ControlType.String, title: "X URL (blank to hide)", defaultValue: "#" },
    instagramUrl: { type: ControlType.String, title: "Instagram URL (blank to hide)", defaultValue: "#" },
    linkedinUrl: { type: ControlType.String, title: "LinkedIn URL", defaultValue: "#" },
    githubUrl: { type: ControlType.String, title: "GitHub URL", defaultValue: "#" },
})
