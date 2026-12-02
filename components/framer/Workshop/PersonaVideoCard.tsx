"use client"
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"
import { motion, useInView } from "motion/react"

declare global {
    interface Window {
        YT: any
        onYouTubeIframeAPIReady: () => void
    }
}

let ytApiPromise: Promise<void> | null = null
function loadYouTubeAPI(): Promise<void> {
    if (typeof window === "undefined") return Promise.resolve()
    if (window.YT && window.YT.Player) return Promise.resolve()
    if (ytApiPromise) return ytApiPromise
    ytApiPromise = new Promise((resolve) => {
        const tag = document.createElement("script")
        tag.src = "https://www.youtube.com/iframe_api"
        document.head.appendChild(tag)
        const prevCb = window.onYouTubeIframeAPIReady
        window.onYouTubeIframeAPIReady = () => {
            prevCb?.()
            resolve()
        }
    })
    return ytApiPromise
}

/**
 * @framerIntrinsicWidth 280
 * @framerIntrinsicHeight 420
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function PersonaVideoCard(props: {
    youtubeUrl: string
    focalX: number
    focalY: number
    name: string
    role: string
    description: string
    tag: string
    accentColor: string
    gradientStrength: number
    borderRadius: number
    style?: React.CSSProperties
}) {
    const {
        youtubeUrl = "",
        focalX = 0,
        focalY = 0,
        name = "Maya Kapoor",
        role = "The Startup Founder",
        description = "Moves fast, breaks silos. Needs validated UX before the first dev sprint — not after.",
        tag = "Research · Strategy",
        accentColor = "rgb(31, 103, 241)",
        gradientStrength = 85,
        borderRadius = 20,
        style,
    } = props

    const isCanvas =
        RenderTarget.current() === RenderTarget.canvas ||
        RenderTarget.current() === RenderTarget.export

    const ref = React.useRef<HTMLDivElement>(null)
    const playerHostRef = React.useRef<HTMLDivElement>(null)
    const videoRef = React.useRef<HTMLVideoElement>(null)
    const playerRef = React.useRef<any>(null)
    const inView = useInView(ref, { amount: 0.3 })
    const [hovered, setHovered] = React.useState(false)
    const [showPoster, setShowPoster] = React.useState(true)
    const [dims, setDims] = React.useState({ w: 0, h: 0 })

    const isDirectVideo =
        youtubeUrl &&
        !youtubeUrl.includes("youtube.com") &&
        !youtubeUrl.includes("youtu.be")

    const videoId = !isDirectVideo ? extractYouTubeId(youtubeUrl) : null
    const posterImage = videoId
        ? "https://img.youtube.com/vi/" + videoId + "/maxresdefault.jpg"
        : ""

    React.useEffect(() => {
        if (!ref.current) return
        const ro = new ResizeObserver(([e]) => {
            const { width, height } = e.contentRect
            setDims({ w: width, h: height })
        })
        ro.observe(ref.current)
        return () => ro.disconnect()
    }, [])

    // Direct video: hide poster once playing
    React.useEffect(() => {
        if (isCanvas || !isDirectVideo) return
        const v = videoRef.current
        if (!v) return

        const play = () => { v.play().catch(() => {}) }
        const onPlaying = () => setShowPoster(false)

        v.addEventListener("playing", onPlaying)
        v.addEventListener("ended", () => { v.currentTime = 0; play() })
        v.addEventListener("pause", play)

        play()

        const evts = ["touchstart", "pointerdown", "click"] as const
        evts.forEach((e) =>
            window.addEventListener(e, () => play(), { once: true, passive: true })
        )

        const safety = setTimeout(() => setShowPoster(false), 3000)

        return () => {
            v.removeEventListener("playing", onPlaying)
            clearTimeout(safety)
        }
    }, [isDirectVideo, isCanvas, youtubeUrl])

    // YouTube: use IFrame API
    React.useEffect(() => {
        if (isCanvas || !videoId || isDirectVideo || !playerHostRef.current) return
        let mounted = true
        loadYouTubeAPI().then(() => {
            if (!mounted || !playerHostRef.current) return
            playerRef.current = new window.YT.Player(playerHostRef.current, {
                videoId,
                playerVars: {
                    autoplay: 1,
                    mute: 1,
                    loop: 1,
                    controls: 0,
                    rel: 0,
                    modestbranding: 1,
                    playsinline: 1,
                    showinfo: 0,
                    iv_load_policy: 3,
                    disablekb: 1,
                    fs: 0,
                    cc_load_policy: 0,
                    playlist: videoId,
                    enablejsapi: 1,
                    origin: window.location.origin,
                },
                events: {
                    onReady: (e: any) => {
                        try {
                            e.target.mute()
                            e.target.playVideo()
                        } catch {}
                    },
                    onStateChange: (e: any) => {
                        if (e.data === 1) {
                            setTimeout(() => mounted && setShowPoster(false), 150)
                        }
                        if (e.data === 3 || e.data === 2) {
                            setShowPoster(true)
                            try { e.target.playVideo() } catch {}
                        }
                    },
                },
            })
        })
        return () => {
            mounted = false
            try { playerRef.current?.destroy?.() } catch {}
        }
    }, [videoId, isCanvas, isDirectVideo])

    const R = 16 / 9
    const cr = dims.w && dims.h ? dims.w / dims.h : R
    const iW = cr > R ? "100%" : (dims.h * R) + "px"
    const iH = cr > R ? (dims.w / R) + "px" : "100%"

    const gradientBg =
        "linear-gradient(to bottom," +
        "rgba(0,0,0,0) 0%," +
        "rgba(0,0,0,0.05) 30%," +
        "rgba(0,0,0," + ((gradientStrength / 100) * 0.55) + ") 55%," +
        "rgba(0,0,0," + (gradientStrength / 100) + ") 100%)"

    const topOffset = (50 + focalY) + "%"
    const leftOffset = (50 + focalX) + "%"

    return (
        <motion.div
            ref={ref}
            onHoverStart={() => !isCanvas && setHovered(true)}
            onHoverEnd={() => !isCanvas && setHovered(false)}
            whileHover={isCanvas ? undefined : { scale: 1.02 }}
            transition={{ type: "spring", stiffness: 380, damping: 30, mass: 0.6 }}
            style={{
                ...style,
                position: "relative",
                width: "100%",
                height: "100%",
                borderRadius,
                overflow: "hidden",
                cursor: "default",
                backgroundColor: "#1a1a1a",
                willChange: isCanvas ? undefined : "transform",
            }}
        >
            {/* Direct video background */}
            {isDirectVideo && !isCanvas ? (
                <video
                    ref={videoRef}
                    src={youtubeUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: leftOffset + " " + topOffset,
                        pointerEvents: "none",
                    }}
                />
            ) : null}

            {/* YouTube iframe container */}
            {videoId && !isDirectVideo && !isCanvas ? (
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        overflow: "hidden",
                        borderRadius,
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            top: topOffset,
                            left: leftOffset,
                            width: iW,
                            height: iH,
                            transform: "translate(-50%, -50%)",
                            pointerEvents: "none",
                        }}
                    >
                        <div
                            ref={playerHostRef}
                            style={{ width: "100%", height: "100%", pointerEvents: "none" }}
                        />
                    </div>
                </div>
            ) : null}

            {/* Poster image — covers video until confirmed playing */}
            {(showPoster || isCanvas) && (posterImage || isDirectVideo) && (
                <motion.div
                    initial={false}
                    animate={{ opacity: showPoster ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{
                        position: "absolute",
                        inset: 0,
                        ...(posterImage
                            ? {
                                  backgroundImage: "url(" + posterImage + ")",
                                  backgroundSize: "cover",
                                  backgroundPosition: leftOffset + " " + topOffset,
                              }
                            : { background: "#1a1a1a" }),
                        pointerEvents: "none",
                        zIndex: 1,
                    }}
                />
            )}

            {/* Fallback if no video */}
            {!videoId && !isDirectVideo && (
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(160deg, rgb(30,30,35) 0%, rgb(15,15,18) 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
                        <path d="M10 8.5L16 12L10 15.5V8.5Z" fill="rgba(255,255,255,0.3)" />
                    </svg>
                </div>
            )}

            {/* Full click blocker */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 2,
                    cursor: "default",
                }}
            />

            {/* Gradient overlay */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 3,
                    background: gradientBg,
                    pointerEvents: "none",
                }}
            />

            {/* Top accent bar */}
            <motion.div
                animate={isCanvas ? undefined : { scaleX: hovered ? 1 : 0.4, opacity: hovered ? 1 : 0.5 }}
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background: accentColor,
                    transformOrigin: "left center",
                    borderTopLeftRadius: borderRadius,
                    borderTopRightRadius: borderRadius,
                    zIndex: 4,
                }}
            />

            {/* Tag pill */}
            <motion.div
                initial={isCanvas ? undefined : { opacity: 0, y: -6 }}
                animate={isCanvas ? undefined : inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                transition={{ type: "spring", stiffness: 400, damping: 30, delay: 0.1 }}
                style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    zIndex: 4,
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "5px 12px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.12)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    border: "1px solid rgba(255,255,255,0.18)",
                    color: "rgba(255,255,255,0.9)",
                    fontSize: "11px",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 500,
                    letterSpacing: "0.04em",
                    whiteSpace: "nowrap",
                }}
            >
                {tag}
            </motion.div>

            {/* Bottom content */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 4,
                    padding: "20px 20px 22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                }}
            >
                <motion.div
                    initial={isCanvas ? undefined : { opacity: 0, y: 10 }}
                    animate={isCanvas ? undefined : inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ type: "spring", stiffness: 420, damping: 32, delay: 0.12 }}
                    style={{
                        color: accentColor,
                        fontSize: "11px",
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                    }}
                >
                    {role}
                </motion.div>

                <motion.div
                    initial={isCanvas ? undefined : { opacity: 0, y: 10 }}
                    animate={isCanvas ? undefined : inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ type: "spring", stiffness: 420, damping: 32, delay: 0.18 }}
                    style={{
                        color: "rgb(255,255,255)",
                        fontSize: "22px",
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        lineHeight: "1.1em",
                    }}
                >
                    {name}
                </motion.div>

                <motion.div
                    initial={isCanvas ? undefined : { scaleX: 0, opacity: 0 }}
                    animate={isCanvas ? undefined : inView ? { scaleX: 1, opacity: 0.25 } : { scaleX: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30, delay: 0.22 }}
                    style={{
                        height: "1px",
                        background: "rgb(255,255,255)",
                        borderRadius: 1,
                        margin: "4px 0",
                        transformOrigin: "left center",
                    }}
                />

                <motion.div
                    initial={isCanvas ? undefined : { opacity: 0, y: 8 }}
                    animate={isCanvas ? undefined : inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{ type: "spring", stiffness: 420, damping: 32, delay: 0.26 }}
                    style={{
                        color: "rgba(255,255,255,0.72)",
                        fontSize: "13px",
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 400,
                        letterSpacing: "-0.01em",
                        lineHeight: "1.55em",
                    }}
                >
                    {description}
                </motion.div>
            </div>
        </motion.div>
    )
}

function extractYouTubeId(url: string): string | null {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)
    return match ? match[1] : null
}

addPropertyControls(PersonaVideoCard, {
    youtubeUrl: { type: ControlType.String, title: "Video URL", defaultValue: "", placeholder: "https://example.com/video.mp4 or YouTube URL", description: "Direct video URL (mp4) for clean playback, or YouTube URL as fallback." },
    focalX: { type: ControlType.Number, title: "Focal X", defaultValue: 0, min: -50, max: 50, step: 1, displayStepper: true },
    focalY: { type: ControlType.Number, title: "Focal Y", defaultValue: 0, min: -50, max: 50, step: 1, displayStepper: true },
    name: { type: ControlType.String, title: "Name", defaultValue: "Maya Kapoor" },
    role: { type: ControlType.String, title: "Role", defaultValue: "The Startup Founder" },
    description: { type: ControlType.String, title: "Description", defaultValue: "Moves fast, breaks silos.", displayTextArea: true },
    tag: { type: ControlType.String, title: "Tag", defaultValue: "Research · Strategy" },
    accentColor: { type: ControlType.Color, title: "Accent", defaultValue: "rgb(31, 103, 241)" },
    gradientStrength: { type: ControlType.Number, title: "Gradient", defaultValue: 85, min: 40, max: 100, step: 1, unit: "%" },
    borderRadius: { type: ControlType.Number, title: "Radius", defaultValue: 20, min: 0, max: 40, step: 1, unit: "px" },
})
