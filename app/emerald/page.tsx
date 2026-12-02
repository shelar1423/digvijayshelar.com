import type { Metadata } from "next"
import Snapshot from "@/components/site/Snapshot"
import SnapshotMount from "@/components/site/SnapshotMount"
import HeadingToc from "@/components/site/HeadingToc"

export const metadata: Metadata = { title: "Emerald: Design System Case Study | Digvijay Shelar" }

export default function Page() {
    return (
        <Snapshot name="emerald">
            {/* Sticky "on this page" list beside the case study */}
            <SnapshotMount selector=".framer-10gsg94-container">
                <HeadingToc scope='[data-snapshot="emerald"]' />
            </SnapshotMount>
        </Snapshot>
    )
}
