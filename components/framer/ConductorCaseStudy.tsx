"use client"
import { sized } from "@/lib/media"
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"
// @ts-ignore Framer code component module
import CaseStudyBackToTop from "@/components/framer/CaseStudyBackToTop"

/* Conductor's Digital Companion (/conductor-companion) as one component, built on the same
   skeleton as the HDFC case study: hero card, meta row, numbered sections with a dot title,
   tags on every figure (Today, Exploration, Proposed) and cards for decisions.
   Responsive through container queries on .cd-shell. Section ids feed ProjectChapterRail (bus).
   The working ticket machine (section 07) lives in this file so it can never load a stale copy. */

const HEAD = "'Bricolage Grotesque', sans-serif"
const BODY = "'Schibsted Grotesk', sans-serif"
const FONTS = ``
const PROTOTYPE = "https://www.figma.com/proto/eD55y2BRgAsvpTbc432BjL/Untitled?node-id=212-484&starting-point-node-id=212-484"

const FU = "/media/images/"
type Img = { src: string; w: number; h: number }
const im = (id: string, w: number, h: number): Img => ({ src: FU + id, w, h })

const IMG: Record<string, Img> = {
    heroBus: im("j5E5DtS5jY4qEU3MR0qsTk6wfs.webp", 1536, 1024),
    conductor: im("G63lq7FpnxgC9k0s3ZRyMIlQ.webp", 1024, 1536),
    tlKeypad: im("ULHwMSJaY9Dv9aHy47pmuvCfn0.webp", 1254, 1254),
    tlContract: im("KdcfQCYDE8ufEjXk4rqjFKrTeQ.webp", 1254, 1254),
    tlTouch: im("QBjUxsWC8UQB8hE7pGCBKD1imY.webp", 1254, 1254),
    tlUpi: im("as3lZuCrxeXya5GWkB2ikEx8sg.webp", 1254, 1254),
    aisle: im("JCD4Z1c5jSpveGN4cx19kTYXQs.webp", 1536, 1024),
    desk: im("oj8HWoj6wH7U1gkNu6ga68r16h4.webp", 1536, 1024),
    mStart: im("kdhbGICNV46Phc0xSwXHdvoPRc.webp", 629, 1363),
    mAdd: im("tABzDvgvMK1sEfSqY28OA5UJ10.webp", 629, 1363),
    mReview: im("DlPKFEgSMwj6Mi9FGf75J5luHY.webp", 629, 1363),
    field1: im("f4R70LphHdyFbkDqL6mOBT34Nkk.webp", 787, 1400),
    field2: im("OGE5M6J76C65zGAtnin8Rqzl20.webp", 640, 856),
    field3: im("BOfoeKXmw2ogjiWGT2tUQ4pQ6Y8.webp", 640, 856),
    ticket: im("1EKW40jVezNq5KCNKORucOMys.webp", 1200, 1600),
    screenToday: im("J0wf5sFkvLNYApBx8VK3SsprMMM.webp", 886, 1420),
    keys1: im("fxkLVQt5LhDhrEZUBE0cUPDgkXI.webp", 1240, 600),
    keys2: im("2QPEW6gtL832CBctPdcVkxGjZm0.webp", 1240, 600),
    seq1: im("qCvqlR80VGTVyqTebMJW2MpfWBc.webp", 386, 830),
    seq2: im("qC7Y9k7PmOk7wtVqnlsL6Pui94.webp", 386, 830),
    seq3: im("ehaVJnSyNHIJPOPHLyzeOLNNGA.webp", 386, 830),
    seq4: im("X6fmkuj4Ytj9bMgA0qZffo9jU.webp", 386, 830),
    seq5: im("7NVntqCmRwgFIhdd8Q6Y7dPF00.webp", 386, 830),
    seq6: im("JnsST8iuZFPYdgXX7GFJfQpBkz0.webp", 386, 830),
    seq7: im("r4ZarH2Imqxul1yoDYUo3inQM.webp", 386, 830),
    seq8: im("JTyzGSi2H5LVWRiBBNIEBCTg75s.webp", 386, 830),
    loop1: im("hDcBGR4ziInsItW9uNcRvZtEm8.webp", 444, 760),
    loop2: im("TPCXZikefK99OM5K0TdSjjOM.webp", 444, 760),
    loop3: im("5o9mTEY7hcqFkuiFspVvXAX3OQ.webp", 444, 760),
    loop4: im("RcSf1KsLsTdJfpgtsSovw8WhQ.webp", 444, 760),
    skDest1: im("MkvP9lAxnFpraehq1Cv0yhS7pSM.webp", 1050, 1400),
    skDest2: im("edr4GWGFSRAky2aPRrNW64Djo.webp", 1400, 1050),
    skCount1: im("GMtCAvMMpDYmEV8nrfMTwdR4NDU.webp", 1400, 1050),
    skCount2: im("CvFCKNyL50MCiXOy103YhnOBdUg.webp", 1400, 1050),
    skCount3: im("r5h70ACpYDWekQIbo4MllH8yJVc.webp", 1400, 1050),
    skAct1: im("FCbXQeXwmM0MqMDluxtPktDo.webp", 1400, 1050),
    skAct2: im("XwXgmQPaJYnMLkWG2WVZyMvvU5U.webp", 1400, 1050),
    skAct3: im("tPbZ9d0GAswryCzYI2mVsnpFFqA.webp", 1400, 1050),
    wf1: im("r6E9JuSScFkj7FAjq34tFam7g4.webp", 450, 900),
    wf2: im("waJxHeXWTasisS3WIm5PrZT2cE.webp", 450, 900),
    wf3: im("m8eJLlDoXXAxyOzyiF1vW35Qv0.webp", 360, 640),
    wf4: im("n8yYnvILOnnpU8hB5XRRgfCGMQU.webp", 360, 640),
    grandma: im("PKEyOtp3WZroBPT6sTJgbZdXYPk.webp", 1050, 1400),
    glareToday: im("PFUbThVMPhTaXFXwOKwQ7Z4mKos.webp", 600, 1120),
    glareMine: im("yx4JyybzmDElgGZ3BtR7UAWcRE.webp", 720, 1280),
    upiReview: im("0AyKJldJQtMXnUp0wb4tUJ9N4.webp", 720, 1280),
    upiQR: im("YgFkTogXYfuXTADVIR9odeXHgg.webp", 720, 1280),
    upiStatus: im("gqhC8PrEakaKMu82nXMWJzS35j0.webp", 720, 1280),
    upiPaid: im("alAK3zivMMuS6CKmP9uhPUiNPo.webp", 720, 1280),
    focusForm: im("doJC7ThaeYnfGTZQ8tFDt5Amw.webp", 376, 656),
    focusPad: im("gF1Hnh64TC4Gj560n4XicyuT9k0.webp", 630, 1124),
    typeStops: im("5nMxE1RYiV3B2WjsyKF4sqDrUA.webp", 630, 1124),
    typeMixed: im("B3UvbSAChBAWBUZsAAEXfzJX0jg.webp", 630, 1124),
    typePass: im("tWka4bo4FMfCmNMlWn9bqvdErg.webp", 630, 1124),
    fbCount: im("AP0OODDBhn4nQmzXwiwf2oQ9zVk.webp", 720, 1280),
    fbUndo: im("34WdhRQvoS0Um7VWNmWf6Sgnkc.webp", 630, 1124),
    fbPrinted: im("jSic3CaqbMsImROQobL4khTTQ0w.webp", 720, 1280),
    errGps: im("ZJKaKbViRv8KTf7IIpOxeuzxKVY.webp", 630, 1124),
    errUpi: im("3KmTRbFS5S64HHVbCEH3drLKYyg.webp", 630, 1124),
    errPrint: im("5Mx9kqLduDeypi02vCoyr9Pw1Q.webp", 630, 1124),
    errPaper: im("q9NHxSepjPwlhrhUKdZwyOTMM.webp", 630, 1124),
}

/* ---------- content ---------- */

const META = [
    { k: "Role", v: "Product designer", s: "Solo project" },
    { k: "Duration", v: "1 week", s: "October 2026" },
    { k: "Platform", v: "Android ticket machine", s: "Printer and GPS built in" },
    { k: "Methods", v: "Field visit, interview", s: "Sketches, prototype" },
]

const GLANCE = [
    { k: "My part", v: "Everything: depot visits, the interview, sketches, screens and the clickable prototype." },
    { k: "Setting", v: "PMPML, Pune’s city bus service. Conductors issue every ticket on a handheld machine." },
    { k: "Status", v: "Concept with a working prototype. Checked once at home, not yet on a bus." },
]

const STAKES = [
    { n: "3", t: "passengers on one ticket", d: "One man, one woman and one boy, going to the same stop." },
    { n: "4s", t: "to issue it", d: "From choosing the stop to the ticket printing." },
    { n: "1", t: "free thumb", d: "The other hand holds cash, a pole or the strap." },
]

const ASKS = ["Where are you going?", "How many of you?", "Cash or UPI?"]

const TIMELINE = [
    { y: "2015", k: "tlKeypad", t: "E-ticketing begins", d: "Keypad machines replace paper ticket books." },
    { y: "2021", k: "tlContract", t: "A new contract", d: "A replacement ticketing system is awarded." },
    { y: "2022", k: "tlTouch", t: "Touchscreens arrive", d: "Android machines with built-in printers." },
    { y: "2023", k: "tlUpi", t: "UPI on board", d: "Passengers can scan a QR to pay." },
]

const DESK = [
    <><strong>The bus already knows where it is.</strong> PMPML’s passenger app tracks buses live, and the machine itself runs Android with GPS.</>,
    <><strong>Keypads had one thing right.</strong> Fixed keys build muscle memory. A touchscreen has to earn that back with fixed positions.</>,
    <><strong>Battery isn’t the bottleneck.</strong> The conductor told me one charge lasts a full shift.</>,
]

const METHODS = [
    { b: "Depot visits", s: "Hadapsar and Manjari, 6 October" },
    { b: "Ride along", s: "Watched tickets issued in a moving bus" },
    { b: "Interview", s: "One conductor, recorded in Marathi" },
    { b: "Wore the machine", s: "Strap, pouch and all" },
]

const FIELD = [
    { k: "field1", t: "Standing in the aisle", d: "Cash and the machine end up in the same hand." },
    { k: "field2", t: "The workspace", d: "Poles, grips and an aisle that never stops moving." },
    { k: "field3", t: "Wearing it myself", d: "Every tap through the pouch felt slower." },
]

const RECORDINGS = [
    {
        t: "Issuing a ticket", s: "Main demo, 104 s",
        mr: "हा मग हे तुम्ही पहिला सिलेक्ट करता … कुठं जायचं हा तुम्ही करता स्वतः …",
        en: "You select it first, yourself: where the passenger is going.",
        note: "He sets the stop by hand on every ticket, then the count, then Print. UPI opens a QR scanner.",
    },
    {
        t: "Paying by UPI", s: "Main demo, 75–104 s",
        mr: "… स्कॅन जर पैसे गेले तरच तिकीट निघतं …",
        en: "The ticket only prints if the money actually goes through.",
        note: "If money is taken but nothing prints, it’s reported to the office and refunded later.",
    },
    {
        t: "A group ticket", s: "Group booking, 56 s",
        mr: "… दोन लेडीज. दोन जेंट्स. चिल्ड्रन … मुलं दोन मुली दोन.",
        en: "Two ladies, two gents, then the children: two boys, two girls.",
        note: "Every passenger type has its own box, filled one at a time.",
    },
    {
        t: "Repeat and refunds", s: "Group booking, 25–56 s",
        mr: "… रिपीट म्हणजे मागं ते रिपीट आहे … ते पैसे परत रिफंड होतात.",
        en: "Repeat repeats the previous ticket. Press that option and the money is refunded.",
        note: "Recovery exists, but sits behind buttons whose names don’t say what they do.",
    },
    {
        t: "Cancelling", s: "Function screen, 11 s",
        mr: "… नॉट फॉर सेल दाबणार … ते कॅन्सल होतं.",
        en: "Press Not for Sale. That cancels it, because the ticket wasn’t processed.",
        note: "Cancelling a ticket lives in a different menu from the Cancel button.",
    },
]

const SAID_SAW = [
    { a: "Finding a stop", said: "There’s a search option.", saw: "He scrolled for every destination I watched him issue." },
    { a: "Boarding stop", said: "You set it yourself.", saw: "He changed it by hand while the bus moved." },
    { a: "Passenger count", said: "Each type goes in its own box.", saw: "Each box took two taps: open it, then pick a number." },
    { a: "Paying", said: "Cash or UPI, whatever they ask.", saw: "Cash and the machine fought for the same hand." },
    { a: "The screen", said: "It works.", saw: "Glare on the pouch, and some taps had to be repeated." },
]

const SEQ = [
    { k: "seq1", t: "Open the form", d: "Boarding is set by hand." },
    { k: "seq2", t: "Find the stop", d: "Scroll a long list." },
    { k: "seq3", t: "Stop set", d: "The fare still reads ₹0." },
    { k: "seq4", t: "Pick a box", d: "Gents, ladies, boys or girls." },
    { k: "seq5", t: "Choose a number", d: "From a pop-up, per box." },
    { k: "seq6", t: "Fare appears", d: "Only now." },
    { k: "seq7", t: "Pay by UPI", d: "Show the QR and wait." },
    { k: "seq8", t: "Print", d: "The ticket prints." },
]

const LOOP = [
    { k: "loop1", d: "Tap UPI on the form." },
    { k: "loop2", d: "The QR opens, skipping the preview." },
    { k: "loop3", d: "Back opens the preview it skipped." },
    { k: "loop4", d: "Back again returns to the form." },
]

const AUDIT = [
    { b: "Print", says: "Print the ticket", does: "The main action, but it sits bottom-left. Cancel takes the thumb’s spot on the right." },
    { b: "Cancel", says: "Cancel the ticket", does: "Clears the form. Actually cancelling a ticket is Not for Sale, in another menu." },
    { b: "UPI", says: "Pay by UPI", does: "Jumps straight to the QR and skips the preview. Back then loops." },
    { b: "Repeat", says: "Repeat", does: "Refills the last ticket’s stop and counts." },
    { b: "Pass", says: "Pass", does: "Creates a new bus pass: ID, pass type, Male or Female, then Print." },
    { b: "+ beside Child", says: "Add", does: "Unclear: a new concession, one more child, or one more of both?" },
]

const PRINCIPLES = [
    { g: "Environment", t: "Taps, not typing", d: "The bus shakes and the pouch dulls every touch. Anything typed becomes a tap on a list." },
    { g: "Hierarchy", t: "Signal before noise", d: "Stop, counts and fare first. Everything rare waits one tap deeper." },
    { g: "Reach", t: "The main action under the thumb", d: "Review and Print sit bottom-right. Clear sits where a slip costs little." },
    { g: "Feedback", t: "The machine answers every tap", d: "Numbers change on the tap. The printer and a short buzz confirm a ticket." },
]

const ASSUME = [
    { k: "Device", v: "Android machine with printer and GPS. The pouch stays on. Right thumb first." },
    { k: "Language", v: "One language per screen, switchable for the whole app, stop names included." },
    { k: "Payments", v: "Cash prints offline and syncs later. UPI prints only once paid." },
    { k: "Group size", v: "PMPML allows up to 5 per passenger type on one ticket." },
    { k: "Scope", v: "In: routine tickets, payment, printing, errors. Out: route setup, reports, closing a trip." },
]

type Idea = { tag: "Kept" | "Refined" | "Dropped"; t: string; d: string }
const IDEATION: { key: string; title: string; lead: string; imgs: string[]; ideas: Idea[]; chosen: string }[] = [
    {
        key: "dest", title: "Destination",
        lead: "Boarding was changed by hand at every stop, and the list ran past 15 names.",
        imgs: ["skDest1", "skDest2"],
        ideas: [
            { tag: "Kept", t: "GPS fills the boarding stop", d: "The bus is already tracked. Both stops stay editable." },
            { tag: "Refined", t: "Five nearby stops, then three", d: "Three fit without scrolling or turning the screen into boxes." },
            { tag: "Kept", t: "Stops grouped by number", d: "Ranges like 08–12 jump straight to the right block." },
            { tag: "Dropped", t: "Voice destination", d: "Conductors already ask “where?”, but bus noise and local names break recognition." },
            { tag: "Dropped", t: "Search first", d: "Typing through a pouch on a shaking bus is slow." },
        ],
        chosen: "GPS boarding, three nearby stops and a list grouped by stop number.",
    },
    {
        key: "count", title: "Passenger counts",
        lead: "Each count took two taps and showed nothing until the pop-up closed.",
        imgs: ["skCount1", "skCount2", "skCount3"],
        ideas: [
            { tag: "Kept", t: "+ and − on every box", d: "One tap per passenger, with the number right there." },
            { tag: "Kept", t: "Tap the number for a pad", d: "Quicker for groups: two taps to jump straight to 4." },
            { tag: "Dropped", t: "Swipe to copy a count", d: "On a moving bus, a swipe reads as a scroll." },
            { tag: "Dropped", t: "Adult and Child as tabs", d: "A tab hides the other count." },
            { tag: "Dropped", t: "A / C / S letters", d: "More labels to decode at a glance." },
        ],
        chosen: "Visible + and − for small changes, a pad for bigger groups. Progressive disclosure.",
    },
    {
        key: "pay", title: "Buttons and payment",
        lead: "UPI skipped the preview, Back looped, and the + beside Child could mean three things.",
        imgs: ["skAct1", "skAct2", "skAct3"],
        ideas: [
            { tag: "Kept", t: "Review before payment", d: "Review moves under the thumb. The QR opens only after it." },
            { tag: "Kept", t: "Plain labels", d: "Cancel becomes Clear. Pass becomes New pass." },
            { tag: "Refined", t: "Concessions get a tab", d: "“+ Add another type” replaces the mystery +." },
            { tag: "Dropped", t: "Ticket type as a dropdown", d: "Each choice changed the form below it and made the screen scroll." },
        ],
        chosen: "Review before payment, plain labels and a separate concession tab.",
    },
]

const WIRES = [
    { k: "wf1", t: "First layout", d: "+ and − counts. Print still bottom-left." },
    { k: "wf2", t: "Nearby stops", d: "Three suggestions skip most trips to the list." },
    { k: "wf3", t: "Concession inline", d: "Extra fields made the screen scroll." },
    { k: "wf4", t: "Final structure", d: "Concessions moved to their own tab." },
]

const CASH = [
    { k: "mStart", n: "1 tap", t: "Choose the stop", d: "Tap Hadapsar. GPS already filled the boarding stop." },
    { k: "mAdd", n: "4 taps", t: "Add passengers", d: "+ man, + woman, + boy, then Review." },
    { k: "mReview", n: "1 tap", t: "Take cash and print", d: "The form resets for the next passenger." },
]

const UPI = [
    { k: "upiReview", t: "Choose UPI", d: "The fare is already checked." },
    { k: "upiQR", t: "Show the QR", d: "The passenger scans to pay ₹50." },
    { k: "upiStatus", t: "Waiting for payment", d: "Cash stays one tap away." },
    { k: "upiPaid", t: "Paid", d: "The ticket prints and the form resets." },
]

const TYPES = [
    { k: "focusForm", t: "Counts under the thumb", d: "Frequent controls sit low on the screen." },
    { k: "focusPad", t: "Bigger groups", d: "Tap a count, pick 1 to 5." },
    { k: "typeStops", t: "Any other stop", d: "Jump by number range." },
    { k: "typeMixed", t: "Mixed group", d: "Each tab keeps its own count." },
    { k: "typePass", t: "New pass", d: "Pick a type, enter the ID." },
]

const LABELS = [
    { a: "Alighting", b: "To", w: "The word conductors say out loud." },
    { a: "Normal-Pass: A:0 C:0", b: "2 adult, 1 child", w: "Readable without decoding." },
    { a: "Cancel", b: "Clear", w: "It clears the form. It never cancelled anything." },
    { a: "Show ticket", b: "Review ticket", w: "Says what happens next." },
    { a: "Pass", b: "New pass", w: "It creates one. It doesn’t check one." },
]

const GLANCE_RULES = [
    { t: "Contrast beats colour", d: "Near-black on white, 18.4:1 for stop names. Pale tints fade first." },
    { t: "Size beats brightness", d: "18 px semibold stops, 20 px bold counts and fare." },
    { t: "Never colour alone", d: "Every status pairs an icon with words." },
]

const FEEDBACK = [
    { k: "fbCount", t: "Count updated", d: "The number and fare change on the tap." },
    { k: "fbUndo", t: "Clear, with Undo", d: "Undo stays for 5 seconds." },
    { k: "fbPrinted", t: "Printed, ready again", d: "No success screen. The paper and a short buzz are the confirmation." },
]

const ERRORS = [
    { k: "errUpi", t: "UPI not received", d: "After 60 seconds: take cash, or keep waiting." },
    { k: "errPrint", t: "Paid, not printed", d: "₹60 received. Print it again." },
    { k: "errPaper", t: "Out of paper", d: "Load a new roll and try again." },
    { k: "errGps", t: "No GPS", d: "Pick the boarding stop from the list." },
]

const LESSONS = [
    { t: "Watch, then listen.", d: "He told me search existed. I never once saw him use it. The gap between the two shaped the stop list." },
    { t: "The environment is a user too.", d: "The pouch, the glare and the moving aisle ruled out voice, swipes and typing before any screen did." },
    { t: "Labels are design.", d: "Renaming Cancel to Clear and Pass to New pass fixed problems no layout could." },
]

const NEXT = [
    "Time the flow on a real machine, one-handed, on a moving bus.",
    "Read the screen at midday through the pouch. My glare test is simulated.",
    "Run the error pop-ups past conductors, not just the one I interviewed.",
]

/* ---------- building blocks ---------- */

function srcSet(i: Img) {
    const long = Math.max(i.w, i.h)
    return [512, 1024, 2048]
        .filter((s) => s < long)
        .map((s) => `${sized(i.src, Math.round((i.w * s) / long))} ${Math.round((i.w * s) / long)}w`)
        .concat(`${i.src} ${i.w}w`)
        .join(", ")
}

function Picture(p: { k: string; alt: string; className?: string; sizes?: string; eager?: boolean }) {
    const i = IMG[p.k]
    return <img className={p.className} src={i.src} width={i.w} height={i.h} alt={p.alt} loading={p.eager ? "eager" : "lazy"} decoding="async" draggable={false} />
}

function Sec(p: { n: string; id: string; title: string; children: React.ReactNode }) {
    return (
        <section className="cd-sec" id={p.id} aria-labelledby={p.id + "-h"}>
            <p className="cd-num" aria-hidden="true">({p.n})</p>
            <div className="cd-col">
                <h2 id={p.id + "-h"} className="cd-h2">
                    {p.title}
                    <span className="cd-dot">.</span>
                </h2>
                {p.children}
            </div>
        </section>
    )
}

type Tag = "today" | "explore" | "chosen" | "edge"
const TAG_LABEL: Record<Tag, string> = { today: "Today", explore: "Exploration", chosen: "Proposed", edge: "Edge case" }

/** A phone screen with a tag, a title and one line of why. */
function Screen(p: { k: string; t: string; d: string; tag?: Tag; n?: string; device?: boolean }) {
    return (
        <figure className={"cd-screen" + (p.tag ? " is-" + p.tag : "")}>
            <div className={"cd-frame" + (p.device ? " is-device" : "")}>{p.device ? <Device k={p.k} alt={p.t} sizes="(max-width: 700px) 70vw, 280px" /> : <Picture k={p.k} alt={p.t} sizes="(max-width: 700px) 45vw, 280px" />}</div>
            <figcaption>
                {(p.n || p.tag) && <span className="cd-tag">{p.n || TAG_LABEL[p.tag as Tag]}</span>}
                <strong>{p.t}</strong>
                <span>{p.d}</span>
            </figcaption>
        </figure>
    )
}

/** A machine mockup with the PMPML header printed on the paper coming out of the printer. */
function Device(p: { k: string; alt: string; className?: string; sizes?: string; eager?: boolean }) {
    return (
        <span className={"cd-dev" + (p.className ? " " + p.className : "")}>
            <Picture k={p.k} alt={p.alt} sizes={p.sizes} eager={p.eager} />
            <span className="cd-paper" aria-hidden="true"><b>PMPML</b><span>Pune Mahanagar Parivahan</span><span>Mahamandal Ltd.</span><u /><em>Ticket</em></span>
        </span>
    )
}

/* ---------- working ticket machine (section 07) ---------- */

const UI = "'Noto Sans', 'Schibsted Grotesk', sans-serif"
const TM_FONTS = ``
const DEVICE = "/media/images/kdhbGICNV46Phc0xSwXHdvoPRc.webp"

const FROM = { n: "07", name: "Loni Kalbhor" }
const NEXT_STOP = { n: "08", name: "Camp", a: 10, c: 5 }
const LATER = [
    { n: "09", name: "Hadapsar", a: 20, c: 10 },
    { n: "11", name: "Swargate", a: 25, c: 15 },
    { n: "13", name: "Shewalwadi", a: 30, c: 15 },
]
const ROWS = ["Men", "Women", "Other"]
type Stop = { n: string; name: string; a: number; c: number }
type Ticket = { key: number; no: string; time: string; date: string; to: string; adults: number; kids: number; a: number; c: number; fare: number; pay: string }

function Qr() {
    const cells: React.ReactNode[] = []
    for (let i = 0; i < 21 * 21; i++) {
        const x = i % 21, y = Math.floor(i / 21)
        const fx = x < 7 ? x : x > 13 ? x - 14 : -1, fy = y < 7 ? y : y > 13 ? y - 14 : -1
        const finder = fx >= 0 && fy >= 0 && !(x > 13 && y > 13)
        const on = finder ? (fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4)) : (x > 7 || y > 7) && (x * 7 + y * 13 + x * y) % 5 < 2
        if (on) cells.push(<rect key={i} x={x} y={y} width="1" height="1" />)
    }
    return <svg viewBox="0 0 21 21" className="u-qr" aria-hidden="true">{cells}</svg>
}

/** The printed header that sits on every ticket and on the paper stub. */
function PaperHead() {
    return (
        <span className="tk-head">
            <b>PMPML</b>
            <span>Pune Mahanagar Parivahan</span>
            <span>Mahamandal Ltd.</span>
        </span>
    )
}

/** The device render with a live screen over it: the screen is drawn at the final UI's own size
    (376 px wide) and scaled to fit. Printing feeds a paper ticket out of the real printer slot. */
function ConductorTicketMachine() {
    const [to, setTo] = React.useState<Stop>(NEXT_STOP)
    const [cnt, setCnt] = React.useState<number[]>([0, 0, 0, 0, 0, 0])
    const [step, setStep] = React.useState<"form" | "review" | "qr" | "paid" | "printing">("form")
    const [ticket, setTicket] = React.useState<Ticket | null>(null)
    const [paperDrag, setPaperDrag] = React.useState({ x: 0, y: 0 })
    const [tearing, setTearing] = React.useState(false)
    const [hasTorn, setHasTorn] = React.useState(false)
    const paperPointer = React.useRef<{ id: number; x: number; y: number } | null>(null)
    const tearLock = React.useRef(false)
    const tearTicket = () => {
        if (!ticket || step === "printing" || tearLock.current) return
        tearLock.current = true
        paperPointer.current = null
        setTearing(true)
        setHasTorn(true)
        const key = ticket.key
        later(() => {
            setTicket(current => current?.key === key ? null : current)
            setTearing(false)
            setPaperDrag({ x: 0, y: 0 })
            tearLock.current = false
        }, 650)
    }
    const [taps, setTaps] = React.useState(0)
    const [result, setResult] = React.useState<{ taps: number; secs: number; brief: boolean } | null>(null)
    const [note, setNote] = React.useState("")
    const [buzz, setBuzz] = React.useState(0)
    const [scale, setScale] = React.useState(0.63)
    const last = React.useRef<{ to: Stop; cnt: number[] } | null>(null)
    const screen = React.useRef<HTMLDivElement>(null)
    const t0 = React.useRef<number | null>(null)
    const timers = React.useRef<number[]>([])

    React.useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])
    React.useEffect(() => {
        const el = screen.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver(() => setScale(el.clientWidth / 376))
        ro.observe(el)
        setScale(el.clientWidth / 376)
        return () => ro.disconnect()
    }, [])
    const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)) }
    const flash = (t: string) => { setNote(t); later(() => setNote(""), 1600) }

    const tap = () => {
        if (t0.current === null) t0.current = performance.now()
        setTaps((n) => n + 1)
    }
    const adults = cnt[0] + cnt[2] + cnt[4]
    const kids = cnt[1] + cnt[3] + cnt[5]
    const total = adults + kids
    const fare = adults * to.a + kids * to.c
    const people = (a: number, k: number) => [a && `${a} adult`, k && `${k} child`].filter(Boolean).join(", ")
    const bump = (i: number, d: number) => { tap(); setCnt((c) => c.map((v, j) => (j === i ? Math.max(0, Math.min(5, v + d)) : v))) }

    const printerAudio = React.useRef<AudioContext | null>(null)
    React.useEffect(() => () => { void printerAudio.current?.close().catch(() => {}) }, [])
    const playPrinter = () => {
        try {
            const AudioCtor = window.AudioContext || (window as any).webkitAudioContext
            if (!AudioCtor) return
            const ctx: AudioContext = printerAudio.current || new AudioCtor()
            printerAudio.current = ctx
            // Created/resumed only by the print gesture; never on mount or scroll.
            void ctx.resume().then(() => {
                if (ctx.state !== "running") return
                const duration = 1.45
                const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate)
                const data = buffer.getChannelData(0)
                for (let i = 0; i < data.length; i++) {
                    const t = i / ctx.sampleRate
                    const envelope = Math.min(1, t / .025, (duration - t) / .08)
                    const feed = .45 + .55 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * 27 * t)), 4)
                    data[i] = envelope * feed * (.14 * (Math.random() * 2 - 1) + .07 * Math.sin(2 * Math.PI * 180 * t))
                }
                const source = ctx.createBufferSource()
                const filter = ctx.createBiquadFilter()
                const gain = ctx.createGain()
                source.buffer = buffer
                filter.type = "lowpass"
                filter.frequency.value = 2400
                gain.gain.value = .65
                source.connect(filter).connect(gain).connect(ctx.destination)
                source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect() }
                source.start()
            }).catch(() => {})
        } catch {}
    }

    const print = (pay: string) => {
        if (step === "printing") return
        if (tearLock.current) return
        setPaperDrag({ x: 0, y: 0 })
        setTearing(false)
        playPrinter()
        const now = new Date()
        const secs = t0.current === null ? 0 : (performance.now() - t0.current) / 1000
        const brief = pay === "Cash" && to.name === "Hadapsar" && cnt[0] === 1 && cnt[1] === 1 && cnt[2] === 1 && total === 3
        setResult({ taps: taps + (pay === "Cash" ? 1 : 0), secs, brief })
        setTicket({
            key: now.getTime(),
            no: "T" + String(now.getTime()).slice(-6),
            time: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
            date: now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
            to: `${to.n} ${to.name}`, adults, kids, a: to.a, c: to.c, fare, pay,
        })
        last.current = { to, cnt }
        setStep("printing")
        setBuzz((b) => b + 1)
        try { if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(40) } catch (e) {}
        later(() => { setStep("form"); setTo(NEXT_STOP); setCnt([0, 0, 0, 0, 0, 0]); setTaps(0); t0.current = null }, 1700)
    }

    const done = !!result && result.brief && taps === 0
    const tasks = [
        { t: "Tap Hadapsar", ok: done || to.name === "Hadapsar" },
        { t: "+ one man and one woman (adult)", ok: done || (cnt[0] === 1 && cnt[2] === 1) },
        { t: "+ one boy (Men, child)", ok: done || cnt[1] === 1 },
        { t: "Review, then take cash and print", ok: done },
    ]

    return (
        <div className="tm">
            <style dangerouslySetInnerHTML={{ __html: TM_FONTS + TM_CSS }} />
            <div className="tm-info">
                <p className="tm-kicker">Try it</p>
                <p className="tm-h">Issue the brief’s ticket.</p>
                <p className="tm-p">One man, one woman and one boy to Hadapsar, paid in cash. Tap the machine like a conductor would.</p>
                <ul className="tm-tasks">{tasks.map((x) => <li key={x.t} className={x.ok ? "is-ok" : ""}><i aria-hidden="true">{x.ok ? "✓" : ""}</i>{x.t}</li>)}</ul>
                <div className="tm-stats" aria-live="polite">
                    <div><b>{result && (taps === 0 || step === "printing") ? result.taps : taps}</b><span>taps</span></div>
                    <div><b>{result ? result.secs.toFixed(1) + "s" : "–"}</b><span>last ticket</span></div>
                </div>
                {result && taps === 0 && <p className="tm-done">{result.brief ? `The brief’s ticket: ${result.taps} taps, ${result.secs.toFixed(1)} s.` : `Printed in ${result.taps} taps, ${result.secs.toFixed(1)} s.`} Go again.</p>}
                <p className="tm-src">Fares are illustrative. Once printed, drag the ticket to tear it off, or tap Clear.</p>
            </div>

            <div className="tm-stage">
                <div className={"tm-dev" + (buzz ? " is-buzz-" + (buzz % 2) : "")}>
                    {ticket && (
                        <div className={"tk-paper" + (tearing ? " is-tearing" : "") + (paperPointer.current ? " is-dragging" : "")}
                            key={ticket.key}
                            style={{ "--pull-x": paperDrag.x + "px", "--pull-y": paperDrag.y + "px", "--pull-r": (paperDrag.x / 12) + "deg" } as React.CSSProperties}
                            role="button" tabIndex={step === "printing" || tearing ? -1 : 0}
                            aria-label="Tear printed ticket. Drag to tear, or press Enter."
                            aria-disabled={step === "printing" || tearing}
                            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tearTicket() } }}
                            onPointerDown={e => {
                                if (step === "printing" || tearLock.current || (e.pointerType === "mouse" && e.button !== 0)) return
                                e.currentTarget.setPointerCapture(e.pointerId)
                                paperPointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
                                setPaperDrag({ x: 0, y: 0 })
                            }}
                            onPointerMove={e => {
                                const p = paperPointer.current
                                if (!p || p.id !== e.pointerId || tearLock.current) return
                                const x = e.clientX - p.x, y = e.clientY - p.y
                                setPaperDrag({ x: x * .65, y: y * .65 })
                                if (Math.hypot(x, y) >= 65) tearTicket()
                            }}
                            onPointerUp={e => {
                                if (paperPointer.current?.id !== e.pointerId) return
                                paperPointer.current = null
                                setPaperDrag({ x: 0, y: 0 })
                            }}
                            onPointerCancel={() => { paperPointer.current = null; if (!tearLock.current) setPaperDrag({ x: 0, y: 0 }) }}
                            onLostPointerCapture={() => { paperPointer.current = null; if (!tearLock.current) setPaperDrag({ x: 0, y: 0 }) }}>
                        <div className="tk-out" aria-live="polite">
                            <div className="tk" role="img" aria-label={`Printed ticket to ${ticket.to}, ${people(ticket.adults, ticket.kids)}, ₹${ticket.fare}, paid by ${ticket.pay}`}>
                                <PaperHead />
                                <p className="tk-row"><span>{ticket.no}</span><span>{ticket.date}</span></p>
                                <p className="tk-row"><span>Time</span><span>{ticket.time}</span></p>
                                <hr />
                                <p className="tk-row"><span>From</span><b>{FROM.n} {FROM.name}</b></p>
                                <p className="tk-row"><span>To</span><b>{ticket.to}</b></p>
                                <hr />
                                {ticket.adults > 0 && <p className="tk-row"><span>Adult × {ticket.adults}</span><span>₹{ticket.adults * ticket.a}</span></p>}
                                {ticket.kids > 0 && <p className="tk-row"><span>Child × {ticket.kids}</span><span>₹{ticket.kids * ticket.c}</span></p>}
                                <p className="tk-row tk-total"><span>Total</span><b>₹{ticket.fare}</b></p>
                                <p className="tk-row"><span>Paid</span><span>{ticket.pay}</span></p>
                                <p className="tk-foot">Happy journey</p>
                            </div>
                        </div>
                    </div>)}
                    {!ticket && <span className={"tm-stub" + (hasTorn ? " is-torn" : "")}><PaperHead /></span>}
                    <img loading="lazy" decoding="async" className="tm-body" src={sized(DEVICE, 1024)} alt="" draggable={false} />
                    <div className="tm-screen" ref={screen}>
                        <div className="u" style={{ transform: `scale(${scale})` }}>
                            {step === "form" && (
                                <>
                                    <p className="u-bar"><i className="u-burger" aria-hidden="true" /><span>Issue ticket</span></p>
                                    <div className="u-main">
                                        <div className="u-card">
                                            <p className="u-row"><span className="u-lab">From</span><b>{FROM.n} {FROM.name}</b><em className="u-gps"><i />GPS</em></p>
                                            <p className="u-row"><span className="u-lab">To</span><b>{to.n} {to.name}</b><button type="button" className="u-link" onClick={() => { tap(); flash("The full stop list isn’t in this demo") }}>All stops ›</button></p>
                                        </div>
                                        <p className="u-cap">Later stops</p>
                                        <div className="u-chips">
                                            {LATER.map((x) => <button type="button" key={x.name} className={to.name === x.name ? "is-on" : ""} aria-pressed={to.name === x.name} onClick={() => { tap(); setTo(x) }}>{x.name}</button>)}
                                        </div>
                                        <div className="u-seg">
                                            <button type="button" className="is-on">Passenger{total > 0 && <i>{total}</i>}</button>
                                            <button type="button" onClick={() => { tap(); flash("Concessions aren’t in this demo") }}>Concession</button>
                                        </div>
                                        <div className="u-grid" role="group" aria-label="Passengers">
                                            <span /><span className="u-colh">Adult</span><span className="u-colh">Child</span>
                                            {ROWS.map((r, ri) => (
                                                <React.Fragment key={r}>
                                                    <span className="u-rowh">{r}</span>
                                                    {[0, 1].map((col) => {
                                                        const i = ri * 2 + col
                                                        const who = `${r}, ${col ? "child" : "adult"}`
                                                        return (
                                                            <span className="u-cell" key={col}>
                                                                {cnt[i] > 0 && <button type="button" className="u-minus" aria-label={`One less: ${who}`} onClick={() => bump(i, -1)}>–</button>}
                                                                {cnt[i] > 0 && <b>{cnt[i]}</b>}
                                                                <button type="button" className="u-plus" aria-label={`One more: ${who}`} onClick={() => bump(i, 1)} disabled={cnt[i] === 5}>+</button>
                                                            </span>
                                                        )
                                                    })}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                        <div className="u-extras">
                                            <button type="button" onClick={() => { tap(); flash("Luggage isn’t in this demo") }}>Luggage</button>
                                            <button type="button" onClick={() => { tap(); flash("New pass isn’t in this demo") }}>New pass</button>
                                            <button type="button" onClick={() => { tap(); if (last.current) { setTo(last.current.to); setCnt(last.current.cnt) } else flash("No ticket yet") }}>Repeat last</button>
                                        </div>
                                    </div>
                                    <div className="u-foot">
                                        <button type="button" className="u-clear" onClick={() => { tap(); tearTicket(); setCnt([0, 0, 0, 0, 0, 0]); setTo(NEXT_STOP) }}>Clear</button>
                                        <button type="button" className="u-main-btn" disabled={total === 0} onClick={() => { tap(); setStep("review") }}>
                                            <span>Review ticket<small>{total ? people(adults, kids) : "Add passengers"}</small></span><b>₹{fare}</b>
                                        </button>
                                    </div>
                                </>
                            )}
                            {step === "review" && (
                                <>
                                    <p className="u-bar"><button type="button" className="u-back" aria-label="Back" onClick={() => { tap(); setStep("form") }}>‹</button><span>Review ticket</span></p>
                                    <div className="u-main">
                                        <div className="u-card is-review">
                                            <p className="u-row"><span className="u-lab">From</span><b>{FROM.n} {FROM.name}</b></p>
                                            <p className="u-row"><span className="u-lab">To</span><b>{to.n} {to.name}</b></p>
                                            <p className="u-row is-2"><span><b>Passenger</b><small>{people(adults, kids)}</small></span><em>₹{fare}</em></p>
                                            <p className="u-row is-2"><span><b>Total</b><small>{total} passenger{total > 1 ? "s" : ""}</small></span><strong>₹{fare}</strong></p>
                                        </div>
                                    </div>
                                    <div className="u-pay">
                                        <p className="u-cap">Payment</p>
                                        <button type="button" className="u-upi" onClick={() => { tap(); setStep("qr"); later(() => setStep((x) => (x === "qr" ? "paid" : x)), 2200) }}><span>UPI</span><span>Show QR ›</span></button>
                                        <button type="button" className="u-main-btn" onClick={() => print("Cash")}><span>Take cash and print</span><b>₹{fare}</b></button>
                                    </div>
                                </>
                            )}
                            {(step === "qr" || step === "paid") && (
                                <>
                                    <p className="u-bar"><button type="button" className="u-back" aria-label="Back" onClick={() => { tap(); setStep("review") }}>‹</button><span>UPI payment</span></p>
                                    <div className="u-main u-center">
                                        <p className="u-amt">₹{fare}</p>
                                        <p className="u-sub">{to.n} {to.name} · {total} passenger{total > 1 ? "s" : ""}</p>
                                        {step === "qr" ? <><Qr /><p className="u-wait"><i className="u-spin" aria-hidden="true" />Waiting for payment</p></> : <><p className="u-ok" aria-hidden="true">✓</p><p className="u-wait is-ok">Payment received</p></>}
                                    </div>
                                    <div className="u-pay">
                                        <button type="button" className="u-upi" onClick={() => { tap(); setStep("review") }} disabled={step === "paid"}><span>Take cash</span><span>›</span></button>
                                        <button type="button" className="u-main-btn" disabled={step !== "paid"} onClick={() => { tap(); print("UPI") }}><span>{step === "paid" ? "Print ticket" : "Checking…"}</span><b>₹{fare}</b></button>
                                    </div>
                                </>
                            )}
                            {step === "printing" && (
                                <>
                                    <p className="u-bar"><i className="u-burger" aria-hidden="true" /><span>Issue ticket</span></p>
                                    <div className="u-main u-center"><i className="u-spin is-big" aria-hidden="true" /><p className="u-wait">Printing</p></div>
                                </>
                            )}
                            {note && <p className="u-note" role="status">{note}</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

/* Device render: 629 × 1363. Screen 83–534 × 384–1151. Paper 118–498 wide, printer slot at y 240. */
const TM_CSS = `
.tm{--tm-accent:var(--accent,rgb(13,122,82));--tm-tint:var(--tint,rgb(233,245,238));--tm-line:var(--line,rgb(225,233,229));
  width:100%;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);gap:8px 48px;align-items:end;font-family:${BODY};color:rgb(23,24,28)}
.tm *,.tm *::before,.tm *::after{box-sizing:border-box}
.tm :where(p,ul,li,hr){margin:0;padding:0}
.tm :where(ul){list-style:none}
@media (min-width:900px){.tm{grid-template-columns:minmax(0,420px) 340px;justify-content:center;column-gap:clamp(48px,8vw,120px)}}
.tm-info{display:flex;flex-direction:column;gap:14px;padding-bottom:40px;order:2}
@media (min-width:900px){.tm-info{order:0;padding-bottom:120px}}
.tm-kicker{font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--tm-accent)}
.tm-h{font-family:${HEAD};font-weight:700;font-size:clamp(24px,3vw,32px);line-height:1.15;letter-spacing:-.02em}
.tm-p{font-size:16px;line-height:1.55;color:rgb(43,44,49);max-width:440px}
.tm-src{font-size:13px;line-height:1.5;color:rgb(91,95,102)}
.tm-tasks{display:flex;flex-direction:column;gap:8px}
.tm-tasks li{display:flex;align-items:center;gap:10px;font-size:15px;color:rgb(43,44,49)}
.tm-tasks i{flex:none;width:22px;height:22px;border-radius:50%;border:2px solid rgb(190,208,198);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:12px;font-weight:700;color:#fff;transition:background .2s,border-color .2s}
.tm-tasks li.is-ok{color:rgb(23,24,28)}
.tm-tasks li.is-ok i{background:var(--tm-accent);border-color:var(--tm-accent)}
.tm-stats{display:flex;gap:12px}
.tm-stats div{display:flex;flex-direction:column;padding:12px 16px;border-radius:12px;background:#fff;border:1px solid var(--tm-line);min-width:96px}
.tm-stats b{font-family:${HEAD};font-weight:700;font-size:28px;line-height:1.1;color:var(--tm-accent)}
.tm-stats span{font-size:12.5px;color:rgb(91,95,102)}
.tm-done{font-weight:600;font-size:15px;color:var(--tm-accent)}

/* stage: room above the printer for the ticket to feed into */
.tm-stage{justify-self:center;width:min(360px,100%);container-type:inline-size}
.tm-dev{position:relative;width:100%;aspect-ratio:629/1363;margin-top:44cqw}
.tm-body{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;user-select:none;filter:drop-shadow(0 30px 34px rgba(10,40,30,.22))}
.tm-dev.is-buzz-0{animation:tmBuzz .32s linear}
.tm-dev.is-buzz-1{animation:tmBuzz2 .32s linear}
@keyframes tmBuzz{0%,100%{translate:0 0}20%{translate:-2px 0}40%{translate:2px 0}60%{translate:-2px 0}80%{translate:2px 0}}
@keyframes tmBuzz2{0%,100%{translate:0 0}20%{translate:-2px 0}40%{translate:2px 0}60%{translate:-2px 0}80%{translate:2px 0}}

/* printed header: same look on the stub, the live ticket and the case-study mockups */
.tk-head{display:flex;flex-direction:column;align-items:center;font-family:'Courier New',Courier,monospace;color:#262626;line-height:1.15;text-align:center}
.tk-head b{font-weight:700;font-size:7.3cqw;letter-spacing:1.5cqw;margin-right:-1.5cqw;line-height:1}
.tk-head span{font-size:2.3cqw;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.tk-head span+span{font-weight:400}
.tm-stub{position:absolute;z-index:1;left:18.9cqw;width:60.3cqw;top:9cqw;pointer-events:none;opacity:.92}

/* the ticket feeds out of the slot (y 240) */
.tk-paper{position:absolute;z-index:4;left:18.6cqw;width:60.8cqw;bottom:calc(100% - 38.2cqw);cursor:grab;touch-action:none;user-select:none;transform-origin:50% 100%;transform:translate(var(--pull-x,0px),var(--pull-y,0px)) rotate(var(--pull-r,0deg));transition:transform .22s ease}
.tk-paper[aria-disabled="true"]{pointer-events:none}
.tk-paper.is-dragging{cursor:grabbing;transition:none}
.tk-paper:focus-visible{outline:2px solid #87423C;outline-offset:5px}
.tk-paper:after{content:"";position:absolute;bottom:4px;left:0;right:0;border-top:1px dashed #9b9286;pointer-events:none}
.tk-paper.is-tearing{animation:tkTear .65s ease-in forwards;pointer-events:none}
.tk-paper.is-tearing .tk{clip-path:polygon(0 0,100% 0,100% 100%,97.5% calc(100% - 5px),95% 100%,92.5% calc(100% - 5px),90% 100%,87.5% calc(100% - 5px),85% 100%,82.5% calc(100% - 5px),80% 100%,77.5% calc(100% - 5px),75% 100%,72.5% calc(100% - 5px),70% 100%,67.5% calc(100% - 5px),65% 100%,62.5% calc(100% - 5px),60% 100%,57.5% calc(100% - 5px),55% 100%,52.5% calc(100% - 5px),50% 100%,47.5% calc(100% - 5px),45% 100%,42.5% calc(100% - 5px),40% 100%,37.5% calc(100% - 5px),35% 100%,32.5% calc(100% - 5px),30% 100%,27.5% calc(100% - 5px),25% 100%,22.5% calc(100% - 5px),20% 100%,17.5% calc(100% - 5px),15% 100%,12.5% calc(100% - 5px),10% 100%,7.5% calc(100% - 5px),5% 100%,2.5% calc(100% - 5px),0% 100%);}
@keyframes tkTear{0%{transform:translate(var(--pull-x,0px),var(--pull-y,0px)) rotate(var(--pull-r,0deg));opacity:1}35%{transform:translate(calc(var(--pull-x,0px) + 18px),calc(var(--pull-y,0px) - 26px)) rotate(9deg);opacity:1}100%{transform:translate(calc(var(--pull-x,0px) + 95px),calc(var(--pull-y,0px) + 130px)) rotate(24deg);opacity:0}}
.tm-stub.is-torn{background:#fffef9;clip-path:polygon(0% 0,2.5% 5px,5% 0,7.5% 5px,10% 0,12.5% 5px,15% 0,17.5% 5px,20% 0,22.5% 5px,25% 0,27.5% 5px,30% 0,32.5% 5px,35% 0,37.5% 5px,40% 0,42.5% 5px,45% 0,47.5% 5px,50% 0,52.5% 5px,55% 0,57.5% 5px,60% 0,62.5% 5px,65% 0,67.5% 5px,70% 0,72.5% 5px,75% 0,77.5% 5px,80% 0,82.5% 5px,85% 0,87.5% 5px,90% 0,92.5% 5px,95% 0,97.5% 5px,100% 0,100% 100%,0 100%);padding-top:8px}
@media(prefers-reduced-motion:reduce){.tk-paper{transition:none}.tk-paper.is-tearing{animation:tkTearFade .15s linear forwards}@keyframes tkTearFade{to{opacity:0}}}
.tk-out{max-height:130cqw;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-start;animation:tkFeed 1.6s steps(20,end) both}
@keyframes tkFeed{from{max-height:3cqw}to{max-height:130cqw}}
.tk{flex:none;padding:6cqw 4.5cqw 8cqw;background:#FFFEF9;font-family:'Courier New',Courier,monospace;font-size:3.1cqw;line-height:1.45;color:#262626;box-shadow:0 -4px 14px rgba(0,0,0,.08);-webkit-mask:linear-gradient(#000,#000) bottom/100% calc(100% - 1.6cqw) no-repeat,radial-gradient(circle at 1.6cqw 1.6cqw,#000 1.2cqw,transparent 1.3cqw) top/3.2cqw 1.6cqw repeat-x;mask:linear-gradient(#000,#000) bottom/100% calc(100% - 1.6cqw) no-repeat,radial-gradient(circle at 1.6cqw 1.6cqw,#000 1.2cqw,transparent 1.3cqw) top/3.2cqw 1.6cqw repeat-x}
.tk .tk-head{margin-bottom:3cqw}
.tk hr{border:0;border-top:1px dashed #8C8C8C;margin:1.8cqw 0}
.tk-row{display:flex;justify-content:space-between;gap:2cqw}
.tk-row b{font-weight:700;text-align:right}
.tk-total{font-size:4cqw;margin-top:1cqw!important}
.tk-foot{text-align:center;margin-top:3cqw!important;font-size:2.7cqw;letter-spacing:.12em;text-transform:uppercase}

/* live screen over the render's screen */
.tm-screen{position:absolute;z-index:3;left:13.15%;width:71.9%;top:28.13%;height:56.4%;overflow:hidden;background:#fff}
.u{position:absolute;left:0;top:0;width:376px;height:639px;transform-origin:0 0;display:flex;flex-direction:column;background:#fff;font-family:${UI};color:#1E1E1E;font-size:15px;-webkit-font-smoothing:antialiased}
.u button{font-family:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s,background .15s}
.u button:active:not(:disabled){transform:scale(.96)}
.u p{margin:0}
.u-bar{flex:none;height:50px;display:flex;align-items:center;gap:22px;padding:0 20px;background:#87423C;color:#fff;font-weight:600;font-size:18px}
.u-burger{width:22px;height:2px;background:#fff;box-shadow:0 -7px 0 #fff,0 7px 0 #fff;flex:none}
.u-back{border:0;background:none;color:#fff!important;font-size:30px;line-height:1;padding:0 4px;margin-left:-4px}
.u-main{flex:1;display:flex;flex-direction:column;gap:12px;padding:16px 24px 0;min-height:0}
.u-card{border:1px solid #8F8F8F;border-radius:10px}
.u-row{display:flex;align-items:center;gap:12px;height:48px;padding:0 12px;border-top:1px solid #DCDCDC}
.u-row:first-child{border-top:0}
.u-lab{width:40px;font-size:14px;color:#555}
.u-row b{flex:1;font-weight:600;font-size:17px}
.u-gps{display:flex;align-items:center;gap:6px;font-style:normal;font-size:14px;font-weight:500;padding:3px 10px;border-radius:999px;background:#EDEDED}
.u-gps i{width:7px;height:7px;border-radius:50%;background:#2E7D32}
.u-link{border:0;background:none;padding:0;font-size:14px;font-weight:600;color:#87423C!important}
.u-card.is-review{margin-top:4px}
.u-card.is-review .u-row{margin:0 6px;padding:0 6px}
.u-row.is-2{height:auto;padding-top:12px;padding-bottom:12px;justify-content:space-between}
.u-row.is-2>span{display:flex;flex-direction:column;flex:1}
.u-row.is-2 b{font-size:16px}
.u-row.is-2 small{font-size:13.5px;color:#555}
.u-row.is-2 em{font-style:normal;font-size:15px;font-weight:500}
.u-row.is-2 strong{font-size:30px;font-weight:700}
.u-cap{font-size:14px;color:#555;margin-top:2px!important}
.u-chips{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:-4px}
.u-chips button{height:48px;border-radius:8px;border:1px solid #8F8F8F;background:#fff;font-size:15.5px;font-weight:500}
.u-chips button.is-on{background:#F6E9E7;border:1.5px solid #87423C;color:#87423C!important;font-weight:600}
.u-seg{display:grid;grid-template-columns:1fr 1fr;padding:4px;border:1px solid #8F8F8F;border-radius:10px;height:50px}
.u-seg button{border:0;border-radius:7px;background:none;font-size:16px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:8px}
.u-seg button.is-on{background:#87423C;color:#fff!important}
.u-seg i{font-style:normal;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#fff;color:#87423C;font-size:12.5px;font-weight:700;display:flex;align-items:center;justify-content:center}
.u-grid{display:grid;grid-template-columns:80px 1fr 1fr;gap:4px 8px;align-items:center;margin-top:-2px}
.u-colh{text-align:center;font-size:14px;color:#555}
.u-rowh{font-size:16px;font-weight:600}
.u-cell{position:relative;height:48px;border:1px solid #8F8F8F;border-radius:8px;display:flex;align-items:center;justify-content:space-between;padding:0 4px}
.u-cell b{position:absolute;left:50%;translate:-50% 0;font-size:19px;font-weight:600;pointer-events:none}
.u-minus,.u-plus{width:40px;height:40px;border:0;border-radius:6px;background:none;font-size:22px;line-height:1;font-weight:500}
.u-plus{margin-left:auto;color:#87423C!important}
.u-plus:disabled{color:#CDB7B4!important;cursor:default}
.u-extras{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px}
.u-extras button{height:44px;border-radius:8px;border:1px solid #C9C4BD;background:#F0EDE8;font-size:15px}
.u-foot{flex:none;display:grid;grid-template-columns:88px 1fr;gap:8px;padding:12px 24px 12px}
.u-clear{height:58px;border-radius:9px;border:1px solid #BDBDBD;background:#fff;font-size:16px}
.u-main-btn{height:58px;border-radius:9px;border:0;background:#87423C;color:#fff!important;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 16px;text-align:left;font-size:16px;font-weight:600}
.u-main-btn small{display:block;font-size:13px;font-weight:400;opacity:.9}
.u-main-btn b{font-size:21px}
.u-main-btn:disabled{background:#EEEBE6;color:#8C8782!important;cursor:default}
.u-pay{flex:none;display:flex;flex-direction:column;gap:8px;padding:0 24px 12px}
.u-upi{height:54px;border-radius:9px;border:1.5px solid #87423C;background:#fff;color:#87423C!important;display:flex;align-items:center;justify-content:space-between;padding:0 18px;font-size:16px;font-weight:500}
.u-upi:disabled{opacity:.4;cursor:default}
.u-center{align-items:center;justify-content:center;text-align:center;gap:10px;padding-top:0}
.u-amt{font-size:34px;font-weight:700}
.u-sub{font-size:14px;color:#555}
.u-qr{width:170px;height:170px;fill:#1E1E1E;shape-rendering:crispEdges;margin:6px 0}
.u-wait{display:flex;align-items:center;gap:8px;font-size:15px;color:#444}
.u-wait.is-ok{color:#2E7D32;font-weight:600}
.u-ok{width:84px;height:84px;border-radius:50%;background:#E6F2E8;color:#2E7D32;font-size:44px;font-weight:700;display:flex;align-items:center;justify-content:center;animation:uPop .4s cubic-bezier(.3,1.6,.5,1)}
@keyframes uPop{from{scale:.4;opacity:0}to{scale:1;opacity:1}}
.u-spin{width:18px;height:18px;border-radius:50%;border:2.5px solid #DDD;border-top-color:#87423C;animation:uSpin .8s linear infinite}
.u-spin.is-big{width:44px;height:44px;border-width:4px}
@keyframes uSpin{to{rotate:360deg}}
.u-note{position:absolute;left:24px;right:24px;bottom:84px;padding:10px 14px;border-radius:10px;background:#F6F3EE;border:1px solid #D9D3CA;color:#5A544D;font-size:14px;text-align:center;animation:uPop .25s ease-out}
@media (prefers-reduced-motion: reduce){.tk-out,.u-ok,.u-note{animation:none}}
`

/* ---------- component ---------- */

interface Props {
    accent?: string
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ConductorCaseStudy(props: Props) {
    const rootRef = React.useRef<HTMLElement>(null)
    const barRef = React.useRef<HTMLElement>(null)
    const { accent = "rgb(13, 122, 82)" } = props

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
            el.setAttribute("data-cd-rv", "")
            if (onScreen(el)) { el.classList.add("is-in"); return }
            if (delay) el.style.transitionDelay = delay + "ms"
            io.observe(el)
        }
        const GROUPS = ".cd-screens,.cd-reasons,.cd-stakes,.cd-glance,.cd-tl,.cd-rec,.cd-field,.cd-methods,.cd-ideas,.cd-loop"
        root.querySelectorAll<HTMLElement>(".cd-sec > .cd-num, .cd-col > *, .cd-idea > *").forEach((el) => {
            if (el.matches(GROUPS)) Array.from(el.children).forEach((c, i) => watch(c as HTMLElement, Math.min(i, 6) * 80))
            else if (!el.matches(".cd-idea")) watch(el)
        })
        return () => io.disconnect()
    }, [])

    return (
        <div className="cd-shell">
            <style dangerouslySetInnerHTML={{ __html: FONTS }} />
            <style dangerouslySetInnerHTML={{ __html: css(accent) }} />
            <CaseStudyBackToTop rootRef={rootRef} accent={accent} />
            <article ref={rootRef} className="cd" aria-label="Conductor's Digital Companion case study">
                <div className="cd-progress" aria-hidden="true"><i ref={barRef as React.RefObject<HTMLElement | null>} /></div>

                {/* hero */}
                <header className="cd-hero">
                    <div className="cd-hero-card">
                        <div className="cd-hero-text">
                            <h1 className="cd-hero-title">Conductor’s<br />Digital Companion</h1>
                            <p className="cd-hero-sub">A bus ticket flow for one thumb, a moving aisle and full sun.</p>
                            <p className="cd-hero-date">October 2026 · PMPML, Pune</p>
                        </div>
                        <div className="cd-hero-art" aria-hidden="true">
                            <Device k="mStart" className="cd-hero-m is-a" alt="" eager sizes="(max-width: 700px) 40vw, 300px" />
                            <Device k="mReview" className="cd-hero-m is-b" alt="" eager sizes="(max-width: 700px) 40vw, 300px" />
                        </div>
                    </div>
                    <dl className="cd-meta">
                        {META.map((m) => (
                            <div key={m.k}>
                                <dt>{m.k}</dt>
                                <dd><strong>{m.v}</strong>{m.s && <span>{m.s}</span>}</dd>
                            </div>
                        ))}
                    </dl>
                </header>

                <p className="cd-conf">Photos taken with consent. Other faces remain blurred. The interview was in Marathi; quotes are my translation.</p>

                <Sec n="01" id="cd-brief" title="The brief">
                    <p className="cd-lead">Pune’s bus conductors issue every ticket on a handheld machine, standing in a moving aisle with cash in the other hand. I redesigned the ticket screen around that reality.</p>
                    <dl className="cd-glance">
                        {GLANCE.map((g) => <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>)}
                    </dl>
                    <p className="cd-kicker">The target for a routine ticket</p>
                    <div className="cd-stakes">
                        {STAKES.map((x) => <div key={x.t}><b>{x.n}</b><strong>{x.t}</strong><span>{x.d}</span></div>)}
                    </div>
                    <div className="cd-think">
                        <figure className="cd-think-person"><Picture k="conductor" alt="" sizes="260px" /></figure>
                        <div className="cd-think-bubble">
                            <p className="cd-kicker">Every ticket answers three questions</p>
                            <ul>{ASKS.map((a) => <li key={a}>{a}</li>)}</ul>
                            <p className="cd-src">So the screen should ask them in that order, and nothing else.</p>
                            <i className="cd-think-dot is-1" aria-hidden="true" /><i className="cd-think-dot is-2" aria-hidden="true" />
                        </div>
                    </div>
                </Sec>

                <Sec n="02" id="cd-context" title="Secondary research: ten years of machines">
                    <p className="cd-lead">Before the depot, I traced how PMPML moved from paper books to keypads, touchscreens and UPI.</p>
                    <ol className="cd-tl">
                        {TIMELINE.map((t) => (
                            <li key={t.y}>
                                <Picture k={t.k} alt="" sizes="200px" className="cd-tl-img" />
                                <b>{t.y}</b><strong>{t.t}</strong><span>{t.d}</span>
                            </li>
                        ))}
                    </ol>
                    <div className="cd-pair">
                        <figure className="cd-fig"><Picture k="keys1" alt="Keypad ticket machine with colour-coded keys" className="cd-shot" sizes="(max-width: 700px) 90vw, 500px" /><figcaption className="cd-src">Fixed keys build muscle memory.</figcaption></figure>
                        <figure className="cd-fig"><Picture k="keys2" alt="Keys pressed in sequence, fare on a small LCD" className="cd-shot" sizes="(max-width: 700px) 90vw, 500px" /><figcaption className="cd-src">But keys wear out, and the small screen shows little. A vendor demo, not a PMPML machine.</figcaption></figure>
                    </div>
                    <h3 className="cd-h3 cd-sub">What desk research told me</h3>
                    <ul className="cd-notes">{DESK.map((d, i) => <li key={i}>{d}</li>)}</ul>
                </Sec>

                <Sec n="03" id="cd-field" title="Field research: on the bus">
                    <p className="cd-lead">Desk research shows what the machine can do. It doesn’t show a conductor using it in a crowded aisle, so I went to see.</p>
                    <ol className="cd-methods">{METHODS.map((m) => <li key={m.b}><b>{m.b}</b><span>{m.s}</span></li>)}</ol>
                    <div className="cd-field">
                        {FIELD.map((f) => (
                            <figure key={f.k}>
                                <Picture k={f.k} alt={f.t} sizes="(max-width: 700px) 90vw, 340px" />
                                <figcaption><strong>{f.t}</strong><span>{f.d}</span></figcaption>
                            </figure>
                        ))}
                    </div>
                    <h3 className="cd-h3 cd-sub">From the interview recordings</h3>
                    <p className="cd-body">I recorded the conductor walking me through his machine, then transcribed and translated it. Tap Marathi to read the original.</p>
                    <ul className="cd-rec">
                        {RECORDINGS.map((r) => (
                            <li key={r.t}>
                                <p className="cd-rec-h"><b>{r.t}</b><span>{r.s}</span></p>
                                <blockquote>“{r.en}”</blockquote>
                                <details><summary>Marathi</summary><p lang="mr">{r.mr}</p></details>
                                <p className="cd-rec-n">{r.note}</p>
                            </li>
                        ))}
                    </ul>
                    <h3 className="cd-h3 cd-sub">What he said, and what I saw</h3>
                    <div className="cd-rvd" role="table" aria-label="What the conductor said compared with what I observed">
                        <div className="cd-rvd-r is-head" role="row"><span role="columnheader">Task</span><span role="columnheader">He said</span><span role="columnheader">I saw</span></div>
                        {SAID_SAW.map((r) => (
                            <div className="cd-rvd-r" role="row" key={r.a}><b role="cell">{r.a}</b><span role="cell">“{r.said}”</span><span role="cell">{r.saw}</span></div>
                        ))}
                    </div>
                    <div className="cd-split">
                        <ul className="cd-notes">
                            <li><strong>Search existed, but he scrolled.</strong> Typing on a shaking bus through a pouch is slower than scrolling.</li>
                            <li><strong>The boarding stop was set by hand,</strong> even though the bus is tracked by GPS.</li>
                            <li><strong>Taps missed.</strong> The pouch made some touches fail, so he tapped again.</li>
                        </ul>
                        <Picture k="aisle" className="cd-art" alt="" sizes="320px" />
                    </div>
                </Sec>

                <Sec n="04" id="cd-today" title="The problem: one ticket, eight steps">
                    <p className="cd-lead">I filmed a full ticket from the form to the printer. Every step below is from that recording.</p>
                    <div className="cd-screens is-seq">
                        {SEQ.map((s, i) => <Screen key={s.k} k={s.k} t={s.t} d={s.d} n={String(i + 1).padStart(2, "0")} />)}
                    </div>
                    <div className="cd-dc">
                        <p className="cd-kicker">The UPI back-loop</p>
                        <p className="cd-dc-t">Tapping UPI skipped the preview. Back went round in a circle.</p>
                        <ol className="cd-loop">
                            {LOOP.map((l, n) => <li key={l.k}><Picture k={l.k} alt={l.d} sizes="200px" /><span><b>{n + 1}</b>{l.d}</span></li>)}
                        </ol>
                        <p className="cd-dc-r"><b>So in my flow,</b> the QR only opens after Review, and Back always goes one step back.</p>
                    </div>
                    <h3 className="cd-h3 cd-sub">A button audit</h3>
                    <div className="cd-split is-left is-wide">
                        <figure className="cd-fig"><Picture k="screenToday" alt="Annotated photo of today's ticket screen" className="cd-shot" sizes="(max-width: 700px) 80vw, 340px" /></figure>
                        <div className="cd-rvd is-audit" role="table" aria-label="Each button on today's screen: what it says and what it does">
                            <div className="cd-rvd-r is-head" role="row"><span role="columnheader">Button</span><span role="columnheader">What it actually does</span></div>
                            {AUDIT.map((r) => <div className="cd-rvd-r" role="row" key={r.b}><b role="cell">{r.b}</b><span role="cell">{r.does}</span></div>)}
                        </div>
                    </div>
                </Sec>

                <Sec n="05" id="cd-insight" title="What I took from it">
                    <div className="cd-insight">
                        <p className="cd-insight-label">How might we</p>
                        <p className="cd-insight-head">Help conductors issue routine tickets with one thumb, even as the bus moves and jolts?</p>
                        <p className="cd-insight-body">The machine was already digital. The time went into scrolling, repeated taps and backtracking.</p>
                    </div>
                    <p className="cd-kicker">Four rules for every screen</p>
                    <ol className="cd-reasons">
                        {PRINCIPLES.map((r) => <li key={r.t}><em>{r.g}</em><strong>{r.t}</strong><p>{r.d}</p></li>)}
                    </ol>
                    <p className="cd-kicker">Assumptions I designed for</p>
                    <div className="cd-rvd is-2" role="table" aria-label="Assumptions">
                        {ASSUME.map((a) => <div className="cd-rvd-r" role="row" key={a.k}><b role="cell">{a.k}</b><span role="cell">{a.v}</span></div>)}
                    </div>
                </Sec>

                <Sec n="06" id="cd-ideas" title="Ideation: three problems, sketched first">
                    <p className="cd-lead">I split the screen into three problems and sketched each on paper before opening Figma. Every idea below was tried; most were dropped for a reason.</p>
                    {IDEATION.map((g, gi) => (
                        <div className="cd-idea" key={g.key}>
                            <p className="cd-idea-h"><span>{gi + 1}</span>{g.title}</p>
                            <p className="cd-body">{g.lead}</p>
                            <div className={"cd-sketches is-" + g.imgs.length}>
                                {g.imgs.map((k, n) => <Picture key={k} k={k} alt={g.title + " sketch " + (n + 1)} sizes="(max-width: 700px) 90vw, 360px" />)}
                            </div>
                            <ul className="cd-ideas">
                                {g.ideas.map((x) => <li key={x.t} className={"is-" + x.tag.toLowerCase()}><span className="cd-pill">{x.tag}</span><strong>{x.t}</strong><span>{x.d}</span></li>)}
                            </ul>
                            <p className="cd-chosen"><b>Chosen:</b> {g.chosen}</p>
                        </div>
                    ))}
                    <h3 className="cd-h3 cd-sub">From paper to wireframes</h3>
                    <div className="cd-screens is-4">
                        {WIRES.map((w, n) => <Screen key={w.k} k={w.k} t={w.t} d={w.d} n={"v" + (n + 1)} />)}
                    </div>
                </Sec>

                <Sec n="07" id="cd-try" title="Try it: print a real ticket">
                    <p className="cd-lead">Before the final screens, here’s the flow working. Pick the stop, add passengers, review and pay. The ticket prints out of the top, like on the machine.</p>
                    <ConductorTicketMachine />
                </Sec>

                <Sec n="08" id="cd-flow" title="The solution: six taps from stop to print">
                    <p className="cd-lead">The same ticket as the brief: one man, one woman and one boy to Hadapsar, paid in cash.</p>
                    <div className="cd-screens is-3 is-cash">
                        {CASH.map((s) => <Screen key={s.k} k={s.k} t={s.t} d={s.d} n={s.n} device />)}
                    </div>
                    <p className="cd-sum"><span>1</span>+<span>4</span>+<span>1</span>=<b>6 taps</b><em>No typing, no scrolling, no pop-ups to dismiss.</em></p>
                    <h3 className="cd-h3 cd-sub">Paid by UPI instead</h3>
                    <div className="cd-screens is-4">
                        {UPI.map((s) => <Screen key={s.k} k={s.k} t={s.t} d={s.d} tag="chosen" />)}
                    </div>
                    <p className="cd-body">A pending payment never prints a ticket, matching what the conductor told me. Cash stays one tap away the whole time.</p>
                    <a className="cd-cta" href={PROTOTYPE} target="_blank" rel="noopener noreferrer">Open the Figma prototype <span aria-hidden="true">↗</span></a>
                </Sec>

                <Sec n="09" id="cd-reach" title="Reach and readability">
                    <p className="cd-lead">One home screen. Anything rarer slides up from the bottom and returns to the form, so the conductor is never more than two steps from it.</p>
                    <div className="cd-screens is-5">
                        {TYPES.map((s) => <Screen key={s.k} k={s.k} t={s.t} d={s.d} tag="chosen" />)}
                    </div>
                    <h3 className="cd-h3 cd-sub">Labels that say what they do</h3>
                    <div className="cd-rvd" role="table" aria-label="Previous labels and proposed labels">
                        <div className="cd-rvd-r is-head" role="row"><span role="columnheader">Before</span><span role="columnheader">After</span><span role="columnheader">Why</span></div>
                        {LABELS.map((l) => <div className="cd-rvd-r" role="row" key={l.a}><s role="cell">{l.a}</s><b role="cell">{l.b}</b><span role="cell">{l.w}</span></div>)}
                    </div>
                    <h3 className="cd-h3 cd-sub">Readable through glare</h3>
                    <div className="cd-compare">
                        <figure><Picture k="glareToday" alt="Today's screen photographed outdoors in sunlight" sizes="300px" /><figcaption>Today, photographed outdoors</figcaption></figure>
                        <figure><Picture k="glareMine" alt="Proposed screen with the same glare applied" sizes="300px" /><figcaption>Proposed, same glare simulated</figcaption></figure>
                        <ul className="cd-notes">{GLANCE_RULES.map((r) => <li key={r.t}><strong>{r.t}.</strong> {r.d}</li>)}</ul>
                    </div>
                </Sec>

                <Sec n="10" id="cd-feedback" title="Feedback and errors">
                    <p className="cd-lead">Taps only, no swipes: on a moving bus a swipe becomes a mistake. Every tap shows or buzzes a result.</p>
                    <div className="cd-screens is-3">
                        {FEEDBACK.map((s) => <Screen key={s.k} k={s.k} t={s.t} d={s.d} tag="chosen" />)}
                    </div>
                    <h3 className="cd-h3 cd-sub">When something goes wrong</h3>
                    <p className="cd-body">Problems slide up over the current screen with one line and the next step. The ticket in progress is never lost.</p>
                    <div className="cd-screens is-4">
                        {ERRORS.map((s) => <Screen key={s.k} k={s.k} t={s.t} d={s.d} tag="edge" />)}
                    </div>
                </Sec>

                <Sec n="11" id="cd-lessons" title="A first check, and what I learned">
                    <div className="cd-split is-left is-check">
                        <figure className="cd-fig"><Picture k="grandma" alt="My grandmother trying the prototype on a phone" className="cd-shot" sizes="(max-width: 700px) 90vw, 300px" /></figure>
                        <div className="cd-check">
                            <p className="cd-body">I couldn’t get back to the depot, so my grandmother, 71, tried the prototype on a phone. She had never used a ticket machine.</p>
                            <div className="cd-stakes is-one"><div><b>Under 4s</b><strong>to add 1 man, 1 woman and 1 boy and reach Review</strong><span>She understood the counts and labels first time.</span></div></div>
                            <p className="cd-src">What it doesn’t show: she sat at home and used two hands. One thumb, a moving bus and full sun are still untested.</p>
                        </div>
                    </div>
                    <div className="cd-lessons">
                        <ol>
                            {LESSONS.map((l, i) => (
                                <li key={l.t} className="cd-lesson">
                                    <span className="cd-lesson-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                                    <h3 className="cd-lesson-t">{l.t}</h3>
                                    <p>{l.d}</p>
                                </li>
                            ))}
                        </ol>
                        <Picture k="ticket" className="cd-lessons-art" alt="Inside the bus on my field visit" sizes="240px" />
                    </div>
                    <p className="cd-kicker">What I’d test next</p>
                    <ol className="cd-differently">{NEXT.map((d) => <li key={d}>{d}</li>)}</ol>
                    <p className="cd-src">Research, photos, sketches, screens and design decisions are my own.</p>
                </Sec>
            </article>
        </div>
    )
}

addPropertyControls(ConductorCaseStudy, {
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "rgb(13, 122, 82)" },
})

/* ---------- styles ---------- */

function css(accent: string) {
    return `
.cd-shell{position:relative;width:100%;container-type:inline-size;container-name:cd}
.cd{--accent:${accent};--ink:rgb(23,24,28);--ink-2:rgb(43,44,49);--muted:rgb(91,95,102);--line:rgb(225,233,229);--tint:rgb(233,245,238);--soft:rgb(245,248,247);
  --type-display:40px;--type-section:28px;--type-subhead:20px;--type-lead:17px;--type-body:16px;--type-caption:14px;
  --copy-width:720px;--space-block:20px;--space-chapter:36px;--gutter:20px;
  width:100%;display:flex;flex-direction:column;color:var(--ink);font-family:${BODY};box-sizing:border-box;padding-bottom:var(--space-chapter)}
@container cd (min-width:700px){.cd{--type-display:56px;--type-section:36px;--type-subhead:24px;--type-lead:20px;--type-body:18px;--type-caption:15px;--space-block:24px;--space-chapter:52px;--gutter:32px}}
@container cd (min-width:1000px){.cd{--type-section:44px;--type-subhead:28px;--type-lead:21px;--type-body:19px;--space-chapter:64px;--gutter:40px}}
.cd *,.cd *::before,.cd *::after{box-sizing:border-box}
.cd :where(h1,h2,h3,h4,p,ol,ul,li,dl,dd,dt,figure,figcaption,blockquote){margin:0;padding:0}
.cd :where(ol,ul){list-style:none}
.cd img{display:block;max-width:100%;height:auto}
.cd strong{font-weight:700;color:var(--ink)}
.cd :where(p,h1,h2,h3,span,li,dd){overflow-wrap:break-word}

/* grid */
.cd-hero{width:100%;max-width:1160px;margin:0 auto;padding:0 var(--gutter);display:flex;flex-direction:column;gap:28px}
.cd-sec{width:100%;max-width:1160px;margin:0 auto;padding:var(--space-chapter) var(--gutter) 0;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;scroll-margin-top:90px}
.cd-sec::before{content:"";height:1px;background:var(--line);margin-bottom:calc(var(--space-chapter) - 8px)}
@container cd (min-width:1000px){
  .cd-sec{grid-template-columns:84px minmax(0,1fr);gap:0 16px}
  .cd-sec::before{grid-column:1/-1;margin-bottom:var(--space-chapter)}
  .cd-num{padding-top:14px}
}
.cd-num{font-weight:600;font-size:13px;line-height:1.4;letter-spacing:.04em;color:var(--accent)}
.cd-col{min-width:0;display:flex;flex-direction:column;gap:var(--space-block)}
.cd-col>*{min-width:0;max-width:100%}

/* type */
.cd-h2{font-family:${HEAD};font-weight:700;font-size:var(--type-section);line-height:1.12;letter-spacing:-.03em;color:var(--ink);max-width:900px}
.cd-dot{color:var(--accent)}
.cd-h3{font-family:${BODY};font-weight:600;font-size:var(--type-subhead);line-height:1.3;letter-spacing:-.015em;color:var(--ink)}
.cd-sub{margin-top:calc(var(--space-block) * .75)}
.cd-lead{font-weight:500;font-size:var(--type-lead);line-height:1.55;max-width:var(--copy-width);color:var(--ink)}
.cd-body{font-size:var(--type-body);line-height:1.6;max-width:var(--copy-width);color:var(--ink-2)}
.cd-src{font-size:13px;line-height:1.5;color:var(--muted)}
.cd-kicker{font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-bottom:-8px}

/* hero */
.cd-hero-card{position:relative;overflow:hidden;border-radius:16px;background:linear-gradient(160deg,rgb(236,247,241) 0%,rgb(226,242,234) 100%);display:flex;flex-direction:column}
.cd-hero-card::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(13,122,82,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(13,122,82,.07) 1px,transparent 1px);background-size:44px 44px;mask-image:linear-gradient(180deg,transparent 30%,#000 100%);-webkit-mask-image:linear-gradient(180deg,transparent 30%,#000 100%)}
.cd-hero-text{position:relative;z-index:2;padding:28px 22px 0;display:flex;flex-direction:column;gap:14px}
.cd-hero-title{font-family:${HEAD};font-weight:700;font-size:var(--type-display);line-height:1.04;letter-spacing:-.04em;color:var(--accent)}
.cd-hero-sub{font-size:var(--type-lead);line-height:1.45;color:var(--ink);max-width:420px;font-weight:500}
.cd-hero-date{font-size:15px;line-height:1.4;color:var(--ink-2);font-weight:500}
.cd-hero-art{position:relative;display:flex;justify-content:center;align-items:flex-end;gap:4%;padding:24px 8% 0;margin-bottom:-14%}
.cd-hero-m{width:44%;filter:drop-shadow(0 24px 30px rgba(10,60,40,.22))}
.cd-hero-m.is-b{margin-bottom:8%}
@container cd (min-width:700px){
  .cd-hero-card{display:block;aspect-ratio:1162/640;border-radius:20px}
  .cd-hero-text{position:absolute;left:5%;top:15%;width:46%;padding:0;gap:18px}
  .cd-hero-art{position:absolute;right:4%;top:9%;width:46%;padding:0;margin:0;gap:5%}
  .cd-hero-date{margin-top:14px}
}

/* meta */
.cd-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 16px;padding:4px 0}
@container cd (min-width:700px){.cd-meta{grid-template-columns:repeat(4,minmax(0,1fr));padding:12px 0 0}}
.cd-meta div{display:flex;flex-direction:column;gap:8px}
.cd-meta div::before{content:"";height:2px;background:rgb(206,230,217)}
.cd-meta dt{font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.cd-meta dd{display:flex;flex-direction:column;gap:2px;font-size:var(--type-caption);line-height:1.45;color:var(--muted)}
.cd-meta dd strong{font-weight:600;font-size:16px;color:var(--ink)}
.cd-conf{width:100%;max-width:1160px;margin:0 auto;padding:16px var(--gutter) 0;font-size:var(--type-caption);line-height:1.5;color:var(--muted)}
@container cd (min-width:1000px){.cd-conf{padding-left:calc(var(--gutter) + 100px)}}

/* cards */
.cd-glance{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container cd (min-width:700px){.cd-glance{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}}
.cd-glance div{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.cd-glance dt{font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.cd-glance dd{margin:0;font-size:16px;line-height:1.5;color:var(--ink)}
.cd-stakes{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container cd (min-width:700px){.cd-stakes{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}}
.cd-stakes div{display:flex;flex-direction:column;gap:4px;padding:18px 20px;border-radius:16px;background:#fff;border:1px solid var(--line);box-shadow:0 3px 0 rgb(232,242,237)}
.cd-stakes b{font-family:${HEAD};font-weight:700;font-size:clamp(28px,4cqi,38px);line-height:1.05;letter-spacing:-.02em;color:var(--accent)}
.cd-stakes strong{color:var(--ink);font-weight:600;font-size:15px}
.cd-stakes span{font-size:14px;line-height:1.5;color:var(--muted)}
.cd-stakes.is-one{grid-template-columns:minmax(0,1fr)!important}
.cd-notes{display:flex;flex-direction:column;gap:10px;max-width:var(--copy-width)}
.cd-notes li{position:relative;padding-left:18px;font-size:var(--type-body);line-height:1.55;color:var(--ink-2)}
.cd-notes li::before{content:"";position:absolute;left:2px;top:.68em;width:7px;height:7px;border-radius:2px;background:var(--accent)}

/* thought bubble */
.cd-think{position:relative;display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:center;margin-top:8px}
.cd-think-person{order:2;justify-self:center;width:min(200px,60%)}
.cd-think-person img{width:100%;mix-blend-mode:multiply}
.cd-think-bubble{position:relative;display:flex;flex-direction:column;gap:12px;padding:22px 24px;border-radius:28px;background:#fff;border:1.5px solid var(--line);box-shadow:0 8px 24px rgba(10,60,40,.08)}
.cd-think-bubble .cd-kicker{margin:0}
.cd-think-bubble ul{display:flex;flex-direction:column;gap:10px}
.cd-think-bubble li{font-family:${HEAD};font-weight:600;font-size:clamp(20px,2.6cqi,26px);line-height:1.25;letter-spacing:-.01em;color:var(--ink)}
.cd-think-bubble li::before{content:"“";color:var(--accent)}
.cd-think-bubble li::after{content:"”";color:var(--accent)}
.cd-think-dot{position:absolute;border-radius:50%;background:#fff;border:1.5px solid var(--line)}
.cd-think-dot.is-1{width:22px;height:22px;left:46%;bottom:-18px}
.cd-think-dot.is-2{width:12px;height:12px;left:42%;bottom:-36px}
@container cd (min-width:700px){
  .cd-think{grid-template-columns:220px minmax(0,1fr);gap:0 40px}
  .cd-think-person{order:0;width:100%}
  .cd-think-bubble{max-width:540px}
  .cd-think-dot.is-1{left:-24px;bottom:auto;top:46%}
  .cd-think-dot.is-2{left:-44px;bottom:auto;top:56%}
}

/* timeline: full-width artwork and a directional dotted connector */
.cd-tl{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.cd-tl li{position:relative;display:flex;flex-direction:column;gap:4px;padding:0 0 18px;border-radius:16px;background:#fff;border:1px solid var(--line);min-width:0}
.cd-tl-img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:15px 15px 0 0;margin-bottom:10px}
.cd-tl b,.cd-tl strong,.cd-tl span{margin-left:16px;margin-right:16px}
.cd-tl b{font-family:${HEAD};font-weight:700;font-size:22px;color:var(--accent);letter-spacing:-.02em}
.cd-tl strong{font-size:16px;line-height:1.3}
.cd-tl span{font-size:14px;line-height:1.45;color:var(--muted)}
.cd-tl li:nth-child(odd)::after{content:"";position:absolute;left:100%;top:40%;width:26px;height:6px;background:radial-gradient(circle,var(--accent) 2px,transparent 2.5px) 0 50%/9px 6px repeat-x;pointer-events:none;animation:cdTimelineDots 1.2s linear infinite}
@container cd (min-width:800px){
  .cd-tl{grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
  .cd-tl li:not(:last-child)::after{content:"";position:absolute;left:100%;top:40%;width:26px;height:6px;background:radial-gradient(circle,var(--accent) 2px,transparent 2.5px) 0 50%/9px 6px repeat-x;pointer-events:none;animation:cdTimelineDots 1.2s linear infinite}
}
@keyframes cdTimelineDots{to{background-position:9px 50%}}
.cd-pair{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
@container cd (min-width:700px){.cd-pair{grid-template-columns:repeat(2,minmax(0,1fr))}}
.cd-fig{display:flex;flex-direction:column;gap:10px}
.cd-shot{width:100%;border-radius:12px}

/* field */
.cd-methods{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@container cd (min-width:800px){.cd-methods{grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}}
.cd-methods li{position:relative;display:flex;flex-direction:column;gap:3px;padding:12px 14px;border-radius:10px;background:var(--tint)}
.cd-methods b{font-weight:600;font-size:15px}
.cd-methods span{font-size:13.5px;line-height:1.45;color:var(--ink-2)}
@container cd (min-width:800px){.cd-methods li+li::before{content:"→";position:absolute;left:-21px;top:50%;transform:translateY(-50%);font-weight:700;color:var(--accent)}}
.cd-field{display:grid;grid-template-columns:minmax(0,1fr);gap:20px}
@container cd (min-width:640px){.cd-field{grid-template-columns:repeat(3,minmax(0,1fr))}}
.cd-field figure{display:flex;flex-direction:column;gap:10px}
.cd-field img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:14px}
.cd-field figcaption,.cd-screen figcaption{display:flex;flex-direction:column;gap:3px;font-size:14px;line-height:1.45;color:var(--muted)}
.cd-field figcaption strong,.cd-screen figcaption strong{font-size:15.5px;line-height:1.35;color:var(--ink);font-weight:600}

/* recordings */
.cd-rec{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
@container cd (min-width:700px){.cd-rec{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}}
.cd-rec li{display:flex;flex-direction:column;gap:10px;padding:18px 20px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.cd-rec li:last-child:nth-child(odd){grid-column:1/-1}
.cd-rec-h{display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}
.cd-rec-h b{font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.cd-rec-h span{font-size:12.5px;color:var(--muted)}
.cd-rec blockquote{font-family:${HEAD};font-weight:600;font-size:19px;line-height:1.35;letter-spacing:-.01em;color:var(--ink)}
.cd-rec details{font-size:14px;color:var(--muted)}
.cd-rec summary{cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;background:var(--soft);border:1px solid var(--line);font-weight:600;font-size:12px;color:var(--ink-2);list-style:none}
.cd-rec summary::-webkit-details-marker{display:none}
.cd-rec summary::after{content:"+";font-weight:700;color:var(--accent)}
.cd-rec details[open] summary::after{content:"−"}
.cd-rec details p{margin-top:8px;font-family:'Noto Sans Devanagari',${BODY};font-size:15px;line-height:1.6;color:var(--ink-2)}
.cd-rec-n{font-size:14.5px;line-height:1.5;color:var(--ink-2);padding-top:10px;border-top:1px solid var(--line)}

/* tables */
.cd-rvd{border-radius:12px;overflow:hidden;border:1px solid var(--line);background:#fff}
.cd-rvd-r{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding:14px 18px;border-top:1px solid var(--line);font-size:15px;line-height:1.5;color:var(--ink-2)}
.cd-rvd-r:first-child{border-top:0}
.cd-rvd-r b{color:var(--ink);font-weight:600}
.cd-rvd-r s{color:var(--muted);text-decoration-color:rgba(190,60,40,.6)}
.cd-rvd-r.is-head{display:none;background:var(--tint);font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
@container cd (min-width:700px){
  .cd-rvd-r{grid-template-columns:150px minmax(0,1fr) minmax(0,1fr);gap:20px}
  .cd-rvd.is-2 .cd-rvd-r,.cd-rvd.is-audit .cd-rvd-r{grid-template-columns:150px minmax(0,1fr)}
  .cd-rvd-r.is-head{display:grid}
}

/* screens */
.cd-screens{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 16px;align-items:start}
@container cd (min-width:700px){.cd-screens.is-3{grid-template-columns:repeat(3,minmax(0,1fr));gap:28px 24px}.cd-screens.is-4,.cd-screens.is-seq{grid-template-columns:repeat(4,minmax(0,1fr));gap:28px 20px}.cd-screens.is-5{grid-template-columns:repeat(3,minmax(0,1fr))}}
@container cd (min-width:1000px){.cd-screens.is-5{grid-template-columns:repeat(5,minmax(0,1fr));gap:24px 16px}}
.cd-screens.is-3.is-cash{grid-template-columns:minmax(0,1fr)}
@container cd (min-width:640px){.cd-screens.is-3.is-cash{grid-template-columns:repeat(3,minmax(0,1fr))}}
.cd-screen{display:flex;flex-direction:column;gap:12px;min-width:0}
.cd-screens.is-3,.cd-screens.is-seq{max-width:860px}
.cd-frame{border-radius:16px;overflow:hidden;background:var(--soft);border:1px solid var(--line)}
.cd-frame img{width:100%}
.cd-frame.is-device{border:0;background:none;border-radius:0;padding:0 8%}
.cd-frame.is-device img{filter:drop-shadow(0 18px 22px rgba(10,60,40,.18))}
.cd-tag{align-self:flex-start;display:inline-block;margin-bottom:4px;padding:3px 9px;border-radius:999px;font-weight:700;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;line-height:1.2;background:var(--soft);color:var(--ink-2);border:1px solid var(--line)}
.cd-screen.is-chosen .cd-tag,.cd-screens.is-cash .cd-tag{background:var(--accent);border-color:var(--accent);color:#fff}
.cd-screen.is-edge .cd-tag{background:rgb(255,241,236);border-color:rgb(232,170,150);color:rgb(160,52,24)}
.cd-sum{display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-family:${HEAD};font-weight:700;font-size:22px;color:var(--muted)}
.cd-sum span{display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:44px;border-radius:12px;background:var(--tint);color:var(--accent)}
.cd-sum b{padding:8px 16px;border-radius:12px;background:var(--accent);color:#fff}
.cd-sum em{flex-basis:100%;font-family:${BODY};font-style:normal;font-weight:500;font-size:15px;color:var(--ink-2)}
.cd-cta{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;padding:13px 20px;border-radius:999px;background:var(--ink);color:#fff;font-weight:600;font-size:15px;text-decoration:none;transition:transform .2s,background .2s}
.cd-cta:hover{transform:translateY(-2px);background:var(--accent)}

/* decision card */
.cd-dc{display:flex;flex-direction:column;gap:12px;padding:20px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.cd-dc .cd-kicker{margin:0}
.cd-dc-t{font-family:${HEAD};font-weight:700;font-size:20px;line-height:1.25;color:var(--ink)}
.cd-dc-r{font-size:15px;line-height:1.5;color:var(--ink-2);padding-top:12px;border-top:1px solid var(--line)}
.cd-dc-r b{color:var(--ink)}
.cd-loop{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
@container cd (min-width:700px){.cd-loop{grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}}
.cd-loop li{position:relative;display:flex;flex-direction:column;gap:10px}
.cd-loop img{width:100%;border-radius:12px;border:1px solid var(--line)}
.cd-loop span{display:flex;gap:8px;font-size:14px;line-height:1.45;color:var(--ink-2)}
.cd-loop span b{flex:none;width:22px;height:22px;border-radius:50%;background:var(--accent);color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center}
@container cd (min-width:700px){.cd-loop li+li::before{content:"→";position:absolute;left:-19px;top:38%;font-weight:700;color:var(--accent)}
  .cd-loop li:last-child::after{content:"↺ back to 1";position:absolute;right:0;top:-22px;font-size:12px;font-weight:700;color:rgb(190,60,40)}}

/* insight */
.cd-insight{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:12px;padding:24px;border-radius:12px;background:var(--accent);color:#fff}
.cd-insight-label{font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:rgb(196,236,214)}
.cd-insight-head{font-family:${HEAD};font-weight:700;font-size:clamp(20px,3.2cqi,30px);line-height:1.25;letter-spacing:-.02em;color:#fff}
.cd-insight-body{font-size:16px;line-height:1.6;color:rgb(224,244,233)}
@container cd (min-width:700px){.cd-insight{padding:32px 36px}}
.cd-reasons{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container cd (min-width:700px){.cd-reasons{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}}
.cd-reasons li{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.cd-reasons em{font-style:normal;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.cd-reasons strong{font-family:${HEAD};font-weight:700;font-size:18px;line-height:1.25;letter-spacing:-.01em}
.cd-reasons p{font-size:15px;line-height:1.5;color:var(--ink-2)}

/* ideation */
.cd-idea{display:flex;flex-direction:column;gap:16px;padding:22px;border-radius:16px;background:var(--soft);border:1px solid var(--line)}
@container cd (min-width:700px){.cd-idea{padding:28px}}
.cd-idea-h{display:flex;align-items:center;gap:10px;font-family:${HEAD};font-weight:700;font-size:var(--type-subhead);letter-spacing:-.02em}
.cd-idea-h span{width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;font-size:15px;display:flex;align-items:center;justify-content:center}
.cd-sketches{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-items:start}
@container cd (min-width:640px){.cd-sketches.is-2{grid-template-columns:minmax(0,.75fr) minmax(0,1fr)}.cd-sketches.is-3{grid-template-columns:repeat(3,minmax(0,1fr))}}
.cd-sketches img{width:100%;max-height:420px;object-fit:contain;border-radius:10px;background:#fff;border:1px solid var(--line)}
.cd-ideas{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
@container cd (min-width:700px){.cd-ideas{grid-template-columns:repeat(2,minmax(0,1fr))}}
.cd-ideas li{display:flex;flex-direction:column;gap:4px;padding:14px 16px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.cd-ideas li.is-dropped{background:transparent;border-style:dashed}
.cd-ideas li.is-dropped strong{text-decoration:line-through;text-decoration-color:rgba(190,60,40,.55);color:var(--ink-2)}
.cd-ideas strong{font-size:15.5px;line-height:1.35}
.cd-ideas li>span:last-child{font-size:14px;line-height:1.45;color:var(--muted)}
.cd-pill{align-self:flex-start;padding:2px 8px;border-radius:999px;font-weight:700;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase}
.is-kept .cd-pill{background:var(--accent);color:#fff}
.is-refined .cd-pill{background:rgb(255,240,200);color:rgb(130,82,0)}
.is-dropped .cd-pill{background:rgb(255,236,230);color:rgb(160,52,24)}
.cd-chosen{font-size:15.5px;line-height:1.5;color:var(--ink);padding:12px 16px;border-radius:10px;background:var(--tint)}
.cd-chosen b{color:var(--accent)}

/* Section 09: preserve screen edges without an extra rounded frame. */
#cd-reach .cd-screen.is-chosen .cd-frame{border:0;border-radius:0;background:transparent;box-shadow:none}
#cd-reach .cd-screen.is-chosen .cd-frame:hover{box-shadow:none}
#cd-reach .cd-compare img{border:0;border-radius:0;box-shadow:none;object-fit:contain}

/* glare */
.cd-compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start;padding:20px;border-radius:16px;background:#fff;border:1px solid var(--line)}
.cd-compare figure{display:flex;flex-direction:column;gap:8px}
.cd-compare img{width:100%;border-radius:12px}
.cd-compare figcaption{font-weight:700;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.cd-compare .cd-notes{grid-column:1/-1}
@container cd (min-width:760px){.cd-compare{grid-template-columns:200px 200px minmax(0,1fr);gap:24px;padding:28px;align-items:center}.cd-compare .cd-notes{grid-column:auto}}

/* splits and art */
.cd-split{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:center}
@container cd (min-width:760px){.cd-split{grid-template-columns:minmax(0,1fr) 300px;gap:32px}.cd-split.is-left{grid-template-columns:300px minmax(0,1fr)}.cd-split.is-left.is-wide{grid-template-columns:280px minmax(0,1fr);align-items:start}}
.cd-art{width:100%;border-radius:16px}
.cd-check{display:flex;flex-direction:column;gap:16px}
.cd-split.is-check .cd-shot{max-width:300px;justify-self:center}

/* lessons */
.cd-lessons{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;align-items:center}
.cd-lessons ol{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.cd-lesson{display:flex;flex-direction:column;gap:8px;padding:0 0 18px;border-radius:12px;background:#fff;border:1px solid var(--line);box-shadow:0 6px 18px rgba(10,60,40,.07);overflow:hidden}
.cd-lesson-n{display:block;padding:10px 18px;background:var(--tint);font-weight:700;font-size:12px;letter-spacing:.06em;color:var(--accent);margin-bottom:6px}
.cd-lesson-t{padding:0 18px;font-family:${BODY};font-weight:700;font-size:18px;line-height:1.3}
.cd-lesson p{padding:0 18px;font-size:15px;line-height:1.6;color:var(--ink-2)}
.cd-lessons-art{width:min(200px,55%);justify-self:center;rotate:-4deg;border-radius:6px;box-shadow:0 14px 30px -12px rgba(0,0,0,.3)}
@container cd (min-width:800px){.cd-lessons{grid-template-columns:minmax(0,1fr) 200px}.cd-lessons ol{grid-template-columns:repeat(3,minmax(0,1fr))}.cd-lessons-art{width:100%}}
.cd-differently{display:flex;flex-direction:column;gap:10px;counter-reset:dd}
.cd-differently li{position:relative;padding:14px 18px 14px 52px;border-radius:12px;background:var(--tint);font-size:15.5px;line-height:1.5;color:var(--ink);counter-increment:dd}
.cd-differently li::before{content:counter(dd);position:absolute;left:16px;top:13px;width:24px;height:24px;border-radius:50%;background:var(--accent);color:#fff;font-weight:700;font-size:12px;display:flex;align-items:center;justify-content:center}

/* printed header on the mockups' paper (render 629 wide: paper 118–498, header from y 60) */
.cd-dev{position:relative;display:block;container-type:inline-size}
.cd-dev img{width:100%}
.cd-paper{position:absolute;left:18.9cqw;width:60.3cqw;top:9.4cqw;display:flex;flex-direction:column;align-items:center;font-family:'Courier New',Courier,monospace;color:#262626;line-height:1.15;text-align:center;opacity:.92;pointer-events:none}
.cd-paper b{font-weight:700;font-size:7.3cqw;letter-spacing:1.5cqw;margin-right:-1.5cqw;line-height:1;margin-bottom:1.2cqw}
.cd-paper span{font-size:2.3cqw;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.cd-paper span+span{font-weight:400}
.cd-paper u{width:86%;border-top:.3cqw dashed #6B6B6B;margin:2.2cqw 0 1.4cqw}
.cd-paper em{font-style:normal;font-size:2.3cqw;letter-spacing:.12em;text-transform:uppercase;color:#4A4A4A}

/* motion */
.cd-progress{position:fixed;left:0;right:0;top:0;height:3px;z-index:60;pointer-events:none}
.cd-progress i{display:block;height:100%;background:linear-gradient(90deg,rgb(250,204,21),var(--accent));transform-origin:0 50%;transform:scaleX(0)}
@keyframes cdRise{from{opacity:0;translate:0 28px}to{opacity:1;translate:0 0}}
.cd.is-motion .cd-hero-title{animation:cdRise .9s cubic-bezier(.2,.7,.2,1) both}
.cd.is-motion .cd-hero-sub{animation:cdRise .9s .1s cubic-bezier(.2,.7,.2,1) both}
.cd.is-motion .cd-hero-date{animation:cdRise .9s .18s cubic-bezier(.2,.7,.2,1) both}
.cd.is-motion .cd-hero-m.is-a{animation:cdRise 1.1s .2s cubic-bezier(.2,.7,.2,1) both}
.cd.is-motion .cd-hero-m.is-b{animation:cdRise 1.1s .35s cubic-bezier(.2,.7,.2,1) both}
.cd.is-motion [data-cd-rv]{transition:opacity .7s ease-out,translate .85s cubic-bezier(.2,.7,.2,1)}
.cd.is-motion [data-cd-rv]:not(.is-in){opacity:0;translate:0 26px}
.cd-insight::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.18) 50%,transparent 65%);translate:-100% 0;pointer-events:none}
.cd.is-motion .cd-insight.is-in::after{animation:cdSweep 1.8s .5s ease-in-out both}
@keyframes cdSweep{to{translate:100% 0}}
.cd.is-motion .cd-think-person img{animation:cdFloat 7s ease-in-out infinite}
@keyframes cdFloat{0%,100%{translate:0 0}50%{translate:0 -6px}}
@media (hover:hover){
  .cd-frame,.cd-reasons li,.cd-glance div,.cd-lesson,.cd-stakes div,.cd-rec li,.cd-tl li,.cd-ideas li{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s}
  .cd-frame:hover,.cd-reasons li:hover,.cd-glance div:hover,.cd-lesson:hover,.cd-stakes div:hover,.cd-rec li:hover,.cd-tl li:hover,.cd-ideas li:hover{transform:translateY(-3px);box-shadow:0 14px 30px -18px rgba(10,40,30,.3)}
}
@media (prefers-reduced-motion: reduce){.cd *,.cd *::before,.cd *::after{animation:none!important;transition:none!important}}
`
}
