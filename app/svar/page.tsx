import type { Metadata } from "next"
import Snapshot from "@/components/site/Snapshot"
import SnapshotMount from "@/components/site/SnapshotMount"
import PortfolioFooter from "@/components/framer/PortfolioFooter"
import { footer } from "@/content/footer"

export const metadata: Metadata = { title: "Svaroots Dashboard | Digvijay Shelar" }

export default function Page() {
    return (
        <Snapshot name="svar">
            {/* Contact footer with the copy-email button and live clock */}
            <SnapshotMount selector=".framer-1pcg9sa-container">
                <PortfolioFooter {...footer} bg="rgb(13, 17, 23)" xUrl="https://x.com/digvijayux" instagramUrl="https://instagram.com/digvijayux" />
            </SnapshotMount>
        </Snapshot>
    )
}
