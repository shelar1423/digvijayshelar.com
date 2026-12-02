import type { Metadata } from "next"
import Nav from "@/components/site/Nav"
import styles from "./not-found.module.css"

export const metadata: Metadata = { title: "Page not found | Digvijay Shelar", robots: { index: false } }

const Spark = ({ className }: { className: string }) => (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M8 6c6 6 18 6 24 0-6 6-6 22 0 28-6-6-18-6-24 0 6-6 6-22 0-28Z" />
    </svg>
)

export default function NotFound() {
    return (
        <div className={styles.page}>
            <Nav />
            <main className={styles.main}>
                <div className={styles.wrap}>
                    <div>
                        <div className={styles.badge}>
                            <span>Error 404 · Page not found</span>
                        </div>
                        <h1 className={styles.title}>
                            Lost in the
                            <br />
                            multiverse?
                        </h1>
                        <p className={styles.lead}>
                            This page doesn&apos;t exist, or it has moved. Let&apos;s get you back to{" "}
                            <span className={styles.shimmer}>designs with code</span>.
                        </p>
                        <div className={styles.actions}>
                            <a className={`${styles.btn} ${styles.primary}`} href="/">
                                Back to home <span aria-hidden="true">→</span>
                            </a>
                            <a className={`${styles.btn} ${styles.secondary}`} href="/work">
                                Browse my work
                            </a>
                        </div>
                    </div>
                    <div className={styles.art} aria-hidden="true">
                        <Spark className={`${styles.spark} ${styles.one}`} />
                        <Spark className={`${styles.spark} ${styles.two}`} />
                        <div className={styles.num}>
                            4<b>0</b>4
                        </div>
                        <div className={styles.caption}>
                            Even superheroes take
                            <br />a wrong turn.
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
