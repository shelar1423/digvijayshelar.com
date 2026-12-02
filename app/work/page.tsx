import type { Metadata } from "next"
import Nav from "@/components/site/Nav"
import PageShell from "@/components/site/PageShell"
import WorkGridCards from "@/components/framer/WorkGridCards"
import { conductorProject, otherProjects, workProjects } from "@/content/work"

export const metadata: Metadata = { title: "Work | Digvijay Shelar" }

export default function WorkPage() {
    return (
        <PageShell grid>
            <Nav />
            <div style={{ width: "100%", maxWidth: 1120 }}>
                <WorkGridCards
                    heading="Work"
                    subheading="Case studies and experiments, the projects that taught me the most"
                    showHeader
                    canonicalTitles
                    mainLabel="Featured Projects"
                    sideLabel="Other Projects"
                    mainTabLabel="PROJECT"
                    sideTabLabel="Project"
                    bg="rgb(255, 255, 255)"
                    ink="rgb(17, 17, 17)"
                    columns={2}
                    tabWidth={160}
                    cardHeight={460}
                    cardGap={32}
                    sideInset={40}
                    paddingTop={24}
                    paddingBottom={120}
                    projects={workProjects}
                    sideProjects={otherProjects}
                    conductorProject={conductorProject}
                />
            </div>
        </PageShell>
    )
}
