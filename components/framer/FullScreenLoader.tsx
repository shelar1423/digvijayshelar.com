"use client"
import * as React from "react"
import { useState, useEffect, useRef } from "react"
import { motion } from "motion/react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"

// Shared signal key — Myvid.tsx listens to this
export const LOADER_DONE_FLAG = "__siteLoaderDone"
export const LOADER_EVENT = "siteLoaderComplete"

/**
 * FullScreenLoader
 * Full-screen black loader with a centred logo and a red progress line.
 * Fires window event "siteLoaderComplete" when done so the hero video can start.
 *
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 80
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function FullScreenLoader({
    imageUrl = "/media/images/rTMJwqjAbze0280TTpRbn8E91ws.webp",
    logoSize = 120,
    barColor = "rgb(220, 38, 38)",
    loadDuration = 2200,
    style,
}: {
    imageUrl?: string
    logoSize?: number
    barColor?: string
    /** Total time (ms) for the progress bar to fill before the screen slides away */
    loadDuration?: number
    style?: React.CSSProperties
}) {
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [mounted, setMounted] = useState(true)
    const [startProgress, setStartProgress] = useState(false)
    const [exiting, setExiting] = useState(false)
    const doneRef = useRef(false)

    useEffect(() => {
        if (isCanvas) return

        // Tiny delay so the first paint is the black screen (not a flash)
        const t0 = setTimeout(() => setStartProgress(true), 60)

        // Begin slide-up exit
        const t1 = setTimeout(() => setExiting(true), loadDuration)

        // Fully unmount + signal video
        const t2 = setTimeout(() => {
            if (doneRef.current) return
            doneRef.current = true
            setMounted(false)
            ;(window as any)[LOADER_DONE_FLAG] = true
            window.dispatchEvent(new CustomEvent(LOADER_EVENT))
        }, loadDuration + 750)

        return () => {
            clearTimeout(t0)
            clearTimeout(t1)
            clearTimeout(t2)
        }
    }, [loadDuration, isCanvas])

    // ── Canvas preview ──────────────────────────────────────────────────────
    if (isCanvas) {
        return (
            <div
                style={{
                    width: "100%",
                    height: 80,
                    backgroundColor: "rgb(0,0,0)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: 8,
                    ...style,
                }}
            >
                <img
                    src={imageUrl}
                    alt="logo"
                    style={{
                        width: Math.min(logoSize, 60),
                        height: Math.min(logoSize, 60),
                        objectFit: "contain",
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        height: 2,
                        width: "55%",
                        backgroundColor: barColor,
                    }}
                />
            </div>
        )
    }

    if (!mounted) return null

    return (
        <motion.div
            initial={{ y: 0 }}
            animate={{ y: exiting ? "-100vh" : 0 }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 99999,
                backgroundColor: "rgb(0, 0, 0)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: exiting ? "none" : "all",
            }}
        >
            {/* Spider logo */}
            <motion.img
                src={imageUrl}
                alt="logo"
                draggable={false}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{
                    width: logoSize,
                    height: logoSize,
                    objectFit: "contain",
                    userSelect: "none",
                    pointerEvents: "none",
                }}
            />

            {/* Red progress line — full width, pinned to bottom edge */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    overflow: "hidden",
                }}
            >
                <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: startProgress ? "100%" : "0%" }}
                    transition={{
                        duration: (loadDuration - 200) / 1000,
                        ease: [0.4, 0, 0.2, 1],
                    }}
                    style={{
                        height: "100%",
                        backgroundColor: barColor,
                        transformOrigin: "left center",
                    }}
                />
            </div>
        </motion.div>
    )
}

addPropertyControls(FullScreenLoader, {
    imageUrl: {
        type: ControlType.Image,
        title: "Logo Image",
    },
    logoSize: {
        type: ControlType.Number,
        title: "Logo Size",
        defaultValue: 120,
        min: 40,
        max: 400,
        step: 8,
        unit: "px",
        displayStepper: true,
    },
    barColor: {
        type: ControlType.Color,
        title: "Bar Color",
        defaultValue: "rgb(220, 38, 38)",
    },
    loadDuration: {
        type: ControlType.Number,
        title: "Duration (ms)",
        defaultValue: 2200,
        min: 800,
        max: 6000,
        step: 100,
        displayStepper: true,
    },
})
