"use client"
import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "@/lib/framer-compat"
import { motion, useInView, useMotionValue, useSpring, useTransform } from "motion/react"

type WebShot = {
    id: string
    x1: number
    y1: number
    x2: number
    y2: number
}

type WebImpact = {
    id: string
    x: number
    y: number
}

type CursorWebShooterProps = {
    hideNativeCursor: boolean

    cursorSize: number
    cursorColor: string
    cursorRingColor: string
    cursorRingWidth: number
    cursorGlow: boolean

    audioEnabled: boolean
    audioVolume: number
    audioPitch: number

    webColor: string
    webThickness: number
    webDurationMs: number
    webFadeMs: number
    webMaxShots: number
    webSpread: number
    webStyle: "solid" | "spider"

    impactEnabled: boolean
    impactColor: string
    impactSize: number
    impactDurationMs: number

    clickToShoot: boolean
    shootOnMouseDown: boolean
    shootMode: "single" | "hold"
    holdIntervalMs: number
    showCrosshairDot: boolean
}

/**
 * Instructions:
 * make a cursor when i click it should shoot webs like spiderman
 *
 * @framerIntrinsicWidth 600
 * @framerIntrinsicHeight 400
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 */
export default function CursorWebShooter(props: CursorWebShooterProps) {
    const isStatic = useIsStaticRenderer()

    const {
        hideNativeCursor,
        cursorSize,
        cursorColor,
        cursorRingColor,
        cursorRingWidth,
        cursorGlow,
        audioEnabled,
        audioVolume,
        audioPitch,
        webColor,
        webThickness,
        webDurationMs,
        webFadeMs,
        webMaxShots,
        webSpread,
        webStyle,
        impactEnabled,
        impactColor,
        impactSize,
        impactDurationMs,
        clickToShoot,
        shootOnMouseDown,
        shootMode,
        holdIntervalMs,
        showCrosshairDot,
    } = props

    const ref = React.useRef<HTMLDivElement | null>(null)
    const inView = useInView(ref, { amount: 0.1 })

    const audioRef = React.useRef<{ ctx: AudioContext | null } | null>(null)

    const playWebSound = React.useCallback(() => {
        if (isStatic) return
        if (typeof window === "undefined") return
        if (!audioEnabled) return

        try {
            const AudioCtx = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext | undefined
            if (!AudioCtx) return

            if (!audioRef.current) audioRef.current = { ctx: null }
            if (!audioRef.current.ctx) audioRef.current.ctx = new AudioCtx()
            const ctx = audioRef.current.ctx
            if (!ctx) return

            // Resume on user gesture if needed
            if (ctx.state === "suspended") {
                ctx.resume().catch(() => {})
            }

            const t0 = ctx.currentTime
            const vol = Math.max(0, Math.min(1, audioVolume))

            const out = ctx.createGain()
            out.gain.setValueAtTime(0.0001, t0)
            out.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * 0.25), t0 + 0.005)
            out.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12)
            out.connect(ctx.destination)

            const osc = ctx.createOscillator()
            osc.type = "triangle"
            const base = 520 * Math.pow(2, (audioPitch - 50) / 50)
            osc.frequency.setValueAtTime(base, t0)
            osc.frequency.exponentialRampToValueAtTime(Math.max(40, base * 0.22), t0 + 0.08)

            const og = ctx.createGain()
            og.gain.setValueAtTime(0.0001, t0)
            og.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * 0.18), t0 + 0.004)
            og.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09)

            osc.connect(og)
            og.connect(out)

            // A tiny noise burst for a "thwip" texture
            const noiseDur = 0.06
            const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * noiseDur))
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
            const data = buffer.getChannelData(0)
            for (let i = 0; i < bufferSize; i++) {
                const n = (Math.random() * 2 - 1) * (1 - i / bufferSize)
                data[i] = n
            }

            const noise = ctx.createBufferSource()
            noise.buffer = buffer

            const ng = ctx.createGain()
            ng.gain.setValueAtTime(0.0001, t0)
            ng.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * 0.14), t0 + 0.002)
            ng.gain.exponentialRampToValueAtTime(0.0001, t0 + noiseDur)

            const hp = ctx.createBiquadFilter()
            hp.type = "highpass"
            hp.frequency.setValueAtTime(1200, t0)

            noise.connect(hp)
            hp.connect(ng)
            ng.connect(out)

            osc.start(t0)
            osc.stop(t0 + 0.13)
            noise.start(t0)
            noise.stop(t0 + noiseDur + 0.02)
        } catch {
            // ignore audio errors
        }
    }, [audioEnabled, audioPitch, audioVolume, isStatic])

    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const sx = useSpring(x, { stiffness: 900, damping: 55, mass: 0.2 })
    const sy = useSpring(y, { stiffness: 900, damping: 55, mass: 0.2 })

    const lastRectRef = React.useRef<DOMRect | null>(null)
    const cursorRef = React.useRef({ x: 0, y: 0 })

    const [shots, setShots] = React.useState<WebShot[]>([])
    const [impacts, setImpacts] = React.useState<WebImpact[]>([])

    const nowId = React.useCallback(() => {
        return `${Date.now()}-${Math.random().toString(16).slice(2)}`
    }, [])

    const getLocalPoint = React.useCallback((clientX: number, clientY: number) => {
        const el = ref.current
        if (!el) return { lx: 0, ly: 0, rect: null as DOMRect | null }
        const rect = el.getBoundingClientRect()
        const lx = clientX - rect.left
        const ly = clientY - rect.top
        return { lx, ly, rect }
    }, [])

    const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

    const shootWeb = React.useCallback(
        (clientX: number, clientY: number) => {
            if (isStatic) return
            if (!inView) return
            if (!ref.current) return
            if (!clickToShoot) return

            playWebSound()

            const { lx, ly, rect } = getLocalPoint(clientX, clientY)
            if (!rect) return

            const x2 = clamp(lx, 0, rect.width)
            const y2 = clamp(ly, 0, rect.height)

            const baseX1 = cursorRef.current.x
            const baseY1 = cursorRef.current.y

            const dx = x2 - baseX1
            const dy = y2 - baseY1
            const dist = Math.hypot(dx, dy) || 1

            const nx = -dy / dist
            const ny = dx / dist

            const spread = webSpread
            const offset = spread === 0 ? 0 : (Math.random() * 2 - 1) * spread

            const x1 = clamp(baseX1 + nx * offset, 0, rect.width)
            const y1 = clamp(baseY1 + ny * offset, 0, rect.height)

            const shot: WebShot = { id: nowId(), x1, y1, x2, y2 }
            const impact: WebImpact = { id: nowId(), x: x2, y: y2 }

            React.startTransition(() => {
                setShots((prev) => {
                    const next = [shot, ...prev]
                    if (next.length > webMaxShots) next.length = webMaxShots
                    return next
                })
                if (impactEnabled) {
                    setImpacts((prev) => {
                        const next = [impact, ...prev]
                        if (next.length > webMaxShots) next.length = webMaxShots
                        return next
                    })
                }
            })
        },
        [clickToShoot, getLocalPoint, impactEnabled, inView, isStatic, nowId, playWebSound, webMaxShots, webSpread]
    )

    const onPointerMove = React.useCallback(
        (e: React.PointerEvent<HTMLDivElement>) => {
            if (isStatic) return
            if (!inView) return

            const { lx, ly, rect } = getLocalPoint(e.clientX, e.clientY)
            if (rect) lastRectRef.current = rect

            const el = ref.current
            if (!el) return

            const r = rect ?? el.getBoundingClientRect()
            const cx = clamp(lx, 0, r.width)
            const cy = clamp(ly, 0, r.height)

            cursorRef.current.x = cx
            cursorRef.current.y = cy

            x.set(cx)
            y.set(cy)
        },
        [getLocalPoint, inView, isStatic, x, y]
    )

    const holdTimerRef = React.useRef<number | null>(null)

    const stopHold = React.useCallback(() => {
        if (holdTimerRef.current !== null && typeof window !== "undefined") {
            window.clearInterval(holdTimerRef.current)
        }
        holdTimerRef.current = null
    }, [])

    const onPointerDown = React.useCallback(
        (e: React.PointerEvent<HTMLDivElement>) => {
            if (e.button !== 0) return

            if (shootMode === "hold") {
                if (typeof window === "undefined") return
                if (holdTimerRef.current !== null) return

                shootWeb(e.clientX, e.clientY)

                const ms = Math.max(30, Math.round(holdIntervalMs))
                holdTimerRef.current = window.setInterval(() => {
                    shootWeb(cursorRef.current.x + (lastRectRef.current?.left ?? 0), cursorRef.current.y + (lastRectRef.current?.top ?? 0))
                }, ms)

                return
            }

            if (!shootOnMouseDown) return
            shootWeb(e.clientX, e.clientY)
        },
        [holdIntervalMs, shootMode, shootOnMouseDown, shootWeb, stopHold]
    )

    const onPointerUp = React.useCallback(() => {
        if (shootMode !== "hold") return
        stopHold()
    }, [shootMode, stopHold])

    const onClick = React.useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            if (shootMode === "hold") return
            if (shootOnMouseDown) return
            shootWeb(e.clientX, e.clientY)
        },
        [shootMode, shootOnMouseDown, shootWeb]
    )

    const removeShot = React.useCallback((id: string) => {
        React.startTransition(() => {
            setShots((prev) => prev.filter((s) => s.id !== id))
        })
    }, [])

    const removeImpact = React.useCallback((id: string) => {
        React.startTransition(() => {
            setImpacts((prev) => prev.filter((i) => i.id !== id))
        })
    }, [])

    React.useEffect(() => {
        if (isStatic) return
        if (typeof window === "undefined") return

        const updateFromRect = () => {
            const el = ref.current
            if (!el) return
            const rect = el.getBoundingClientRect()
            lastRectRef.current = rect
            const cx = clamp(cursorRef.current.x, 0, rect.width)
            const cy = clamp(cursorRef.current.y, 0, rect.height)
            cursorRef.current.x = cx
            cursorRef.current.y = cy
            x.set(cx)
            y.set(cy)
        }

        window.addEventListener("resize", updateFromRect)
        return () => window.removeEventListener("resize", updateFromRect)
    }, [isStatic, x, y])

    React.useEffect(() => {
        return () => {
            if (typeof window !== "undefined") {
                if (holdTimerRef.current !== null) window.clearInterval(holdTimerRef.current)
            }
        }
    }, [])

    const cursorOuter = cursorSize
    const cursorInner = Math.max(4, Math.round(cursorSize * 0.22))
    const ring = cursorRingWidth

    const baseCursorShadow = cursorGlow ? `0 0 18px ${cursorColor}66, 0 0 40px ${cursorColor}26` : "none"

    const webGradient =
        webStyle === "spider"
            ? `repeating-linear-gradient(90deg, ${webColor} 0 7px, transparent 7px 11px)`
            : webColor

    const staticCursorX = 300
    const staticCursorY = 200

    const cursorX = useTransform(sx, (v) => v - cursorOuter / 2)
    const cursorY = useTransform(sy, (v) => v - cursorOuter / 2)

    return (
        <div
            ref={ref}
            role="application"
            aria-label="Web shooter cursor area"
            onPointerMove={onPointerMove}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={onPointerUp}
            onClick={onClick}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "hidden",
                userSelect: "none",
                touchAction: "none",
                background: "transparent",
                cursor: hideNativeCursor ? "none" : "auto",
            }}
        >
            {!isStatic &&
                impacts.map((i) => {
                    const dur = Math.max(80, impactDurationMs)
                    return (
                        <motion.div
                            key={i.id}
                            style={{
                                position: "absolute",
                                left: i.x - impactSize / 2,
                                top: i.y - impactSize / 2,
                                width: impactSize,
                                height: impactSize,
                                borderRadius: "999px",
                                border: `2px solid ${impactColor}`,
                                background: "transparent",
                                pointerEvents: "none",
                                filter: `drop-shadow(0 0 8px ${impactColor}55)`,
                            }}
                            initial={{ scale: 0.2, opacity: 0.9 }}
                            animate={{ scale: 1.6, opacity: 0 }}
                            transition={{ duration: dur / 1000, ease: "easeOut" }}
                            onAnimationComplete={() => removeImpact(i.id)}
                        />
                    )
                })}

            {!isStatic &&
                shots.map((s) => {
                    const dx = s.x2 - s.x1
                    const dy = s.y2 - s.y1
                    const len = Math.max(1, Math.hypot(dx, dy))
                    const angle = (Math.atan2(dy, dx) * 180) / Math.PI

                    const growMs = Math.max(80, webDurationMs)
                    const fadeMs = Math.max(80, webFadeMs)

                    return (
                        <motion.div
                            key={s.id}
                            style={{
                                position: "absolute",
                                left: s.x1,
                                top: s.y1,
                                width: len,
                                height: webThickness,
                                background: webGradient,
                                transformOrigin: "0% 50%",
                                rotate: angle,
                                borderRadius: webThickness,
                                filter: webStyle === "spider" ? `drop-shadow(0 0 6px ${webColor}55)` : "none",
                                pointerEvents: "none",
                            }}
                            initial={{ scaleX: 0, opacity: 1 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            transition={{ duration: growMs / 1000, ease: [0.2, 0.9, 0.1, 1] }}
                            onAnimationComplete={() => {
                                // no-op, we fade with a second animation below
                            }}
                        >
                            <motion.div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background: "transparent",
                                    pointerEvents: "none",
                                }}
                                initial={{ opacity: 1 }}
                                animate={{ opacity: 0 }}
                                transition={{ delay: growMs / 1000, duration: fadeMs / 1000, ease: "easeOut" }}
                                onAnimationComplete={() => removeShot(s.id)}
                            />
                        </motion.div>
                    )
                })}

            <motion.div
                aria-hidden="true"
                style={{
                    position: "absolute",
                    width: cursorOuter,
                    height: cursorOuter,
                    borderRadius: "999px",
                    background: "transparent",
                    border: `${ring}px solid ${cursorRingColor}`,
                    boxShadow: baseCursorShadow,
                    left: 0,
                    top: 0,
                    x: isStatic ? staticCursorX - cursorOuter / 2 : cursorX,
                    y: isStatic ? staticCursorY - cursorOuter / 2 : cursorY,
                    pointerEvents: "none",
                }}
            >
                {showCrosshairDot && (
                    <div
                        style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: cursorInner,
                            height: cursorInner,
                            borderRadius: "999px",
                            background: cursorColor,
                            transform: "translate(-50%, -50%)",
                            boxShadow: cursorGlow ? `0 0 12px ${cursorColor}80` : "none",
                        }}
                    />
                )}
            </motion.div>
        </div>
    )
}

addPropertyControls(CursorWebShooter, {
    hideNativeCursor: {
        type: ControlType.Boolean,
        title: "Hide Cursor",
        defaultValue: true,
        enabledTitle: "Hide",
        disabledTitle: "Show",
    },

    audioEnabled: {
        type: ControlType.Boolean,
        title: "Audio",
        defaultValue: true,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    audioVolume: {
        type: ControlType.Number,
        title: "Volume",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.05,
        hidden: (p) => !p.audioEnabled,
    },
    audioPitch: {
        type: ControlType.Number,
        title: "Pitch",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 1,
        hidden: (p) => !p.audioEnabled,
    },

    clickToShoot: {
        type: ControlType.Boolean,
        title: "Click Shoots",
        defaultValue: true,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    shootMode: {
        type: ControlType.Enum,
        title: "Mode",
        options: ["single", "hold"],
        optionTitles: ["Single", "Hold"],
        defaultValue: "single",
        displaySegmentedControl: true,
        hidden: (p) => !p.clickToShoot,
    },
    holdIntervalMs: {
        type: ControlType.Number,
        title: "Hold Rate",
        defaultValue: 90,
        min: 30,
        max: 400,
        step: 5,
        unit: "ms",
        hidden: (p) => !p.clickToShoot || p.shootMode !== "hold",
    },
    shootOnMouseDown: {
        type: ControlType.Boolean,
        title: "On Press",
        defaultValue: true,
        enabledTitle: "Down",
        disabledTitle: "Click",
        hidden: (p) => !p.clickToShoot || p.shootMode === "hold",
    },

    cursorSize: {
        type: ControlType.Number,
        title: "Cursor Size",
        defaultValue: 34,
        min: 10,
        max: 120,
        step: 1,
        unit: "px",
    },
    cursorColor: {
        type: ControlType.Color,
        title: "Cursor Dot",
        defaultValue: "#000000",
    },
    cursorRingColor: {
        type: ControlType.Color,
        title: "Cursor Ring",
        defaultValue: "#CCCCCC",
    },
    cursorRingWidth: {
        type: ControlType.Number,
        title: "Ring Width",
        defaultValue: 2,
        min: 0,
        max: 12,
        step: 1,
        unit: "px",
    },
    cursorGlow: {
        type: ControlType.Boolean,
        title: "Cursor Glow",
        defaultValue: true,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    showCrosshairDot: {
        type: ControlType.Boolean,
        title: "Dot",
        defaultValue: true,
        enabledTitle: "Show",
        disabledTitle: "Hide",
    },

    webColor: {
        type: ControlType.Color,
        title: "Web Color",
        defaultValue: "#FFFFFF",
    },
    webThickness: {
        type: ControlType.Number,
        title: "Web Width",
        defaultValue: 2,
        min: 1,
        max: 16,
        step: 1,
        unit: "px",
    },
    webStyle: {
        type: ControlType.Enum,
        title: "Web Style",
        options: ["solid", "spider"],
        optionTitles: ["Solid", "Spidey"],
        defaultValue: "spider",
        displaySegmentedControl: true,
    },
    webDurationMs: {
        type: ControlType.Number,
        title: "Shoot",
        defaultValue: 180,
        min: 80,
        max: 1200,
        step: 10,
        unit: "ms",
    },
    webFadeMs: {
        type: ControlType.Number,
        title: "Fade",
        defaultValue: 420,
        min: 80,
        max: 3000,
        step: 20,
        unit: "ms",
    },
    webMaxShots: {
        type: ControlType.Number,
        title: "Max Webs",
        defaultValue: 10,
        min: 1,
        max: 40,
        step: 1,
    },
    webSpread: {
        type: ControlType.Number,
        title: "Spread",
        defaultValue: 10,
        min: 0,
        max: 60,
        step: 1,
        unit: "px",
    },

    impactEnabled: {
        type: ControlType.Boolean,
        title: "Impact FX",
        defaultValue: true,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
    impactColor: {
        type: ControlType.Color,
        title: "Impact Color",
        defaultValue: "#FFFFFF",
        hidden: (p) => !p.impactEnabled,
    },
    impactSize: {
        type: ControlType.Number,
        title: "Impact Size",
        defaultValue: 18,
        min: 6,
        max: 120,
        step: 1,
        unit: "px",
        hidden: (p) => !p.impactEnabled,
    },
    impactDurationMs: {
        type: ControlType.Number,
        title: "Impact Dur",
        defaultValue: 260,
        min: 80,
        max: 2000,
        step: 20,
        unit: "ms",
        hidden: (p) => !p.impactEnabled,
    },
})