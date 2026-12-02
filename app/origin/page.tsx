import type { Metadata } from "next"
import Nav from "@/components/site/Nav"
import PageShell from "@/components/site/PageShell"
import TiltCarousel from "@/components/site/TiltCarousel"
import OriginIntro from "@/components/framer/OriginIntro"
import OriginActions from "@/components/framer/OriginActions"
import ExperienceTimeline from "@/components/framer/ExperienceTimeline"
import EducationTimeline from "@/components/framer/EducationTimeline"
import OriginPageContent from "@/components/framer/OriginPageContent"
import { certifications, email, experience, intro, lifePhotos, resumePdf } from "@/content/origin"
import styles from "./origin.module.css"

export const metadata: Metadata = { title: "About | Digvijay Shelar" }

export default function OriginPage() {
    return (
        <PageShell grid>
            <Nav />
            <OriginIntro
                spotifyTrack={intro.spotifyTrack}
                temporaryTrack
                chessUsername={intro.chessUsername}
                showSkills
                frameType="photo"
                framePhoto={intro.framePhoto}
                frameFit="cover"
                heading={intro.heading}
                story={intro.story}
                personalHeading={intro.personalHeading}
                personalStory={intro.personalStory}
                personalFrameType="photo"
                personalFramePhoto={intro.personalFramePhoto}
            />
            <OriginActions
                followOriginMode
                resumeFile={resumePdf}
                resumeText="Download Resume"
                email={email}
                copyEmailText={email}
                copiedEmailText="Email Copied!"
                accentColor="rgb(17, 17, 17)"
            />
            <div className={styles.timelines}>
                <div className={styles.column}>
                    <ExperienceTimeline
                        followOriginMode
                        contentMaxWidth={800}
                        paddingTop={0}
                        paddingBottom={0}
                        title="Experience"
                        accentColor="rgb(17, 17, 17)"
                        items={experience}
                    />
                </div>
                <div className={styles.column}>
                    <EducationTimeline
                        endgameStart={100}
                        followOriginMode
                        contentMaxWidth={800}
                        paddingTop={0}
                        paddingBottom={40}
                        title="Certifications"
                        accentColor="rgb(17, 17, 17)"
                        items={certifications}
                    />
                </div>
            </div>
            <section className={styles.galleryTitle}>
                <OriginPageContent section="gallery" professionalTitle="PHASES OF MY LIFE" endgameStart={100} />
            </section>
            <TiltCarousel images={lifePhotos} />
            <section className={styles.closing}>
                <OriginPageContent section="closing" professionalTitle="ON TO THE NEXT ONE…." endgameStart={100} />
            </section>
        </PageShell>
    )
}
