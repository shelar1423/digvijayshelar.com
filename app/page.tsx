import Nav from "@/components/site/Nav"
import Hero from "@/components/home/Hero"
import RecentHighlightsMotion from "@/components/framer/RecentHighlightsMotion"
import FeaturedWorksHeading from "@/components/framer/FeaturedWorksHeading"
import FullScreenLoader from "@/components/framer/FullScreenLoader"
import StackedProjectCards from "@/components/framer/StackedProjectCards"
import TeammateSelect from "@/components/framer/TeammateSelect"
import BeyondDesign from "@/components/framer/BeyondDesignV2_2"
import { GRID_BG, achievements, beyondDesignCards, featuredProjects, teammates } from "@/content/home"
import styles from "./page.module.css"

export default function Home() {
    return (
        <div className={styles.page}>
            <Nav />
            <Hero />

            <section className={styles.full}>
                <RecentHighlightsMotion
                    label="Recent highlight"
                    usersTitle="My Figma plugin hit 500 users"
                    usersBody="Thank you for making it part of your workflow!"
                    motionEnabled
                    pluginUrl="https://www.figma.com/community/plugin/1515717687593530643/design-token-generator"
                />
            </section>

            <FeaturedWorksHeading
                bg="rgb(255, 255, 255)"
                bgImage={{ src: GRID_BG }}
                bgFit="cover"
                paddingTop={0}
                paddingBottom={24}
                annotation="explore my work!"
                line1="FEATURED"
                line2="WORKS"
                titleSize={60}
                note={{
                    show: true,
                    text: "This is a showcase of what happens when curiosity drives the process.",
                    bg: "rgb(239, 208, 142)",
                    color: "rgb(17, 17, 17)",
                    rotate: -3,
                }}
            />

            <FullScreenLoader
                imageUrl="/media/images/TGAaDYhIvhM4hGeWR1KAOCAdnZg.webp"
                logoSize={120}
                barColor="rgb(220, 38, 38)"
                loadDuration={1500}
            />

            <StackedProjectCards
                contentMaxWidth={1120}
                canonicalTitles
                impactEffect
                debrisCount={9}
                debrisSize={1}
                vibration={0.2}
                bg="rgb(255, 255, 255)"
                bgImage={{ src: GRID_BG }}
                bgFit="cover"
                stickyTop={120}
                tabWidth={190}
                cardHeight={560}
                sideInset={24}
                paddingTop={0}
                paddingBottom={24}
                projects={featuredProjects}
            />

            <TeammateSelect
                kicker="Player select"
                title="The people I’ve worked with"
                subtitle="What working with me was like, in their own words."
                teammates={teammates}
                autoplay
                seconds={5}
                accent="rgb(254, 210, 40)"
                highlight="rgb(212, 188, 239)"
                ink="rgb(37, 35, 44)"
                paper="rgb(255, 255, 255)"
            />

            <BeyondDesign
                cabinetMode
                cabinetEmail="digvijayux@gmail.com"
                retroScreen
                screenTexture={0.28}
                marioImage="/media/images/ujp5UjWu51LTVB4wpnD1psUVcXk.webp"
                marioLottieUrl=""
                marioScale={1.75}
                jumpSound="/media/assets/PRqd5rn1NTA5d1srTBuo6Zekl4.mp3"
                hitSound="/media/assets/q6Y2wlVNvzrOFxGDuLftNIUss.mp3"
                revealSound="/media/assets/0TL290pWuPnvtfMu4Hmgjfa8.mp3"
                title="Beyond Design"
                subtitle="My Achievements and the things I do when I'm not pushing pixels"
                achievementIntroQuote={"Moments\nthat matter."}
                rowGap={36}
                paddingTop={100}
                paddingBottom={100}
                paddingH={48}
                cards={beyondDesignCards}
                achievements={achievements}
            />
        </div>
    )
}
