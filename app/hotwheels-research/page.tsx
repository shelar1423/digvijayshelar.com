import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import RaceItHomeResearch from "@/components/framer/RaceItHomeResearch"

export const metadata: Metadata = { title: "Race It Home: Research | Digvijay Shelar" }

export default function Page() {
    return (
        <CasePage>
            <RaceItHomeResearch backHref="/hotwheels" />
        </CasePage>
    )
}
