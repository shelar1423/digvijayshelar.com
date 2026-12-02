import type { Metadata } from "next"
import OneWishWillow from "@/components/framer/OneWishWillow"

export const metadata: Metadata = { title: "One Wish Willow | Digvijay Shelar" }

/** A single wish box, centred at the top of an off-white page (as in the original). */
export default function Page() {
    return (
        <main style={{ minHeight: "100vh", background: "rgb(252, 252, 252)", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 350, height: 470 }}>
                <OneWishWillow boxFit="contain" willowColor="rgb(92, 64, 51)" boxScale={1} bgColor="rgba(255, 255, 255, 0)" overlayColor="rgb(204, 0, 0)" />
            </div>
        </main>
    )
}
