import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import MoreWork from "@/components/site/MoreWork"
import RaceItHomeV3 from "@/components/framer/RaceItHomeV3"
import { moreWork } from "@/content/moreWork"

export const metadata: Metadata = { title: "Race It Home: Hot Wheels x Blinkit Concept | Digvijay Shelar" }

export default function Page() {
    return (
        <CasePage gap={10}>
            <RaceItHomeV3
                launchVideoUrl="https://res.cloudinary.com/devwmmx5j/video/upload/q_auto,w_720/v1790171115/ScreenRecording_09-23-2026_19-12-37_1_mufnbo.mp4"
                raceVideoUrl=""
                jumpVideoUrl="https://res.cloudinary.com/devwmmx5j/video/upload/q_auto,w_720/v1790171362/ScreenRecording_09-23-2026_19-17-21_1_mw47ld.mp4"
                loopVideoUrl=""
                demoUrl="https://blinkit-hot-wheels.vercel.app/?me=1"
                skuFeedUrl=""
                statusBg="rgb(255, 255, 255)"
                statusInk="rgb(0, 0, 0)"
            />
            <MoreWork projects={moreWork.hotwheels} />
        </CasePage>
    )
}
