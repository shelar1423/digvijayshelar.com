"use client"
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"
// @ts-ignore Framer code component module
import CaseStudyBackToTop from "@/components/framer/CaseStudyBackToTop"

/* Matkarma (/matkarma) as one component: the final case study that replaces the
   /broken-pots trials, /phase2 and the MatkarmaV2 / V3 drafts. Built on the same
   skeleton as ConductorCaseStudy: hero card, meta row, numbered sections with a
   dot title, tags on every figure, cards for decisions. Responsive through
   container queries on .mk-shell. Section ids (mk-*) feed ProjectChapterRail (pot).
   The working field-officer phone (section 10) lives in this file. */

const HEAD = "'Bricolage Grotesque', sans-serif"
const BODY = "'Schibsted Grotesk', sans-serif"
const FONTS = ``

const FU = "/media/images/"
type Img = { src: string; w: number; h: number }
const im = (id: string, w: number, h: number): Img => ({ src: FU + id, w, h })

const IMG: Record<string, Img> = {
    heroPot: im("77sgD7L9hYZdoTRSU1huYxMLcQ.webp", 640, 640),
    potter: im("FoBV5gqDFM6p6Aodjgte3dvPAw.webp", 507, 760),
    officer: im("JBz8VZCc7DzavCLENGRwR6yMc.webp", 507, 760),
    tlWheel: im("GdEe73DyjAok2l4reP59pmexW7I.webp", 520, 520),
    tlDry: im("4vw0WKUo2SY3XDVpIrZzfXYA.webp", 520, 520),
    tlKiln: im("mOZKzg8J45xDkmTkwY0bhQpLePA.webp", 520, 520),
    tlCart: im("uph8eEY92AuqBiSYr1Xhed30.webp", 520, 520),
    chRetail: im("pv8zL7LUscrgfBOAivBBIANm4w.webp", 560, 560),
    chBulk: im("OiiqgSgif1owWZkZlFyNp1gpT8.webp", 560, 560),
    chCsr: im("zwAGfRIqz7GU4lJchqIU6jaWQ.webp", 560, 560),
    sceneYard: im("0CkuQKeXvDSJTUXeALnKzI6BI.webp", 760, 507),
    scenePile: im("lnTAB9ORc6q3It3Tec4vpYnpi20.webp", 480, 320),
    field1: im("3hnboT9dCOITFOdLuh3AASPUff8.webp", 1200, 1600),
    field2: im("unscXLypaikGpTMOumyrQUb1iqo.svg", 411, 459),
    field3: im("wRPbg5TggYC0BAwttiCfxWk8Em8.svg", 398, 459),
}

/* ---------- content ---------- */

const META = [
    { k: "Role", v: "Service and product designer", s: "Solo, with mentor reviews" },
    { k: "Duration", v: "8 weeks", s: "2 of them in the field" },
    { k: "Platform", v: "A service and 2 apps", s: "Field app: mobile, offline" },
    { k: "Methods", v: "Contextual inquiry, 18 interviews", s: "Blueprint, costing, prototype" },
]

const GLANCE = [
    { k: "My part", v: "Everything: cluster visits, interviews, the service model, costing, and the field officer’s app." },
    { k: "Setting", v: "Pottery clusters in Hyderabad and Pune. Potters, roadside sellers, and the buyers who never find them." },
    { k: "Status", v: "Service designed and costed. Field app prototyped. Marketplace screens are next." },
]

const STAKES = [
    { n: "25–30%", t: "of every batch breaks", d: "The figure potters gave me themselves. Estimates ranged 25–35%. Nobody said less." },
    { n: "0", t: "recovery routes", d: "No resale, no reuse, no collection, in either cluster I visited. Observed, not surveyed." },
    { n: "18", t: "people interviewed", d: "Twelve potters and six sellers, over two weeks, plus time on the wheel myself." },
]

const ASKS = ["Who collects it?", "What is it worth?", "Who will buy it?"]

const TIMELINE = [
    { y: "Shaped", k: "tlWheel", t: "At the wheel", d: "An air pocket or an off-centre wall shows up later as a crack." },
    { y: "Dried", k: "tlDry", t: "In the yard", d: "Uneven sun and wind crack pots before they see any fire." },
    { y: "Fired", k: "tlKiln", t: "In the kiln", d: "Open kilns heat unevenly. One bad firing erases a week of work." },
    { y: "Moved", k: "tlCart", t: "On the cart", d: "Every load to market loses a few more. The seller absorbs that." },
]

const DESK = [
    <><strong>Fired clay never becomes clay again.</strong> Above 550–600°C it loses its chemically bound water for good. Shards can become grog, aggregate or craft stock, but not new pots.</>,
    <><strong>Most breakage starts in the kiln.</strong> Traditional open kilns are documented as producing weak ware and heavy breakage, which better kiln design reduces (Govind et al., 2022).</>,
    <><strong>Pottery has no organising layer.</strong> Milk has dairy cooperatives and handloom has federations. Pottery has nothing that pools scattered loss into something worth collecting.</>,
    <><strong>Ground fired clay has a future.</strong> It behaves pozzolanically and is studied as a partial cement replacement. It’s the most promising route and the least proven.</>,
]

const METHODS = [
    { b: "Contextual inquiry", s: "Workshops, kilns, drying yards and markets, 2 weeks" },
    { b: "Interviews", s: "12 potters and 6 sellers, long-form" },
    { b: "On the wheel", s: "Throwing pots myself, to feel where they fail" },
    { b: "Stakeholder map", s: "Buyers, hubs, CSR, the material’s afterlife" },
]

const FIELD = [
    { k: "field1", t: "Interviewing at the wheel", d: "I asked about his week while he worked." },
    { k: "field2", t: "Shards, shapes and sizes", d: "No two breaks match. That’s why grading had to be simple." },
    { k: "field3", t: "How stock is organised", d: "Whole pots stacked high. Broken ones pushed aside." },
]

const OBSERVED = [
    <><strong>Storage is a burden, not just a cost.</strong> Sharp piles build up in already cramped workshops. They’re a hazard, and a quiet reminder of lost work.</>,
    <><strong>There is no word for sorting.</strong> Broken pieces are just rubbish. No one has a way to describe shards, because there has never been a reason to.</>,
    <><strong>The digital divide is real.</strong> Most potters don’t own a smartphone. Those who do use it for calls and voice notes.</>,
]

type Persona = { name: string; role: string; place: string; quote: string; cols: { label: string; tone: string; items: string[] }[] }
const PEOPLE: Persona[] = [
    {
        name: "Ramesh", role: "Potter", place: "Hyderabad cluster",
        quote: "I am paid for the pots that survive. The rest I stack behind the kiln and forget.",
        cols: [
            { label: "Pain points", tone: "pain", items: ["25–30% breakage in firing and transport", "Depends on middlemen, margins paper thin", "No route to city buyers except through someone else"] },
            { label: "Goals", tone: "goal", items: ["Get paid for the pots that break, not only the ones that survive", "Sell beyond the two vendors he has used for 20 years"] },
            { label: "Needs", tone: "need", items: ["Recovery on the 25–30%, with no new work on his side", "A price he can check on the spot, in front of him"] },
            { label: "Habits", tone: "habit", items: ["Wheel from dawn to noon, fires in the afternoon", "Piles broken pots aside with no system", "Phone for calls and voice notes only"] },
        ],
    },
    {
        name: "Bhagyamma", role: "Pot seller", place: "Roadside stall, Pune",
        quote: "Every load that comes in, some of it arrives already broken. That is my loss, not his.",
        cols: [
            { label: "Pain points", tone: "pain", items: ["Pots break in transport, with no recovery", "Seasonal dips leave unsold stock", "Cheap plastic squeezes her prices"] },
            { label: "Goals", tone: "goal", items: ["Stand out with good earthen pottery", "Upcycle or resell broken pots"] },
            { label: "Needs", tone: "need", items: ["A way to recover breakage losses", "Somewhere to store stock between seasons"] },
            { label: "Habits", tone: "habit", items: ["Up before dawn to stack the stall", "Tracks sales in her head, no records", "Repeat customers and word of mouth"] },
        ],
    },
]

const COSTS = [
    { g: "Material", t: "Clay, glaze and fuel", d: "Paid for once, then lost for good. Fired clay can’t be reworked." },
    { g: "Labour", t: "Hours, days, a kiln cycle", d: "Time at the wheel, days of drying, a full firing. None of it comes back." },
    { g: "Pride", t: "Good work becomes rubbish", d: "The most cited frustration wasn’t money. It was watching finished work get thrown out." },
]

const GAPS = [
    { a: "Storage", who: "Potters", why: "Shards pile up because nobody collects them and nothing tells anyone what they’re worth." },
    { a: "Vocabulary", who: "Potters, sellers", why: "No grade, so no price, so no trade. Every pile is “waste”." },
    { a: "Discovery", who: "Buyers", why: "Set designers, cafés and studios would use broken terracotta, but don’t know it exists in bulk or who to ask." },
    { a: "Organisation", who: "The whole craft", why: "No cooperative or federation to pool scattered loss into collectable volume." },
]

const HMW = [
    { g: "Value", t: "Get value out of breakage", d: "without putting new work, new tools or a smartphone in the artisan’s hands?" },
    { g: "Price", t: "Give shards a grade and a price", d: "when neither the material nor the trade has ever had a way to describe them?" },
    { g: "Demand", t: "Reach the buyers who already want this", d: "at a volume that makes collecting worth doing in the first place?" },
    { g: "Prevention", t: "Break fewer pots to begin with", d: "because a pot that survives sells by the piece, and a shard only ever sells by the kilo?" },
]

const ASSUME = [
    { k: "Artisan", v: "No smartphone needed. Sets shards aside between firings, hands them over weekly." },
    { k: "Field officer", v: "One per cluster, on a motorbike, with an Android phone and a small slip printer." },
    { k: "Material", v: "Graded as A, B or C by piece size. Sold as shard, chip or powder stock, never as clay." },
    { k: "Distance", v: "Conversion within about 50 km. Freight on a heavy, cheap material is the binding cost." },
    { k: "Scope", v: "In: collection, grading, payment, channels, the field app. Out: kiln redesign, marketplace screens (next)." },
]

type Idea = { tag: "Kept" | "Refined" | "Dropped"; t: string; d: string }
const IDEATION: { key: string; title: string; lead: string; ideas: Idea[]; chosen: string }[] = [
    {
        key: "work", title: "Who does the work",
        lead: "Every first idea quietly gave the potter a new job.",
        ideas: [
            { tag: "Dropped", t: "A selling app for potters", d: "Ramesh used his phone for exactly two things: calls and voice notes." },
            { tag: "Dropped", t: "Photograph and list your shards", d: "It puts more work on the person already losing the money." },
            { tag: "Kept", t: "A field officer on a weekly route", d: "Potters in a cluster live within walking distance. One route serves all of them." },
            { tag: "Refined", t: "Three tiers of participation", d: "Drop-and-done by default. Making mosaics or selling direct are optional, never required." },
        ],
        chosen: "A person, a route and a rate card, instead of an app on the potter’s phone.",
    },
    {
        key: "price", title: "How shards get a price",
        lead: "Shards had no grade, no words for them and no price.",
        ideas: [
            { tag: "Refined", t: "Five grades became three", d: "Five was fair on paper but slow to call in a yard. A, B and C, by piece size." },
            { tag: "Kept", t: "Weigh and grade in front of the potter", d: "Trust has to be earned on every visit, in plain sight." },
            { tag: "Kept", t: "One public rate card", d: "Same rate for everyone in the cluster, printed on every slip." },
            { tag: "Dropped", t: "Price it later at the hub", d: "Pay-later is exactly what middlemen already do." },
        ],
        chosen: "Weigh, grade and pay on the spot, at a published rate the potter can check.",
    },
    {
        key: "size", title: "How big to start",
        lead: "My first model was a full cooperative. Costing it changed the plan.",
        ideas: [
            { tag: "Dropped", t: "Hubs for 40–80 potters from day one", d: "Collection was never the constraint. The volume had nowhere to go." },
            { tag: "Refined", t: "Membership and a yearly dividend", d: "Kept for the mature model, not the pilot." },
            { tag: "Kept", t: "One anchor buyer before fifty potters", d: "Size collection to a commitment, not to hope." },
            { tag: "Kept", t: "Prevention before collection", d: "The officer’s first job is advice: kiln, drying, packing." },
        ],
        chosen: "One cluster, one officer, one conversion point, sized to one committed buyer.",
    },
]

const VERSIONS = [
    { b: "v1 · A cooperative", s: "Hub-and-spoke, modelled on dairy co-ops. 50 potters, three sales channels." },
    { b: "v2 · A pilot", s: "One cluster, one field officer, one conversion point. Prevention first." },
    { b: "v3 · Demand-led", s: "A CSR anchor buyer sets the volume. Collection follows it." },
]

const LANES = [
    { lane: "Artisan", note: "No software", above: true, steps: [{ t: "Sets shards aside", s: "Between firings" }, { t: "Hands them over", s: "Weekly, at the yard" }, { t: "Paid on the spot", s: "Cash, with a slip" }] },
    { lane: "Field officer", note: "App 02", above: false, steps: [{ t: "Runs the route", s: "Cluster mapped once" }, { t: "Weighs and grades", s: "In front of the potter" }, { t: "Pays and logs", s: "Offline, syncs later" }, { t: "Delivers to hub", s: "End of route" }] },
    { lane: "Collection hub", note: "Back office", above: false, steps: [{ t: "Sorts by grade", s: "Shard, chip, powder" }, { t: "Routes to conversion", s: "Local artisans, ~50 km" }, { t: "Lists inventory", s: "Feeds the marketplace" }] },
    { lane: "Buyer", note: "App 01", above: false, steps: [{ t: "Browses what exists", s: "Raw stock or finished work" }, { t: "Orders by grade or piece", s: "Retail, bulk or CSR" }] },
]

const STEPS = [
    { n: "01", t: "A pot breaks", d: "In drying, firing or transport. Now it has somewhere to go.", a: "Potter" },
    { n: "02", t: "Weekly pickup", d: "The officer arrives on a fixed route and weighs the pile.", a: "Field officer" },
    { n: "03", t: "Paid on the spot", d: "Cash in hand and a printed slip. Logged on the phone.", a: "Field officer" },
    { n: "04", t: "Hub intake", d: "Sorted by grade and colour, cleaned and stocked.", a: "Hub" },
    { n: "05", t: "Converted locally", d: "Mosaic artisans and grog makers within ~50 km.", a: "Hub" },
    { n: "06", t: "Bought", d: "By the piece, by the kilo, or as a CSR programme.", a: "Buyer" },
]

const TIERS = [
    { k: "Tier 01 · Default", t: "Drop and done", d: "Most potters. Set shards aside, get paid at the rate card. No time, no tech." },
    { k: "Tier 02 · Optional", t: "Artisan maker", d: "Paid per piece to turn shards into mosaic work. The hub lists and sells it." },
    { k: "Tier 03 · Advanced", t: "Direct seller", d: "Younger, digitally fluent potters, onboarded by the field officer." },
]

const DEMAND = [
    { k: "prop", t: "Film and set design", d: "Props read better weathered. A chipped rim is a feature." },
    { k: "cafe", t: "Cafés and interiors", d: "Shard walls, planters and counters, bought for texture." },
    { k: "mosaic", t: "Mosaic and craft", d: "Artisans turn shards into surfaces that sell by the piece." },
    { k: "workshop", t: "Workshops and studios", d: "Classes need cheap, forgiving material in bulk." },
    { k: "farm", t: "Farm boundary markers", d: "Found in the field, not in a report. Durable and local." },
    { k: "powder", t: "Ground clay additive", d: "A partial cement replacement. Promising, least proven." },
]

const CHANNELS = [
    { k: "chRetail", t: "Retail", s: "Sells by the piece", d: "Finished mosaic work and craft kits. Best margin, smallest volume." },
    { k: "chBulk", t: "Bulk", s: "Sells by the kilo", d: "Graded shards for landscapers, set designers and fit-outs. Moves tonnes, pays little." },
    { k: "chCsr", t: "CSR", s: "Buys the programme", d: "One company commits to a livelihoods programme and a volume up front.", on: true },
]

const PILOT = [
    { t: "Prevention before collection.", d: "A pot that never breaks sells whole at its piece price. A broken one can only ever sell by weight. So the officer advises on kilns, drying and packing first." },
    { t: "Convert within ~50 km.", d: "Shards are dense and cheap. Freight is the binding constraint, so conversion stays local." },
    { t: "One anchor buyer before fifty potters.", d: "Every potter I met had more breakage than they knew what to do with. The pilot’s job is to land a buyer, then size collection to it." },
]

const CONDITIONS = [
    { a: "Noon in an open drying yard", b: "Every number the payment depends on is huge, dark brown on white, above 12:1 contrast. No pale grey carries meaning." },
    { a: "Hands wet with slip or grey with dust", b: "Nothing smaller than a 56 px target. Weight is nudged with two big steppers, not typed." },
    { a: "No guaranteed signal", b: "Weigh, grade and pay resolve on the phone and queue. The slip prints regardless." },
    { a: "The potter is watching", b: "One screen exists only to be turned around: weight, rate and total, same size, before Pay." },
]

const EDGES = [
    { t: "Why would a potter trust us?", c: "Middlemen have a long history here.", r: "Cash on the spot, a public rate card, and a slip every time." },
    { t: "Quality disputes", c: "“That pile was worth more.” Both directions.", r: "Three plain grades, a photo on intake, and the screen turned to the potter." },
    { t: "No signal on the route", c: "Payments can’t wait for a network.", r: "Offline by default. Payments queue and sync in range." },
    { t: "Sharp, heavy logistics", c: "Shards cut hands and are costly to move.", r: "Standard intake bins, gloves, and conversion within ~50 km." },
    { t: "Seasonal cash flow", c: "Demand is festival-driven. Lean months hurt.", r: "Advances against future pickups, modelled on dairy co-op credit." },
    { t: "Festival surges", c: "Diwali and weddings spike breakage.", r: "Hub overflow storage, and year-round retail to smooth supply." },
    { t: "Bypass risk", c: "Why not buy straight from the potter?", r: "The value is grading and volume. One potter can’t fill a bulk order." },
    { t: "Remote potters", c: "Villages with no hub nearby.", r: "Dense clusters first. Fortnightly routes later." },
]

const LESSONS = [
    { t: "Subtraction is a design move.", d: "The strongest decision was removing the screen from the person the project was for. The service got better." },
    { t: "Cost the model before scaling it.", d: "I spent weeks making collection scale before the numbers showed collection was never the constraint." },
    { t: "Watch what the phone is for.", d: "Two days of seeing a phone used only for calls changed the brief from a selling app to a logistics service." },
]

const NEXT = [
    "Run one route for a month and see whether potters keep setting shards aside.",
    "Hold one real anchor-buyer conversation before collecting a single kilo.",
    "Test the turn-around screen at noon, in a yard, with slip on my hands.",
]

/* ---------- building blocks ---------- */

function Picture(p: { k: string; alt: string; className?: string; eager?: boolean }) {
    const i = IMG[p.k]
    return <img className={p.className} src={i.src} width={i.w} height={i.h} alt={p.alt} loading={p.eager ? "eager" : "lazy"} decoding="async" draggable={false} />
}

function Sec(p: { n: string; id: string; title: string; children?: React.ReactNode }) {
    return (
        <section className="mk-sec" id={p.id} aria-labelledby={p.id + "-h"}>
            <p className="mk-num" aria-hidden="true">({p.n})</p>
            <div className="mk-col">
                <h2 id={p.id + "-h"} className="mk-h2">
                    {p.title}
                    <span className="mk-dot">.</span>
                </h2>
                {p.children}
            </div>
        </section>
    )
}

const ICONS: Record<string, React.ReactNode> = {
    prop: <><path d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z" /><path d="M4 8l2.5-4h11L20 8" /><path d="M9.5 4L12 8M14.5 4L17 8" /></>,
    cafe: <><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z" /><path d="M17 10h2a2.5 2.5 0 0 1 0 5h-2" /><path d="M7 5.5V4M10.5 5.5V4M14 5.5V4" /></>,
    mosaic: <path d="M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z" />,
    workshop: <><ellipse cx="12" cy="15" rx="8" ry="3" /><path d="M8 15c0-3 1.5-6 4-6s4 3 4 6" /><path d="M12 9V5" /><ellipse cx="12" cy="5" rx="3" ry="1.2" /></>,
    farm: <><path d="M3 18h18" /><path d="M6 18v-4M10 18v-6M14 18v-5M18 18v-7" /><path d="M4 14l16-3" strokeDasharray="3 2" /></>,
    powder: <><path d="M9 3h6l-1 6H10L9 3z" /><path d="M10 9c-3 2-5 5-5 8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3c0-3-2-6-5-8" /></>,
}
const Ico = ({ k }: { k: string }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[k]}</svg>
)

/** Value per kilo against the tonnes a hub must clear: the zone that pays is empty. */
function Viability() {
    const W = 760, H = 430, L = 92, R = 34, T = 54, B = 76
    const px = (t: number) => L + (t / 100) * (W - L - R)
    const py = (v: number) => H - B - (v / 140) * (H - T - B)
    const pts = [
        { l: "Retail · kits and art", s: "pays well, moves nothing", x: 2, y: 120, a: "start" as const, dx: 18 },
        { l: "CSR · programmes", s: "project by project", x: 9, y: 60, a: "start" as const, dx: 18 },
        { l: "Bulk · shards by weight", s: "all the volume, no margin", x: 90, y: 18, a: "end" as const, dx: -18 },
    ]
    return (
        <figure className="mk-plot">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Value per kilo against tonnes a hub must clear each year. The zone above break-even with enough volume is empty.">
                <defs><pattern id="mkHatch" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity=".22" /></pattern></defs>
                {[0, 35, 70, 105, 140].map((v) => <line key={v} x1={L} y1={py(v)} x2={W - R} y2={py(v)} stroke="rgba(40,24,16,.1)" />)}
                <rect className="mk-plot-zone" x={px(60)} y={py(140)} width={px(100) - px(60)} height={py(25) - py(140)} fill="url(#mkHatch)" stroke="var(--accent)" strokeOpacity=".55" strokeWidth="1.25" strokeDasharray="6 5" rx="3" />
                <text x={(px(60) + px(100)) / 2} y={py(140) + 34} textAnchor="middle" fill="var(--accent)" fontSize="13" letterSpacing="1.1" fontWeight="700">THE ZONE THAT PAYS</text>
                <text x={(px(60) + px(100)) / 2} y={py(140) + 56} textAnchor="middle" fill="var(--accent)" fontSize="13.5" fontStyle="italic">nothing lands here</text>
                <line x1={L} y1={py(25)} x2={W - R} y2={py(25)} stroke="rgb(40,24,16)" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="5 4" />
                <rect x={L + 8} y={py(25) - 26} width={232} height={20} rx={10} fill="#fff" stroke="rgba(40,24,16,.12)" />
                <text x={L + 20} y={py(25) - 12} fill="rgb(40,24,16)" fillOpacity=".75" fontSize="12">~₹25/kg: the hub’s break-even</text>
                <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke="rgba(40,24,16,.22)" />
                <line x1={L} y1={T} x2={L} y2={H - B} stroke="rgba(40,24,16,.22)" />
                {[0, 35, 70, 105, 140].map((v) => <text key={v} x={L - 14} y={py(v) + 4} textAnchor="end" fill="rgb(120,104,94)" fontSize="12">₹{v}</text>)}
                {[0, 25, 50, 75, 100].map((t) => <text key={t} x={px(t)} y={H - B + 24} textAnchor="middle" fill="rgb(120,104,94)" fontSize="12">{t}t</text>)}
                <text x={L} y={T - 24} fill="rgb(40,24,16)" fillOpacity=".55" fontSize="12" letterSpacing="1">VALUE REALISED PER KG</text>
                <text x={W - R} y={H - 22} textAnchor="end" fill="rgb(40,24,16)" fillOpacity=".55" fontSize="12" letterSpacing="1">TONNES A HUB MUST CLEAR PER YEAR →</text>
                {pts.map((c) => (
                    <g key={c.l} className="mk-plot-pt">
                        <circle cx={px(c.x)} cy={py(c.y)} r="11" fill="var(--accent)" fillOpacity=".12" />
                        <circle cx={px(c.x)} cy={py(c.y)} r="6" fill="var(--accent)" stroke="#fff" strokeWidth="2.5" />
                        <text x={px(c.x) + c.dx} y={py(c.y) - 2} textAnchor={c.a} fill="rgb(40,24,16)" fontSize="14.5" fontWeight="650">{c.l}</text>
                        <text x={px(c.x) + c.dx} y={py(c.y) + 16} textAnchor={c.a} fill="rgb(120,104,94)" fontSize="12.5">{c.s}</text>
                    </g>
                ))}
            </svg>
            <figcaption className="mk-src">Every hour of design I’d done assumed a point in the top right. There isn’t one. Hub costs and channel prices are my estimates, not surveyed figures.</figcaption>
        </figure>
    )
}

/* ---------- the field officer's phone (sections 10 and 11) ---------- */

const ROUTE = [
    { name: "Lakshmi", place: "Kummari Basti", done: true },
    { name: "Ramesh", place: "Kummari Basti", next: true },
    { name: "Bhagyamma", place: "Pochampally" },
    { name: "Sattaiah", place: "Pochampally" },
]
const GRADES = [
    { g: "A", d: "Large pieces, clean break", r: 12 },
    { g: "B", d: "Mixed, some dust", r: 8 },
    { g: "C", d: "Fine rubble", r: 4 },
]
type Step = "route" | "weigh" | "grade" | "show" | "paid"
type PhoneState = { step: Step; kg: number; grade: string | null; queued: number }
type PhoneAct = { start?: () => void; nudge?: (d: number) => void; toGrade?: () => void; pick?: (g: string) => void; show?: () => void; change?: () => void; pay?: () => void; next?: () => void }

const fmtKg = (n: number) => n.toFixed(1)

/** A screen element: a real button in the demo, a plain span in the static figures. */
function B(p: { live: boolean; on?: () => void; className?: string; children?: React.ReactNode; label?: string; disabled?: boolean }) {
    return p.live
        ? <button type="button" className={p.className} onClick={p.on} aria-label={p.label} disabled={p.disabled}>{p.children}</button>
        : <span className={p.className}>{p.children}</span>
}

/** Pure renderer for one screen. Static figures pass no actions; the demo passes all of them. */
function FieldScreen({ s, act = {} }: { s: PhoneState; act?: PhoneAct }) {
    const g = GRADES.find((x) => x.g === s.grade)
    const total = g ? Math.round(s.kg * g.r) : 0
    const live = !!act.start
    return (
        <div className={"fp-ui is-" + s.step}>
            <p className="fp-status"><span>11:48</span><em><i />Offline{s.queued > 0 && ` · ${s.queued} waiting to sync`}</em></p>
            {s.step === "route" && <>
                <div className="fp-body">
                    <p className="fp-eye">Today’s route</p>
                    <p className="fp-big">6 stops</p>
                    <ul className="fp-route">
                        {ROUTE.map((r) => <li key={r.name} className={r.next ? "is-next" : r.done ? "is-done" : ""}><span><b>{r.name}</b><small>{r.place}</small></span>{r.done ? <i>✓ Done</i> : r.next ? <em>Next</em> : null}</li>)}
                    </ul>
                </div>
                <div className="fp-foot"><B live={live} className="fp-btn" on={act.start}>Start with Ramesh</B></div>
            </>}
            {s.step === "weigh" && <>
                <div className="fp-body">
                    <p className="fp-eye">Ramesh · Kummari Basti</p>
                    <div className="fp-weight"><b>{fmtKg(s.kg)}</b><span>kg</span><small>Check it matches the scale</small></div>
                    <div className="fp-steppers">
                        <B live={live} className="fp-step" on={() => act.nudge?.(-0.5)} label="Half a kilo less" disabled={s.kg <= 0.5}>−</B>
                        <B live={live} className="fp-step" on={() => act.nudge?.(0.5)} label="Half a kilo more">+</B>
                    </div>
                </div>
                <div className="fp-foot"><B live={live} className="fp-btn" on={act.toGrade}>Choose grade</B></div>
            </>}
            {s.step === "grade" && <>
                <div className="fp-body">
                    <p className="fp-eye">Grade · {fmtKg(s.kg)} kg</p>
                    <div className="fp-grades" role={live ? "radiogroup" : undefined} aria-label="Grade">
                        {GRADES.map((x) => (
                            live ? <button type="button" key={x.g} role="radio" aria-checked={s.grade === x.g} className={"fp-grade" + (s.grade === x.g ? " is-on" : "")} onClick={() => act.pick?.(x.g)}><b>{x.g}</b><span><strong>₹{x.r}/kg</strong><small>{x.d}</small></span><i aria-hidden="true">{s.grade === x.g ? "✓" : ""}</i></button>
                                : <span key={x.g} className={"fp-grade" + (s.grade === x.g ? " is-on" : "")}><b>{x.g}</b><span><strong>₹{x.r}/kg</strong><small>{x.d}</small></span><i aria-hidden="true">{s.grade === x.g ? "✓" : ""}</i></span>
                        ))}
                    </div>
                </div>
                <div className="fp-foot"><B live={live} className="fp-btn" on={act.show} disabled={!s.grade}>Show Ramesh the total</B></div>
            </>}
            {s.step === "show" && <>
                <div className="fp-body is-show">
                    <p className="fp-turn">↻ Facing Ramesh</p>
                    <p className="fp-calc">{fmtKg(s.kg)} kg × ₹{g?.r}</p>
                    <p className="fp-total">₹{total}</p>
                    <p className="fp-sub">Grade {g?.g} · {g?.d}</p>
                </div>
                <div className="fp-foot is-2"><B live={live} className="fp-btn is-ghost" on={act.change}>Change grade</B><B live={live} className="fp-btn" on={act.pay}>Pay ₹{total} cash</B></div>
            </>}
            {s.step === "paid" && <>
                <div className="fp-body is-center">
                    <p className="fp-ok" aria-hidden="true">✓</p>
                    <p className="fp-big">₹{total} paid to Ramesh</p>
                    <p className="fp-sub">In cash. His slip has printed.</p>
                    <p className="fp-saved">Saved on this phone. It syncs when you’re back in range.</p>
                </div>
                <div className="fp-foot"><B live={live} className="fp-btn" on={act.next}>Go to Bhagyamma</B></div>
            </>}
        </div>
    )
}

function Phone({ children, flipped }: { children?: React.ReactNode; flipped?: boolean }) {
    return <div className={"fp" + (flipped ? " is-flipped" : "")}><div className="fp-glass">{children}</div></div>
}

function FieldDemo() {
    const START: PhoneState = { step: "route", kg: 12, grade: null, queued: 1 }
    const [s, setS] = React.useState<PhoneState>(START)
    const [taps, setTaps] = React.useState(0)
    const [slip, setSlip] = React.useState<{ key: number; kg: number; g: string; r: number; total: number; time: string } | null>(null)
    const [result, setResult] = React.useState<{ taps: number; secs: number; ok: boolean } | null>(null)
    const t0 = React.useRef<number | null>(null)
    const tap = () => { if (t0.current === null) t0.current = performance.now(); setTaps((n) => n + 1) }
    const g = GRADES.find((x) => x.g === s.grade)
    const act: PhoneAct = {
        start: () => { tap(); setSlip(null); setResult(null); setS((x) => ({ ...x, step: "weigh" })) },
        nudge: (d) => { tap(); setS((x) => ({ ...x, kg: Math.max(0.5, Math.min(60, x.kg + d)) })) },
        toGrade: () => { tap(); setS((x) => ({ ...x, step: "grade" })) },
        pick: (gr) => { tap(); setS((x) => ({ ...x, grade: gr })) },
        show: () => { tap(); setS((x) => ({ ...x, step: "show" })) },
        change: () => { tap(); setS((x) => ({ ...x, step: "grade" })) },
        pay: () => {
            if (!g) return
            const n = taps + 1
            const secs = t0.current === null ? 0 : (performance.now() - t0.current) / 1000
            const total = Math.round(s.kg * g.r)
            setResult({ taps: n, secs, ok: s.kg === 12.5 && s.grade === "B" })
            setSlip({ key: Date.now(), kg: s.kg, g: g.g, r: g.r, total, time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) })
            setTaps(0); t0.current = null
            try { if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(40) } catch (e) {}
            setS((x) => ({ ...x, step: "paid", queued: x.queued + 1 }))
        },
        next: () => { tap(); setTaps(0); t0.current = null; setS({ ...START, queued: s.queued }) },
    }
    const done = !!result && result.ok
    const tasks = [
        { t: "Start with Ramesh", ok: done || s.step !== "route" },
        { t: "Nudge the weight to 12.5 kg", ok: done || s.kg === 12.5 },
        { t: "Grade it B, mixed with some dust", ok: done || s.grade === "B" },
        { t: "Show Ramesh the total, then pay", ok: done },
    ]
    return (
        <div className="fd">
            <div className="fd-info">
                <p className="mk-kicker">Try it</p>
                <p className="fd-h">Pay Ramesh for this week’s breakage.</p>
                <p className="fd-p">12.5 kg of mixed shards, grade B. You’re in a drying yard with no signal. Tap the phone like a field officer would.</p>
                <ul className="fd-tasks">{tasks.map((x) => <li key={x.t} className={x.ok ? "is-ok" : ""}><i aria-hidden="true">{x.ok ? "✓" : ""}</i>{x.t}</li>)}</ul>
                <div className="fd-stats" aria-live="polite">
                    <div><b>{result && s.step === "paid" ? result.taps : taps}</b><span>taps</span></div>
                    <div><b>{result ? result.secs.toFixed(1) + "s" : "–"}</b><span>last payment</span></div>
                    <div><b>{s.queued}</b><span>waiting to sync</span></div>
                </div>
                {result && s.step === "paid" && <p className="fd-done">{result.ok ? `₹100 to Ramesh in ${result.taps} taps, ${result.secs.toFixed(1)} s. No signal needed.` : `Paid in ${result.taps} taps. Try the brief: 12.5 kg, grade B.`}</p>}
                <p className="mk-src">Rates are illustrative. The payment queues on the phone and syncs later.</p>
            </div>
            <div className="fd-stage">
                <Phone flipped={s.step === "show"}><FieldScreen s={s} act={act} /></Phone>
                {slip && (
                    <div className="fd-slip" key={slip.key} role="img" aria-label={`Payment slip: ${fmtKg(slip.kg)} kg, grade ${slip.g}, ₹${slip.total}`}>
                        <b>MATKARMA</b><span>Breakage collection slip</span><hr />
                        <p><span>Potter</span><span>Ramesh</span></p><p><span>Time</span><span>{slip.time}</span></p><hr />
                        <p><span>{fmtKg(slip.kg)} kg × ₹{slip.r}</span><span>Grade {slip.g}</span></p>
                        <p className="is-total"><span>Paid</span><b>₹{slip.total}</b></p>
                        <em>Jo toota, wo bhi kaam aaye</em>
                    </div>
                )}
            </div>
        </div>
    )
}

const SCREENS: { s: PhoneState; t: string; d: string; n: string }[] = [
    { n: "01", t: "Route", d: "Today’s stops, the next one filled in.", s: { step: "route", kg: 12.5, grade: null, queued: 1 } },
    { n: "02", t: "Weigh", d: "Read off the scale. Two big steppers.", s: { step: "weigh", kg: 12.5, grade: null, queued: 1 } },
    { n: "03", t: "Grade", d: "Three grades, rate on every card.", s: { step: "grade", kg: 12.5, grade: "B", queued: 1 } },
    { n: "04", t: "Show the potter", d: "Faces the potter before Pay is reachable.", s: { step: "show", kg: 12.5, grade: "B", queued: 1 } },
    { n: "05", t: "Paid", d: "Slip prints, payment queues offline.", s: { step: "paid", kg: 12.5, grade: "B", queued: 2 } },
]

/* ---------- component ---------- */

interface Props { accent?: string }

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MatkarmaCaseStudy(props: Props) {
    const rootRef = React.useRef<HTMLElement>(null)
    const barRef = React.useRef<HTMLElement>(null)
    const { accent = "rgb(178, 74, 46)" } = props

    // Reading progress.
    React.useEffect(() => {
        const root = rootRef.current
        if (!root || typeof window === "undefined" || RenderTarget.current() === RenderTarget.canvas) return
        let raf = 0
        const update = () => {
            raf = 0
            const r = root.getBoundingClientRect()
            const span = Math.max(1, r.height - window.innerHeight)
            if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, -r.top / span))})`
        }
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
        update()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)
        return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf) }
    }, [])

    // Scroll reveals, the same as the other case studies. Nothing moves on the Framer
    // canvas or for visitors who prefer reduced motion; anything on screen at load shows straight away.
    React.useEffect(() => {
        const root = rootRef.current
        if (!root || typeof window === "undefined" || RenderTarget.current() === RenderTarget.canvas) return
        if (!("IntersectionObserver" in window)) return
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        root.classList.add("is-motion")
        const vh = window.innerHeight
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return
                io.unobserve(e.target)
                e.target.classList.add("is-in")
            })
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
        const onScreen = (el: Element) => el.getBoundingClientRect().top < vh * 0.9
        const watch = (el: HTMLElement, delay = 0) => {
            el.setAttribute("data-mk-rv", "")
            if (onScreen(el)) { el.classList.add("is-in"); return }
            if (delay) el.style.transitionDelay = delay + "ms"
            io.observe(el)
        }
        const GROUPS = ".mk-screens,.mk-reasons,.mk-stakes,.mk-glance,.mk-tl,.mk-field,.mk-methods,.mk-ideas,.mk-people,.mk-demand,.mk-chan,.mk-steps,.mk-tiers,.mk-edges"
        root.querySelectorAll<HTMLElement>(".mk-sec > .mk-num, .mk-col > *, .mk-idea > *").forEach((el) => {
            if (el.matches(GROUPS)) Array.from(el.children).forEach((c, i) => watch(c as HTMLElement, Math.min(i, 6) * 80))
            else if (!el.matches(".mk-idea")) watch(el)
        })
        return () => io.disconnect()
    }, [])

    return (
        <div className="mk-shell">
            <style dangerouslySetInnerHTML={{ __html: FONTS }} />
            <style dangerouslySetInnerHTML={{ __html: css(accent) }} />
            <CaseStudyBackToTop rootRef={rootRef} accent={accent} />
            <article ref={rootRef} className="mk" aria-label="Matkarma case study">
                <div className="mk-progress" aria-hidden="true"><i ref={barRef as React.RefObject<HTMLElement | null>} /></div>

                {/* hero */}
                <header className="mk-hero">
                    <div className="mk-hero-card">
                        <div className="mk-hero-text">
                            <p className="mk-hero-eye">Service design · Artisan economy</p>
                            <h1 className="mk-hero-title">Matkarma</h1>
                            <p className="mk-hero-sub">A recovery service for broken pottery, that the potter never has to log into.</p>
                            <p className="mk-hero-date">2026 · Pottery clusters in Hyderabad and Pune</p>
                        </div>
                        <div className="mk-hero-art" aria-hidden="true">
                            <Picture k="heroPot" className="mk-hero-pot" alt="" eager />
                            <div className="mk-hero-phone"><Phone><FieldScreen s={{ step: "show", kg: 12.5, grade: "B", queued: 1 }} /></Phone></div>
                        </div>
                    </div>
                    <dl className="mk-meta">
                        {META.map((m) => (
                            <div key={m.k}>
                                <dt>{m.k}</dt>
                                <dd><strong>{m.v}</strong>{m.s && <span>{m.s}</span>}</dd>
                            </div>
                        ))}
                    </dl>
                </header>

                <p className="mk-conf">Photos taken with consent. Names are the ones people asked me to use. Interviews were in Telugu, Marathi and Hindi; quotes are translated.</p>

                <Sec n="01" id="mk-brief" title="The brief">
                    <p className="mk-lead">Indian potters lose a quarter to a third of every batch to breakage, and none of it goes anywhere. I designed a service that turns that loss back into income, without asking the potter to do anything new.</p>
                    <dl className="mk-glance">
                        {GLANCE.map((g) => <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>)}
                    </dl>
                    <p className="mk-kicker">The loss, in three numbers</p>
                    <div className="mk-stakes">
                        {STAKES.map((x) => <div key={x.t}><b>{x.n}</b><strong>{x.t}</strong><span>{x.d}</span></div>)}
                    </div>
                    <div className="mk-think">
                        <figure className="mk-think-person"><Picture k="potter" alt="" /></figure>
                        <div className="mk-think-bubble">
                            <p className="mk-kicker">Every broken pot raises three questions</p>
                            <ul>{ASKS.map((a) => <li key={a}>{a}</li>)}</ul>
                            <p className="mk-src">Today nobody answers any of them, so the pile grows behind the kiln.</p>
                            <i className="mk-think-dot is-1" aria-hidden="true" /><i className="mk-think-dot is-2" aria-hidden="true" />
                        </div>
                    </div>
                </Sec>

                <Sec n="02" id="mk-context" title="Secondary research: four chances to break">
                    <p className="mk-lead">Before the clusters, I traced a pot’s life from wheel to market. It can crack at every stage, and each stage hands the loss to someone.</p>
                    <ol className="mk-tl">
                        {TIMELINE.map((t) => (
                            <li key={t.y}>
                                <Picture k={t.k} alt="" className="mk-tl-img" />
                                <b>{t.y}</b><strong>{t.t}</strong><span>{t.d}</span>
                            </li>
                        ))}
                    </ol>
                    <h3 className="mk-h3 mk-sub">What desk research told me</h3>
                    <ul className="mk-notes">{DESK.map((d, i) => <li key={i}>{d}</li>)}</ul>
                </Sec>

                <Sec n="03" id="mk-field" title="Field research: where the wheel turns">
                    <p className="mk-lead">Two weeks in pottery clusters in Hyderabad and Pune. I wanted the workflow under my fingernails, not a checklist of pain points.</p>
                    <ol className="mk-methods">{METHODS.map((m) => <li key={m.b}><b>{m.b}</b><span>{m.s}</span></li>)}</ol>
                    <div className="mk-field">
                        {FIELD.map((f) => (
                            <figure key={f.k}>
                                <Picture k={f.k} alt={f.t} />
                                <figcaption><strong>{f.t}</strong><span>{f.d}</span></figcaption>
                            </figure>
                        ))}
                    </div>
                    <h3 className="mk-h3 mk-sub">Three things I saw</h3>
                    <div className="mk-split">
                        <ul className="mk-notes">{OBSERVED.map((d, i) => <li key={i}>{d}</li>)}</ul>
                        <Picture k="scenePile" className="mk-art" alt="" />
                    </div>
                </Sec>

                <Sec n="04" id="mk-people" title="Two people, one loss">
                    <p className="mk-lead">The potter absorbs breakage at the kiln. The seller absorbs it again on the cart. Neither has a word for the pile, and neither has ever been offered anything for it.</p>
                    <div className="mk-people">
                        {PEOPLE.map((p) => (
                            <article className="mk-person" key={p.name}>
                                <header><span className="mk-avatar" aria-hidden="true">{p.name[0]}</span><p><b>{p.name}</b><span>{p.role} · {p.place}</span></p></header>
                                <blockquote>“{p.quote}”</blockquote>
                                <div className="mk-person-cols">
                                    {p.cols.map((c) => <div key={c.label} className={"is-" + c.tone}><p>{c.label}</p><ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="mk-dc">
                        <p className="mk-kicker">What changed my mind</p>
                        <p className="mk-dc-t">I arrived to build a selling tool for potters. Two days in, I’d watched Ramesh use his phone for exactly two things.</p>
                        <p className="mk-dc-r"><b>Calls and voice notes.</b> The pile behind his kiln wasn’t a listing problem. It was a logistics problem nobody had turned up for.</p>
                    </div>
                </Sec>

                <Sec n="05" id="mk-problem" title="The problem: nobody is counting it">
                    <p className="mk-lead">This isn’t a pricing problem or a marketing problem. It’s an infrastructure problem, and its costs compound.</p>
                    <ol className="mk-reasons is-3">
                        {COSTS.map((r) => <li key={r.t}><em>{r.g}</em><strong>{r.t}</strong><p>{r.d}</p></li>)}
                    </ol>
                    <h3 className="mk-h3 mk-sub">The gaps I was actually solving</h3>
                    <div className="mk-rvd" role="table" aria-label="Gaps, who feels them and why they persist">
                        <div className="mk-rvd-r is-head" role="row"><span role="columnheader">Gap</span><span role="columnheader">Who feels it</span><span role="columnheader">Why it persists</span></div>
                        {GAPS.map((r) => <div className="mk-rvd-r" role="row" key={r.a}><b role="cell">{r.a}</b><span role="cell">{r.who}</span><span role="cell">{r.why}</span></div>)}
                    </div>
                    <h3 className="mk-h3 mk-sub">Why prevention comes first</h3>
                    <div className="mk-vs">
                        <div className="is-on"><p>Prevention</p><b>Sold by the piece</b><span>A pot that survives drying, firing and transport sells whole, at the full value of the clay, fuel and labour in it.</span><em>Needs no infrastructure</em></div>
                        <div><p>Recovery</p><b>Sold by the kilo</b><span>Once broken, the same pot only ever sells as material, priced by weight, whatever it was.</span><em>Needs collection and transport</em></div>
                    </div>
                    <p className="mk-src">Deliberately unquantified. I didn’t collect verified output or price figures, so I won’t put a rupee number on it. The ordering holds without one.</p>
                </Sec>

                <Sec n="06" id="mk-insight" title="What I took from it">
                    <div className="mk-insight">
                        <p className="mk-insight-label">How might we</p>
                        <p className="mk-insight-head">Recover the loss from broken pottery by building infrastructure around the artisan, rather than putting tools in their hands?</p>
                        <p className="mk-insight-body">Every obvious fix (list it, photograph it, sort it, sell it) puts new digital work on the potter, and assumes a phone most of them don’t have.</p>
                    </div>
                    <p className="mk-kicker">Four questions inside it</p>
                    <ol className="mk-reasons">
                        {HMW.map((r) => <li key={r.t}><em>{r.g}</em><strong>{r.t}</strong><p>{r.d}</p></li>)}
                    </ol>
                    <p className="mk-chosen"><b>The move:</b> take the smartphone out of the artisan’s hands, and put the system on the two people who were always going to hold one, the field officer and the buyer.</p>
                    <p className="mk-kicker">Assumptions I designed for</p>
                    <div className="mk-rvd is-2" role="table" aria-label="Assumptions">
                        {ASSUME.map((a) => <div className="mk-rvd-r" role="row" key={a.k}><b role="cell">{a.k}</b><span role="cell">{a.v}</span></div>)}
                    </div>
                </Sec>

                <Sec n="07" id="mk-ideas" title="Ideation: three problems, three versions">
                    <p className="mk-lead">The model went through three versions. Every idea below was tried on paper or in a spreadsheet, and most were dropped for a reason.</p>
                    {IDEATION.map((g, gi) => (
                        <div className="mk-idea" key={g.key}>
                            <p className="mk-idea-h"><span>{gi + 1}</span>{g.title}</p>
                            <p className="mk-body">{g.lead}</p>
                            <ul className="mk-ideas">
                                {g.ideas.map((x) => <li key={x.t} className={"is-" + x.tag.toLowerCase()}><span className="mk-pill">{x.tag}</span><strong>{x.t}</strong><span>{x.d}</span></li>)}
                            </ul>
                            <p className="mk-chosen"><b>Chosen:</b> {g.chosen}</p>
                        </div>
                    ))}
                    <h3 className="mk-h3 mk-sub">How the model changed</h3>
                    <ol className="mk-methods is-3">{VERSIONS.map((m) => <li key={m.b}><b>{m.b}</b><span>{m.s}</span></li>)}</ol>
                </Sec>

                <Sec n="08" id="mk-service" title="The service: one route, one rate card">
                    <p className="mk-lead">A field officer runs a weekly route through the cluster, advises on what caused the breakage, then weighs, grades and pays for what broke anyway, in front of the potter.</p>
                    <figure className="mk-wide"><Picture k="sceneYard" className="mk-art" alt="A field officer weighs a crate of shards on a hanging scale while the potter watches" /></figure>
                    <div className="mk-bp-wrap">
                        <div className="mk-bp">
                            {LANES.map((l, li) => (
                                <React.Fragment key={l.lane}>
                                    {li === 1 && <div className="mk-swline"><span>The software line</span><em>Everything below this line runs on a screen</em></div>}
                                    <div className="mk-lane">
                                        <div className="mk-lane-h"><b>{l.lane}</b><span className={l.above ? "" : "is-sw"}>{l.note}</span></div>
                                        <div className="mk-lane-steps">{l.steps.map((s) => <div key={s.t}><strong>{s.t}</strong><span>{s.s}</span></div>)}</div>
                                    </div>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                    <p className="mk-src">Service blueprint. The line isn’t the usual line of visibility. It marks who has to operate software, and who doesn’t.</p>
                    <h3 className="mk-h3 mk-sub">From cracked pot to sale</h3>
                    <ol className="mk-steps">
                        {STEPS.map((s) => <li key={s.n}><b>{s.n}</b><strong>{s.t}</strong><span>{s.d}</span><em>{s.a}</em></li>)}
                    </ol>
                    <h3 className="mk-h3 mk-sub">Three doors, the potter picks</h3>
                    <div className="mk-tiers">
                        {TIERS.map((t, i) => <div key={t.k} className={i === 0 ? "is-on" : ""}><p>{t.k}</p><strong>{t.t}</strong><span>{t.d}</span></div>)}
                    </div>
                </Sec>

                <Sec n="09" id="mk-demand" title="Where it goes: demand is the scarce input">
                    <p className="mk-lead">Fired clay can’t become clay again, so recycling is off the table. But stakeholder mapping turned up six routes where the damage doesn’t matter, or is wanted.</p>
                    <ul className="mk-demand">
                        {DEMAND.map((d) => <li key={d.k}><Ico k={d.k} /><strong>{d.t}</strong><span>{d.d}</span></li>)}
                    </ul>
                    <p className="mk-kicker">Three channels, one inventory</p>
                    <div className="mk-chan">
                        {CHANNELS.map((c) => <div key={c.t} className={c.on ? "is-on" : ""}><Picture k={c.k} alt="" /><p>{c.s}</p><strong>{c.t}</strong><span>{c.d}</span>{c.on && <em>Load-bearing</em>}</div>)}
                    </div>
                    <h3 className="mk-h3 mk-sub">Costing it broke my first model</h3>
                    <Viability />
                    <div className="mk-insight is-soft">
                        <p className="mk-insight-label">The thing that makes it work</p>
                        <p className="mk-insight-head">Supply was never scarce. Demand is.</p>
                        <p className="mk-insight-body">A service built around collecting harder solves a problem that doesn’t exist. That’s why CSR isn’t a nice-to-have channel. One company committing to a livelihoods programme creates demand no single buyer can, and collection can finally be sized to something real.</p>
                    </div>
                    <h3 className="mk-h3 mk-sub">Sizing the pilot</h3>
                    <ol className="mk-pilot">
                        {PILOT.map((p, i) => <li key={p.t}><span>{String(i + 1).padStart(2, "0")}</span><strong>{p.t}</strong><p>{p.d}</p></li>)}
                    </ol>
                </Sec>

                <Sec n="10" id="mk-try" title="Try it: pay for a week’s breakage">
                    <p className="mk-lead">Before the screens, here’s the field officer’s flow working. Weigh, grade, turn the phone to the potter, pay. The slip prints below.</p>
                    <FieldDemo />
                </Sec>

                <Sec n="11" id="mk-tool" title="The field officer’s tool">
                    <p className="mk-lead">Keeping the potter off software puts the whole digital surface on one role. The brief for that tool is a place, not a feature list.</p>
                    <div className="mk-rvd is-2" role="table" aria-label="Field conditions and how the tool responds">
                        <div className="mk-rvd-r is-head" role="row"><span role="columnheader">Condition</span><span role="columnheader">So the tool</span></div>
                        {CONDITIONS.map((c) => <div className="mk-rvd-r" role="row" key={c.a}><b role="cell">{c.a}</b><span role="cell">{c.b}</span></div>)}
                    </div>
                    <h3 className="mk-h3 mk-sub">One transaction, five screens, no menu</h3>
                    <div className="mk-screens is-5">
                        {SCREENS.map((x) => (
                            <figure className="mk-screen is-chosen" key={x.n}>
                                <div className="mk-phone-fig"><Phone><FieldScreen s={x.s} /></Phone></div>
                                <figcaption><span className="mk-tag">{x.n}</span><strong>{x.t}</strong><span>{x.d}</span></figcaption>
                            </figure>
                        ))}
                    </div>
                    <div className="mk-think is-officer">
                        <figure className="mk-think-person"><Picture k="officer" alt="" /></figure>
                        <div className="mk-think-bubble">
                            <p className="mk-kicker">The turn-around screen</p>
                            <ul><li>12.5 kg × ₹8 = ₹100</li></ul>
                            <p className="mk-src">Weight, rate and total at the same size, facing the potter, before Pay can be reached. Trust is the reason a week of breakage gets handed to a stranger on a motorbike. It has to be earned in front of them, every visit.</p>
                            <i className="mk-think-dot is-1" aria-hidden="true" /><i className="mk-think-dot is-2" aria-hidden="true" />
                        </div>
                    </div>
                    <div className="mk-two">
                        <div><p>App 01 · Desktop-first</p><strong>The marketplace</strong><span>Retail, bulk and CSR buyers see what the hub actually holds, and commit to volume. Designing next.</span></div>
                        <div className="is-on"><p>App 02 · Mobile, offline</p><strong>The field officer’s tool</strong><span>Route, weigh, grade, pay, slip. What’s logged on the route is what the marketplace can sell.</span></div>
                    </div>
                </Sec>

                <Sec n="12" id="mk-edges" title="Where it could fall apart">
                    <p className="mk-lead">A cooperative fails on operations, not on the idea. These are the places I expected it to break, and what’s designed in.</p>
                    <ul className="mk-edges">
                        {EDGES.map((e, i) => <li key={e.t}><span className="mk-pill">{String(i + 1).padStart(2, "0")}</span><strong>{e.t}</strong><span>{e.c}</span><p><b>Designed in:</b> {e.r}</p></li>)}
                    </ul>
                </Sec>

                <Sec n="13" id="mk-lessons" title="What I learned">
                    <div className="mk-lessons">
                        <ol>
                            {LESSONS.map((l, i) => (
                                <li key={l.t} className="mk-lesson">
                                    <span className="mk-lesson-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                                    <h3 className="mk-lesson-t">{l.t}</h3>
                                    <p>{l.d}</p>
                                </li>
                            ))}
                        </ol>
                        <Picture k="field3" className="mk-lessons-art" alt="Counting stock at a roadside pot seller in Pune" />
                    </div>
                    <p className="mk-kicker">What I’d test next</p>
                    <ol className="mk-differently">{NEXT.map((d) => <li key={d}>{d}</li>)}</ol>
                    <blockquote className="mk-close"><b lang="hi">Jo toota, wo bhi kaam aaye.</b><span>Let what broke also be of use.</span></blockquote>
                    <p className="mk-src">Research, photos, the service model, costing, screens and design decisions are my own. Illustrations were generated from my field notes.</p>
                </Sec>
            </article>
        </div>
    )
}

addPropertyControls(MatkarmaCaseStudy, {
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "rgb(178, 74, 46)" },
})

/* ---------- styles ---------- */

function css(accent: string) {
    return `
.mk-shell{position:relative;width:100%;container-type:inline-size;container-name:mk}
.mk{--accent:${accent};--ink:rgb(23,24,28);--ink-2:rgb(43,44,49);--muted:rgb(91,95,102);--line:rgb(238,226,218);--tint:rgb(251,236,228);--soft:rgb(250,246,242);
  --type-display:40px;--type-section:28px;--type-subhead:20px;--type-lead:17px;--type-body:16px;--type-caption:14px;
  --copy-width:720px;--space-block:20px;--space-chapter:36px;--gutter:20px;
  width:100%;display:flex;flex-direction:column;color:var(--ink);font-family:${BODY};box-sizing:border-box;padding-bottom:var(--space-chapter)}
@container mk (min-width:700px){.mk{--type-display:56px;--type-section:36px;--type-subhead:24px;--type-lead:20px;--type-body:18px;--type-caption:15px;--space-block:24px;--space-chapter:52px;--gutter:32px}}
@container mk (min-width:1000px){.mk{--type-section:44px;--type-subhead:28px;--type-lead:21px;--type-body:19px;--space-chapter:64px;--gutter:40px}}
.mk *,.mk *::before,.mk *::after{box-sizing:border-box}
.mk :where(h1,h2,h3,h4,p,ol,ul,li,dl,dd,dt,figure,figcaption,blockquote){margin:0;padding:0}
.mk :where(ol,ul){list-style:none}
.mk img{display:block;max-width:100%;height:auto}
.mk strong{font-weight:700;color:var(--ink)}
.mk :where(p,h1,h2,h3,span,li,dd){overflow-wrap:break-word}

/* grid */
.mk-hero{width:100%;max-width:1160px;margin:0 auto;padding:0 var(--gutter);display:flex;flex-direction:column;gap:28px}
.mk-sec{width:100%;max-width:1160px;margin:0 auto;padding:var(--space-chapter) var(--gutter) 0;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;scroll-margin-top:90px}
.mk-sec::before{content:"";height:1px;background:var(--line);margin-bottom:calc(var(--space-chapter) - 8px)}
@container mk (min-width:1000px){
  .mk-sec{grid-template-columns:84px minmax(0,1fr);gap:0 16px}
  .mk-sec::before{grid-column:1/-1;margin-bottom:var(--space-chapter)}
  .mk-num{padding-top:14px}
}
.mk-num{font-weight:600;font-size:13px;line-height:1.4;letter-spacing:.04em;color:var(--accent)}
.mk-col{min-width:0;display:flex;flex-direction:column;gap:var(--space-block)}
.mk-col>*{min-width:0;max-width:100%}

/* type */
.mk-h2{font-family:${HEAD};font-weight:700;font-size:var(--type-section);line-height:1.12;letter-spacing:-.03em;color:var(--ink);max-width:900px}
.mk-dot{color:var(--accent)}
.mk-h3{font-family:${BODY};font-weight:600;font-size:var(--type-subhead);line-height:1.3;letter-spacing:-.015em;color:var(--ink)}
.mk-sub{margin-top:calc(var(--space-block) * .75)}
.mk-lead{font-weight:500;font-size:var(--type-lead);line-height:1.55;max-width:var(--copy-width);color:var(--ink)}
.mk-body{font-size:var(--type-body);line-height:1.6;max-width:var(--copy-width);color:var(--ink-2)}
.mk-src{font-size:13px;line-height:1.5;color:var(--muted)}
.mk-kicker{font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-bottom:-8px}

/* hero */
.mk-hero-card{position:relative;overflow:hidden;border-radius:16px;background:linear-gradient(160deg,rgb(251,240,232) 0%,rgb(246,226,214) 100%);display:flex;flex-direction:column}
.mk-hero-card::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(178,74,46,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(178,74,46,.07) 1px,transparent 1px);background-size:44px 44px;mask-image:linear-gradient(180deg,transparent 30%,#000 100%);-webkit-mask-image:linear-gradient(180deg,transparent 30%,#000 100%)}
.mk-hero-text{position:relative;z-index:2;padding:28px 22px 0;display:flex;flex-direction:column;gap:14px}
.mk-hero-eye{font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2)}
.mk-hero-title{font-family:${HEAD};font-weight:700;font-size:calc(var(--type-display) * 1.25);line-height:1.04;letter-spacing:-.04em;color:var(--accent)}
.mk-hero-sub{font-size:var(--type-lead);line-height:1.45;color:var(--ink);max-width:420px;font-weight:500}
.mk-hero-date{font-size:15px;line-height:1.4;color:var(--ink-2);font-weight:500}
.mk-hero-art{position:relative;display:flex;justify-content:center;align-items:center;gap:4%;padding:24px 8% 0;margin-bottom:-14%}
.mk-hero-pot{width:52%;mix-blend-mode:multiply;-webkit-mask-image:radial-gradient(closest-side,#000 62%,transparent 100%);mask-image:radial-gradient(closest-side,#000 62%,transparent 100%);filter:drop-shadow(0 24px 30px rgba(90,40,20,.16))}
.mk-hero-phone{width:38%;margin-left:-6%;margin-bottom:-4%}
.mk-hero-phone .fp{box-shadow:inset 0 0 0 1px rgba(140,70,45,.22),0 30px 50px -18px rgba(110,50,25,.45)}
@container mk (min-width:700px){
  .mk-hero-card{display:block;aspect-ratio:1162/640;border-radius:20px}
  .mk-hero-text{position:absolute;left:5%;top:15%;width:46%;padding:0;gap:18px}
  .mk-hero-art{position:absolute;right:4%;top:6%;width:50%;padding:0;margin:0;gap:5%}
  .mk-hero-date{margin-top:14px}
}

/* meta */
.mk-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 16px;padding:4px 0}
@container mk (min-width:700px){.mk-meta{grid-template-columns:repeat(4,minmax(0,1fr));padding:12px 0 0}}
.mk-meta div{display:flex;flex-direction:column;gap:8px}
.mk-meta div::before{content:"";height:2px;background:rgb(238,208,192)}
.mk-meta dt{font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.mk-meta dd{display:flex;flex-direction:column;gap:2px;font-size:var(--type-caption);line-height:1.45;color:var(--muted)}
.mk-meta dd strong{font-weight:600;font-size:16px;color:var(--ink)}
.mk-conf{width:100%;max-width:1160px;margin:0 auto;padding:16px var(--gutter) 0;font-size:var(--type-caption);line-height:1.5;color:var(--muted)}
@container mk (min-width:1000px){.mk-conf{padding-left:calc(var(--gutter) + 100px)}}

/* cards */
.mk-glance{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container mk (min-width:700px){.mk-glance{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}}
.mk-glance div{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.mk-glance dt{font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.mk-glance dd{margin:0;font-size:16px;line-height:1.5;color:var(--ink)}
.mk-stakes{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container mk (min-width:700px){.mk-stakes{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}}
.mk-stakes div{display:flex;flex-direction:column;gap:4px;padding:18px 20px;border-radius:16px;background:#fff;border:1px solid var(--line);box-shadow:0 3px 0 rgb(244,230,222)}
.mk-stakes b{font-family:${HEAD};font-weight:700;font-size:clamp(28px,4cqi,38px);line-height:1.05;letter-spacing:-.02em;color:var(--accent)}
.mk-stakes strong{color:var(--ink);font-weight:600;font-size:15px}
.mk-stakes span{font-size:14px;line-height:1.5;color:var(--muted)}
.mk-notes{display:flex;flex-direction:column;gap:10px;max-width:var(--copy-width)}
.mk-notes li{position:relative;padding-left:18px;font-size:var(--type-body);line-height:1.55;color:var(--ink-2)}
.mk-notes li::before{content:"";position:absolute;left:2px;top:.68em;width:7px;height:7px;border-radius:2px;background:var(--accent)}

/* thought bubble */
.mk-think{position:relative;display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:center;margin-top:8px}
.mk-think-person{order:2;justify-self:center;width:min(200px,60%)}
.mk-think-person img{width:100%;mix-blend-mode:multiply}
.mk-think-bubble{position:relative;display:flex;flex-direction:column;gap:12px;padding:22px 24px;border-radius:28px;background:#fff;border:1.5px solid var(--line);box-shadow:0 8px 24px rgba(90,40,20,.08)}
.mk-think-bubble .mk-kicker{margin:0}
.mk-think-bubble ul{display:flex;flex-direction:column;gap:10px}
.mk-think-bubble li{font-family:${HEAD};font-weight:600;font-size:clamp(20px,2.6cqi,26px);line-height:1.25;letter-spacing:-.01em;color:var(--ink)}
.mk-think-bubble li::before{content:"“";color:var(--accent)}
.mk-think-bubble li::after{content:"”";color:var(--accent)}
.mk-think.is-officer .mk-think-bubble li::before,.mk-think.is-officer .mk-think-bubble li::after{content:none}
.mk-think.is-officer .mk-think-bubble li{font-size:clamp(24px,3.4cqi,34px)}
.mk-think-dot{position:absolute;border-radius:50%;background:#fff;border:1.5px solid var(--line)}
.mk-think-dot.is-1{width:22px;height:22px;left:46%;bottom:-18px}
.mk-think-dot.is-2{width:12px;height:12px;left:42%;bottom:-36px}
@container mk (min-width:700px){
  .mk-think{grid-template-columns:220px minmax(0,1fr);gap:0 40px}
  .mk-think-person{order:0;width:100%}
  .mk-think-bubble{max-width:540px}
  .mk-think-dot.is-1{left:-24px;bottom:auto;top:46%}
  .mk-think-dot.is-2{left:-44px;bottom:auto;top:56%}
}

/* timeline: full-width artwork and a directional dotted connector */
.mk-tl{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.mk-tl li{position:relative;display:flex;flex-direction:column;gap:4px;padding:0 0 18px;border-radius:16px;background:#fff;border:1px solid var(--line);min-width:0}
.mk-tl-img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:15px 15px 0 0;margin-bottom:10px;background:rgb(248,230,218)}
.mk-tl b,.mk-tl strong,.mk-tl span{margin-left:16px;margin-right:16px}
.mk-tl b{font-family:${HEAD};font-weight:700;font-size:22px;color:var(--accent);letter-spacing:-.02em}
.mk-tl strong{font-size:16px;line-height:1.3}
.mk-tl span{font-size:14px;line-height:1.45;color:var(--muted)}
.mk-tl li:nth-child(odd)::after{content:"";position:absolute;left:100%;top:40%;width:26px;height:6px;background:radial-gradient(circle,var(--accent) 2px,transparent 2.5px) 0 50%/9px 6px repeat-x;pointer-events:none;animation:mkTimelineDots 1.2s linear infinite}
@container mk (min-width:800px){
  .mk-tl{grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
  .mk-tl li:not(:last-child)::after{content:"";position:absolute;left:100%;top:40%;width:26px;height:6px;background:radial-gradient(circle,var(--accent) 2px,transparent 2.5px) 0 50%/9px 6px repeat-x;pointer-events:none;animation:mkTimelineDots 1.2s linear infinite}
}
@keyframes mkTimelineDots{to{background-position:9px 50%}}

/* field */
.mk-methods{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@container mk (min-width:800px){.mk-methods{grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}}
.mk-methods.is-3{grid-template-columns:minmax(0,1fr)}
@container mk (min-width:800px){.mk-methods.is-3{grid-template-columns:repeat(3,minmax(0,1fr))}}
.mk-methods li{position:relative;display:flex;flex-direction:column;gap:3px;padding:12px 14px;border-radius:10px;background:var(--tint)}
.mk-methods b{font-weight:600;font-size:15px}
.mk-methods span{font-size:13.5px;line-height:1.45;color:var(--ink-2)}
@container mk (min-width:800px){.mk-methods li+li::before{content:"→";position:absolute;left:-21px;top:50%;transform:translateY(-50%);font-weight:700;color:var(--accent)}}
.mk-field{display:grid;grid-template-columns:minmax(0,1fr);gap:20px}
@container mk (min-width:640px){.mk-field{grid-template-columns:repeat(3,minmax(0,1fr))}}
.mk-field figure{display:flex;flex-direction:column;gap:10px}
.mk-field img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:14px;background:var(--soft)}
.mk-field figcaption,.mk-screen figcaption{display:flex;flex-direction:column;gap:3px;font-size:14px;line-height:1.45;color:var(--muted)}
.mk-field figcaption strong,.mk-screen figcaption strong{font-size:15.5px;line-height:1.35;color:var(--ink);font-weight:600}

/* tables */
.mk-rvd{border-radius:12px;overflow:hidden;border:1px solid var(--line);background:#fff}
.mk-rvd-r{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding:14px 18px;border-top:1px solid var(--line);font-size:15px;line-height:1.5;color:var(--ink-2)}
.mk-rvd-r:first-child{border-top:0}
.mk-rvd-r b{color:var(--ink);font-weight:600}
.mk-rvd-r.is-head{display:none;background:var(--tint);font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
@container mk (min-width:700px){
  .mk-rvd-r{grid-template-columns:150px minmax(0,1fr) minmax(0,1fr);gap:20px}
  .mk-rvd.is-2 .mk-rvd-r{grid-template-columns:150px minmax(0,1fr)}
  .mk-rvd-r.is-head{display:grid}
}

/* screens */
.mk-screens{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 16px;align-items:start}
@container mk (min-width:700px){.mk-screens.is-5{grid-template-columns:repeat(3,minmax(0,1fr))}}
@container mk (min-width:1000px){.mk-screens.is-5{grid-template-columns:repeat(5,minmax(0,1fr));gap:24px 16px}}
.mk-screen{display:flex;flex-direction:column;gap:14px;min-width:0}
.mk-phone-fig{padding:0 4%}
.mk-tag{align-self:flex-start;display:inline-block;margin-bottom:4px;padding:3px 9px;border-radius:999px;font-weight:700;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;line-height:1.2;background:var(--soft);color:var(--ink-2);border:1px solid var(--line)}
.mk-screen.is-chosen .mk-tag{background:var(--accent);border-color:var(--accent);color:#fff}

/* decision card */
.mk-dc{display:flex;flex-direction:column;gap:12px;padding:20px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.mk-dc .mk-kicker{margin:0}
.mk-dc-t{font-family:${HEAD};font-weight:700;font-size:20px;line-height:1.25;color:var(--ink)}
.mk-dc-r{font-size:15px;line-height:1.5;color:var(--ink-2);padding-top:12px;border-top:1px solid var(--line)}
.mk-dc-r b{color:var(--ink)}

/* insight */
.mk-insight{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:12px;padding:24px;border-radius:12px;background:var(--accent);color:#fff}
.mk-insight-label{font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:rgb(255,214,196)}
.mk-insight-head{font-family:${HEAD};font-weight:700;font-size:clamp(20px,3.2cqi,30px);line-height:1.25;letter-spacing:-.02em;color:#fff}
.mk-insight-body{font-size:16px;line-height:1.6;color:rgb(255,234,224)}
@container mk (min-width:700px){.mk-insight{padding:32px 36px}}
.mk-insight.is-soft{background:var(--tint);color:var(--ink)}
.mk-insight.is-soft .mk-insight-label{color:var(--accent)}
.mk-insight.is-soft .mk-insight-head{color:var(--ink)}
.mk-insight.is-soft .mk-insight-body{color:var(--ink-2)}
.mk-reasons{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container mk (min-width:700px){.mk-reasons{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}}
@container mk (min-width:800px){.mk-reasons.is-3{grid-template-columns:repeat(3,minmax(0,1fr))}}
.mk-reasons li{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.mk-reasons em{font-style:normal;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.mk-reasons strong{font-family:${HEAD};font-weight:700;font-size:18px;line-height:1.25;letter-spacing:-.01em}
.mk-reasons p{font-size:15px;line-height:1.5;color:var(--ink-2)}

/* ideation */
.mk-idea{display:flex;flex-direction:column;gap:16px;padding:22px;border-radius:16px;background:var(--soft);border:1px solid var(--line)}
@container mk (min-width:700px){.mk-idea{padding:28px}}
.mk-idea-h{display:flex;align-items:center;gap:10px;font-family:${HEAD};font-weight:700;font-size:var(--type-subhead);letter-spacing:-.02em}
.mk-idea-h span{width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;font-size:15px;display:flex;align-items:center;justify-content:center}
.mk-ideas{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
@container mk (min-width:700px){.mk-ideas{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mk-ideas li{display:flex;flex-direction:column;gap:4px;padding:14px 16px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.mk-ideas li.is-dropped{background:transparent;border-style:dashed}
.mk-ideas li.is-dropped strong{text-decoration:line-through;text-decoration-color:rgba(190,60,40,.55);color:var(--ink-2)}
.mk-ideas strong{font-size:15.5px;line-height:1.35}
.mk-ideas li>span:last-child{font-size:14px;line-height:1.45;color:var(--muted)}
.mk-pill{align-self:flex-start;padding:2px 8px;border-radius:999px;font-weight:700;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase}
.is-kept .mk-pill{background:var(--accent);color:#fff}
.is-refined .mk-pill{background:rgb(255,240,200);color:rgb(130,82,0)}
.is-dropped .mk-pill{background:rgb(255,236,230);color:rgb(160,52,24)}
.mk-chosen{font-size:15.5px;line-height:1.5;color:var(--ink);padding:12px 16px;border-radius:10px;background:var(--tint)}
.mk-chosen b{color:var(--accent)}

/* splits and art */
.mk-split{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:center}
@container mk (min-width:760px){.mk-split{grid-template-columns:minmax(0,1fr) 300px;gap:32px}}
.mk-art{width:100%;border-radius:16px}

/* people */
.mk-people{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
@container mk (min-width:800px){.mk-people{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mk-person{display:flex;flex-direction:column;gap:14px;padding:22px;border-radius:16px;background:#fff;border:1px solid var(--line)}
.mk-person header{display:flex;align-items:center;gap:12px}
.mk-avatar{width:44px;height:44px;border-radius:50%;background:var(--tint);color:var(--accent);font-family:${HEAD};font-weight:700;font-size:20px;display:flex;align-items:center;justify-content:center}
.mk-person header p{display:flex;flex-direction:column}
.mk-person header b{font-family:${HEAD};font-size:20px;font-weight:700;letter-spacing:-.01em}
.mk-person header span{font-size:13.5px;color:var(--muted)}
.mk-person blockquote{font-family:${HEAD};font-weight:600;font-size:18px;line-height:1.35;color:var(--ink);padding-left:14px;border-left:3px solid var(--accent)}
.mk-person-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.mk-person-cols div{padding:12px;border-radius:10px;background:var(--soft)}
.mk-person-cols p{font-weight:700;font-size:11px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px;display:flex;align-items:center;gap:6px}
.mk-person-cols p::before{content:"";width:7px;height:7px;border-radius:50%}
.mk-person-cols .is-pain p::before{background:rgb(214,72,52)}
.mk-person-cols .is-goal p::before{background:rgb(58,150,90)}
.mk-person-cols .is-need p::before{background:rgb(62,112,200)}
.mk-person-cols .is-habit p::before{background:rgb(150,92,190)}
.mk-person-cols ul{display:flex;flex-direction:column;gap:5px}
.mk-person-cols li{font-size:13.5px;line-height:1.45;color:var(--ink-2)}

/* prevention vs recovery */
.mk-vs{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
@container mk (min-width:700px){.mk-vs{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mk-vs div{display:flex;flex-direction:column;gap:8px;padding:22px;border-radius:14px;border:1px solid var(--line);background:#fff}
.mk-vs div.is-on{border-color:var(--accent);background:var(--tint)}
.mk-vs p{font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.mk-vs .is-on p{color:var(--accent)}
.mk-vs b{font-family:${HEAD};font-weight:700;font-size:26px;letter-spacing:-.02em;color:var(--ink)}
.mk-vs span{font-size:15px;line-height:1.55;color:var(--ink-2)}
.mk-vs em{margin-top:auto;padding-top:12px;border-top:1px solid var(--line);font-style:normal;font-weight:600;font-size:13.5px;color:var(--ink)}
.mk-vs .is-on em{color:var(--accent)}

/* service */
.mk-wide .mk-art{width:100%;border-radius:16px}
.mk-bp-wrap{overflow-x:auto;padding-bottom:6px;-webkit-overflow-scrolling:touch}
.mk-bp{min-width:640px;display:flex;flex-direction:column;border-radius:14px;border:1px solid var(--line);background:#fff;overflow:hidden}
.mk-lane{display:grid;grid-template-columns:150px minmax(0,1fr);border-top:1px solid var(--line)}
.mk-lane:first-child{border-top:0}
.mk-lane-h{display:flex;flex-direction:column;gap:6px;padding:16px;background:var(--soft);border-right:1px solid var(--line)}
.mk-lane-h b{font-weight:700;font-size:15px}
.mk-lane-h span{align-self:flex-start;font-weight:700;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;padding:2px 8px;border-radius:99px;border:1px solid var(--line);color:var(--muted)}
.mk-lane-h span.is-sw{border-color:var(--accent);color:var(--accent)}
.mk-lane-steps{display:flex;gap:24px;padding:14px 16px;align-items:stretch}
.mk-lane-steps div{position:relative;flex:1;display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:#fff}
.mk-lane-steps div+div::before{content:"→";position:absolute;left:-18px;top:50%;translate:0 -50%;color:var(--accent);font-weight:700}
.mk-lane-steps strong{font-size:14px;line-height:1.3}
.mk-lane-steps span{font-size:12.5px;color:var(--muted)}
.mk-swline{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 16px;background:var(--accent);color:#fff;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.mk-swline em{font-style:normal;font-weight:500;letter-spacing:.02em;text-transform:none;font-size:12.5px;opacity:.9}
.mk-steps{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container mk (min-width:700px){.mk-steps{grid-template-columns:repeat(3,minmax(0,1fr))}}
.mk-steps li{display:flex;flex-direction:column;gap:4px;padding:16px 18px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.mk-steps b{font-family:${HEAD};font-size:20px;color:var(--accent)}
.mk-steps strong{font-size:16px}
.mk-steps span{font-size:14px;line-height:1.45;color:var(--muted)}
.mk-steps em{margin-top:6px;align-self:flex-start;font-style:normal;font-weight:700;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;padding:2px 8px;border-radius:99px;background:var(--tint);color:var(--accent)}
.mk-tiers,.mk-two{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container mk (min-width:700px){.mk-tiers{grid-template-columns:repeat(3,minmax(0,1fr))}.mk-two{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mk-tiers div,.mk-two div{display:flex;flex-direction:column;gap:6px;padding:18px 20px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.mk-tiers div.is-on,.mk-two div.is-on{border-color:var(--accent);box-shadow:0 3px 0 var(--tint)}
.mk-tiers p,.mk-two p{font-weight:700;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.mk-tiers strong,.mk-two strong{font-family:${HEAD};font-weight:700;font-size:20px;letter-spacing:-.01em}
.mk-tiers span,.mk-two span{font-size:14.5px;line-height:1.5;color:var(--ink-2)}

/* demand */
.mk-demand{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
@container mk (min-width:800px){.mk-demand{grid-template-columns:repeat(3,minmax(0,1fr))}}
.mk-demand li{display:flex;flex-direction:column;gap:6px;padding:16px;border-radius:12px;background:#fff;border:1px solid var(--line);color:var(--accent)}
.mk-demand strong{font-size:15.5px;line-height:1.3}
.mk-demand span{font-size:13.5px;line-height:1.45;color:var(--muted)}
.mk-chan{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
@container mk (min-width:700px){.mk-chan{grid-template-columns:repeat(3,minmax(0,1fr))}}
.mk-chan div{position:relative;display:flex;flex-direction:column;gap:4px;padding:0 0 18px;border-radius:16px;background:#fff;border:1px solid var(--line);overflow:hidden}
.mk-chan div.is-on{border-color:var(--accent);box-shadow:0 0 0 3px var(--tint)}
.mk-chan img{width:100%;aspect-ratio:1.25;object-fit:cover;margin-bottom:10px;background:rgb(248,230,218)}
.mk-chan p,.mk-chan strong,.mk-chan span{margin:0 18px}
.mk-chan p{font-weight:700;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.mk-chan strong{font-family:${HEAD};font-weight:700;font-size:22px}
.mk-chan span{font-size:14.5px;line-height:1.5;color:var(--ink-2)}
.mk-chan em{position:absolute;top:12px;right:12px;font-style:normal;font-weight:700;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;padding:3px 9px;border-radius:99px;background:var(--accent);color:#fff}
.mk-plot{display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:16px;background:#fff;border:1px solid var(--line)}
.mk-plot svg{width:100%;height:auto;display:block;overflow:visible;font-family:${BODY}}
.mk.is-motion .mk-plot.is-in .mk-plot-zone{animation:mkZone 2.4s ease-in-out .4s 2}
@keyframes mkZone{50%{fill-opacity:.35;stroke-opacity:1}}
.mk.is-motion .mk-plot .mk-plot-pt{opacity:0;transition:opacity .5s}
.mk.is-motion .mk-plot.is-in .mk-plot-pt{opacity:1}
.mk.is-motion .mk-plot.is-in .mk-plot-pt:nth-of-type(2){transition-delay:.25s}
.mk.is-motion .mk-plot.is-in .mk-plot-pt:nth-of-type(3){transition-delay:.5s}
.mk-pilot{display:flex;flex-direction:column;border-radius:14px;border:1px solid var(--line);background:#fff;overflow:hidden}
.mk-pilot li{display:grid;grid-template-columns:36px minmax(0,1fr);gap:4px 12px;padding:18px 20px;border-top:1px solid var(--line)}
.mk-pilot li:first-child{border-top:0}
.mk-pilot li>span{grid-row:span 2;font-weight:700;font-size:12px;color:var(--accent);padding-top:4px}
.mk-pilot strong{font-family:${HEAD};font-weight:700;font-size:18px}
.mk-pilot p{font-size:15px;line-height:1.55;color:var(--ink-2)}
@container mk (min-width:800px){.mk-pilot li{grid-template-columns:36px 280px minmax(0,1fr)}.mk-pilot li>span{grid-row:auto}}

/* edges */
.mk-edges{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
@container mk (min-width:700px){.mk-edges{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mk-edges li{display:flex;flex-direction:column;gap:4px;padding:16px 18px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.mk-edges .mk-pill{background:var(--tint);color:var(--accent);margin-bottom:4px}
.mk-edges strong{font-size:16px}
.mk-edges li>span:not(.mk-pill){font-size:14px;color:var(--muted)}
.mk-edges p{margin-top:6px;padding-top:8px;border-top:1px solid var(--line);font-size:14.5px;line-height:1.5;color:var(--ink-2)}
.mk-edges p b{color:var(--accent)}

/* lessons */
.mk-lessons{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;align-items:center}
.mk-lessons ol{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.mk-lesson{display:flex;flex-direction:column;gap:8px;padding:0 0 18px;border-radius:12px;background:#fff;border:1px solid var(--line);box-shadow:0 6px 18px rgba(90,40,20,.07);overflow:hidden}
.mk-lesson-n{display:block;padding:10px 18px;background:var(--tint);font-weight:700;font-size:12px;letter-spacing:.06em;color:var(--accent);margin-bottom:6px}
.mk-lesson-t{padding:0 18px;font-family:${BODY};font-weight:700;font-size:18px;line-height:1.3}
.mk-lesson p{padding:0 18px;font-size:15px;line-height:1.6;color:var(--ink-2)}
.mk-lessons-art{width:min(200px,55%);justify-self:center;rotate:-4deg;border-radius:6px;box-shadow:0 14px 30px -12px rgba(0,0,0,.3);object-fit:cover;aspect-ratio:3/4}
@container mk (min-width:800px){.mk-lessons{grid-template-columns:minmax(0,1fr) 200px}.mk-lessons ol{grid-template-columns:repeat(3,minmax(0,1fr))}.mk-lessons-art{width:100%}}
.mk-differently{display:flex;flex-direction:column;gap:10px;counter-reset:dd}
.mk-differently li{position:relative;padding:14px 18px 14px 52px;border-radius:12px;background:var(--tint);font-size:15.5px;line-height:1.5;color:var(--ink);counter-increment:dd}
.mk-differently li::before{content:counter(dd);position:absolute;left:16px;top:13px;width:24px;height:24px;border-radius:50%;background:var(--accent);color:#fff;font-weight:700;font-size:12px;display:flex;align-items:center;justify-content:center}
.mk-close{display:flex;flex-direction:column;gap:4px;padding:28px 0 6px;border-top:1px solid var(--line)}
.mk-close b{font-family:${HEAD};font-weight:700;font-size:clamp(26px,4cqi,40px);letter-spacing:-.02em;color:var(--accent)}
.mk-close span{font-size:16px;color:var(--muted)}

/* the phone */
.fp{position:relative;width:100%;aspect-ratio:300/600;border-radius:13%/6.5%;background:linear-gradient(160deg,#F3E4DA,#E4CBBB);padding:3.2%;box-shadow:inset 0 0 0 1px rgba(140,70,45,.22),0 18px 34px -16px rgba(110,50,25,.35);container-type:inline-size;transition:transform .55s cubic-bezier(.3,1.3,.5,1)}
.fp::before{content:"";position:absolute;top:2.2%;left:50%;width:22%;height:1.6%;border-radius:99px;background:rgba(140,80,58,.35);translate:-50% 0;z-index:2}
.fp-glass{position:absolute;inset:3.2%;border-radius:10.5%/5.2%;overflow:hidden;background:#FFFEFC;box-shadow:0 0 0 1px rgba(140,70,45,.18)}
.fp.is-flipped{animation:fpTurn .6s cubic-bezier(.3,1.3,.5,1)}
@keyframes fpTurn{0%{transform:perspective(900px) rotateY(0)}45%{transform:perspective(900px) rotateY(80deg)}55%{transform:perspective(900px) rotateY(-80deg)}100%{transform:perspective(900px) rotateY(0)}}
.fp-ui{position:absolute;inset:0;display:flex;flex-direction:column;font-family:${BODY};color:rgb(52,32,22);font-size:4.6cqi;--fp-ink:rgb(52,32,22);--fp-sel:rgb(251,234,224)}
.fp-ui :where(p,ul,li){margin:0;padding:0;list-style:none}
.fp-ui strong,.fp-ui b{color:inherit}
.fp-ui button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s,background .15s}
.fp-ui button:active:not(:disabled){transform:scale(.96)}
.fp-ui button:disabled{opacity:.35;cursor:default}
.fp-ui button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.fp-status{display:flex;justify-content:space-between;align-items:center;padding:8cqi 6cqi 3cqi;font-size:3.6cqi;font-weight:600;color:rgba(26,22,18,.4)}
.fp-status em{display:inline-flex;align-items:center;gap:1.6cqi;font-style:normal;color:var(--accent);background:rgba(178,74,46,.09);padding:1cqi 2.6cqi;border-radius:99px;font-size:3.3cqi;letter-spacing:.03em}
.fp-status em i{width:1.6cqi;height:1.6cqi;border-radius:50%;background:var(--accent)}
.fp-body{flex:1;display:flex;flex-direction:column;gap:3.4cqi;padding:2cqi 6cqi 0;min-height:0}
.fp-body.is-center{align-items:center;justify-content:center;text-align:center}
.fp-eye{font-size:3.4cqi;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:rgba(26,22,18,.42)}
.fp-big{font-family:${HEAD};font-weight:700;font-size:10cqi;line-height:1.05;letter-spacing:-.02em}
.fp-route{display:flex;flex-direction:column;gap:2.6cqi}
.fp-route li{display:flex;justify-content:space-between;align-items:center;padding:4cqi 4.4cqi;border-radius:3.4cqi;border:.5cqi solid rgba(26,22,18,.12)}
.fp-route span{display:flex;flex-direction:column}
.fp-route b{font-size:5.4cqi;font-weight:600}
.fp-route small{font-size:3.8cqi;color:rgba(26,22,18,.5)}
.fp-route li.is-done{opacity:.4}
.fp-route li.is-next{background:var(--fp-sel);border-color:var(--accent);box-shadow:inset .9cqi 0 0 var(--accent)}
.fp-route li.is-next b{color:var(--fp-ink)}
.fp-route li.is-next small{color:rgba(52,32,22,.6)}
.fp-route li.is-next em{color:var(--accent)}
.fp-route em{font-style:normal;font-size:3.4cqi;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.fp-route i{font-style:normal;font-size:3.4cqi;font-weight:600;color:rgb(36,122,72)}
.fp-weight{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1cqi}
.fp-weight b{font-family:${HEAD};font-weight:700;font-size:30cqi;line-height:1;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.fp-weight span{font-size:7cqi;font-weight:600;color:rgba(26,22,18,.5)}
.fp-weight small{margin-top:3cqi;font-size:3.6cqi;color:rgba(26,22,18,.45)}
.fp-steppers{display:flex;gap:3cqi;padding-bottom:5cqi}
.fp-step{flex:1;height:20cqi;border-radius:4cqi!important;border:.6cqi solid rgba(178,74,46,.35)!important;background:var(--fp-sel)!important;color:var(--accent)!important;display:flex;align-items:center;justify-content:center;font-size:9cqi;font-weight:600}
.fp-grades{display:flex;flex-direction:column;gap:3cqi}
.fp-grade{display:flex;align-items:center;gap:4.4cqi;padding:5cqi 4.6cqi;border-radius:4cqi!important;border:.6cqi solid rgba(26,22,18,.13)!important;text-align:left;width:100%}
.fp-grade b{font-family:${HEAD};font-size:9cqi;font-weight:700;width:7cqi}
.fp-grade span{display:flex;flex-direction:column}
.fp-grade strong{font-size:5.8cqi;font-weight:700}
.fp-grade small{font-size:3.6cqi;color:rgba(26,22,18,.5)}
.fp-grade i{margin-left:auto;font-style:normal;width:6cqi;height:6cqi;border-radius:50%;border:.5cqi solid rgba(52,32,22,.25);display:flex;align-items:center;justify-content:center;font-size:3.6cqi;color:#fff}
.fp-grade.is-on{background:var(--fp-sel)!important;border-color:var(--accent)!important;box-shadow:inset 0 0 0 .4cqi var(--accent)}
.fp-grade.is-on b{color:var(--accent)}
.fp-grade.is-on strong{color:var(--fp-ink)}
.fp-grade.is-on small{color:rgba(52,32,22,.62)}
.fp-grade.is-on i{background:var(--accent);border-color:var(--accent)}
.fp-body.is-show{justify-content:center;gap:5cqi;background:rgb(253,246,242)}
.fp-turn{align-self:flex-start;background:var(--accent);color:#fff;padding:1.6cqi 3.2cqi;border-radius:99px;font-size:3.3cqi;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.fp-calc{font-size:7.6cqi;font-weight:600;color:rgba(26,22,18,.55)}
.fp-total{font-family:${HEAD};font-weight:700;font-size:26cqi;line-height:1;letter-spacing:-.04em}
.fp-sub{font-size:4.2cqi;color:rgba(26,22,18,.55)}
.fp-ok{width:20cqi;height:20cqi;border-radius:50%;background:rgb(232,244,236);color:rgb(36,122,72);display:flex;align-items:center;justify-content:center;font-size:9cqi;animation:fpPop .4s cubic-bezier(.3,1.6,.5,1)}
@keyframes fpPop{from{scale:.4;opacity:0}to{scale:1;opacity:1}}
.fp-saved{margin-top:4cqi!important;padding-top:4cqi;border-top:.4cqi solid rgba(26,22,18,.1);font-size:3.7cqi;line-height:1.5;color:var(--accent);font-weight:600;width:100%}
.fp-foot{display:flex;gap:3cqi;padding:4cqi 6cqi 7cqi}
.fp-btn{flex:1;height:17cqi;border-radius:4cqi!important;background:var(--accent)!important;color:#FFFFFF!important;box-shadow:0 1.4cqi 0 rgba(120,45,22,.35);display:flex;align-items:center;justify-content:center;text-align:center;font-size:5.2cqi;font-weight:600}
.fp-btn.is-ghost{background:#fff!important;color:var(--accent)!important;border:.6cqi solid rgba(178,74,46,.4)!important;box-shadow:none;flex:.8}

/* demo */
.fd{width:100%;display:grid;grid-template-columns:minmax(0,1fr);gap:28px 48px;align-items:center}
@container mk (min-width:900px){.fd{grid-template-columns:minmax(0,420px) 300px;justify-content:center;column-gap:clamp(48px,8vw,110px)}}
.fd-info{display:flex;flex-direction:column;gap:14px;order:2}
@container mk (min-width:900px){.fd-info{order:0}}
.fd-info .mk-kicker{margin:0}
.fd-h{font-family:${HEAD};font-weight:700;font-size:clamp(24px,3vw,32px);line-height:1.15;letter-spacing:-.02em}
.fd-p{font-size:16px;line-height:1.55;color:var(--ink-2);max-width:440px}
.fd-tasks{display:flex;flex-direction:column;gap:8px}
.fd-tasks li{display:flex;align-items:center;gap:10px;font-size:15px;color:var(--ink-2)}
.fd-tasks i{flex:none;width:22px;height:22px;border-radius:50%;border:2px solid rgb(230,200,186);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:12px;font-weight:700;color:#fff;transition:background .2s,border-color .2s}
.fd-tasks li.is-ok{color:var(--ink)}
.fd-tasks li.is-ok i{background:var(--accent);border-color:var(--accent)}
.fd-stats{display:flex;gap:10px;flex-wrap:wrap}
.fd-stats div{display:flex;flex-direction:column;padding:12px 16px;border-radius:12px;background:#fff;border:1px solid var(--line);min-width:92px}
.fd-stats b{font-family:${HEAD};font-weight:700;font-size:28px;line-height:1.1;color:var(--accent)}
.fd-stats span{font-size:12.5px;color:var(--muted)}
.fd-done{font-weight:600;font-size:15px;color:var(--accent)}
.fd-stage{position:relative;isolation:isolate;justify-self:center;width:min(300px,80%);padding-bottom:210px}
.fd-slip{position:absolute;left:50%;top:86%;width:78%;translate:-50% 0;z-index:-1;padding:16px 14px 18px;background:#FFFEF9;font-family:'Courier New',Courier,monospace;font-size:12px;line-height:1.45;color:#262626;box-shadow:0 10px 24px rgba(0,0,0,.12);animation:fdSlip 1.4s steps(18,end) both;rotate:-2deg}
@keyframes fdSlip{from{clip-path:inset(0 0 100% 0);transform:translateY(-40px)}to{clip-path:inset(0 0 0 0);transform:translateY(0)}}
.fd-slip b{display:block;text-align:center;font-size:17px;letter-spacing:4px}
.fd-slip>span{display:block;text-align:center;font-size:10px;letter-spacing:.08em;text-transform:uppercase}
.fd-slip hr{border:0;border-top:1px dashed #8C8C8C;margin:8px 0}
.fd-slip p{margin:0;display:flex;justify-content:space-between;gap:8px}
.fd-slip p.is-total{font-size:15px;margin-top:4px}
.fd-slip p.is-total b{font-size:15px;letter-spacing:0}
.fd-slip em{display:block;margin-top:10px;text-align:center;font-style:normal;font-size:10px;letter-spacing:.06em;text-transform:uppercase}

/* motion */
.mk-progress{position:fixed;left:0;right:0;top:0;height:3px;z-index:60;pointer-events:none}
.mk-progress i{display:block;height:100%;background:linear-gradient(90deg,rgb(232,168,72),var(--accent));transform-origin:0 50%;transform:scaleX(0)}
@keyframes mkRise{from{opacity:0;translate:0 28px}to{opacity:1;translate:0 0}}
.mk.is-motion .mk-hero-title{animation:mkRise .9s cubic-bezier(.2,.7,.2,1) both}
.mk.is-motion .mk-hero-sub{animation:mkRise .9s .1s cubic-bezier(.2,.7,.2,1) both}
.mk.is-motion .mk-hero-date{animation:mkRise .9s .18s cubic-bezier(.2,.7,.2,1) both}
.mk.is-motion .mk-hero-pot{animation:mkRise 1.1s .2s cubic-bezier(.2,.7,.2,1) both}
.mk.is-motion .mk-hero-phone{animation:mkRise 1.1s .35s cubic-bezier(.2,.7,.2,1) both}
.mk.is-motion [data-mk-rv]{transition:opacity .7s ease-out,translate .85s cubic-bezier(.2,.7,.2,1)}
.mk.is-motion [data-mk-rv]:not(.is-in){opacity:0;translate:0 26px}
.mk-insight::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.18) 50%,transparent 65%);translate:-100% 0;pointer-events:none}
.mk.is-motion .mk-insight.is-in::after{animation:mkSweep 1.8s .5s ease-in-out both}
@keyframes mkSweep{to{translate:100% 0}}
.mk.is-motion .mk-think-person img{animation:mkFloat 7s ease-in-out infinite}
@keyframes mkFloat{0%,100%{translate:0 0}50%{translate:0 -6px}}
@media (hover:hover){
  .mk-reasons li,.mk-glance div,.mk-lesson,.mk-stakes div,.mk-tl li,.mk-ideas li,.mk-person,.mk-chan div,.mk-steps li,.mk-tiers div,.mk-edges li,.mk-demand li{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s}
  .mk-reasons li:hover,.mk-glance div:hover,.mk-lesson:hover,.mk-stakes div:hover,.mk-tl li:hover,.mk-ideas li:hover,.mk-person:hover,.mk-chan div:hover,.mk-steps li:hover,.mk-tiers div:hover,.mk-edges li:hover,.mk-demand li:hover{transform:translateY(-3px);box-shadow:0 14px 30px -18px rgba(70,30,15,.3)}
}
@media (prefers-reduced-motion: reduce){.mk *,.mk *::before,.mk *::after{animation:none!important;transition:none!important}}
`
}
