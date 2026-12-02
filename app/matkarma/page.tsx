import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import MatkarmaCaseStudy from "@/components/framer/MatkarmaCaseStudy"
import ProjectChapterRail from "@/components/framer/ProjectChapterRail"

export const metadata: Metadata = { title: "Matkarma | Digvijay Shelar" }

export default function Page() {
    return (
        <CasePage gap={10}>
            <MatkarmaCaseStudy accent="rgb(178, 74, 46)" />
            <ProjectChapterRail theme="matkarma" />
        </CasePage>
    )
}
