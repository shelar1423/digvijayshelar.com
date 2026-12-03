import type { Metadata } from "next"
import Snapshot from "@/components/site/Snapshot"
import SnapshotMount from "@/components/site/SnapshotMount"
import FullScreenLoader from "@/components/framer/FullScreenLoader"
import KineticTextSwapper from "@/components/framer/Kinetic_Text_Swapper"
import ShipLoop from "@/components/framer/ShipLoop"
import FeaturedWorksHeading from "@/components/framer/FeaturedWorksHeading"
import StackedProjectCards from "@/components/framer/StackedProjectCards"
import PortfolioFooter from "@/components/framer/PortfolioFooter"
import { footer } from "@/content/footer"
import { homeV2Projects } from "@/content/homeV2"

export const metadata: Metadata = { title: "Digvijay Shelar" }

const GRID = "/media/images/FG8mlvDxt9bFwrDSJcxt9YaD6tk.webp"

/** An earlier version of the home page, kept at /home-v2. */
export default function Page() {
    return (
        <Snapshot name="home-v2">
            {/* Logo + progress bar shown while the page loads, then fades out */}
            <SnapshotMount selector=".framer-1f08wwk-container">
                <FullScreenLoader imageUrl="/media/images/TGAaDYhIvhM4hGeWR1KAOCAdnZg.webp" logoSize={120} barColor="rgb(220, 38, 38)" loadDuration={1500} />
            </SnapshotMount>
            <SnapshotMount selector=".framer-o8q6ac-container">
                <KineticTextSwapper
                    prefix="We engineer"
                    rotatingWords={["Experiences", "Systems", "Interfaces", "Platforms"]}
                    wordSpacing={0.25}
                    animationStyle="3dRoll"
                    intervalTime={2.5}
                    staticColor="rgb(161, 161, 170)"
                    activeColor="rgb(24, 24, 27)"
                    font={{}}
                    textTransform="none"
                />
            </SnapshotMount>
            <SnapshotMount selector=".framer-r8qkf1-container">
                <ShipLoop
                    theme="light"
                    speed={1}
                    showCaptions
                    captionColor="rgb(140, 140, 140)"
                    captionFont={{ fontWeight: 400, fontStyle: "normal", fontFamily: '"Fragment Mono", monospace', fontSize: "15px", lineHeight: "1em", letterSpacing: "0.08em" }}
                />
            </SnapshotMount>
            <SnapshotMount selector=".framer-xg5p8d-container">
                <FeaturedWorksHeading
                    bg="rgb(255, 255, 255)"
                    bgImage={{ src: GRID }}
                    bgFit="cover"
                    paddingTop={0}
                    paddingBottom={24}
                    annotation="explore my work!"
                    line1="FEATURED"
                    line2="WORKS"
                    titleSize={60}
                    note={{ show: true, text: "This is a showcase of what happens when curiosity drives the process.", bg: "rgb(239, 208, 142)", color: "rgb(17, 17, 17)", rotate: -3 }}
                />
            </SnapshotMount>
            <SnapshotMount selector=".framer-kwm73s-container">
                <StackedProjectCards
                    contentMaxWidth={1120}
                    canonicalTitles
                    impactEffect
                    debrisCount={9}
                    debrisSize={1}
                    vibration={0.2}
                    bg="rgb(255, 255, 255)"
                    bgImage={{ src: GRID }}
                    bgFit="cover"
                    stickyTop={120}
                    tabWidth={190}
                    cardHeight={560}
                    sideInset={24}
                    paddingTop={0}
                    paddingBottom={24}
                    projects={homeV2Projects}
                />
            </SnapshotMount>
            <SnapshotMount selector=".framer-1nihf46-container">
                <PortfolioFooter {...footer} xUrl="https://x.com/digvijayux" instagramUrl="https://www.instagram.com/digvijayux" />
            </SnapshotMount>
        </Snapshot>
    )
}
