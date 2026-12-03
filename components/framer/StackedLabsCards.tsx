"use client"
// User instructions: remove the hover cursor for the StackedLabsCards component, make the
// cards flat (they currently have drop shadows), and give an option to change the card color.
//
// Three changes, Sept 2026:
//
// 1. The hover cursor. Hovering a thumbnail with a demo used to hide the native cursor
//    (cursor: "none") and draw a custom arrow with a "YOU" label that chased the pointer on
//    a requestAnimationFrame lerp. That is gone, along with its state, its rAF loop and its
//    cleanup. The thumbnail now shows a plain pointer when there is a demo behind it and the
//    default arrow when there is not, which is what the horizontal card always did.
//    The per-card Cursor Color control is kept so existing Array overrides on pages do not
//    break, it is simply no longer rendered, the same treatment fileName got in CaseNextTwo.
//
// 2. The drop shadows. Both card wrappers carried filter: drop-shadow(...) from the theme.
//    The theme's cardShadow entry is removed outright rather than set to "none", and the
//    play button on the thumbnail lost its own 0 4px 20px shadow, so the cards are flat.
//    The demo modal's embed shadow is left alone, that is a lifted overlay above the page,
//    not one of the cards.
//
// 3. Card color. Each Labs item already had its own Card BG, six of them to edit one at a
//    time, so the section now has a Card Color group at the top level. Leave the mode on
//    "Per card" and nothing changes, every card keeps the colour set on it. Switch to
//    "All cards" and one colour and one text colour drive the whole set, without erasing
//    the per-card values, so flipping back restores them. The 1.5px card outline was
//    hardcoded black and is now a control too, since it reads as part of the card colour.
//    Chip colours stay per card in both modes, they are content, not card surface.
//
// The 3D tilt on the thumbnail is untouched, it was never part of any request.

import * as React from "react"
import { useRef, useState, useEffect } from "react"
import {
    motion,
    useInView,
    useMotionValue,
    useSpring,
    useTransform,
    AnimatePresence,
} from "motion/react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"

/* ─── Type system — matches the home page ───────────────────────────────────── */

const HEADING_FONT = "'Clash Display', 'Inter', sans-serif"
const BODY_FONT = "'Open Sans', sans-serif"
const MONO = "'DM Mono', ui-monospace, Menlo, monospace"
const FONT_CSS = ``

const TAB_H = 44
const SL = 52

/* --- Audit fix, Sept 2026 -----------------------------------------------------
 * Every card used to render a "Demo" button and a "Live" button whether or not
 * it had a demoUrl or a liveUrl behind it, and the status badge printed "LIVE"
 * purely from the status field. On /playground that produced a card badged LIVE
 * with a dead grey Live button and a Demo button that opened a modal reading
 * "No demo URL set."
 *
 * Now: a control only renders when it has somewhere to go, the thumbnail is
 * only clickable when there is a demo, and a card can only claim "Live" when a
 * live URL actually exists — otherwise it falls back to "Building". Fill in the
 * Live URL in the panel and the badge returns to Live on its own.
 * ---------------------------------------------------------------------------- */

type Theme = {
    text: string; textDim: string; textMuted: string; textSubtle: string
    textDisabled: string; textButton: string; textButtonHover: string
    cardBg: string; thumbBg: string; thumbGradStart: string; thumbGradEnd: string
    border: string; borderLight: string; borderSubtle: string
    buttonBorder: string; buttonBorderHover: string
    tagBg: string; tagBorder: string
    overlay: string; overlayHeavy: string
    playBtnBg: string; playBtnIcon: string; badgeBg: string
    dotPattern: string
    orbGreen: string; orbPurple: string; orbYellow: string; orbMobileGreen: string
    modalBg: string; modalCloseBg: string; modalCloseBorder: string; modalCloseText: string
    loaderRing: string; loaderText: string
    embedFallbackBg: string; embedFallbackText: string
    kbdBg: string; kbdBorder: string; kbdText: string
    closeHintText: string; embedShadow: string; embedBorder: string
}

const THEMES: { dark: Theme; light: Theme } = {
    dark: {
        text: "rgb(236,232,224)", textDim: "rgba(236,232,224,0.38)",
        textMuted: "rgba(236,232,224,0.4)", textSubtle: "rgba(236,232,224,0.3)",
        textDisabled: "rgba(236,232,224,0.18)", textButton: "rgba(236,232,224,0.55)",
        textButtonHover: "rgb(236,232,224)",
        cardBg: "rgb(13,12,11)", thumbBg: "rgb(22,20,18)",
        thumbGradStart: "rgb(24,22,20)", thumbGradEnd: "rgb(18,16,14)",
        border: "rgba(255,255,255,0.08)", borderLight: "rgba(255,255,255,0.12)",
        borderSubtle: "rgba(255,255,255,0.05)",
        buttonBorder: "rgba(255,255,255,0.1)", buttonBorderHover: "rgba(255,255,255,0.25)",
        tagBg: "rgba(255,255,255,0.04)", tagBorder: "rgba(255,255,255,0.08)",
        overlay: "rgba(6,6,5,0.4)", overlayHeavy: "rgba(6,6,5,0.96)",
        playBtnBg: "rgba(13,12,11,0.85)", playBtnIcon: "rgb(236,232,224)",
        badgeBg: "rgba(13,12,11,0.82)", dotPattern: "rgba(255,255,255,0.026)",
        orbGreen: "rgba(74,222,128,0.05)", orbPurple: "rgba(167,139,250,0.04)",
        orbYellow: "rgba(251,191,36,0.03)", orbMobileGreen: "rgba(74,222,128,0.04)",
        modalBg: "rgba(6,6,5,0.96)", modalCloseBg: "rgba(255,255,255,0.06)",
        modalCloseBorder: "rgba(255,255,255,0.12)", modalCloseText: "rgba(236,232,224,0.7)",
        loaderRing: "rgba(255,255,255,0.08)", loaderText: "rgba(236,232,224,0.35)",
        embedFallbackBg: "rgb(18,18,18)", embedFallbackText: "rgba(236,232,224,0.25)",
        kbdBg: "rgba(255,255,255,0.07)", kbdBorder: "rgba(255,255,255,0.12)",
        kbdText: "rgba(236,232,224,0.5)", closeHintText: "rgba(236,232,224,0.25)",
        embedShadow: "0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.07)",
        embedBorder: "rgba(255,255,255,0.07)",
    },
    light: {
        text: "rgb(17,17,17)", textDim: "rgba(17,17,17,0.6)",
        textMuted: "rgba(17,17,17,0.5)", textSubtle: "rgba(17,17,17,0.45)",
        textDisabled: "rgba(17,17,17,0.2)", textButton: "rgba(17,17,17,0.7)",
        textButtonHover: "rgb(17,17,17)",
        cardBg: "rgb(255,255,255)", thumbBg: "rgb(245,245,245)",
        thumbGradStart: "rgb(248,248,248)", thumbGradEnd: "rgb(240,240,240)",
        border: "rgba(17,17,17,0.1)", borderLight: "rgba(17,17,17,0.12)",
        borderSubtle: "rgba(17,17,17,0.05)",
        buttonBorder: "rgba(17,17,17,0.18)", buttonBorderHover: "rgba(17,17,17,0.45)",
        tagBg: "rgba(17,17,17,0.04)", tagBorder: "rgba(17,17,17,0.08)",
        overlay: "rgba(0,0,0,0.25)", overlayHeavy: "rgba(0,0,0,0.85)",
        playBtnBg: "rgba(255,255,255,0.9)", playBtnIcon: "rgb(17,17,17)",
        badgeBg: "rgba(255,255,255,0.9)", dotPattern: "rgba(17,17,17,0.035)",
        orbGreen: "rgba(74,222,128,0.08)", orbPurple: "rgba(167,139,250,0.06)",
        orbYellow: "rgba(251,191,36,0.05)", orbMobileGreen: "rgba(74,222,128,0.06)",
        modalBg: "rgba(0,0,0,0.85)", modalCloseBg: "rgba(255,255,255,0.1)",
        modalCloseBorder: "rgba(255,255,255,0.2)", modalCloseText: "rgba(255,255,255,0.8)",
        loaderRing: "rgba(255,255,255,0.15)", loaderText: "rgba(255,255,255,0.4)",
        embedFallbackBg: "rgb(18,18,18)", embedFallbackText: "rgba(255,255,255,0.3)",
        kbdBg: "rgba(255,255,255,0.1)", kbdBorder: "rgba(255,255,255,0.2)",
        kbdText: "rgba(255,255,255,0.6)", closeHintText: "rgba(255,255,255,0.3)",
        embedShadow: "0 24px 80px rgba(0,0,0,0.3), 0 0 0 1px rgba(17,17,17,0.08)",
        embedBorder: "rgba(17,17,17,0.08)",
    },
}

const STATUS_MAP: Record<string, { label: string; color: string; dim: string }> = {
    live:       { label: "Live",       color: "rgb(74,222,128)",  dim: "rgba(74,222,128,0.12)" },
    wip:        { label: "Building",   color: "rgb(251,191,36)",  dim: "rgba(251,191,36,0.12)" },
    experiment: { label: "Experiment", color: "rgb(167,139,250)", dim: "rgba(167,139,250,0.12)" },
}

function getYouTubeId(url: string) {
    const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/))([^?&\\s/]+)/)
    return m ? m[1] : ""
}
function buildEmbedUrl(url: string) {
    if (!url) return ""
    const ytId = getYouTubeId(url)
    if (ytId) return `https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1`
    const vm = url.match(/vimeo\.com\/(\d+)/)
    if (vm) return `https://player.vimeo.com/video/${vm[1]}?autoplay=1&muted=1`
    return url
}
function resolveHref(link: any): string {
    if (!link) return ""
    if (typeof link === "string") return link
    return link.url || link.href || ""
}
/** A card may only advertise "Live" when there is actually a live URL behind it. */
function effectiveStatus(lab: any, liveHref: string) {
    if (lab?.status === "live" && !liveHref) return "wip"
    return lab?.status
}

function useContainerWidth(ref: React.RefObject<HTMLElement | null>) {
    const [width, setWidth] = useState(1200)
    useEffect(() => {
        if (!ref.current) return
        const ro = new ResizeObserver(entries => {
            for (const entry of entries) setWidth(entry.contentRect.width)
        })
        ro.observe(ref.current)
        setWidth(ref.current.getBoundingClientRect().width)
        return () => ro.disconnect()
    }, [ref])
    return width
}

function StepIcon({ color, s = 1 }: { color: string; s?: number }) {
    return (
        <svg width={13 * s} height={10 * s} viewBox="0 0 15 12" style={{ flexShrink: 0 }}>
            <rect x="0" y="8" width="4" height="4" fill={color} />
            <rect x="5" y="4" width="4" height="8" fill={color} />
            <rect x="10" y="0" width="4" height="12" fill={color} />
        </svg>
    )
}

function TagChip({ text, bg, color }: { text: string; bg: string; color: string }) {
    const clip = "polygon(0 0, calc(100% - 18px) 0, calc(100% - 12px) 6px, 100% 6px, 100% 100%, 0 100%)"
    return (
        <div style={{
            background: bg, clipPath: clip,
            padding: "5px 12px 5px 10px",
            fontFamily: MONO, fontSize: 11, letterSpacing: "0.06em",
            color, textTransform: "uppercase", whiteSpace: "nowrap",
        }}>
            {text}
        </div>
    )
}

function Orb({ x, y, size, color, dur }: { x: string; y: string | number; size: number; color: string; dur: number }) {
    return (
        <motion.div
            style={{ position: "absolute", left: x, top: y, width: size, height: size, borderRadius: "50%", background: color, pointerEvents: "none", filter: "blur(70px)" }}
            animate={{ scale: [1, 1.2, 0.9, 1], opacity: [0.7, 1, 0.6, 0.7] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
        />
    )
}

function DemoOverlay({ demoUrl, onClose, isMobile, isTablet, t }: { demoUrl: string; onClose: () => void; isMobile: boolean; isTablet: boolean; t: Theme }) {
    const [ready, setReady] = useState(false)
    const embedUrl = buildEmbedUrl(demoUrl)
    useEffect(() => { const ti = setTimeout(() => setReady(true), 800); return () => clearTimeout(ti) }, [])
    useEffect(() => {
        const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
        window.addEventListener("keydown", h)
        return () => window.removeEventListener("keydown", h)
    }, [onClose])
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} style={{ position: "fixed", inset: 0, zIndex: 100, background: t.modalBg, backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.12 }} onClick={onClose} style={{ position: "absolute", top: isMobile ? 12 : 24, right: isMobile ? 12 : 24, width: isMobile ? 36 : 40, height: isMobile ? 36 : 40, borderRadius: "50%", background: t.modalCloseBg, border: `1px solid ${t.modalCloseBorder}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: t.modalCloseText, fontSize: isMobile ? 14 : 16, outline: "none", fontFamily: MONO, zIndex: 10 }} whileHover={{ background: "rgba(255,255,255,0.15)" }}>✕</motion.button>
            <AnimatePresence mode="wait">
                {!ready ? (
                    <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18 }} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }} style={{ width: 36, height: 36, borderRadius: "50%", border: `2.5px solid ${t.loaderRing}`, borderTopColor: "rgb(74,222,128)" }} />
                        <span style={{ color: t.loaderText, fontSize: 12, fontFamily: MONO, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>Loading demo…</span>
                    </motion.div>
                ) : (
                    <motion.div key="video" initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }} style={{ width: "100%", maxWidth: isMobile ? "100%" : isTablet ? 680 : 860, padding: isMobile ? "0 12px" : isTablet ? "0 24px" : "0 40px" }}>
                        <div style={{ position: "relative", width: "100%", paddingBottom: "56.25%", borderRadius: isMobile ? 8 : isTablet ? 10 : 14, overflow: "hidden", boxShadow: t.embedShadow }}>
                            {embedUrl ? (
                                <iframe loading="lazy" src={embedUrl} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                            ) : (
                                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: t.embedFallbackBg, color: t.embedFallbackText, fontFamily: BODY_FONT, fontSize: isMobile ? 12 : 14 }}>No demo URL set.</div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

type Lab = {
    title: string; description: string; tags: string; emoji: string
    status: "live" | "wip" | "experiment"; thumbnail: any; demoUrl: string; liveUrl: any
    background: string; textColor: string; chipBg: string; chipText: string
    fileName?: string; cursorColor?: string
}

function FolderCardVertical({ lab, index, isCanvas, isMobile, isTablet, onDemo, t, tabWidth, borderColor }: { lab: Lab; index: number; isCanvas: boolean; isMobile: boolean; isTablet: boolean; onDemo: (url: string) => void; t: Theme; tabWidth: number; borderColor: string }) {
    const ref = useRef<HTMLDivElement>(null)
    const imgWrapRef = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" })
    const [thumbHov, setThumbHov] = useState(false)
    const bg = lab.background || "#5AB9EC"
    const tc = lab.textColor || "#111111"
    const liveHref = resolveHref(lab.liveUrl)
    const hasDemo = !!(lab.demoUrl && String(lab.demoUrl).trim())
    const s = STATUS_MAP[effectiveStatus(lab, liveHref)] || STATUS_MAP.experiment
    const ytId = hasDemo ? getYouTubeId(lab.demoUrl) : ""
    const thumbSrc = lab.thumbnail?.src || (ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : "")

    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 260, damping: 28 })
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 260, damping: 28 })
    const tiltEnabled = !isCanvas && !isMobile && !isTablet

    // Only the tilt reads the pointer now, the "YOU" cursor that used to track it is gone.
    const onImgMove = (e: React.MouseEvent) => {
        if (!tiltEnabled) return
        const r = imgWrapRef.current?.getBoundingClientRect()
        if (!r) return
        mouseX.set((e.clientX - r.left) / r.width - 0.5)
        mouseY.set((e.clientY - r.top) / r.height - 0.5)
    }

    const onImgEnter = () => {
        if (!isMobile) setThumbHov(true)
    }

    const onImgLeave = () => {
        if (!isMobile) setThumbHov(false)
        if (tiltEnabled) {
            mouseX.set(0)
            mouseY.set(0)
        }
    }

    const tw = isTablet ? tabWidth * 0.85 : tabWidth
    const sl = isTablet ? SL * 0.85 : SL
    const clip = `polygon(0 0, ${tw}px 0, ${tw + sl}px ${TAB_H}px, 100% ${TAB_H}px, 100% 100%, 0 100%)`
    const btnFont = isTablet ? 11 : 12
    const btnPad = isTablet ? "8px 10px" : "9px 14px"

    return (
        <motion.div
            ref={ref}
            initial={isCanvas ? false : { opacity: 0, y: 28 }}
            animate={inView || isCanvas ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.52, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: "100%" }}
        >
            <div
                style={{
                    background: borderColor,
                    clipPath: clip,
                    padding: "1.5px",
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                }}
            >
                <div
                    style={{
                        background: bg,
                        clipPath: clip,
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        width: "100%",
                        flex: 1,
                    }}
                >
                    <div style={{ height: TAB_H, display: "flex", alignItems: "center", gap: 8, paddingLeft: 20, paddingRight: 12, flexShrink: 0 }}>
                        <StepIcon color={tc} />
                        <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", color: tc, whiteSpace: "nowrap", textTransform: "uppercase" }}>PROJECT {String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <div
                        ref={imgWrapRef}
                        style={{
                            position: "relative",
                            width: "100%",
                            paddingBottom: "56%",
                            cursor: hasDemo ? "pointer" : "default",
                            overflow: "hidden",
                            background: t.thumbBg,
                            flexShrink: 0,
                            perspective: 800,
                        }}
                        onMouseEnter={onImgEnter}
                        onMouseLeave={onImgLeave}
                        onMouseMove={onImgMove}
                        onClick={() => { if (!isCanvas && hasDemo) onDemo(lab.demoUrl) }}
                    >
                        <motion.div
                            style={{
                                position: "absolute",
                                inset: 0,
                                rotateX: tiltEnabled ? rotateX : 0,
                                rotateY: tiltEnabled ? rotateY : 0,
                                transformStyle: "preserve-3d",
                            }}
                            animate={{ scale: thumbHov && !isCanvas && !isMobile ? 1.06 : 1 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            {thumbSrc ? (
                                <img loading="lazy" decoding="async" src={thumbSrc} alt={lab.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                            ) : (
                                <div style={{ width: "100%", height: "100%", background: `linear-gradient(145deg, ${t.thumbGradStart} 0%, ${t.thumbGradEnd} 100%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <span style={{ fontSize: 38, filter: "grayscale(0.2)" }}>{lab.emoji}</span>
                                </div>
                            )}
                        </motion.div>
                        <motion.div animate={{ opacity: thumbHov && !isCanvas && !isMobile ? 1 : 0 }} transition={{ duration: 0.18 }} style={{ position: "absolute", inset: 0, background: t.overlay }} />
                        {hasDemo && (
                            <motion.div animate={{ opacity: thumbHov && !isCanvas && !isMobile ? 1 : 0.5, scale: thumbHov && !isCanvas && !isMobile ? 1.1 : 1 }} transition={{ duration: 0.2 }} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
                                <div style={{ width: 48, height: 48, borderRadius: "50%", background: t.playBtnBg, backdropFilter: "blur(6px)", border: `1px solid ${t.borderLight}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill={t.playBtnIcon}><path d="M8 5v14l11-7z" /></svg>
                                </div>
                            </motion.div>
                        )}
                        <div style={{ position: "absolute", top: 12, left: 12, display: "flex", alignItems: "center", gap: 5, background: t.badgeBg, backdropFilter: "blur(8px)", borderRadius: 999, padding: "4px 10px", border: `1px solid ${s.color}30`, zIndex: 2 }}>
                            <motion.div animate={{ scale: [1, 1.5, 1], opacity: [1, 0.3, 1] }} transition={{ duration: 2.2, repeat: Infinity }} style={{ width: 5, height: 5, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                            <span style={{ color: s.color, fontSize: 10, fontWeight: 500, fontFamily: MONO, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.label}</span>
                        </div>
                    </div>
                    <div style={{ padding: isTablet ? "14px 16px 16px" : "16px 20px 20px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                        <h3 style={{ margin: 0, color: tc, fontSize: isTablet ? 20 : 24, fontWeight: 600, fontFamily: HEADING_FONT, lineHeight: 1.1, letterSpacing: "-0.02em" }}>{lab.title || "Project Title"}</h3>
                        {lab.description && <p style={{ margin: 0, color: tc, fontSize: isTablet ? 13 : 14, fontFamily: BODY_FONT, lineHeight: 1.45, opacity: 0.75, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{lab.description}</p>}
                        {lab.tags && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 2 }}>{lab.tags.split(",").map((tag: string) => tag.trim()).filter(Boolean).map((tag: string, i: number) => <TagChip key={i} text={tag} bg={lab.chipBg || "#111"} color={lab.chipText || "#fff"} />)}</div>}
                        {(hasDemo || liveHref) && (
                            <div style={{ display: "flex", gap: 8, marginTop: "auto", paddingTop: 6 }}>
                                {hasDemo && (
                                    <motion.button onClick={e => { e.stopPropagation(); if (!isCanvas) onDemo(lab.demoUrl) }} whileHover={!isCanvas && !isMobile ? { borderColor: `${s.color}55`, color: s.color } : undefined} whileTap={!isCanvas ? { scale: 0.97 } : undefined} transition={{ duration: 0.18 }} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: btnPad, borderRadius: 8, background: "transparent", border: `1px solid ${tc}33`, color: tc, fontSize: btnFont, fontWeight: 500, fontFamily: MONO, cursor: "pointer", outline: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>Demo
                                    </motion.button>
                                )}
                                {liveHref && (
                                    <motion.a href={liveHref} target="_blank" rel="noopener noreferrer" whileHover={!isCanvas && !isMobile ? { borderColor: `${tc}66`, color: tc } : undefined} whileTap={!isCanvas ? { scale: 0.97 } : undefined} transition={{ duration: 0.18 }} onClick={e => e.stopPropagation()} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: btnPad, borderRadius: 8, background: "transparent", border: `1px solid ${tc}33`, color: tc, fontSize: btnFont, fontWeight: 500, fontFamily: MONO, textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>Live
                                    </motion.a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

function FolderCardHorizontal({ lab, index, isCanvas, onDemo, t, borderColor }: { lab: Lab; index: number; isCanvas: boolean; onDemo: (url: string) => void; t: Theme; borderColor: string }) {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" })
    const bg = lab.background || "#5AB9EC"
    const tc = lab.textColor || "#111111"
    const liveHref = resolveHref(lab.liveUrl)
    const hasDemo = !!(lab.demoUrl && String(lab.demoUrl).trim())
    const s = STATUS_MAP[effectiveStatus(lab, liveHref)] || STATUS_MAP.experiment
    const ytId = hasDemo ? getYouTubeId(lab.demoUrl) : ""
    const thumbSrc = lab.thumbnail?.src || (ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : "")
    const clip = `polygon(0 0, 80px 0, 92px 10px, 100% 10px, 100% 100%, 0 100%)`
    return (
        <motion.div
            ref={ref}
            initial={isCanvas ? false : { opacity: 0, y: 20 }}
            animate={inView || isCanvas ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: "100%" }}
        >
            <div style={{ background: borderColor, clipPath: clip, padding: "1.5px", display: "flex", width: "100%" }}>
                <div style={{ background: bg, clipPath: clip, overflow: "hidden", display: "flex", flexDirection: "row", width: "100%", height: "100%" }}>
                    <div style={{ position: "relative", width: 110, minHeight: 120, flexShrink: 0, cursor: hasDemo ? "pointer" : "default", overflow: "hidden", background: t.thumbBg }} onClick={() => { if (!isCanvas && hasDemo) onDemo(lab.demoUrl) }}>
                        {thumbSrc ? <img loading="lazy" decoding="async" src={thumbSrc} alt={lab.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /> : <div style={{ width: "100%", height: "100%", background: `linear-gradient(145deg, ${t.thumbGradStart} 0%, ${t.thumbGradEnd} 100%)`, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 28, filter: "grayscale(0.2)" }}>{lab.emoji}</span></div>}
                        <div style={{ position: "absolute", top: 6, left: 6, display: "flex", alignItems: "center", gap: 3, background: t.badgeBg, backdropFilter: "blur(8px)", borderRadius: 999, padding: "2px 6px", border: `1px solid ${s.color}30` }}>
                            <motion.div animate={{ scale: [1, 1.5, 1], opacity: [1, 0.3, 1] }} transition={{ duration: 2.2, repeat: Infinity }} style={{ width: 4, height: 4, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                            <span style={{ color: s.color, fontSize: 8, fontWeight: 500, fontFamily: MONO, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.label}</span>
                        </div>
                        {hasDemo && (
                            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
                                <div style={{ width: 32, height: 32, borderRadius: "50%", background: t.playBtnBg, backdropFilter: "blur(6px)", border: `1px solid ${t.borderLight}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.7 }}>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill={t.playBtnIcon}><path d="M8 5v14l11-7z" /></svg>
                                </div>
                            </div>
                        )}
                    </div>
                    <div style={{ padding: "12px 12px 12px 14px", display: "flex", flexDirection: "column", gap: 5, flex: 1, minWidth: 0, justifyContent: "center" }}>
                        <h3 style={{ margin: 0, color: tc, fontSize: 15, fontWeight: 600, fontFamily: HEADING_FONT, lineHeight: 1.2, letterSpacing: "-0.02em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lab.title || "Lab Title"}</h3>
                        {lab.description && <p style={{ margin: 0, color: tc, fontSize: 11.5, fontFamily: BODY_FONT, lineHeight: 1.45, opacity: 0.7, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{lab.description}</p>}
                        {lab.tags && <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>{lab.tags.split(",").slice(0, 3).map((tag: string) => tag.trim()).filter(Boolean).map((tag: string, i: number) => <TagChip key={i} text={tag} bg={lab.chipBg || "#111"} color={lab.chipText || "#fff"} />)}</div>}
                        {(hasDemo || liveHref) && (
                            <div style={{ display: "flex", gap: 6, marginTop: 2 }}>
                                {hasDemo && (
                                    <motion.button onClick={e => { e.stopPropagation(); if (!isCanvas) onDemo(lab.demoUrl) }} whileTap={!isCanvas ? { scale: 0.97 } : undefined} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 4, padding: "7px 8px", borderRadius: 6, background: "transparent", border: `1px solid ${tc}33`, color: tc, fontSize: 10, fontWeight: 500, fontFamily: MONO, cursor: "pointer", outline: "none", letterSpacing: "0.1em", textTransform: "uppercase", minHeight: 32 }}>
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>Demo
                                    </motion.button>
                                )}
                                {liveHref && (
                                    <motion.a href={liveHref} target="_blank" rel="noopener noreferrer" whileTap={!isCanvas ? { scale: 0.97 } : undefined} onClick={e => e.stopPropagation()} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 4, padding: "7px 8px", borderRadius: 6, background: "transparent", border: `1px solid ${tc}33`, color: tc, fontSize: 10, fontWeight: 500, fontFamily: MONO, textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", minHeight: 32 }}>
                                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>Live
                                    </motion.a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

const DEFAULT_LABS: Lab[] = [
    { title: "Reviving Heritage", description: "Pune's heartbeat — etched in stone and wood, slowly fading from everyday memory.", tags: "Service Design, Heritage", emoji: "🏛️", status: "live", thumbnail: null, demoUrl: "", liveUrl: "", background: "#5AB9EC", textColor: "#111111", chipBg: "#111111", chipText: "#ffffff", fileName: "WADA.JPG", cursorColor: "" },
    { title: "Svaroots Dashboard", description: "Turning operations into insights.", tags: "Product Design, Dashboard", emoji: "📊", status: "live", thumbnail: null, demoUrl: "", liveUrl: "", background: "#191919", textColor: "#F5F5F5", chipBg: "#ffffff", chipText: "#111111", fileName: "SVAROOTS.JPG", cursorColor: "" },
    { title: "AI Receipt Scanner", description: "Snap a receipt and get it parsed, categorised, and logged instantly.", tags: "AI, Claude API, Framer", emoji: "🧾", status: "wip", thumbnail: null, demoUrl: "", liveUrl: "", background: "#E9B33C", textColor: "#111111", chipBg: "#111111", chipText: "#E9B33C", fileName: "RECEIPT.JPG", cursorColor: "" },
    { title: "Passport Seva", description: "Rethinking India's passport journey into something people can actually follow.", tags: "GovTech, UX", emoji: "🎯", status: "experiment", thumbnail: null, demoUrl: "", liveUrl: "", background: "#D93E63", textColor: "#ffffff", chipBg: "#ffffff", chipText: "#D93E63", fileName: "PASSPORT.JPG", cursorColor: "" },
    { title: "Vibe-Coded Portfolio", description: "This portfolio, built entirely by prompting Claude Code. Zero hand-written code.", tags: "Vibe Code, Framer, AI", emoji: "✦", status: "live", thumbnail: null, demoUrl: "", liveUrl: "", background: "#6FB98B", textColor: "#111111", chipBg: "#111111", chipText: "#6FB98B", fileName: "VIBE.JPG", cursorColor: "" },
    { title: "Motion Playground", description: "A sandbox for testing micro-interaction patterns, springs, and scroll-reveal timings.", tags: "Motion, UX", emoji: "⚡", status: "wip", thumbnail: null, demoUrl: "", liveUrl: "", background: "#A78BFA", textColor: "#111111", chipBg: "#111111", chipText: "#ffffff", fileName: "MOTION.JPG", cursorColor: "" },
]

/**
 * Stacked Labs Cards — folder-tab card visuals × responsive grid layout.
 * Typography follows the home page system: Clash Display headings,
 * Open Sans body copy, DM Mono labels / tags / buttons.
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function StackedLabsCards(rawProps: any) {
    const props = { ...(StackedLabsCards as any).defaultProps, ...rawProps }
    const { labs = DEFAULT_LABS, columns = 3, tabWidth = 160, paddingTop = 80, paddingBottom = 100, paddingH = 48, bg = "rgb(6,6,5)", accentColor = "rgb(74,222,128)", mode = "dark", mobileLayout = "horizontal", showGrid = true, cardColorMode = "perCard", cardColor = "#5AB9EC", cardTextColor = "#111111", cardBorderColor = "#000000" } = props
    const t = THEMES[mode as keyof typeof THEMES] || THEMES.dark
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const sectionRef = useRef<HTMLElement>(null)
    const containerWidth = useContainerWidth(sectionRef)
    const isMobile = containerWidth < 640
    const isTablet = containerWidth >= 640 && containerWidth < 1024
    const cols = Math.max(1, Math.min(4, columns))
    const responsiveCols = isMobile ? 1 : isTablet ? Math.min(2, cols) : cols
    const responsivePadH = isMobile ? 16 : isTablet ? 28 : paddingH
    const responsivePadT = isMobile ? 32 : isTablet ? 56 : paddingTop
    const responsivePadB = isMobile ? 40 : isTablet ? 56 : paddingBottom
    const gridGap = isMobile ? 12 : isTablet ? 16 : 22
    const dotSize = isMobile ? "20px 20px" : isTablet ? "22px 22px" : "26px 26px"
    const useHorizontal = isMobile && mobileLayout === "horizontal"
    const [activeDemo, setActiveDemo] = useState<string | null>(null)

    // "All cards" paints every card from the one colour without touching the per-card
    // values, so switching back to "Per card" brings each card's own colour straight back.
    const uniformCards = cardColorMode === "uniform"
    const paint = (lab: Lab): Lab =>
        uniformCards ? { ...lab, background: cardColor, textColor: cardTextColor } : lab

    return (
        <section ref={sectionRef} style={{ width: "100%", background: bg, backgroundImage: showGrid ? `radial-gradient(circle, ${t.dotPattern} 1px, transparent 1px)` : undefined, backgroundSize: showGrid ? dotSize : undefined, padding: `${responsivePadT}px 0 ${responsivePadB}px`, boxSizing: "border-box", overflow: "hidden", position: "relative" }}>
            <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />
            {!isMobile && !isTablet && <><Orb x="12%" y="-100px" size={440} color={t.orbGreen} dur={9} /><Orb x="68%" y="25%" size={520} color={t.orbPurple} dur={13} /><Orb x="2%" y="65%" size={340} color={t.orbYellow} dur={11} /></>}
            {isTablet && <><Orb x="5%" y="-60px" size={320} color={t.orbGreen} dur={9} /><Orb x="60%" y="30%" size={380} color={t.orbPurple} dur={13} /></>}
            {isMobile && <Orb x="-10%" y="-40px" size={220} color={t.orbMobileGreen} dur={9} />}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${accentColor}33, transparent)`, pointerEvents: "none" }} />
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: `0 ${responsivePadH}px`, boxSizing: "border-box", position: "relative", zIndex: 1 }}>
                <div style={{ display: "flex", flexDirection: useHorizontal ? "column" : "row", flexWrap: useHorizontal ? "nowrap" : "wrap", gap: gridGap, justifyContent: "flex-start" }}>
                    {(labs as Lab[]).map((lab, i) => (
                        <div key={i} style={{ flex: useHorizontal ? "0 0 auto" : `0 0 calc(${100 / responsiveCols}% - ${gridGap * (responsiveCols - 1) / responsiveCols}px)`, minWidth: 0, width: useHorizontal ? "100%" : undefined }}>
                            {useHorizontal ? <FolderCardHorizontal lab={paint(lab)} index={i} isCanvas={isCanvas} onDemo={url => setActiveDemo(url)} t={t} borderColor={cardBorderColor} /> : <FolderCardVertical lab={paint(lab)} index={i} isCanvas={isCanvas} isMobile={isMobile} isTablet={isTablet} onDemo={url => setActiveDemo(url)} t={t} tabWidth={tabWidth} borderColor={cardBorderColor} />}
                        </div>
                    ))}
                </div>
            </div>
            <AnimatePresence>{activeDemo !== null && <DemoOverlay key="demo" demoUrl={activeDemo} onClose={() => setActiveDemo(null)} isMobile={isMobile} isTablet={isTablet} t={t} />}</AnimatePresence>
        </section>
    )
}

StackedLabsCards.defaultProps = { labs: DEFAULT_LABS, columns: 3, tabWidth: 160, paddingTop: 80, paddingBottom: 100, paddingH: 48, bg: "rgb(6,6,5)", accentColor: "rgb(74,222,128)", mode: "dark", mobileLayout: "horizontal", showGrid: true, cardColorMode: "perCard", cardColor: "#5AB9EC", cardTextColor: "#111111", cardBorderColor: "#000000" }

addPropertyControls(StackedLabsCards, {
    mode: { type: ControlType.Enum, title: "Mode", options: ["light", "dark"], optionTitles: ["Light", "Dark"], defaultValue: "dark" },
    bg: { type: ControlType.Color, title: "Background", defaultValue: "rgb(6,6,5)" },
    accentColor: { type: ControlType.Color, title: "Accent Color", defaultValue: "rgb(74,222,128)" },

    cardColorMode: {
        type: ControlType.Enum,
        title: "Card Color",
        options: ["perCard", "uniform"],
        optionTitles: ["Per card", "All cards"],
        defaultValue: "perCard",
        description: "Per card uses each item's own Card BG below. All cards paints them from one colour",
    },
    cardColor: {
        type: ControlType.Color,
        title: "All Cards",
        defaultValue: "#5AB9EC",
        hidden: (p: any) => p.cardColorMode !== "uniform",
    },
    cardTextColor: {
        type: ControlType.Color,
        title: "All Text",
        defaultValue: "#111111",
        hidden: (p: any) => p.cardColorMode !== "uniform",
    },
    cardBorderColor: { type: ControlType.Color, title: "Card Outline", defaultValue: "#000000" },

    columns: { type: ControlType.Number, title: "Columns", defaultValue: 3, min: 1, max: 4, step: 1, displayStepper: true },
    tabWidth: { type: ControlType.Number, title: "Tab Width", defaultValue: 160, min: 80, max: 280, unit: "px" },
    mobileLayout: { type: ControlType.Enum, title: "Mobile Layout", options: ["horizontal", "vertical"], optionTitles: ["Compact", "Cards"], defaultValue: "horizontal" },
    showGrid: { type: ControlType.Boolean, title: "Dot Grid BG", defaultValue: true },
    paddingTop: { type: ControlType.Number, title: "Padding Top", defaultValue: 80, min: 0, max: 200, step: 8, unit: "px", displayStepper: true },
    paddingBottom: { type: ControlType.Number, title: "Padding Bottom", defaultValue: 100, min: 0, max: 200, step: 8, unit: "px", displayStepper: true },
    paddingH: { type: ControlType.Number, title: "Padding H", defaultValue: 48, min: 0, max: 120, step: 8, unit: "px", displayStepper: true },
    labs: {
        type: ControlType.Array, title: "Labs",
        control: {
            type: ControlType.Object,
            controls: {
                title: { type: ControlType.String, title: "Title", defaultValue: "Project Title" },
                description: { type: ControlType.String, title: "Description", displayTextArea: true, defaultValue: "What this project does." },
                tags: { type: ControlType.String, title: "Tags", description: "Comma separated", defaultValue: "Design, UX" },
                emoji: { type: ControlType.String, title: "Emoji", defaultValue: "⚡" },
                status: { type: ControlType.Enum, title: "Status", options: ["live", "wip", "experiment"], optionTitles: ["Live", "Building", "Experiment"], defaultValue: "experiment", description: "Live needs a Live URL, or it shows as Building" },
                thumbnail: { type: ControlType.ResponsiveImage, title: "Thumbnail" },
                demoUrl: { type: ControlType.String, title: "Demo URL", defaultValue: "", placeholder: "YouTube or Vimeo URL" },
                liveUrl: { type: ControlType.Link, title: "Live URL" },
                background: { type: ControlType.Color, title: "Card BG", defaultValue: "#5AB9EC", description: "Ignored while Card Color is set to All cards" },
                textColor: { type: ControlType.Color, title: "Text Color", defaultValue: "#111111" },
                chipBg: { type: ControlType.Color, title: "Chip BG", defaultValue: "#111111" },
                chipText: { type: ControlType.Color, title: "Chip Text", defaultValue: "#ffffff" },
                cursorColor: { type: ControlType.Color, title: "Cursor Color", description: "No longer displayed" },
            },
        },
        defaultValue: DEFAULT_LABS,
    },
})
