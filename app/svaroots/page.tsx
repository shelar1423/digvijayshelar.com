import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import MoreWork from "@/components/site/MoreWork"
import SvarootsPage from "@/components/framer/SvarootsPage"
import { moreWork } from "@/content/moreWork"

export const metadata: Metadata = { title: "Svaroots | Digvijay Shelar" }

export default function Page() {
    return (
        <CasePage>
            <SvarootsPage accent="rgb(179, 1, 0)" />
            <MoreWork projects={moreWork.svaroots} />
        </CasePage>
    )
}
