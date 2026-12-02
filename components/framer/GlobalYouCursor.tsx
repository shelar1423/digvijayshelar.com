"use client"
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"

/**
 * GlobalYouCursor — a single fixed "YOU" collaborator cursor that
 * follows the mouse across the whole page with a smooth lag.
 * Place once anywhere on the page. Renders nothing on the canvas.
 *
 * Perf: the follower is positioned via direct DOM transform writes in
 * a rAF loop that SLEEPS when settled — no React setState per frame
 * (the previous version re-rendered the page 60×/s forever, which is
 * what made the home page feel janky next to other pages).
 */

const MONO = "'DM Mono', ui-monospace, Menlo, monospace"

export default function GlobalYouCursor(rawProps: any) {
    const props = { ...(GlobalYouCursor as any).defaultProps, ...rawProps }
    const { color, label, textColor } = props
    const elRef = React.useRef<HTMLDivElement>(null)
    const target = React.useRef({ x: 0, y: 0 })
    const current = React.useRef({ x: 0, y: 0 })
    const raf = React.useRef(0)
    const running = React.useRef(false)
    const started = React.useRef(false)

    React.useEffect(() => {
        const write = () => {
            if (elRef.current) {
                elRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`
            }
        }

        const loop = () => {
            const dx = target.current.x - current.current.x
            const dy = target.current.y - current.current.y
            if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
                // settled — snap, write once, park the loop
                current.current.x = target.current.x
                current.current.y = target.current.y
                write()
                running.current = false
                return
            }
            current.current.x += dx * 0.16
            current.current.y += dy * 0.16
            write()
            raf.current = requestAnimationFrame(loop)
        }

        const wake = () => {
            if (!running.current) {
                running.current = true
                raf.current = requestAnimationFrame(loop)
            }
        }

        const onMove = (e: MouseEvent) => {
            target.current = { x: e.clientX, y: e.clientY }
            if (!started.current) {
                started.current = true
                // first move: appear at the cursor, no fly-in from 0,0
                current.current = { x: e.clientX, y: e.clientY }
                if (elRef.current) elRef.current.style.opacity = "1"
            }
            wake()
        }
        window.addEventListener("mousemove", onMove, { passive: true })
        return () => {
            window.removeEventListener("mousemove", onMove)
            cancelAnimationFrame(raf.current)
        }
    }, [])

    // don't render on the Framer canvas / thumbnail
    if (RenderTarget.current() !== RenderTarget.preview) {
        return (
            <div
                style={{
                    width: "100%",
                    height: 1,
                    fontFamily: MONO,
                    fontSize: 11,
                    color: "rgba(17,17,17,0.4)",
                }}
            >
                ⟶ Global YOU cursor (visible in preview)
            </div>
        )
    }

    return (
        <div style={{ width: "100%", height: 0 }}>
            <div
                ref={elRef}
                style={{
                    position: "fixed",
                    left: 0,
                    top: 0,
                    opacity: 0, // hidden until the first mousemove
                    transition: "opacity .25s ease",
                    pointerEvents: "none",
                    zIndex: 100000,
                    willChange: "transform",
                }}
            >
                <div
                    style={{
                        width: 15,
                        height: 15,
                        borderRadius: "50%",
                        background: color,
                    }}
                />
                <div
                    style={{
                        marginLeft: 11,
                        marginTop: 1,
                        background: color,
                        borderRadius: "4px 12px 12px 12px",
                        padding: "4px 12px",
                        fontFamily: MONO,
                        fontSize: 14,
                        color: textColor,
                        width: "fit-content",
                    }}
                >
                    {label}
                </div>
            </div>
        </div>
    )
}

GlobalYouCursor.defaultProps = {
    color: "#111111",
    textColor: "#ffffff",
    label: "YOU",
}

addPropertyControls(GlobalYouCursor, {
    color: { type: ControlType.Color, title: "Color" },
    textColor: { type: ControlType.Color, title: "Text" },
    label: { type: ControlType.String, title: "Label" },
})
