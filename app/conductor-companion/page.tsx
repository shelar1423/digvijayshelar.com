import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import ConductorCaseStudy from "@/components/framer/ConductorCaseStudy"
import ProjectChapterRail from "@/components/framer/ProjectChapterRail"

export const metadata: Metadata = { title: "PMPL Conductor’s Companion | Digvijay Shelar" }

export default function Page() {
    return (
        <CasePage>
            <ProjectChapterRail theme="conductor" />
            <ConductorCaseStudy accent="rgb(13, 122, 82)" />
        </CasePage>
    )
}
