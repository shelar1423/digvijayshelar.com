"use client"
// User instructions: connect to the Framer project and convert the "Lillypad Hop" frame
// (node iJ4apYB0Q on the Breezy case study) from a static image into a VIDEO CAROUSEL with
// proper controls. Every slide keeps the same text fields as the original frame — a title and
// subtitle ABOVE the video, and a description plus focus/duration meta BELOW the video — and
// all of that text changes together with the video when the slide changes.

import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    startTransition,
    type CSSProperties,
    type PointerEvent as ReactPointerEvent,
    type KeyboardEvent as ReactKeyboardEvent,
} from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"
import { AnimatePresence, motion } from "motion/react"

interface Slide {
    title?: string
    subtitle?: string
    video?: string
    poster?: string
    description?: string
    focus?: string
    duration?: string
}

interface BreezyVideoCarouselProps {
    slides: Slide[]
    aspectRatio: number
    cornerRadius: number
    gap: number
    captionBackground: string
    captionPadding: number
    titleColor: string
    subtitleColor: string
    descriptionColor: string
    metaColor: string
    accent: string
    titleFont: any
    subtitleFont: any
    descriptionFont: any
    metaFont: any
    descriptionMaxWidth: number
    metaWidth: number
    autoPlayOnChange: boolean
    startMuted: boolean
    loopVideo: boolean
    advanceOnEnd: boolean
    showArrows: boolean
    showDots: boolean
    showCounter: boolean
    style?: CSSProperties
}

function formatTime(seconds: number) {
    if (!isFinite(seconds) || seconds < 0) return "0:00"
    const total = Math.floor(seconds)
    const m = Math.floor(total / 60)
    const s = total % 60
    return `${m}:${s < 10 ? "0" : ""}${s}`
}

function pad2(n: number) {
    return n < 10 ? `0${n}` : `${n}`
}

const PlayIcon = ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
            d="M4.5 2.8v10.4c0 .6.66.97 1.17.65l8.2-5.2a.77.77 0 0 0 0-1.3l-8.2-5.2A.77.77 0 0 0 4.5 2.8Z"
            fill="currentColor"
        />
    </svg>
)

const PauseIcon = ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="3.6" y="2.6" width="3.2" height="10.8" rx="1.1" fill="currentColor" />
        <rect x="9.2" y="2.6" width="3.2" height="10.8" rx="1.1" fill="currentColor" />
    </svg>
)

const SoundOnIcon = ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
            d="M8.3 2.3 5 5H3a.9.9 0 0 0-.9.9v4.2A.9.9 0 0 0 3 11h2l3.3 2.7a.6.6 0 0 0 1-.47V2.77a.6.6 0 0 0-1-.47Z"
            fill="currentColor"
        />
        <path
            d="M11.2 5.4a3.4 3.4 0 0 1 0 5.2M13 3.5a5.9 5.9 0 0 1 0 9"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
        />
    </svg>
)

const SoundOffIcon = ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
            d="M8.3 2.3 5 5H3a.9.9 0 0 0-.9.9v4.2A.9.9 0 0 0 3 11h2l3.3 2.7a.6.6 0 0 0 1-.47V2.77a.6.6 0 0 0-1-.47Z"
            fill="currentColor"
        />
        <path
            d="m11.4 6.2 3.2 3.2m0-3.2-3.2 3.2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
        />
    </svg>
)

const ArrowIcon = ({
    dir = "right",
    size = 16,
}: {
    dir?: "left" | "right"
    size?: number
}) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        style={{ transform: dir === "left" ? "rotate(180deg)" : undefined }}
    >
        <path
            d="M6 3.2 10.8 8 6 12.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

const FullscreenIcon = ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
            d="M2.8 6V3.6a.8.8 0 0 1 .8-.8H6M10 2.8h2.4a.8.8 0 0 1 .8.8V6M13.2 10v2.4a.8.8 0 0 1-.8.8H10M6 13.2H3.6a.8.8 0 0 1-.8-.8V10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
        />
    </svg>
)

/**
 * Breezy Video Carousel
 *
 * @framerIntrinsicWidth 1020
 * @framerIntrinsicHeight 780
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function BreezyVideoCarousel(props: BreezyVideoCarouselProps) {
    const {
        slides = [],
        aspectRatio = 1020 / 576,
        cornerRadius = 8,
        gap = 24,
        captionBackground = "rgba(234, 244, 233, 1)",
        captionPadding = 12,
        titleColor = "rgb(16, 16, 16)",
        subtitleColor = "rgb(45, 45, 45)",
        descriptionColor = "rgb(38, 38, 38)",
        metaColor = "rgb(90, 105, 88)",
        accent = "rgb(58, 122, 74)",
        titleFont,
        subtitleFont,
        descriptionFont,
        metaFont,
        descriptionMaxWidth = 620,
        metaWidth = 240,
        autoPlayOnChange = true,
        startMuted = true,
        loopVideo = true,
        advanceOnEnd = false,
        showArrows = true,
        showDots = true,
        showCounter = true,
        style,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const isThumbnail = RenderTarget.current() === RenderTarget.thumbnail
    const animate = !isCanvas && !isThumbnail

    const safeSlides = useMemo<Slide[]>(
        () => (Array.isArray(slides) && slides.length > 0 ? slides : [{}]),
        [slides]
    )

    const [index, setIndex] = useState(0)
    const [playing, setPlaying] = useState(false)
    const [muted, setMuted] = useState(startMuted)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [scrubbing, setScrubbing] = useState(false)
    const [hovering, setHovering] = useState(false)

    const videoRef = useRef<HTMLVideoElement>(null)
    const mediaRef = useRef<HTMLDivElement>(null)
    const barRef = useRef<HTMLDivElement>(null)

    const clampedIndex = Math.min(index, safeSlides.length - 1)
    const slide = safeSlides[clampedIndex] || {}
    const hasVideo = Boolean(slide.video)

    // Keep the index valid when slides are added or removed in the properties panel.
    useEffect(() => {
        if (index > safeSlides.length - 1) startTransition(() => setIndex(0))
    }, [safeSlides.length, index])

    const goTo = useCallback(
        (next: number) => {
            const total = safeSlides.length
            const wrapped = ((next % total) + total) % total
            startTransition(() => {
                setIndex(wrapped)
                setCurrentTime(0)
                setDuration(0)
                setPlaying(false)
            })
        },
        [safeSlides.length]
    )

    const next = useCallback(() => goTo(clampedIndex + 1), [goTo, clampedIndex])
    const prev = useCallback(() => goTo(clampedIndex - 1), [goTo, clampedIndex])

    // Load the new source and, when asked, start it as soon as the slide changes.
    useEffect(() => {
        const video = videoRef.current
        if (!video) return
        video.muted = muted
        if (!hasVideo) return
        video.load()
        if (autoPlayOnChange && !isCanvas && !isThumbnail) {
            const promise = video.play()
            if (promise && typeof promise.catch === "function") {
                promise.catch(() => startTransition(() => setPlaying(false)))
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [clampedIndex, slide.video, hasVideo, autoPlayOnChange, isCanvas, isThumbnail])

    useEffect(() => {
        const video = videoRef.current
        if (video) video.muted = muted
    }, [muted])

    const togglePlay = useCallback(() => {
        const video = videoRef.current
        if (!video || !hasVideo) return
        if (video.paused) {
            const promise = video.play()
            if (promise && typeof promise.catch === "function") {
                promise.catch(() => startTransition(() => setPlaying(false)))
            }
        } else {
            video.pause()
        }
    }, [hasVideo])

    const seekToClientX = useCallback(
        (clientX: number) => {
            const bar = barRef.current
            const video = videoRef.current
            if (!bar || !video || !duration) return
            const rect = bar.getBoundingClientRect()
            const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
            const time = ratio * duration
            video.currentTime = time
            startTransition(() => setCurrentTime(time))
        },
        [duration]
    )

    const onBarDown = useCallback(
        (event: ReactPointerEvent<HTMLDivElement>) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            startTransition(() => setScrubbing(true))
            seekToClientX(event.clientX)
        },
        [seekToClientX]
    )

    const onBarMove = useCallback(
        (event: ReactPointerEvent<HTMLDivElement>) => {
            if (!scrubbing) return
            seekToClientX(event.clientX)
        },
        [scrubbing, seekToClientX]
    )

    const onBarUp = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
        }
        startTransition(() => setScrubbing(false))
    }, [])

    const toggleFullscreen = useCallback(() => {
        if (typeof document === "undefined") return
        const node = mediaRef.current
        if (!node) return
        if (document.fullscreenElement) {
            document.exitFullscreen?.()
        } else {
            node.requestFullscreen?.()
        }
    }, [])

    const onKeyDown = useCallback(
        (event: ReactKeyboardEvent<HTMLDivElement>) => {
            if (event.target !== event.currentTarget) return
            if (event.key === "ArrowRight") {
                event.preventDefault()
                next()
            } else if (event.key === "ArrowLeft") {
                event.preventDefault()
                prev()
            } else if (event.key === " " || event.key === "Enter") {
                event.preventDefault()
                togglePlay()
            }
        },
        [next, prev, togglePlay]
    )

    const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0
    const controlsVisible = hovering || !playing || scrubbing

    const iconButton: CSSProperties = {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 30,
        height: 30,
        flex: "0 0 auto",
        borderRadius: 999,
        border: "none",
        padding: 0,
        cursor: "pointer",
        color: "rgb(255, 255, 255)",
        background: "rgba(255, 255, 255, 0.16)",
        WebkitBackdropFilter: "blur(6px)",
        backdropFilter: "blur(6px)",
    }

    const navButton: CSSProperties = {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 34,
        height: 34,
        borderRadius: 999,
        cursor: "pointer",
        padding: 0,
        color: titleColor,
        background: "transparent",
        border: "1px solid rgba(0, 0, 0, 0.14)",
    }

    // Fallbacks so the block matches the rest of the case study before the
    // Font controls are touched. Anything set in the panel overrides these.
    const displayFamily =
        '"Bricolage Grotesque", "Schibsted Grotesk", ui-sans-serif, sans-serif'
    const bodyFamily = '"Schibsted Grotesk", ui-sans-serif, sans-serif'

    const textTransition = { duration: 0.28, ease: [0.22, 0.61, 0.36, 1] as const }

    return (
        <div
            className="bvc-root"
            role="group"
            aria-roledescription="carousel"
            aria-label="Game prototypes"
            tabIndex={0}
            onKeyDown={onKeyDown}
            style={{
                position: "relative",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap,
                outline: "none",
                ...style,
                minWidth: 0,
                maxWidth: "100%",
                boxSizing: "border-box",
                ...({ "--bvc-aspect": String(aspectRatio), "--bvc-accent": accent } as CSSProperties),
            }}
        >
            <style>{`
                .bvc-root { container: breezy-carousel / inline-size; }
                .bvc-root, .bvc-root * { box-sizing: border-box; }
                .bvc-root h3, .bvc-root p, .bvc-meta { min-width: 0; overflow-wrap: anywhere; }
                .bvc-caption { min-width: 0; }
                .bvc-duration-inline { display: none; }
                .bvc-root button:focus-visible, .bvc-seek:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
                @media (hover: none) {
                    .bvc-controls, .bvc-overlay-arrow { opacity: 1 !important; pointer-events: auto !important; }
                }
                @container breezy-carousel (max-width: 600px) {
                    .bvc-root h3 { font-size: 24px !important; line-height: 1.2 !important; }
                    .bvc-subtitle { font-size: 16px !important; line-height: 1.5 !important; }
                    .bvc-caption { flex-direction: column !important; gap: 12px !important; }
                    .bvc-description { max-width: 100% !important; width: 100%; font-size: 15px !important; line-height: 1.5 !important; }
                    .bvc-meta { width: 100% !important; font-size: 13px !important; line-height: 1.5 !important; }
                    .bvc-media { aspect-ratio: auto !important; }
                    .bvc-video { height: auto !important; aspect-ratio: var(--bvc-aspect); object-fit: contain !important; }
                    .bvc-controls { position: relative !important; padding: 0 8px 4px !important; display: grid !important; grid-template-columns: 44px minmax(0, 1fr) 44px 44px; gap: 0 4px !important; background: rgb(12,16,12) !important; opacity: 1 !important; pointer-events: auto !important; }
                    .bvc-controls button { width: 44px !important; height: 44px !important; }
                    .bvc-seek { grid-row: 1; grid-column: 1 / -1; width: 100%; height: 32px !important; min-width: 0; }
                    .bvc-controls button, .bvc-current { grid-row: 2; }
                    .bvc-current { white-space: nowrap; font-size: 11px !important; }
                    .bvc-duration { display: none; }
                    .bvc-duration-inline { display: inline; }
                    .bvc-center-play { top: calc(50cqw / var(--bvc-aspect)) !important; }
                    .bvc-counter { font-size: 13px !important; line-height: 1.5 !important; white-space: nowrap; }
                    .bvc-overlay-arrow { display: none !important; }
                    .bvc-navigation { flex-wrap: wrap; gap: 8px !important; min-width: 0; }
                    .bvc-dots { gap: 0 !important; flex-wrap: wrap; min-width: 0; }
                    .bvc-dot { position: relative; width: 32px !important; height: 44px !important; background: transparent !important; }
                    .bvc-dot::after { content: ""; position: absolute; top: 18px; left: 12px; width: 8px; height: 8px; border-radius: 99px; background: rgba(0,0,0,.18); }
                    .bvc-dot[aria-selected="true"]::after { left: 4px; width: 24px; background: var(--bvc-accent); }
                    .bvc-nav-actions { margin-left: auto; flex-shrink: 0; }
                    .bvc-nav-actions button { width: 44px !important; height: 44px !important; flex-shrink: 0; }
                }
`}</style>
            {/* Text ABOVE the video */}
            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={`head-${clampedIndex}`}
                    initial={animate ? { opacity: 0, y: 6 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    exit={animate ? { opacity: 0, y: -6 } : undefined}
                    transition={textTransition}
                    style={{ display: "flex", flexDirection: "column", gap: 10 }}
                >
                    {slide.title ? (
                        <h3
                            style={{
                                margin: 0,
                                color: titleColor,
                                fontFamily: displayFamily,
                                ...titleFont,
                            }}
                        >
                            {slide.title}
                        </h3>
                    ) : null}
                    {slide.subtitle ? (
                        <p
                            className="bvc-subtitle"
                            style={{
                                margin: 0,
                                maxWidth: 960,
                                color: subtitleColor,
                                fontFamily: bodyFamily,
                                ...subtitleFont,
                            }}
                        >
                            {slide.subtitle}
                        </p>
                    ) : null}
                </motion.div>
            </AnimatePresence>

            {/* Media card: video + caption bar */}
            <div
                style={{
                    position: "relative",
                    width: "100%",
                    borderRadius: cornerRadius,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <div
                    className="bvc-media"
                    ref={mediaRef}
                    onMouseEnter={() => startTransition(() => setHovering(true))}
                    onMouseLeave={() => startTransition(() => setHovering(false))}
                    style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: String(aspectRatio),
                        background: "rgb(12, 16, 12)",
                        overflow: "hidden",
                    }}
                >
                    <video
                        className="bvc-video"
                        ref={videoRef}
                        src={slide.video || undefined}
                        poster={slide.poster || undefined}
                        muted={muted}
                        loop={loopVideo && !advanceOnEnd}
                        playsInline
                        preload="metadata"
                        aria-label={slide.title || "Prototype recording"}
                        onClick={togglePlay}
                        onPlay={() => startTransition(() => setPlaying(true))}
                        onPause={() => startTransition(() => setPlaying(false))}
                        onLoadedMetadata={(event) => {
                            const value = event.currentTarget.duration || 0
                            startTransition(() => setDuration(value))
                        }}
                        onTimeUpdate={(event) => {
                            if (scrubbing) return
                            const time = event.currentTarget.currentTime
                            startTransition(() => setCurrentTime(time))
                        }}
                        onEnded={() => {
                            startTransition(() => setPlaying(false))
                            if (advanceOnEnd) next()
                        }}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                            cursor: hasVideo ? "pointer" : "default",
                            opacity: hasVideo || slide.poster ? 1 : 0,
                            transition: "opacity 0.3s ease",
                        }}
                    />

                    {/* Empty state so an unfilled slot is obvious while editing */}
                    {!hasVideo && !slide.poster ? (
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "rgba(255, 255, 255, 0.5)",
                                fontSize: 14,
                                letterSpacing: "0.01em",
                            }}
                        >
                            Add a video for this slide in the properties panel
                        </div>
                    ) : null}

                    {/* Centre play button */}
                    {hasVideo && !playing ? (
                        <button
                            type="button"
                            onClick={togglePlay}
                            className="bvc-center-play"
                            aria-label="Play video"
                            style={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                width: 64,
                                height: 64,
                                borderRadius: 999,
                                border: "none",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                paddingLeft: 4,
                                color: "rgb(255, 255, 255)",
                                background: "rgba(20, 24, 20, 0.55)",
                                WebkitBackdropFilter: "blur(8px)",
                                backdropFilter: "blur(8px)",
                            }}
                        >
                            <PlayIcon size={22} />
                        </button>
                    ) : null}

                    {/* Slide arrows over the video */}
                    {showArrows && safeSlides.length > 1 ? (
                        <>
                            <button
                                type="button"
                                className="bvc-overlay-arrow"
                                onClick={prev}
                                aria-label="Previous slide"
                                style={{
                                    ...iconButton,
                                    position: "absolute",
                                    top: "50%",
                                    left: 14,
                                    width: 38,
                                    height: 38,
                                    transform: "translateY(-50%)",
                                    background: "rgba(20, 24, 20, 0.45)",
                                    opacity: controlsVisible ? 1 : 0,
                                    transition: "opacity 0.22s ease",
                                }}
                            >
                                <ArrowIcon dir="left" size={18} />
                            </button>
                            <button
                                type="button"
                                className="bvc-overlay-arrow"
                                onClick={next}
                                aria-label="Next slide"
                                style={{
                                    ...iconButton,
                                    position: "absolute",
                                    top: "50%",
                                    right: 14,
                                    width: 38,
                                    height: 38,
                                    transform: "translateY(-50%)",
                                    background: "rgba(20, 24, 20, 0.45)",
                                    opacity: controlsVisible ? 1 : 0,
                                    transition: "opacity 0.22s ease",
                                }}
                            >
                                <ArrowIcon dir="right" size={18} />
                            </button>
                        </>
                    ) : null}

                    {/* Playback control bar */}
                    {hasVideo ? (
                        <div className="bvc-controls"
                            style={{
                                position: "absolute",
                                left: 0,
                                right: 0,
                                bottom: 0,
                                padding: "26px 14px 12px",
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                                background:
                                    "linear-gradient(to top, rgba(8,12,8,0.72), rgba(8,12,8,0))",
                                opacity: controlsVisible ? 1 : 0,
                                transition: "opacity 0.22s ease",
                                pointerEvents: controlsVisible ? "auto" : "none",
                            }}
                        >
                            <button
                                type="button"
                                onClick={togglePlay}
                                aria-label={playing ? "Pause" : "Play"}
                                style={iconButton}
                            >
                                {playing ? <PauseIcon /> : <PlayIcon />}
                            </button>

                            <span className="bvc-current"
                                style={{
                                    color: "rgba(255, 255, 255, 0.9)",
                                    fontSize: 12,
                                    fontVariantNumeric: "tabular-nums",
                                    minWidth: 34,
                                }}
                            >
                                {formatTime(currentTime)}<span className="bvc-duration-inline"> / {formatTime(duration)}</span>
                            </span>

                            <div
                                className="bvc-seek"
                                ref={barRef}
                                role="slider"
                                aria-label="Seek"
                                aria-valuemin={0}
                                aria-valuemax={Math.round(duration)}
                                aria-valuenow={Math.round(currentTime)}
                                onPointerDown={onBarDown}
                                onPointerMove={onBarMove}
                                onPointerUp={onBarUp}
                                onPointerCancel={onBarUp}
                                style={{
                                    position: "relative",
                                    flex: 1,
                                    height: 16,
                                    display: "flex",
                                    alignItems: "center",
                                    cursor: "pointer",
                                    touchAction: "none",
                                }}
                            >
                                <div
                                    style={{
                                        position: "relative",
                                        width: "100%",
                                        height: 4,
                                        borderRadius: 999,
                                        background: "rgba(255, 255, 255, 0.28)",
                                    }}
                                >
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            bottom: 0,
                                            width: `${progress * 100}%`,
                                            borderRadius: 999,
                                            background: "rgb(255, 255, 255)",
                                        }}
                                    />
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: "50%",
                                            left: `${progress * 100}%`,
                                            width: 10,
                                            height: 10,
                                            borderRadius: 999,
                                            background: "rgb(255, 255, 255)",
                                            transform: "translate(-50%, -50%)",
                                            opacity: controlsVisible ? 1 : 0,
                                            transition: "opacity 0.22s ease",
                                        }}
                                    />
                                </div>
                            </div>

                            <span className="bvc-duration"
                                style={{
                                    color: "rgba(255, 255, 255, 0.6)",
                                    fontSize: 12,
                                    fontVariantNumeric: "tabular-nums",
                                    minWidth: 34,
                                }}
                            >
                                {formatTime(duration)}
                            </span>

                            <button
                                type="button"
                                onClick={() => startTransition(() => setMuted((m) => !m))}
                                aria-label={muted ? "Unmute" : "Mute"}
                                style={iconButton}
                            >
                                {muted ? <SoundOffIcon /> : <SoundOnIcon />}
                            </button>

                            <button
                                type="button"
                                onClick={toggleFullscreen}
                                aria-label="Toggle fullscreen"
                                style={iconButton}
                            >
                                <FullscreenIcon />
                            </button>
                        </div>
                    ) : null}
                </div>

                {/* Text BELOW the video */}
                <div
                    style={{
                        background: captionBackground,
                        padding: captionPadding,
                        display: "flex",
                    }}
                >
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            className="bvc-caption"
                            key={`caption-${clampedIndex}`}
                            initial={animate ? { opacity: 0, y: 6 } : false}
                            animate={{ opacity: 1, y: 0 }}
                            exit={animate ? { opacity: 0, y: -6 } : undefined}
                            transition={textTransition}
                            style={{
                                width: "100%",
                                display: "flex",
                                flexDirection: "row",
                                gap: 24,
                                alignItems: "flex-start",
                                justifyContent: "space-between",
                            }}
                        >
                            {slide.description ? (
                                <p className="bvc-description"
                                    style={{
                                        margin: 0,
                                        flex: 1,
                                        maxWidth: descriptionMaxWidth,
                                        color: descriptionColor,
                                        fontFamily: bodyFamily,
                                        ...descriptionFont,
                                    }}
                                >
                                    {slide.description}
                                </p>
                            ) : (
                                <span style={{ flex: 1 }} />
                            )}

                            <div className="bvc-meta"
                                style={{
                                    flex: "0 0 auto",
                                    width: metaWidth,
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 2,
                                    color: metaColor,
                                    fontFamily: bodyFamily,
                                    ...metaFont,
                                }}
                            >
                                {slide.focus ? <span>{slide.focus}</span> : null}
                                {slide.duration ? <span>{slide.duration}</span> : null}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Carousel controls under the card */}
            {safeSlides.length > 1 && (showArrows || showDots || showCounter) ? (
                <div className="bvc-navigation"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 16,
                    }}
                >
                    {showDots ? (
                        <div
                            className="bvc-dots"
                            role="tablist"
                            aria-label="Choose a prototype"
                            style={{ display: "flex", alignItems: "center", gap: 8 }}
                        >
                            {safeSlides.map((item, i) => {
                                const active = i === clampedIndex
                                return (
                                    <button
                                        key={i}
                                        type="button"
                                        className="bvc-dot"
                                        role="tab"
                                        aria-selected={active}
                                        aria-label={item.title || `Slide ${i + 1}`}
                                        onClick={() => goTo(i)}
                                        style={{
                                            width: active ? 26 : 8,
                                            height: 8,
                                            padding: 0,
                                            border: "none",
                                            borderRadius: 999,
                                            cursor: "pointer",
                                            background: active
                                                ? accent
                                                : "rgba(0, 0, 0, 0.18)",
                                            transition:
                                                "width 0.24s ease, background 0.24s ease",
                                        }}
                                    />
                                )
                            })}
                        </div>
                    ) : (
                        <span />
                    )}

                    <div className="bvc-nav-actions" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        {showCounter ? (
                            <span className="bvc-counter"
                                style={{
                                    color: metaColor,
                                    fontSize: 13,
                                    fontVariantNumeric: "tabular-nums",
                                    fontFamily: bodyFamily,
                                    ...metaFont,
                                }}
                            >
                                {pad2(clampedIndex + 1)} / {pad2(safeSlides.length)}
                            </span>
                        ) : null}
                        <button
                            type="button"
                            onClick={prev}
                            aria-label="Previous slide"
                            style={navButton}
                        >
                            <ArrowIcon dir="left" />
                        </button>
                        <button
                            type="button"
                            onClick={next}
                            aria-label="Next slide"
                            style={navButton}
                        >
                            <ArrowIcon dir="right" />
                        </button>
                    </div>
                </div>
            ) : null}
        </div>
    )
}

addPropertyControls(BreezyVideoCarousel, {
    slides: {
        type: ControlType.Array,
        title: "Slides",
        control: {
            type: ControlType.Object,
            title: "Slide",
            controls: {
                title: {
                    type: ControlType.String,
                    title: "Title",
                    defaultValue: "Lillypad Hop",
                },
                subtitle: {
                    type: ControlType.String,
                    title: "Subtitle",
                    displayTextArea: true,
                    defaultValue: "",
                },
                video: {
                    type: ControlType.File,
                    title: "Video",
                    allowedFileTypes: ["mp4", "webm", "mov"],
                },
                poster: {
                    type: ControlType.File,
                    title: "Poster",
                    allowedFileTypes: ["jpg", "jpeg", "png", "gif", "webp", "svg"],
                },
                description: {
                    type: ControlType.String,
                    title: "Description",
                    displayTextArea: true,
                    defaultValue: "",
                },
                focus: {
                    type: ControlType.String,
                    title: "Focus",
                    defaultValue: "Focus: ",
                },
                duration: {
                    type: ControlType.String,
                    title: "Duration",
                    defaultValue: "Duration: ",
                },
            },
        },
        defaultValue: [
            {
                title: "Lillypad Hop",
                subtitle:
                    "Lillypad Hop turns short repeated breaths into individual game actions.",
                poster: "/media/images/Ca3LDoSw8Z1xERKZpLqwscpmc.svg",
                description:
                    "Each puff helps the character move forward, encouraging the child to create a sequence of smaller controlled exhalations rather than one continuous breath.",
                focus: "Focus: Repeated puffs",
                duration: "Duration: 30 sec",
            },
            {
                title: "Second game",
                subtitle:
                    "Add the one-line description of the breathing behaviour this game maps to.",
                description:
                    "Add what the child does on screen and why the mechanic reinforces that breathing pattern.",
                focus: "Focus: ",
                duration: "Duration: ",
            },
            {
                title: "Third game",
                subtitle:
                    "Add the one-line description of the breathing behaviour this game maps to.",
                description:
                    "Add what the child does on screen and why the mechanic reinforces that breathing pattern.",
                focus: "Focus: ",
                duration: "Duration: ",
            },
        ],
    },
    titleFont: {
        type: ControlType.Font,
        title: "Title Font",
        defaultValue: {
            fontSize: "32px",
            variant: "Semibold",
            letterSpacing: "-0.03em",
            lineHeight: "1.2em",
        },
        controls: "extended",
        defaultFontType: "sans-serif",
    },
    subtitleFont: {
        type: ControlType.Font,
        title: "Subtitle Font",
        defaultValue: {
            fontSize: "18px",
            variant: "Medium",
            letterSpacing: "-0.01em",
            lineHeight: "1.5em",
        },
        controls: "extended",
        defaultFontType: "sans-serif",
    },
    descriptionFont: {
        type: ControlType.Font,
        title: "Description Font",
        defaultValue: {
            fontSize: "15px",
            variant: "Medium",
            letterSpacing: "-0.01em",
            lineHeight: "1.5em",
        },
        controls: "extended",
        defaultFontType: "sans-serif",
    },
    metaFont: {
        type: ControlType.Font,
        title: "Meta Font",
        defaultValue: {
            fontSize: "14px",
            variant: "Medium",
            letterSpacing: "-0.01em",
            lineHeight: "1.5em",
        },
        controls: "extended",
        defaultFontType: "sans-serif",
    },
    aspectRatio: {
        type: ControlType.Number,
        title: "Aspect",
        defaultValue: 1020 / 576,
        min: 0.5,
        max: 3,
        step: 0.01,
        displayStepper: false,
    },
    cornerRadius: {
        type: ControlType.Number,
        title: "Radius",
        defaultValue: 8,
        min: 0,
        max: 48,
        unit: "px",
    },
    gap: {
        type: ControlType.Number,
        title: "Gap",
        defaultValue: 24,
        min: 0,
        max: 80,
        unit: "px",
    },
    captionPadding: {
        type: ControlType.Number,
        title: "Caption Pad",
        defaultValue: 12,
        min: 0,
        max: 48,
        unit: "px",
    },
    descriptionMaxWidth: {
        type: ControlType.Number,
        title: "Desc Width",
        defaultValue: 620,
        min: 200,
        max: 1020,
        unit: "px",
    },
    metaWidth: {
        type: ControlType.Number,
        title: "Meta Width",
        defaultValue: 240,
        min: 100,
        max: 400,
        unit: "px",
    },
    captionBackground: {
        type: ControlType.Color,
        title: "Caption BG",
        defaultValue: "rgba(234, 244, 233, 1)",
    },
    titleColor: {
        type: ControlType.Color,
        title: "Title Color",
        defaultValue: "rgb(16, 16, 16)",
    },
    subtitleColor: {
        type: ControlType.Color,
        title: "Subtitle Color",
        defaultValue: "rgb(45, 45, 45)",
    },
    descriptionColor: {
        type: ControlType.Color,
        title: "Desc Color",
        defaultValue: "rgb(38, 38, 38)",
    },
    metaColor: {
        type: ControlType.Color,
        title: "Meta Color",
        defaultValue: "rgb(90, 105, 88)",
    },
    accent: {
        type: ControlType.Color,
        title: "Accent",
        defaultValue: "rgb(58, 122, 74)",
    },
    autoPlayOnChange: {
        type: ControlType.Boolean,
        title: "Autoplay",
        defaultValue: true,
    },
    startMuted: {
        type: ControlType.Boolean,
        title: "Start Muted",
        defaultValue: true,
    },
    loopVideo: {
        type: ControlType.Boolean,
        title: "Loop",
        defaultValue: true,
    },
    advanceOnEnd: {
        type: ControlType.Boolean,
        title: "Next On End",
        defaultValue: false,
    },
    showArrows: {
        type: ControlType.Boolean,
        title: "Arrows",
        defaultValue: true,
    },
    showDots: {
        type: ControlType.Boolean,
        title: "Dots",
        defaultValue: true,
    },
    showCounter: {
        type: ControlType.Boolean,
        title: "Counter",
        defaultValue: true,
    },
})
