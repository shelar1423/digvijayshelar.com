"use client"
import * as React from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"

type Props = {
    accent?: string
    rootRef?: { readonly current: HTMLElement | null }
    breakpoint?: "all" | "desktop" | "phone"
}

const CSS = `
.case-to-top{position:fixed;right:24px;bottom:24px;z-index:9999;width:52px;height:52px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:var(--case-top-accent);color:#fff;box-shadow:0 10px 26px color-mix(in srgb,var(--case-top-accent) 26%,transparent);cursor:pointer;opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .25s ease,transform .25s ease,background .2s ease,box-shadow .2s ease}
.case-to-top.on{opacity:1;transform:none;pointer-events:auto}
.case-to-top:hover{background:color-mix(in srgb,var(--case-top-accent) 80%,black);transform:translateY(-3px);box-shadow:0 14px 30px color-mix(in srgb,var(--case-top-accent) 32%,transparent)}
.case-to-top:focus-visible{outline:3px solid var(--case-top-accent);outline-offset:3px}
.case-to-top svg{display:block}
@media(max-width:600px){.case-to-top{right:16px;bottom:16px;width:48px;height:48px}}
@media(prefers-reduced-motion:reduce){.case-to-top{transition:none}}
`

/** @framerSupportedLayoutWidth any */
/** @framerSupportedLayoutHeight auto */
export default function CaseStudyBackToTop({ accent = "#0A5CE0", rootRef, breakpoint = "all" }: Props) {
    const [mounted, setMounted] = React.useState(false)
    const [shown, setShown] = React.useState(false)

    React.useEffect(() => {
        if (typeof document === "undefined" || RenderTarget.current() === RenderTarget.canvas) return
        setMounted(true)
        let raf = 0
        const update = () => {
            cancelAnimationFrame(raf)
            raf = requestAnimationFrame(() => {
                const root = rootRef?.current
                // Sync has separate desktop and phone articles: only the visible one owns the control.
                if (rootRef && (!root || root.getClientRects().length === 0)) {
                    setShown(false)
                    return
                }
                const width = root?.parentElement?.getBoundingClientRect().width ?? window.innerWidth
                if ((breakpoint === "desktop" && width < 810) || (breakpoint === "phone" && width >= 810)) {
                    setShown(false)
                    return
                }
                const distance = root ? -root.getBoundingClientRect().top : window.scrollY
                setShown(distance > window.innerHeight * .8)
            })
        }
        const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null
        if (rootRef?.current) {
            observer?.observe(rootRef.current)
            if (rootRef.current.parentElement) observer?.observe(rootRef.current.parentElement)
        }
        update()
        window.addEventListener("scroll", update, { passive: true })
        window.addEventListener("resize", update)
        return () => {
            cancelAnimationFrame(raf)
            observer?.disconnect()
            window.removeEventListener("scroll", update)
            window.removeEventListener("resize", update)
        }
    }, [rootRef, breakpoint])

    if (!mounted) return null
    const goTop = () => window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    })
    return createPortal(
        <>
            <style>{CSS}</style>
            <button
                type="button"
                className={"case-to-top" + (shown ? " on" : "")}
                style={{ "--case-top-accent": accent } as React.CSSProperties}
                onClick={goTop}
                aria-label="Back to top"
                aria-hidden={!shown}
                title="Back to top"
                tabIndex={shown ? 0 : -1}
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m5.5 14 6.5-6.5 6.5 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
        </>,
        document.body
    )
}

addPropertyControls(CaseStudyBackToTop, {
    accent: { type: ControlType.Color, title: "Theme colour", defaultValue: "#0A5CE0" },
    breakpoint: { type: ControlType.Enum, title: "Breakpoint", options: ["all", "desktop", "phone"], defaultValue: "all" },
})
