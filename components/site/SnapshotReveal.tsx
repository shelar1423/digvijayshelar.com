"use client"

import { useEffect } from "react"

/**
 * Animated components in a snapshot were saved in their starting pose (faded out,
 * nudged down) because their animation ran in the browser. This plays that entrance
 * when each one scrolls into view, so nothing stays invisible.
 *
 * Only touches elements inside component containers (`*-container`), and skips
 * anything a SnapshotMount has since replaced with a live component.
 */
export default function SnapshotReveal({ name }: { name: string }) {
    useEffect(() => {
        const root = document.querySelector(`[data-snapshot="${name}"]`)
        if (!root) return
        // Component internals, plus layers carrying a Framer entrance effect (will-change + hidden start).
        const pending = [
            ...root.querySelectorAll<HTMLElement>("[class$='-container'] [style*='opacity'], [style*='will-change'][style*='opacity']"),
        ].filter((el) => {
            const o = parseFloat(el.style.opacity)
            return !Number.isNaN(o) && o < 0.1 && (el.textContent!.trim().length > 0 || el.querySelector("img, video, svg"))
        })
        if (!pending.length) return
        const show = (el: HTMLElement) => {
            el.style.transition = "opacity .6s cubic-bezier(.22,1,.36,1), transform .6s cubic-bezier(.22,1,.36,1)"
            el.style.opacity = "1"
            el.style.transform = "none"
        }
        const io = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (!e.isIntersecting) continue
                    show(e.target as HTMLElement)
                    io.unobserve(e.target)
                }
            },
            { rootMargin: "0px 0px -10% 0px" }
        )
        pending.forEach((el) => io.observe(el))
        return () => io.disconnect()
    }, [name])
    return null
}
