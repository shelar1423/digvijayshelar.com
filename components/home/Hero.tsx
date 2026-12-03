"use client"

import Link from "next/link"
import { motion } from "motion/react"
import InternshipBadge from "@/components/framer/InternshipBadge"
import DesignBuildShip from "@/components/framer/DesignBuildShip"
import RevealTransparent from "@/components/framer/RevealTransparent_1"
import styles from "./Hero.module.css"
import codeLink from "./codeLink.module.css"

/** Red hand-drawn sparkle next to the photo ("Highlight 3" in Framer). */
function Sparkle() {
    return (
        <svg viewBox="0 0 203 212" className={styles.sparkle} aria-hidden="true">
            <g transform="translate(13.5 13.501)" fill="none" stroke="rgb(217, 65, 65)" strokeWidth="15" strokeLinecap="round">
                <path d="M103 0C97.356 26 68.855 78 0 78" transform="translate(0 1)" />
                <path d="M0 77C4 51.333 24.2 0 73 0" transform="translate(103 107)" />
                <path d="M0 0C4 35.667 24.2 107 73 107" transform="translate(103 0)" />
                <path d="M103 105C97.356 70 68.855 0 0 0" transform="translate(0 79)" />
            </g>
        </svg>
    )
}

export default function Hero() {
    return (
        <>
            <section className={styles.hero} id="hero">
                <div className={styles.grid}>
                    <motion.div
                        className={styles.left}
                        initial={{ opacity: 0, x: -64 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
                    >
                        <div className={styles.titles}>
                            <InternshipBadge
                                label="Former Intern @ HDFC Bank"
                                image="/media/images/yBZrb0A6fflp7CrS16rSSbyfhY.webp"
                                imageFit="contain"
                                href="/hdfc"
                                dotColor="rgb(28, 63, 202)"
                                textColor="rgb(28, 63, 202)"
                                bg="rgb(255, 255, 255)"
                                borderColor="rgb(28, 63, 202)"
                                badgeStyle="folderTab"
                            />
                            <h1 className={styles.h1}>Hi, I&apos;m Digvijay, product designer</h1>
                        </div>
                        <p className={styles.lead}>
                            Crafts trustworthy experiences and{" "}
                            <Link href="/playground" className={codeLink.link}>
                                designs with code
                            </Link>{" "}
                            using modern AI workflows.
                        </p>
                        <p className={styles.powered}>
                            Powered by: <strong>Figma</strong>, <strong>Claude</strong>, <strong>GitHub</strong>, and{" "}
                            <strong>Vercel</strong>
                        </p>
                        <div className={styles.dbs}>
                            <DesignBuildShip
                                autoplay
                                loop
                                speed={1}
                                showCaptions={false}
                                captionColor="rgb(41, 44, 59)"
                                showControls={false}
                                controlColor="rgb(41, 44, 59)"
                                pauseOffscreen
                                respectReducedMotion
                                previewTime={3.8}
                            />
                        </div>
                    </motion.div>

                    <div className={styles.right}>
                        <div className={styles.photo}>
                            <RevealTransparent
                                autoReveal
                                autoRevealY={-70}
                                autoRevealXSpeed={0.3}
                                autoRevealYSpeed={0.4}
                                autoRevealXRange={60}
                                autoRevealYRange={20}
                                baseImageUrl="/media/images/qSpWDEPithEdyR80kEmgwGPM.webp"
                                revealImageUrl="/media/images/lpnoqoJ5dBlln5kSgZreJU2geE.webp"
                                blobRadius={0.3}
                                blobFadeSpeed={2.5}
                                colorBgVec3="1.0,1.0,1.0"
                                colorSoftShapeVec3="0.961,0.961,0.961"
                                colorLineVec3="0.91,0.91,0.91"
                                mobileBreakpoint={768}
                                mobileImagePosition="bottom"
                                fadeInDelay={0.2}
                                fadeInDuration={0.8}
                            />
                            <p className={styles.superhero}>Every Designer is a Super Hero</p>
                        </div>
                    </div>

                    <Sparkle />
                </div>

                <a
                    href="https://wallofportfolios.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.wop}
                    aria-label="Featured on Wall of Portfolios"
                >
                    <img src="/media/images/gw4m3I0W8SPyvXWtCvTRI8p0mNc.webp" alt="" />
                </a>
            </section>

            <section className={styles.tagline} aria-label="Design, build, ship">
                <p>DESIGN · BUILD · SHIP</p>
            </section>
        </>
    )
}
