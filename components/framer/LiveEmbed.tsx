"use client"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"
import { useEffect, useRef, useState } from "react"

/**
 * Live Embed — MacBook frame (all black, flat, no shadows)
 *
 * A front-on MacBook with the live site running on its screen. The site
 * renders at a real desktop viewport and is scaled to fit. Loads when
 * scrolled near. Phones (≤ 900px) get the fallback screenshot; the Framer
 * canvas shows the fallback inside the frame.
 *
 * @framerIntrinsicWidth 1020
 * @framerIntrinsicHeight 680
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */

const BLACK = "#0b0b0c"

const CSS = `
.lx-shot{display:none}
@media (max-width:900px){.lx-mac{display:none}.lx-shot{display:block}}
`

export default function LiveEmbed({
    url = "https://svarootsdashboard.vercel.app/",
    fallback = "/media/images/uRD4sMTpwXg8zWMe3ZFTNdJm1E.webp",
    viewportWidth = 1440,
    viewportHeight = 900,
    title = "Svaroots dashboard, live",
    style,
}: {
    url?: string
    fallback?: string
    viewportWidth?: number
    viewportHeight?: number
    title?: string
    style?: React.CSSProperties
}) {
    const isCanvas =
        RenderTarget.current() === RenderTarget.canvas ||
        RenderTarget.current() === RenderTarget.thumbnail
    const screenRef = useRef<HTMLDivElement>(null)
    const [load, setLoad] = useState(false)
    const [scale, setScale] = useState(0)

    useEffect(() => {
        const el = screenRef.current
        if (!el) return
        const update = () => setScale(el.clientWidth / viewportWidth)
        update()
        const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null
        ro?.observe(el)
        if (isCanvas) return () => ro?.disconnect()
        if (typeof window !== "undefined" && window.matchMedia("(max-width: 900px)").matches)
            return () => ro?.disconnect()
        if (typeof IntersectionObserver === "undefined") {
            setLoad(true)
            return () => ro?.disconnect()
        }
        const io = new IntersectionObserver(
            (e) => {
                if (e.some((x) => x.isIntersecting)) {
                    setLoad(true)
                    io.disconnect()
                }
            },
            { rootMargin: "600px 0px" }
        )
        io.observe(el)
        return () => {
            io.disconnect()
            ro?.disconnect()
        }
    }, [isCanvas, viewportWidth])

    return (
        <div style={{ width: "100%", ...style }}>
            <style>{CSS}</style>
            {fallback ? (
                <img
                    className="lx-shot"
                    src={fallback}
                    alt={title}
                    loading="lazy"
                    style={{ width: "100%", height: "auto", borderRadius: 16 }}
                />
            ) : null}

            <div className="lx-mac" style={{ width: "100%", padding: "0 3%", boxSizing: "border-box" }}>
                {/* lid */}
                <div
                    style={{
                        position: "relative",
                        width: "88%",
                        margin: "0 auto",
                        padding: "1.3% 1.3% 1.9%",
                        boxSizing: "border-box",
                        background: BLACK,
                        borderRadius: "18px 18px 6px 6px",
                    }}
                >
                    <div
                        ref={screenRef}
                        style={{
                            position: "relative",
                            width: "100%",
                            aspectRatio: `${viewportWidth} / ${viewportHeight}`,
                            background: "#000",
                            borderRadius: 6,
                            overflow: "hidden",
                        }}
                    >
                        {load && scale > 0 ? (
                            <iframe loading="lazy"
                                src={url}
                                aria-label={title}
                                allow="fullscreen; autoplay; clipboard-write"
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    width: viewportWidth,
                                    height: viewportHeight,
                                    border: 0,
                                    transform: `scale(${scale})`,
                                    transformOrigin: "0 0",
                                }}
                            />
                        ) : fallback ? (
                            <img loading="lazy" decoding="async"
                                src={fallback}
                                alt=""
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    objectPosition: "top",
                                    display: "block",
                                }}
                            />
                        ) : null}
                    </div>
                    {/* notch */}
                    <div
                        style={{
                            position: "absolute",
                            top: "1.3%",
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: "10%",
                            height: "2.6%",
                            minHeight: 10,
                            background: BLACK,
                            borderRadius: "0 0 8px 8px",
                            pointerEvents: "none",
                        }}
                    />
                </div>
                {/* base */}
                <div
                    style={{
                        position: "relative",
                        width: "100%",
                        height: 0,
                        paddingBottom: "2.2%",
                        background: BLACK,
                        borderRadius: "2px 2px 40% 40% / 2px 2px 100% 100%",
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            top: 0,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: "14%",
                            height: "45%",
                            background: "#1c1c1f",
                            borderRadius: "0 0 10px 10px",
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

addPropertyControls(LiveEmbed, {
    url: { type: ControlType.String, title: "URL", defaultValue: "https://svarootsdashboard.vercel.app/" },
    fallback: { type: ControlType.String, title: "Fallback image", defaultValue: "/media/images/uRD4sMTpwXg8zWMe3ZFTNdJm1E.webp" },
    viewportWidth: { type: ControlType.Number, title: "Viewport W", defaultValue: 1440, min: 320, max: 2560 },
    viewportHeight: { type: ControlType.Number, title: "Viewport H", defaultValue: 900, min: 320, max: 1600 },
    title: { type: ControlType.String, title: "Title", defaultValue: "Svaroots dashboard, live" },
})
