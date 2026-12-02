"use client"

import styles from "./TiltCarousel.module.css"

/**
 * Endless photo strip ("Phases of my life" on /origin). Replaces the Framer
 * marketplace "Infinite 3D Carousel": cards drift left, and a hovered card tilts
 * with a coloured edge on its bottom and right.
 */
export default function TiltCarousel({
    images,
    cardWidth = 320,
    cardHeight = 440,
    gap = 48,
    secondsPerCard = 3.6,
    borderColor = "rgb(233, 30, 99)",
    borderWidth = 12,
    radius = 24,
    tilt = -6,
}: {
    images: string[]
    cardWidth?: number
    cardHeight?: number
    gap?: number
    secondsPerCard?: number
    borderColor?: string
    borderWidth?: number
    radius?: number
    tilt?: number
}) {
    // Two identical runs let the strip loop by sliding exactly one run's width.
    const run = [...images, ...images, ...images]
    const vars = {
        "--card-w": `${cardWidth}px`,
        "--card-h": `${cardHeight}px`,
        "--gap": `${gap}px`,
        "--radius": `${radius}px`,
        "--edge": borderColor,
        "--edge-w": `${borderWidth}px`,
        "--tilt": `${tilt}deg`,
        "--duration": `${images.length * 3 * secondsPerCard}s`,
    } as React.CSSProperties

    return (
        <div className={styles.viewport} style={vars}>
            <div className={styles.track}>
                {[0, 1].map((copy) => (
                    <div className={styles.run} key={copy} aria-hidden={copy === 1}>
                        {run.map((src, i) => (
                            <div className={styles.card} key={`${copy}-${i}`}>
                                <img src={src} alt="" loading="lazy" decoding="async" />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    )
}
