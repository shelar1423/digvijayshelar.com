"use client"
// User instructions: convert the two static screen-recording frames in the Breezy case study
// (nodes coXtDPV8u "Adaptive calibration" and If0TiwaBl "Encouragement over failure") into
// video components. Each keeps its own label above and explanation card below, so this is a
// single-video player with proper controls rather than a carousel.
//
// Both a File control and a plain URL string are exposed for the video and the poster, so the
// sources can be set either by dropping a file in the panel or by pasting an asset URL.

import {
    useCallback,
    useEffect,
    useRef,
    useState,
    startTransition,
    type CSSProperties,
    type PointerEvent as ReactPointerEvent,
} from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"
import { useInView } from "motion/react"

interface BreezyVideoPlayerProps {
    videoFile?: string
    videoUrl?: string
    posterFile?: string
    posterUrl?: string
    aspectRatio: number
    cornerRadius: number
    background: string
    objectFit: "cover" | "contain"
    playInView: boolean
    startMuted: boolean
    loopVideo: boolean
    showControls: boolean
    style?: CSSProperties
}

function formatTime(seconds: number) {
    if (!isFinite(seconds) || seconds < 0) return "0:00"
    const total = Math.floor(seconds)
    const m = Math.floor(total / 60)
    const s = total % 60
    return `${m}:${s < 10 ? "0" : ""}${s}`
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

const ReplayIcon = ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
            d="M13.4 8a5.4 5.4 0 1 1-1.86-4.08"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
        />
        <path
            d="M8.1 2.3 12.5 3.6l-1.2 4.4"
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
 * Breezy Video Player
 *
 * @framerIntrinsicWidth 1020
 * @framerIntrinsicHeight 580
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function BreezyVideoPlayer(props: BreezyVideoPlayerProps) {
    const {
        videoFile,
        videoUrl,
        posterFile,
        posterUrl,
        aspectRatio = 1020 / 580,
        cornerRadius = 8,
        background = "rgb(12, 16, 12)",
        objectFit = "cover",
        playInView = true,
        startMuted = true,
        loopVideo = true,
        showControls = true,
        style,
    } = props

    const src = videoFile || videoUrl || ""
    const poster = posterFile || posterUrl || ""
    const hasVideo = Boolean(src)

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const isThumbnail = RenderTarget.current() === RenderTarget.thumbnail
    const live = !isCanvas && !isThumbnail

    const [playing, setPlaying] = useState(false)
    const [ended, setEnded] = useState(false)
    const [muted, setMuted] = useState(startMuted)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [scrubbing, setScrubbing] = useState(false)
    const [hovering, setHovering] = useState(false)

    const videoRef = useRef<HTMLVideoElement>(null)
    const wrapRef = useRef<HTMLDivElement>(null)
    const barRef = useRef<HTMLDivElement>(null)

    const inView = useInView(wrapRef, { amount: 0.4 })

    useEffect(() => {
        const video = videoRef.current
        if (video) video.muted = muted
    }, [muted])

    // Play while the recording is on screen, pause once it scrolls away.
    useEffect(() => {
        const video = videoRef.current
        if (!video || !hasVideo || !live || !playInView) return
        if (inView) {
            const promise = video.play()
            if (promise && typeof promise.catch === "function") {
                promise.catch(() => startTransition(() => setPlaying(false)))
            }
        } else {
            video.pause()
        }
    }, [inView, hasVideo, live, playInView])

    const togglePlay = useCallback(() => {
        const video = videoRef.current
        if (!video || !hasVideo) return
        if (video.paused) {
            if (ended) video.currentTime = 0
            const promise = video.play()
            if (promise && typeof promise.catch === "function") {
                promise.catch(() => startTransition(() => setPlaying(false)))
            }
        } else {
            video.pause()
        }
    }, [hasVideo, ended])

    const seekToClientX = useCallback(
        (clientX: number) => {
            const bar = barRef.current
            const video = videoRef.current
            if (!bar || !video || !duration) return
            const rect = bar.getBoundingClientRect()
            const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
            const time = ratio * duration
            video.currentTime = time
            startTransition(() => {
                setCurrentTime(time)
                setEnded(false)
            })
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
        const node = wrapRef.current
        if (!node) return
        if (document.fullscreenElement) {
            document.exitFullscreen?.()
        } else {
            node.requestFullscreen?.()
        }
    }, [])

    const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0
    const controlsVisible = showControls && (hovering || !playing || scrubbing)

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

    return (
        <div
            ref={wrapRef}
            onMouseEnter={() => startTransition(() => setHovering(true))}
            onMouseLeave={() => startTransition(() => setHovering(false))}
            style={{
                position: "relative",
                width: "100%",
                aspectRatio: String(aspectRatio),
                borderRadius: cornerRadius,
                overflow: "hidden",
                background,
                ...style,
            }}
        >
            <video
                ref={videoRef}
                src={src || undefined}
                poster={poster || undefined}
                muted={muted}
                loop={loopVideo}
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onPlay={() =>
                    startTransition(() => {
                        setPlaying(true)
                        setEnded(false)
                    })
                }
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
                onEnded={() =>
                    startTransition(() => {
                        setPlaying(false)
                        setEnded(true)
                    })
                }
                style={{
                    width: "100%",
                    height: "100%",
                    objectFit,
                    display: "block",
                    cursor: hasVideo ? "pointer" : "default",
                }}
            />

            {/* Poster still shows through until a video is added */}
            {!hasVideo ? (
                <div
                    style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        padding: "10px 14px",
                        display: isCanvas ? "flex" : "none",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "rgba(255, 255, 255, 0.85)",
                        background: "rgba(20, 24, 20, 0.55)",
                        fontSize: 13,
                        letterSpacing: "0.01em",
                    }}
                >
                    Add a video in the properties panel
                </div>
            ) : null}

            {/* Centre play / replay button */}
            {hasVideo && !playing ? (
                <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={ended ? "Replay video" : "Play video"}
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
                        paddingLeft: ended ? 0 : 4,
                        color: "rgb(255, 255, 255)",
                        background: "rgba(20, 24, 20, 0.55)",
                        WebkitBackdropFilter: "blur(8px)",
                        backdropFilter: "blur(8px)",
                    }}
                >
                    {ended ? <ReplayIcon size={22} /> : <PlayIcon size={22} />}
                </button>
            ) : null}

            {/* Control bar */}
            {hasVideo && showControls ? (
                <div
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

                    <span
                        style={{
                            color: "rgba(255, 255, 255, 0.9)",
                            fontSize: 12,
                            fontVariantNumeric: "tabular-nums",
                            minWidth: 34,
                        }}
                    >
                        {formatTime(currentTime)}
                    </span>

                    <div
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

                    <span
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
    )
}

addPropertyControls(BreezyVideoPlayer, {
    videoFile: {
        type: ControlType.File,
        title: "Video",
        allowedFileTypes: ["mp4", "webm", "mov"],
    },
    videoUrl: {
        type: ControlType.String,
        title: "Video URL",
        placeholder: "https://…mp4 (used if no file is set)",
        defaultValue: "",
    },
    posterFile: {
        type: ControlType.File,
        title: "Poster",
        allowedFileTypes: ["jpg", "jpeg", "png", "gif", "webp", "svg"],
    },
    posterUrl: {
        type: ControlType.String,
        title: "Poster URL",
        placeholder: "https://…png (used if no file is set)",
        defaultValue: "",
    },
    aspectRatio: {
        type: ControlType.Number,
        title: "Aspect",
        defaultValue: 1020 / 580,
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
    background: {
        type: ControlType.Color,
        title: "Background",
        defaultValue: "rgb(12, 16, 12)",
    },
    objectFit: {
        type: ControlType.Enum,
        title: "Fit",
        options: ["cover", "contain"],
        optionTitles: ["Cover", "Contain"],
        defaultValue: "cover",
        displaySegmentedControl: true,
    },
    playInView: {
        type: ControlType.Boolean,
        title: "Play In View",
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
    showControls: {
        type: ControlType.Boolean,
        title: "Controls",
        defaultValue: true,
    },
})
