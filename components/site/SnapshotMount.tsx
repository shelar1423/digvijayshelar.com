"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"

/**
 * Puts a live React component into a container inside a snapshot page, replacing
 * the static markup there (every element matching `selector`, so each breakpoint
 * copy gets one). Used for the interactive pieces of the older pages.
 *
 * Each container gets one dedicated host node that React owns; running the effect
 * again (React does this in development) reuses it instead of clearing it.
 */
export default function SnapshotMount({ selector, children }: { selector: string; children: React.ReactNode }) {
    const [hosts, setHosts] = useState<Element[]>([])
    useEffect(() => {
        const found = [...document.querySelectorAll(selector)].map((container) => {
            const existing = container.querySelector(":scope > [data-mount-host]")
            if (existing) return existing
            const host = document.createElement("div")
            host.setAttribute("data-mount-host", "")
            host.style.cssText = "width:100%;height:100%"
            container.replaceChildren(host)
            return host
        })
        setHosts(found)
    }, [selector])
    return <>{hosts.map((host, i) => createPortal(children, host, String(i)))}</>
}
