import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import MoreWork from "@/components/site/MoreWork"
import EliteFitCase from "@/components/framer/EliteFitCase"
import { moreWork } from "@/content/moreWork"

export const metadata: Metadata = {
    title: "EliteFit: Health and Fitness Tracker | Digvijay Shelar",
    description: "A premium health and fitness tracker that turns sleep, recovery and training into one clear call for today.",
    openGraph: {
        title: "EliteFit: one clear call for today",
        description: "A premium fitness tracker case study: research with 40 people, rejected ideas, and the screens that turn sleep, recovery and training into Train, Go easy or Rest.",
        url: "/elitefit",
        images: [{ url: "/media/elitefit/og.jpg", width: 1200, height: 630, alt: "EliteFit app screens: Today, Plan and Progress" }],
    },
    twitter: { card: "summary_large_image", images: ["/media/elitefit/og.jpg"] },
}

export default function Page() {
    return (
        <CasePage gap={10}>
            <EliteFitCase />
            <MoreWork projects={moreWork.elitefit} />
        </CasePage>
    )
}
