import type { Metadata } from "next"
import Nav from "@/components/site/Nav"
import PageShell from "@/components/site/PageShell"
import Lottie from "@/components/site/Lottie"
import StackedLabsCards from "@/components/framer/StackedLabsCards"
import { labs } from "@/content/playground"
import styles from "./playground.module.css"

export const metadata: Metadata = { title: "AI Playground: Prototypes | Digvijay Shelar" }

export default function PlaygroundPage() {
    return (
        <PageShell grid>
            <Nav />
            <section className={styles.intro}>
                <h1 className={styles.title}>A playground for my AI experiments.</h1>
                <p className={styles.body}>
                    Half-finished ideas, weekend builds and vibe-coded prototypes. This is where I mess around with AI
                    tools and see what sticks — no polish promised.
                </p>
                <div className={styles.star} aria-hidden="true">
                    <Lottie src="/media/assets/jXXi2VMhI1x3Z19m2gFWvelHU.lottie" />
                </div>
                <svg className={styles.doodle} viewBox="0 0 561 188" aria-hidden="true">
                    <path
                        transform="translate(24.509 25.5)"
                        d="M248.536 138C141.961 138-81.933 129.193 31.026 114.961 143.986 100.729 419.132 59.853 364.254 55.858 309.375 51.864 108.991 30.893 31.026 30.893-46.938 30.893 345.568-2.807 511 .189"
                        fill="none"
                        stroke="rgb(255, 107, 90)"
                        strokeWidth="6"
                        strokeLinecap="round"
                    />
                </svg>
            </section>
            <StackedLabsCards
                mode="dark"
                bg="rgba(255, 255, 255, 0)"
                accentColor="rgb(74, 222, 128)"
                cardColorMode="perCard"
                cardColor="rgb(90, 185, 236)"
                cardTextColor="rgb(17, 17, 17)"
                cardBorderColor="rgb(0, 0, 0)"
                columns={2}
                tabWidth={160}
                mobileLayout="vertical"
                showGrid={false}
                paddingTop={80}
                paddingBottom={100}
                paddingH={56}
                labs={labs}
            />
        </PageShell>
    )
}
