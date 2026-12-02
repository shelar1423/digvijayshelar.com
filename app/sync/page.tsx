import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import MoreWork from "@/components/site/MoreWork"
import SyncCase from "@/components/framer/Sync/SyncCase"
import SyncCaseMobile from "@/components/framer/Sync/SyncCaseMobile"
import { moreWork } from "@/content/moreWork"
import styles from "./sync.module.css"

export const metadata: Metadata = { title: "Sync | Digvijay Shelar" }

export default function Page() {
    return (
        <CasePage>
            {/* The case study has a separate phone edition, as on the original site. */}
            <div className={styles.desktop}>
                <SyncCase accent="rgb(10, 92, 224)" liveUrl="https://sync-web-phi.vercel.app" showChapters />
            </div>
            <div className={styles.phone}>
                <SyncCaseMobile accent="rgb(10, 92, 224)" liveUrl="https://sync-web-phi.vercel.app" />
            </div>
            <MoreWork projects={moreWork.sync} />
        </CasePage>
    )
}
