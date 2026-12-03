"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import styles from "./Nav.module.css"

export const RESUME_URL = "https://drive.google.com/file/d/1D9s4CozTsi5bG8Wk69M27juQkjcPEWgy/view?usp=sharing"

const LINKS = [
    { label: "Home", mobileLabel: "Home", href: "/" },
    { label: "Work", mobileLabel: "Work", href: "/work" },
    { label: "About", mobileLabel: "About", href: "/origin" },
    { label: "AI Playground", mobileLabel: "Playground", href: "/playground" },
]
// The mobile menu lists Playground before About, as on the original site.
const MOBILE_ORDER = [0, 1, 3, 2]

function RollLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
    return (
        <Link href={href} className={styles.roll} onClick={onClick}>
            <span className={styles.rollInner}>
                <span>{label}</span>
                <span aria-hidden="true" className={styles.rollEcho}>
                    {label}
                </span>
            </span>
        </Link>
    )
}

/** Black "skew" pill with notched left/right ends (the site's Resume button). */
export function SkewButton({ href, label }: { href: string; label: string }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={styles.skew}>
            <svg viewBox="0 0 23 42" className={styles.skewEnd} aria-hidden="true">
                <path d="M0 22.31v12.054C0 38.581 3.432 42 7.667 42H23V0h-.234c-2.001 0-3.922.779-5.354 2.171l-15.1 14.672A7.6 7.6 0 0 0 0 22.31Z" fill="#fff" />
                <path transform="translate(1 1)" d="M0 21.247v11.48C0 36.744 3.299 40 7.368 40h14.737V0h-.224c-1.923 0-3.77.742-5.146 2.067L2.223 16.041A7.4 7.4 0 0 0 0 21.247Z" fill="#000" />
            </svg>
            <span className={styles.skewLabel}>{label}</span>
            <svg viewBox="0 0 23 42" className={styles.skewEnd} aria-hidden="true">
                <path d="M23 19.69V7.636C23 3.419 19.568 0 15.333 0H0v42h.234c2.001 0 3.922-.779 5.354-2.171l15.1-14.672A7.6 7.6 0 0 0 23 19.69Z" fill="#fff" />
                <path transform="translate(0 1)" d="M22.105 18.753V7.273C22.105 3.256 18.806 0 14.737 0H0v40h.225c1.923 0 3.769-.742 5.146-2.067l14.512-13.974a7.3 7.3 0 0 0 2.222-5.206Z" fill="#000" />
            </svg>
        </a>
    )
}

export default function Nav() {
    const [open, setOpen] = useState(false)
    const pathname = usePathname()
    useEffect(() => setOpen(false), [pathname])

    return (
        <header className={styles.header}>
            <div className={styles.bar} data-open={open}>
                <div className={styles.row}>
                    <Link href="/" className={styles.logo} aria-label="Digvijay Shelar, home">
                        <img src="/media/images/a12jVgGhIrhjJ6PnwtYNAhY54.webp" alt="DS" width={60} height={40} />
                    </Link>

                    <nav className={styles.desktopLinks} aria-label="Main">
                        {LINKS.map((l) => (
                            <RollLink key={l.href} href={l.href} label={l.label} />
                        ))}
                    </nav>

                    <div className={styles.desktopCta}>
                        <SkewButton href={RESUME_URL} label="Resume" />
                    </div>

                    <button
                        type="button"
                        className={styles.burger}
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        onClick={() => setOpen((o) => !o)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>

                <nav id="mobile-menu" className={styles.mobileMenu} aria-label="Main" hidden={!open}>
                    {MOBILE_ORDER.map((i) => (
                        <RollLink key={LINKS[i].href} href={LINKS[i].href} label={LINKS[i].mobileLabel} onClick={() => setOpen(false)} />
                    ))}
                    <div className={styles.mobileCta}>
                        <SkewButton href={RESUME_URL} label="Resume" />
                    </div>
                </nav>
            </div>
        </header>
    )
}
