import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import MyCardsCaseStudy from "@/components/framer/MyCardsCaseStudy"
import CaseNext from "@/components/framer/CaseNext"
import PortfolioFooter from "@/components/framer/PortfolioFooter"
import { footer } from "@/content/footer"

export const metadata: Metadata = { title: "HDFC MyCards: Product Design Internship | Digvijay Shelar" }

const logo = (name: string, file: string) => ({ name, logo: { src: `/media/images/${file}.webp` }, fit: "inherit", pad: -1 })

/** The earlier, longer write-up of the HDFC internship. */
export default function Page() {
    return (
        <CasePage>
            <MyCardsCaseStudy
                accent="rgb(0, 76, 143)"
                eyebrow="HDFC Bank · Product Design · Internship 2026"
                title="Helping cardholders find what matters most, faster."
                subtitle="As a Product Design Intern, I designed a new Overview section on the MyCards home screen, pulling spending and EMIs into one place, and proposing a subscriptions view that didn't exist before."
                ndaNote="This case study has been adapted to respect confidentiality. Final visual designs, internal documentation, research findings and business metrics have been omitted or abstracted. The wireframes shown illustrate my design process rather than the final interface."
                role="Product Design Intern"
                duration="2 months · 2026"
                teamLabel="A team of 3 designers"
                platform="Mobile web app"
                toolsLabel="Figma, Claude"
                heroImage={{ src: "/media/images/4N9ATOtDXxwo1JVU2L3k5t63Iw.webp" }}
                heroRatio={1.6}
                heroFit="cover"
                heroCaption=""
                apps={[
                    logo("CRED", "d0fDe809ryRJg4mfqvXMATBPo"),
                    logo("Axis", "JkP3QZ8NDdpTVhc31dcA0Pxrk"),
                    logo("Kotak", "cCuDwFMvS1JlNWkMEIceha21Tg"),
                    logo("IND Money", "debkx5vFDWWKPqOXPSOdg6Ny0Y"),
                    logo("AU Small Finance Bank", "TFPLAwOP36Z27pJDVbs8ix7PgHM"),
                    logo("ICICI", "bweyGWwnoIyT0CDKfvy4RpzZo"),
                ]}
                tileSize={72}
                logoFit="contain"
                logoPad={0}
                status="Parts of this work are being carried forward by the team. Nothing is public yet, so I can't share implementation details or outcomes."
                maxWidth={1080}
            />
            <CaseNext
                label="Next case study"
                title="Svaroots"
                blurb="Rebuilding the information architecture of an e-commerce admin dashboard, so the people running the store can actually find what they need."
                meta="Product design · Dashboard"
                band="rgba(0, 0, 0, 0)"
                accent="rgb(0, 76, 143)"
                fontImport=""
            />
            <PortfolioFooter {...footer} />
        </CasePage>
    )
}
