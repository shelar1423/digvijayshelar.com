import type { Metadata } from "next"
import Nav from "@/components/site/Nav"
import WadaHero from "@/components/framer/WadaHero"
import WadaMeta from "@/components/framer/WadaMeta"
import WadaTLDR from "@/components/framer/WadaTLDR"
import WadaContext from "@/components/framer/WadaContext"
import WadaProcess from "@/components/framer/WadaProcess"
import WadaDiscover from "@/components/framer/WadaDiscover"
import WadaPersonas from "@/components/framer/WadaPersonas"
import WadaProblemHMW from "@/components/framer/WadaProblemHMW"
import WadaIdeate from "@/components/framer/WadaIdeate"
import WadaMarathon from "@/components/framer/WadaMarathon"
import WadaKeyTouchpoints from "@/components/framer/WadaKeyTouchpoints"
import WadaReflection from "@/components/framer/WadaReflection"
import { wada } from "@/content/wada"

export const metadata: Metadata = { title: "Reviving Heritage: Wadas of Pune | Digvijay Shelar" }

export default function Page() {
    return (
        <div style={{ minHeight: "100vh", background: "rgb(246, 246, 246)", display: "flex", flexDirection: "column", alignItems: "center", overflowX: "clip" }}>
            <Nav />
            <WadaHero {...wada.wadaHero} />
            <WadaMeta {...wada.wadaMeta} />
            <WadaTLDR {...wada.wadaTldr} />
            <WadaContext {...wada.wadaContext} />
            <WadaProcess {...wada.wadaProcess} />
            <WadaDiscover {...wada.wadaDiscover} />
            <WadaPersonas {...wada.wadaPersonas} />
            <WadaProblemHMW {...wada.wadaProblemHmw} />
            <WadaIdeate {...wada.wadaIdeate} />
            <WadaMarathon {...wada.wadaMarathon} />
            <WadaKeyTouchpoints {...wada.wadaKeyTouchpoints} />
            <WadaReflection {...wada.wadaReflection} />
        </div>
    )
}
