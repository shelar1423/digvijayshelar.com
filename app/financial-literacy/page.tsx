import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import FinLitCaseStudy from "@/components/framer/FinLitCaseStudy"
import CaseNext from "@/components/framer/CaseNext"
import PortfolioFooter from "@/components/framer/PortfolioFooter"
import { footer } from "@/content/footer"

export const metadata: Metadata = { title: "Knowing, but not doing: Financial Literacy Research | Digvijay Shelar" }

export default function Page() {
    return (
        <CasePage>
            <FinLitCaseStudy
                accent="rgb(22, 98, 74)"
                eyebrow="UCDR II · UX Research"
                title="Knowing, but not doing."
                subtitle="77 young adults told us they want to be responsible with money. Almost none of them had started. We ran a mixed-methods study to find out what was actually in the way."
                role="UX Researcher & Designer"
                duration="UCDR II · Academic research"
                teamLabel="Nidhi Patil, Rashmi Gore, Khushna Kazi, Digvijay Shelar"
                platform="Research findings + behavioural model"
                toolsLabel="Google Forms, Figma, Miro"
                status="This is a research project. The output is a model of why financial knowledge fails to become behaviour — not a shipped product."
                maxWidth={1080}
            />
            <CaseNext
                label="Next case study"
                title="HDFC Bank — MyCards"
                blurb="Designing a new Overview section on the MyCards home screen, pulling spending and EMIs into one place, and proposing a subscriptions view that didn't exist before."
                meta="Product design · Internship"
                band="rgba(0, 0, 0, 0)"
                accent="rgb(22, 98, 74)"
                fontImport=""
            />
            <PortfolioFooter {...footer} />
        </CasePage>
    )
}
