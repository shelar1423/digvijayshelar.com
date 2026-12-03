"use client"
import * as React from "react"
import { motion } from "motion/react"

/**
 * InternshipBadge — Clean architectural folder badge.
 * Uses crisp pixel-exact clipPath polygon shapes so the folder tab cut is fixed
 * and padding remains perfectly balanced regardless of text length.
 */

const BODY_FONT = "var(--font-body), 'Open Sans', sans-serif"

type Props = {
    label?: string
    image?: string
    imageFit?: "contain" | "cover" | "fill" | "none"
    href?: string
    openInNewTab?: boolean
    dotColor?: string
    textColor?: string
    bg?: string
    borderColor?: string
    badgeStyle?: "folderTab" | "chamfer" | "rect"
}

export default function InternshipBadge(props: Props) {
    const {
        label = "Designing for trust • Former Intern @ HDFC Bank",
        image = "",
        imageFit = "contain",
        href = "",
        openInNewTab = false,
        dotColor = "rgb(28, 63, 202)",
        textColor = "rgb(28, 63, 202)",
        bg = "rgba(28, 63, 202, 0.06)",
        borderColor = "rgba(28, 63, 202, 0.25)",
        badgeStyle = "folderTab",
    } = props

    const Tag: any = href ? motion.a : motion.div
    const tagProps = href
        ? { href, target: openInNewTab ? "_blank" : "_self", rel: "noopener noreferrer" }
        : {}

    const clip =
        badgeStyle === "chamfer"
            ? "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)"
            : badgeStyle === "rect"
              ? "none"
              : "polygon(0 0, calc(100% - 16px) 0, calc(100% - 10px) 7px, 100% 7px, 100% 100%, 0 100%)"

    return (
        <div style={{ width: "100%", display: "flex", justifyContent: "flex-start", alignItems: "center" }}>
            <div
                style={{
                    display: "inline-flex",
                    background: borderColor,
                    padding: 1,
                    clipPath: clip !== "none" ? clip : undefined,
                    maxWidth: "100%",
                }}
            >
                <Tag
                    {...tagProps}
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "6px 14px 6px 11px",
                        background: bg,
                        clipPath: clip !== "none" ? clip : undefined,
                        textDecoration: "none",
                        cursor: href ? "pointer" : "default",
                        maxWidth: "100%",
                        minWidth: 0,
                        boxSizing: "border-box",
                    }}
                >
                    <span style={{ width: 6, height: 6, background: dotColor, flexShrink: 0 }} />
                    <span
                        style={{
                            fontFamily: BODY_FONT,
                            fontSize: 12.5,
                            fontWeight: 600,
                            letterSpacing: "0.01em",
                            lineHeight: 1.3,
                            whiteSpace: "normal",
                            minWidth: 0,
                            overflowWrap: "break-word",
                            color: textColor,
                        }}
                    >
                        {label}
                    </span>
                    {image && (
                        <span
                            style={{
                                width: 20,
                                height: 20,
                                flexShrink: 0,
                                overflow: "hidden",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <img loading="lazy" decoding="async" src={image} alt="" style={{ width: "100%", height: "100%", objectFit: imageFit, display: "block" }} />
                        </span>
                    )}
                </Tag>
            </div>
        </div>
    )
}
