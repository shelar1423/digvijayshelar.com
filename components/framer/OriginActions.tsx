"use client"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { motion } from "motion/react"
// Follow the shared About mode without loading the page-content module.
function originModeSnapshot() {
    return typeof document !== "undefined" &&
        document.documentElement.getAttribute("data-origin-mode") === "personal"
}
function subscribeOriginMode(listener: () => void) {
    window.addEventListener("origin-page-mode-change", listener)
    return () => window.removeEventListener("origin-page-mode-change", listener)
}
function useOriginPageMode() {
    return React.useSyncExternalStore(subscribeOriginMode, originModeSnapshot, () => false)
}

/**
 * OriginActions — action buttons for the Origin page.
 * "Download Resume" link + a "Copy Email" clipboard button.
 *
 * Shape: folder-tab, matching the FEATURED PROJECTS / MORE WORK toggle —
 * a notch stepped out of the top-right corner. Three notes on the technique:
 *  - clip-path discards border-radius AND box-shadow, so the pill radius is
 *    gone and hover depth uses drop-shadow (which follows the clipped shape).
 *  - a CSS border also gets cut off by clip-path, so the outlined button is
 *    drawn as two layers: an ink-filled outer clipped div, and an inner clipped
 *    div sitting inside it.
 *  - the inset MUST be padding on the outer div, not margin on the inner one.
 *    The inner layer is display:flex (block-level), so its vertical margins
 *    collapse through the outer div and the top/bottom border disappears.
 */

// DM Mono is loaded once in the site <head>, so no per-component @import.
const MONO = "'DM Mono', ui-monospace, Menlo, monospace"

// notch stepped out of the top-right corner
const FOLDER_CLIP =
    "polygon(0 0, calc(100% - 26px) 0, calc(100% - 17px) 9px, 100% 9px, 100% 100%, 0 100%)"
const BORDER_W = 1.5

type OriginActionsProps = { followOriginMode?: boolean; resumeFile?: string; resumeLink?: string; email?: string; accentColor?: string; resumeText?: string; copyEmailText?: string; copiedEmailText?: string }

export default function OriginActions(props: OriginActionsProps) {
    const { resumeLink, resumeFile, email, accentColor, resumeText, copyEmailText, copiedEmailText } = props
    const pagePersonal = useOriginPageMode()
    const personal = !!props.followOriginMode && pagePersonal
    const [copied, setCopied] = React.useState(false)
    const [downloading, setDownloading] = React.useState(false)
    const [downloadError, setDownloadError] = React.useState(false)
    const downloadResume = async (event: React.MouseEvent<HTMLAnchorElement>) => {
        if (!resumeFile) {
            if (!resumeLink) event.preventDefault()
            return
        }
        event.preventDefault()
        if (downloading) return
        setDownloading(true)
        setDownloadError(false)
        try {
            const response = await fetch(resumeFile)
            if (!response.ok) throw new Error("Resume download failed")
            const blob = await response.blob()
            const url = URL.createObjectURL(blob)
            const link = document.createElement("a")
            link.href = url
            link.download = "Digvijay_Shelar_CV.pdf"
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.setTimeout(() => URL.revokeObjectURL(url), 60000)
        } catch {
            setDownloadError(true)
        } finally {
            setDownloading(false)
        }
    }

    const handleCopy = () => {
        if (!email) return
        if (typeof navigator !== "undefined" && navigator.clipboard) {
            navigator.clipboard.writeText(email).catch(() => {})
        }
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const ink = accentColor || "#111111"

    // extra right padding keeps the label clear of the notch
    const buttonBase: React.CSSProperties = {
        padding: "16px 44px 16px 32px",
        fontFamily: MONO,
        fontSize: "14px",
        fontWeight: 500,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        cursor: "pointer",
        textDecoration: "none",
        outline: "none",
        whiteSpace: "nowrap",
    }

    return (
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center", width: "100%", padding: "24px 0" }}>
            {/* Download Resume — filled */}
            {!personal && <motion.a
                href={resumeFile || resumeLink || "#"}
                onClick={downloadResume}
                download={resumeFile ? "Digvijay_Shelar_CV.pdf" : undefined}
                aria-busy={downloading}
                aria-disabled={!resumeFile && !resumeLink}
                target={resumeFile ? undefined : "_blank"}
                rel="noopener noreferrer"
                style={{
                    ...buttonBase,
                    background: ink,
                    color: "#ffffff",
                    clipPath: FOLDER_CLIP,
                }}
                whileHover={{ y: -4, filter: "drop-shadow(0 12px 26px rgba(0,0,0,0.28))" }}
                whileTap={{ y: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
            >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                {downloading ? "Downloading…" : downloadError ? "Retry Resume Download" : resumeText}
            </motion.a>}

            {/* Copy Email — outlined, so the border is drawn as two clipped layers */}
            <motion.button
                onClick={handleCopy}
                style={{
                    appearance: "none",
                    border: "none",
                    padding: 0,
                    background: "transparent",
                    cursor: "pointer",
                    outline: "none",
                    lineHeight: 0,
                }}
                whileHover={{ y: -4, filter: "drop-shadow(0 10px 22px rgba(0,0,0,0.14))" }}
                whileTap={{ y: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
            >
                {/* outer = border fill. Inset via PADDING so nothing collapses. */}
                <div
                    style={{
                        background: ink,
                        clipPath: FOLDER_CLIP,
                        padding: BORDER_W,
                        display: "block",
                    }}
                >
                    {/* inner = face */}
                    <div
                        style={{
                            ...buttonBase,
                            background: "#ffffff",
                            color: ink,
                            clipPath: FOLDER_CLIP,
                        }}
                    >
                        {copied ? (
                            <>
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"/>
                                </svg>
                                {copiedEmailText}
                            </>
                        ) : (
                            <>
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                                </svg>
                                {personal ? "Copy my email" : copyEmailText}
                            </>
                        )}
                    </div>
                </div>
            </motion.button>
        </div>
    )
}

OriginActions.defaultProps = {
    resumeLink: "",
    email: "hello@example.com",
    accentColor: "#111111",
    resumeText: "Download Resume",
    copyEmailText: "Copy Email",
    copiedEmailText: "Email Copied!"
}

addPropertyControls(OriginActions, {
    followOriginMode: { type: ControlType.Boolean, title: "Origin toggle", defaultValue: false },
    resumeFile: { type: ControlType.File, title: "Resume PDF", allowedFileTypes: ["pdf"] },
    resumeLink: { type: ControlType.Link, title: "Resume Link" },
    resumeText: { type: ControlType.String, title: "Resume Text", defaultValue: "Download Resume" },
    email: { type: ControlType.String, title: "Email Address" },
    copyEmailText: { type: ControlType.String, title: "Copy Text", defaultValue: "Copy Email" },
    copiedEmailText: { type: ControlType.String, title: "Copied Text", defaultValue: "Email Copied!" },
    accentColor: { type: ControlType.Color, title: "Accent Color" }
})
