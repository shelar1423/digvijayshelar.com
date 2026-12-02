import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import MoreWork from "@/components/site/MoreWork"
import BreezyStudy from "@/components/framer/Breezy/BreezyStudy"
import BreezyHeroMood from "@/components/framer/Breezy/BreezyHeroMood"
import { moreWork } from "@/content/moreWork"

export const metadata: Metadata = { title: "Breezy | Digvijay Shelar" }

export default function Page() {
    return (
        <CasePage>
            <BreezyStudy accent="rgb(13, 118, 112)" bgColor="rgb(249, 251, 254)" maxWidth={1200} />
            <BreezyHeroMood />
            <MoreWork projects={moreWork.breezy} />
        </CasePage>
    )
}
