"use client"

import { useEffect, useState } from "react"

/**
 * Sticky "On this page" list built from the page's h2 headings. Highlights the
 * section under the middle of the screen and scrolls smoothly on click.
 * (Replaces the marketplace Table of Contents used on the Emerald case study.)
 */
export default function HeadingToc({
    scope = "main",
    scrollOffset = 80,
    background = "rgb(246, 246, 246)",
    text = "rgb(0, 0, 0)",
    active = "rgb(31, 103, 241)",
    hover = "rgb(0, 153, 255)",
}: {
    scope?: string
    scrollOffset?: number
    background?: string
    text?: string
    active?: string
    hover?: string
}) {
    const [items, setItems] = useState<{ id: string; label: string }[]>([])
    const [current, setCurrent] = useState(0)
    const [hovered, setHovered] = useState(-1)

    useEffect(() => {
        const root = document.querySelector(scope) ?? document.body
        const heads = [...root.querySelectorAll("h2")].filter((h) => h.getClientRects().length && h.textContent!.trim())
        heads.forEach((h, i) => { if (!h.id) h.id = `section-${i + 1}` })
        setItems(heads.map((h) => ({ id: h.id, label: h.textContent!.trim() })))

        const onScroll = () => {
            const mid = window.innerHeight / 2
            let idx = 0
            heads.forEach((h, i) => { if (h.getBoundingClientRect().top <= mid) idx = i })
            setCurrent(idx)
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [scope])

    const go = (id: string) => {
        const el = document.getElementById(id)
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - scrollOffset, behavior: "smooth" })
    }

    return (
        <nav aria-label="On this page" style={{ background, padding: 20, borderRadius: 8, display: "flex", flexDirection: "column", gap: 12, width: "100%", boxSizing: "border-box" }}>
            {items.map((it, i) => {
                const on = i === current
                return (
                    <button
                        key={it.id}
                        type="button"
                        onClick={() => go(it.id)}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(-1)}
                        style={{
                            all: "unset",
                            cursor: "pointer",
                            fontFamily: "'Inter', sans-serif",
                            fontSize: on ? 14 : 12,
                            fontWeight: on ? 600 : 500,
                            lineHeight: "1.3em",
                            letterSpacing: "-0.01em",
                            color: on ? active : hovered === i ? hover : text,
                            transition: "color .2s ease, font-size .2s ease",
                        }}
                    >
                        {it.label}
                    </button>
                )
            })}
        </nav>
    )
}
