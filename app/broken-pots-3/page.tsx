import type { Metadata, Viewport } from "next"
import Snapshot from "@/components/site/Snapshot"
import SnapshotMount from "@/components/site/SnapshotMount"
import PersonaVideoCard from "@/components/framer/Workshop/PersonaVideoCard"
import BhagyammaPersonaCard from "@/components/framer/BhagyammaPersonaCard"
import RameshPersonaCard from "@/components/framer/Workshop/RameshPersonaCard"

export const metadata: Metadata = { title: "Matkarma: Service Design Case Study | Digvijay Shelar" }

// This page has only a desktop layout, so phones show it zoomed out, as on the original site.
export const viewport: Viewport = { width: 1470 }

const persona = { focalX: 0, focalY: 0, accentColor: "rgb(255, 119, 15)", gradientStrength: 88, borderRadius: 18 }

export default function Page() {
    return (
        <Snapshot name="broken-pots-3">
            {/* "Two voices": a looping video card and a details card for each person */}
            <SnapshotMount selector=".framer-1kq6cp8-container">
                <PersonaVideoCard
                    {...persona}
                    youtubeUrl="/media/hosted/i00wvo.mp4"
                    name="Bhagyamma"
                    role="Pot Seller"
                    description="❝ I want to make sure no pot goes to waste, and every customer leaves my stall happy. ❞"
                    tag="56 yrs old · Hyderabad"
                />
            </SnapshotMount>
            <SnapshotMount selector=".framer-1wofot0-container">
                <BhagyammaPersonaCard
                    accentColor="rgb(180, 83, 9)"
                    bgColor="rgba(252, 242, 245, 0)"
                    painPoints={["Pots break during transport — losses with no recovery", "Seasonal demand dips leave her with unsold stock", "Heavy competition from plastic alternatives", "Customers bargain aggressively, shrinking margins"]}
                    goals={["Stand out with unique, quality earthen pottery", "Find ways to upcycle or resell broken pots", "Maximise earnings during peak festive seasons"]}
                    needs={["A system to recover losses from breakage", "Storage and stocking structure between seasons", "Tools to plan supply around peak demand periods"]}
                    habits={["Wakes before dawn to prep and stack pots", "Tracks daily sales mentally — no written records", "Relies on repeat customers and word-of-mouth"]}
                />
            </SnapshotMount>
            <SnapshotMount selector=".framer-1yanecu-container">
                <PersonaVideoCard
                    {...persona}
                    youtubeUrl="/media/hosted/jfiu2u.mp4"
                    name="Ramesh Kumbhar"
                    role="Traditional Potter"
                    description="❝ My hands have shaped thousands of pots, but I can't control what happens after they leave my kiln. ❞"
                    tag="48 yrs old · Pune"
                />
            </SnapshotMount>
            <SnapshotMount selector=".framer-14w3qvf-container">
                <RameshPersonaCard
                    accentColor="rgb(180, 83, 9)"
                    bgColor="rgba(250, 245, 237, 0)"
                    painPoints={["25–30% breakage rate during firing and transport", "Fully dependent on middlemen — margins are paper thin", "No digital presence to reach urban buyers", "Seasonal demand dips cause months of income loss"]}
                    goals={["Sell directly to buyers and cut out middlemen", "Find a channel to repurpose or resell broken pieces", "Get fair, consistent pricing for his craft"]}
                    needs={["A direct marketplace to reach urban customers", "A way to list and sell broken pottery pieces", "Transparent pricing and income stability"]}
                    habits={["Works the wheel from dawn to noon, fires in the afternoon", "Piles broken pots aside — no system to deal with them", "Sells through the same two vendors for 20+ years"]}
                />
            </SnapshotMount>
        </Snapshot>
    )
}
