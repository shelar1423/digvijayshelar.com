import type { Metadata } from "next"
import CasePage from "@/components/site/CasePage"
import MoreWork from "@/components/site/MoreWork"
import HdfcCase from "@/components/framer/HdfcCase"
import { moreWork } from "@/content/moreWork"

export const metadata: Metadata = { title: "HDFC MyCards | Digvijay Shelar" }

export default function Page() {
    return (
        <CasePage>
            <HdfcCase accent="rgb(10, 92, 224)" />
            <MoreWork projects={moreWork.hdfc} />
        </CasePage>
    )
}
