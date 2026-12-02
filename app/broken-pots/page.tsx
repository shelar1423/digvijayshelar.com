import type { Metadata } from "next"
import Snapshot from "@/components/site/Snapshot"
import SnapshotMount from "@/components/site/SnapshotMount"
import OneWishWillow from "@/components/framer/OneWishWillow"

export const metadata: Metadata = { title: "Broken Pots | Digvijay Shelar" }

export default function Page() {
    return (
        <Snapshot name="broken-pots">
            {/* "Click the box to open": the wish box, at the top and again near the end */}
            <SnapshotMount selector=".framer-1gmhx7w-container, .framer-1g6wzch-container">
                <OneWishWillow boxFit="contain" willowColor="rgb(92, 64, 51)" boxScale={1} bgColor="rgba(255, 255, 255, 0)" overlayColor="rgb(204, 0, 0)" />
            </SnapshotMount>
        </Snapshot>
    )
}
