import type { Metadata } from "next"
import Snapshot from "@/components/site/Snapshot"
import SnapshotMount from "@/components/site/SnapshotMount"
import MoreWork from "@/components/site/MoreWork"
import { moreWork } from "@/content/moreWork"

export const metadata: Metadata = { title: "Race It Home: Hot Wheels x Blinkit Concept | Digvijay Shelar" }

export default function Page() {
    return (
        <Snapshot name="hotwheels-safe">
            <SnapshotMount selector=".framer-186vavy-container">
                <MoreWork projects={moreWork.hotwheelsSafe} />
            </SnapshotMount>
        </Snapshot>
    )
}
