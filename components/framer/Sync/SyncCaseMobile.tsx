"use client"
import { sized } from "@/lib/media"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
// @ts-ignore Framer code component module
import CaseStudyBackToTop from "@/components/framer/CaseStudyBackToTop"
// @ts-ignore Framer code component module
import CaseStudyDetails from "@/components/framer/CaseStudyDetails"

/* Request: "Make a whole mobile component for this whole case study ... if vertical is not
   fitting you can switch it to horizontal layout but make sure no content is removed and it
   is exactly as like the desktop content wise. Remove the video from the mobile version.
   Make it adaptive not responsive, without breaking mobile accessibility."

   The whole Sync case study for phones. It replaces the desktop frames on the Phone
   breakpoint with the same content, word for word, in a layout built for a phone.
   Adaptive, not fluid: the layout snaps to fixed 320 / 360 / 390 / 430 px designs based
   on the component's own width, and renders nothing at desktop widths (810 px and up).
   Rows that sit side by side on desktop become sideways rails here (labelled, keyboard
   reachable); wide boards and tables pan sideways. Sections (10)–(16) share their words
   with SyncAgentic: two chapter bands, then a different layout per section. */

const HEAD = "'Bricolage Grotesque', sans-serif"
const BODY = "'Schibsted Grotesk', sans-serif"
const UI = "Inter, 'Inter Variable', sans-serif"
const FONTS = ``

const FU = "/media/images/"
type Img = { src: string; w: number; h: number }
const im = (src: string, w: number, h: number): Img => ({ src, w, h })

const IMG: Record<string, Img> = {
    hero: im(FU + "5l9W8RTkXLpOCPNftBZKmcrs90.webp", 1174, 1410),
    overview: im(FU + "FvSJRDpDlV7oQNmT1Ix374pog.webp", 2320, 1470),
    ch1: im(FU + "38qcoQXyStyD2IojYLP83wod9KU.webp", 800, 856),
    ch2: im(FU + "SfCRcrwwsxz0WU5Nc5BRpOCRI.webp", 800, 858),
    ch3: im(FU + "USO5zHdNp0tuZPZ3Ae2wJzb3Fs.webp", 800, 854),
    approach: im(FU + "EhedjtS6fnGUH9sE4VSMlSN3Aw.webp", 2124, 1620),
    pyramid: im(FU + "W9X1GA4rKZuay6ZMPNlT7L2n3s.webp", 1480, 1480),
    neha: im(FU + "I945p3Z5zExY81qlk6s9R9aeNsM.webp", 1024, 1536),
    kabir: im(FU + "NtBSeAJ4T2WaGpmoubB1zxjPLz0.webp", 1104, 2072),
    sketch1: im(FU + "SN09p3HCovS43cwqsApCsWY8Us.webp", 2474, 1330),
    sketch2: im(FU + "pcciHn3x00hv3FKJCgsEmipvPg.webp", 2390, 1232),
    dsCover: im(FU + "seiFnNqpCJVZ9RYokHi6yPBCGWU.webp", 1960, 1236),
    dsComponents: im(FU + "ztfRSN6KBm2sNrYIaC1FWOS9B5Q.webp", 1960, 1964),
    aiAutonomy: im(FU + "gISUYhYNxF4p16fURd7JaLPBvs.webp", 434, 936),
    aiTransparent: im(FU + "WEJUIZolGqEjzHj1n8HxmXRL30.webp", 432, 936),
    aiMemory: im(FU + "AWoCDB04iVIuSm4UfQvj6DCeEA.webp", 434, 936),
    hf1: im(FU + "ItXioOwWGrw9r72VlkfoprB7aIA.webp", 1096, 2372),
    hf2: im(FU + "0R1DJ9GDmYCmmXlu96e4rrfVfk.webp", 1096, 2372),
    hf3: im(FU + "3GEL8eli0yIY9qlWJ1SPevsScw.webp", 1096, 2372),
    hf4: im(FU + "A9MstC78BAsDL8QfcXEK9BSmacc.webp", 1096, 2372),
    hf5: im(FU + "YZ83PgCZQKEfwyXyLBcXWWHNo.webp", 1096, 2372),
    hf6: im(FU + "4gl1EFF870NyuRg1dQIvlznNQ.webp", 1096, 2372),
    gh1: im(FU + "jdPQp6LFrqqaNsFhB0mC7DC2dE.webp", 864, 1872),
    gh2: im(FU + "MWNBqbwGjo5txkM68yOJPL7E.webp", 864, 1872),
    gh3: im(FU + "FLVhmQm6opeKJPo0uIQQzcgaeI.webp", 864, 1872),
    cn1: im(FU + "Z8FgjqyrAoy8zXZGfSzxBEC70.webp", 864, 1872),
    cn2: im(FU + "vzUfZLupjp68NyQziRJZYH2q2Us.webp", 864, 1872),
    cn3: im(FU + "tE3eSGbqBIfBeF0GtKaEl7xiE0.webp", 864, 1872),
    agui1: im(FU + "OJv8gxCl1uMOSTvgLu3KooiIVz0.webp", 600, 1266),
    agui2: im(FU + "gbJmgPK0tpdyvgoC1ryIqZsA.webp", 600, 1266),
    agui3: im(FU + "mcLgUI18tUIWsrjYB8bNZhafx4.webp", 600, 1266),
    trust1: im(FU + "FVAGXD04SEapZvsxMhyNrbZ5Q.webp", 600, 1266),
    trust2: im(FU + "zuR44Xv2k3dPrrW76zVzPIp43gY.webp", 600, 1266),
    trust3: im(FU + "CvDmZZg94jVg9SUxJ0sumF9zGc.webp", 600, 1266),
    auto1: im(FU + "JKIQW2LKbMrFpPtVgRVvqhUK0CU.webp", 600, 1266),
    auto2: im(FU + "Id2hMi0yNxzbSYVReGTBigx8UIk.webp", 600, 1266),
    auto3: im(FU + "mbxsZtEwkASUSBPq1wCgYB0k.webp", 600, 1266),
    auto4: im(FU + "dkCnN1yv6pKFTOdMzKOSbuY.webp", 600, 1266),
    edge1: im(FU + "s8wZir8EPFlaz6jorbgjyGj2gc.webp", 600, 1266),
    edge2: im(FU + "lWtkrCHQXUDU1qVZKBJZBqKxyng.webp", 600, 1266),
    edge3: im(FU + "qCtCqfstzzwl2wKgSecmEsAywz0.webp", 600, 1266),
    edge4: im(FU + "VcgCJsXAqJE8SQSGBEQ4uusSBE.webp", 600, 1266),
    prod1: im(FU + "br6g2Z9KeLvtDVQJJtr9jcOaQ.webp", 600, 1266),
    prod2: im(FU + "zJX4PnUrOJiCclLn5rvHewMb24w.webp", 600, 1266),
    prod3: im(FU + "BUvdcdNo7sbTb2t4SQZJLOML2Y.webp", 600, 1266),
    prod4: im(FU + "HivI4xAFybztLPannOw1XDlSOAg.webp", 600, 1266),
}

/* ---------- content: same words as the desktop frames ---------- */

const TITLES = {
    overview: "Project overview",
    context: "The context",
    challenge: "The challenge",
    approach: "My approach",
    strategy: "Design strategy",
    users: "Who is Sync for",
    journey: "User journey map",
    ideas: "Ideas before interfaces",
    meet: "Meet Sync",
}

const META = [
    { k: "Role", v: "Product Designer", s: "End-to-end" },
    { k: "Team", v: "Solo concept", s: "Self-directed" },
    { k: "Duration", v: "1-day sprint", s: "Rapid concept" },
    { k: "Year", v: "2026", s: "April" },
]

const CHALLENGES = [
    { img: "ch1", text: "Manual, repetitive booking every single morning", alt: "A tired employee juggling a calendar, a desk map and a parking list on floating screens" },
    { img: "ch2", text: "Rooms disappearing the moment a meeting shifts", alt: "A meeting slot turning red and moving on a floating schedule inside a glass meeting room" },
    { img: "ch3", text: "Ghost bookings holding space others are waiting on", alt: "An empty office desk still marked as booked, with faint outlines of people who never came" },
]

const APPROACH_ALT =
    "My approach, as a FigJam board. Understanding the Context and user: What is Hot-desking? How is it currently managed? Who are the target users? How their day looks like? " +
    "Identifying friction points: What is the friction? When does it occur? How does it affect the users? " +
    "Ideating on Agent Interaction: What actions can the agent perform? How much control will the agent have? When does the Agent Act? " +
    "These lead to Connecting the Business Needs and user goals: Efficient usage of resources = Efficient usage of time. " +
    "Which leads to Designing the Solution: Scalable Design system, Human in the loop, Context aware agent, Privacy and security control, Handy Manual override."

const CAPABILITIES = [
    { icon: "calendar_month", t: "Reads context", d: "Integrates with calendar, location & past booking preferences." },
    { icon: "sync", t: "Re-routes automatically", d: "Proposes or rebooks when plans change, within your permissions." },
    { icon: "auto_awesome", t: "Books proactively", d: "Chalks out office days and auto-books the resources you'll need." },
]
const GOALS = ["Remove repetitive manual booking effort", "Free up \"ghost-booked\" resources for others", "Maximise utilisation of shared workspace resources"]

const PERSONAS = [
    {
        img: "neha", name: "Neha", role: "Product Manager", age: "28",
        style: "Highly collaborative, constantly switching between focus work and meetings.",
        about: "Curious and adaptable product manager who enjoys solving complex problems and working closely with different teams.",
        quote: "My day changes by the hour, so my bookings should keep up without me babysitting them.",
        pains: ["Constant manual updates to existing bookings", "Manual filtering for the right room adds cognitive load", "Different resources for each meeting"],
        needs: ["Meeting rooms with video-conferencing support", "To sit near different teams depending on the day's focus", "Context-specific spaces, e.g. a room with a large whiteboard"],
    },
    {
        img: "kabir", name: "Kabir", role: "Senior Data Analyst", age: "29",
        style: "Deep-focus worker, in office only 1 to 2 days a week, prefers a quiet environment.",
        about: "A methodical senior data analyst who does his best thinking in long, uninterrupted blocks and plans his office days around the setup he needs.",
        quote: "I drive in for deep-focus days, and if my setup and parking aren't guaranteed, the trip is wasted.",
        pains: ["Struggles to find parking spots", "Misses his equipment setup because he forgot to pre-book 48 hrs in advance", "Doesn’t always get a quiet space"],
        needs: ["Specific equipment such as a dual-monitor setup.", "Prefers to sit in quiet zones for concentration.", "A guaranteed parking spot, since he commutes a long distance."],
    },
]

const STAGES = ["Plan the day", "Book workspace", "Book supporting needs", "Changes happen"]
const JOURNEY_ROWS = [
    { k: "User Actions", v: ["Checks meetings, office location and timings", "Opens booking platform and searches for a desk", "Separately books parking and meeting rooms", "Manually modifies/ cancels bookings"] },
    { k: "Emotions", v: ["Neutral", "Frustrated", "Overwhelmed", "Annoyed"], emoji: ["😐", "😓", "😩", "😤"] },
    { k: "Pain Points", v: ["Information is spread across calendar and workplace systems", "Manual search and selection", "Multiple systems and separate bookings", "Changes require repeated manual work"] },
    { k: "Opportunities", v: ["Understand the user's entire workday", "Recommend the right workspace", "Bundle desk + room + parking", "Automatically adapt bookings to changes"] },
]

const SKETCH_ALT = [
    "Ideation notes: brainstormed how agentic AI can use background data and integrate itself, fetching the calendar and past habits, to eliminate manual booking; explored how agentic AI browsers like ChatGPT Atlas and Comet work in real time to understand agentic AI capabilities. Quick concept sketching: Concept A, a summary card (“AI booked desk near design team 2:00 PM” with Change and Keep); Concept B, a calendar edit (Today, 9:00 AM, 10:00 AM Team Sync edited, as agent rerouted, 11:00 AM).",
    "Two home screen sketches: one where the meeting was delayed to 3 PM and the agent released the old room and booked Room C on the 3rd floor, with Undo and Edit, showing the AI doing the work in the background, automatically syncing and rescheduling; and one reading “Good morning Neha, your Tuesday AI setup: desk near tech team, board room C at 3 PM, edit preferences”, noted as showing transparent controls, with a + icon added to still allow manual booking in edge cases.",
]

const FEATURES = [
    { icon: "psychology", t: "Eliminates mental load", d: "When plans change, Sync proposes or handles rebooking within your chosen limits." },
    { icon: "event_available", t: "Reduces ghost bookings", d: "Forgotten bookings are flagged the moment a meeting is delayed or cancelled, and released once you agree, freeing them for everyone else." },
    { icon: "tune", t: "Keeps the human in control", d: "Actions stay visible, with controls to undo, edit or take over." },
]

const COMPONENT_NAMES = ["Button", "Resource Card", "Bottom bar", "Input Fields"]

type Step = { img: string; tag?: string; t: string; d: string; alt: string; framed?: boolean }

const INTERACTIONS: Step[] = [
    { img: "aiAutonomy", t: "User-defined autonomy", d: "Users decide how much Sync can handle on its own. From fully automatic booking to confirmation-first, autonomy can be adjusted per resource.", alt: "Autonomy level screen: How much should I decide alone? Full auto, Confirm first (selected) and Manual" },
    { img: "aiTransparent", t: "Transparent agent actions", d: "Sync shows what it is doing while it works, reading the calendar, finding desks, matching rooms, and optimizing the commute, so the agent never feels like a black box.", alt: "Agent screen: Lining up your week, reading calendar, finding available desks, matching meeting rooms, optimizing your commute" },
    { img: "aiMemory", t: "Control over Sync Memory", d: "Sync makes its data boundaries explicit. Users can see what is stored, manage learning, export their data, or erase everything at any time.", alt: "Privacy and data screen: what Sync keeps, with controls to keep learning, review, export or forget everything" },
]

const HERO_FLOW: Step[] = [
    { img: "hf1", tag: "Step 1", t: "The day, already booked", d: "By 6:31 AM the agent has held Neha's desk, parking and room straight from her calendar.", alt: "Home screen: I booked your whole day at 6:31 AM, today’s meetings and the desk, parking and room held", framed: true },
    { img: "hf2", tag: "Step 2", t: "A recommendation, not a command", d: "Sync proposes the best-fit space and always leaves the final call to Neha.", alt: "Recommendation screen suggesting desk D5-08 for the 10 AM", framed: true },
    { img: "hf3", tag: "Step 3", t: "Transparent reasoning", d: "One tap reveals exactly why a desk was chosen, with no black box.", alt: "Why this desk: 92% confidence, the factors it weighed and two alternatives", framed: true },
    { img: "hf4", tag: "Step 4", t: "The meeting moves", d: "At 1:01 PM Design Review shifts to 16:30 and the held room is about to expire.", alt: "Meeting moved: Design Review moved to 16:30, Atlas is only held until 16:00", framed: true },
    { img: "hf5", tag: "Step 5", t: "Re-routed automatically", d: "The agent releases the old room and secures a new one, with parking, on its own.", alt: "Room moved: Nimbus held for 16:30 and Atlas released, with the reasons", framed: true },
    { img: "hf6", tag: "Step 6", t: "Nothing left to do", d: "Everything is confirmed and Neha never once broke focus.", alt: "You’re all set: desk, parking and room confirmed", framed: true },
]

const GHOST: Step[] = [
    { img: "gh1", tag: "Step 1", t: "Spotted on the list", d: "\"Atlas · in 40 min\" is still held while plans have quietly changed.", alt: "My bookings list with Atlas still held in 40 minutes", framed: true },
    { img: "gh2", tag: "Step 2", t: "Flagged, not deleted", d: "\"Your 3 PM was cancelled.\" The room is still held. Sync asks before releasing.", alt: "Ghost booking screen: your 3 PM was cancelled, two people are waiting for a Floor 5 room", framed: true },
    { img: "gh3", tag: "Step 3", t: "Handed back", d: "One hour of Floor 5 returns to the pool: 2 people were waiting, 0 ghosts left.", alt: "Atlas is back in the pool: one hour freed, two people were waiting", framed: true },
]

const CANCEL: Step[] = [
    { img: "cn1", tag: "Step 1", t: "Open any booking", d: "Full detail of what's held, with plain \"Change\" and \"Cancel\" controls.", alt: "Booking detail for desk D5-08 with Change and Cancel buttons", framed: true },
    { img: "cn2", tag: "Step 2", t: "Choose the change", d: "Change the time, swap the desk, move to another day, or let the agent handle it.", alt: "Change booking: change the time, swap the desk, move to another day, or let the agent handle it", framed: true },
    { img: "cn3", tag: "Step 3", t: "Cancel cleanly", d: "Confirm the cancel and the space is freed for the pool immediately.", alt: "Cancel this desk sheet explaining what happens, with Yes, cancel it", framed: true },
]

/* Sections (10)–(16): same words as SyncAgentic on desktop. */
const PART1 = { kicker: "The hard part", title: "How much should an AI do on its own?", text: "Booking a desk is easy. Letting software book it for you is not. The next four sections are about the rules behind Sync: when it acts by itself, when it asks, and how you can review and correct what it did." }
const PART2 = { kicker: "Reality check", title: "Does it hold up when things go wrong?", text: "The concept also explores failure, recovery and an interactive prototype. These scenarios still need validation with workplace users." }

const DECIDES = {
    title: "How Sync decides",
    intro: "A changing day needs a new plan, not new permissions. This proposed loop separates the agent’s judgement from the rules that constrain its actions.",
    askTitle: "Whatever your setting, Sync always asks when",
    asks: ["It's in another building", "It costs money", "Other people are affected", "It's not one of your office days", "The context is uncertain"],
}
const WORK = {
    title: "Showing its work",
    intro: "An assistant that works silently feels like a black box. So Sync always shows three things: what it's doing, when it needs you, and what it did.",
    rows: [
        { t: "You can watch it work", d: "Live steps show progress, such as “Finding a desk near your team”. Cancel stops further work; completed actions stay in the log for review." },
        { t: "It asks before it commits", d: "When a rule says so, Sync pauses and hands you the decision before anything is booked, and tells you which rule made it ask." },
        { t: "Everything is written down", d: "The Activity log keeps each action and its reason, with recovery options you can check later." },
    ],
    note: "I used AG-UI, an open standard for how AI agents talk to apps, as a checklist. It lists everything an agent can do, so each of those moments got a clear place on screen.",
    steps: [
        { img: "agui1", tag: "While it works", t: "A task you can watch", d: "Each step appears as it happens, with Cancel always there.", alt: "Booking your Tuesday: each step checked off as Sync works, with a Cancel button" },
        { img: "agui2", tag: "When it needs you", t: "It asks before booking", d: "Nothing is held until you confirm.", alt: "Reserve these three? A sheet asking to confirm a desk, parking and room" },
        { img: "agui3", tag: "Afterwards", t: "A record you can check", d: "Why it acted, what allowed it, and an Undo.", alt: "Activity detail for Held Nook 3: why, the rule that allowed it, and Undo" },
    ] as Step[],
}
const CONTROL = {
    title: "You stay in charge",
    intro: "Trust isn't one feature. It's having a clear answer to the four questions people ask about any assistant.",
    qa: [
        { q: "Why did it pick that?", a: "Tap a booking to see the relevant preferences, availability and alternatives. The confidence scores shown in the screens are illustrative, not calibrated." },
        { q: "Can I stop it?", a: "One switch pauses Sync. It stops acting on its own, and your bookings stay as they are." },
        { q: "Can I take it back?", a: "The concept provides Undo before a booking starts. If a released space is no longer available, recovery must offer alternatives instead of promising an exact reversal." },
        { q: "Can it go beyond what I allowed?", a: "The design keeps permission changes explicit: only you can widen its limits. Feedback changes preferences, not what Sync is allowed to do." },
    ],
    steps: [
        { img: "trust1", tag: "Limits", t: "Rules it must follow", d: "Review the situations that require approval, even in Full auto.", alt: "Autonomy set to Full auto, with the list of cases where Sync will still ask first" },
        { img: "trust2", tag: "Pause", t: "One switch to stop it", d: "Sync stops acting on its own. Your bookings stay.", alt: "You tab: what Sync has learned, each removable, and the Sync is on switch" },
        { img: "trust3", tag: "Undo", t: "Review and recover", d: "What it did today, why, and a way back.", alt: "What I did: every action Sync took today, including one that was undone" },
    ] as Step[],
}
const AUTO = {
    title: "Full auto, with limits",
    intro: "Some people want to hand over completely. Full auto is for them. It still reports everything it does, and still asks on the big calls.",
    timeline: [
        { time: "6:31 AM", t: "Planned overnight", d: "A lock-screen summary lists what Sync booked while you slept." },
        { time: "1:01 PM", t: "The meeting moves, the room follows", d: "Sync books a new room, lets the old one go, then tells you what changed and why." },
        { time: "Thursday", t: "A call it won't make alone", d: "A 12-person workshop only fits in another building, so even Full auto waits for you." },
        { time: "Any time", t: "One tap back", d: "Review every action in “What I did”, with Undo where reversal is still possible." },
    ],
    steps: [
        { img: "auto1", t: "Planned overnight", d: "The day is planned before you wake.", alt: "Lock screen notification: Your Tuesday is handled" },
        { img: "auto2", t: "Room moved for you", d: "A new room, with the reasons.", alt: "I moved your room: Quarry booked, Atlas released, and why" },
        { img: "auto3", t: "Still asks", d: "Another building, so it waits for you.", alt: "Thursday needs a bigger room: the only fit is in another building, so Sync is asking" },
        { img: "auto4", t: "Undone", d: "The previous space is restored in this example.", alt: "Undone: Nook 3 is held for you again" },
    ] as Step[],
}
const EDGES = {
    title: "When things go wrong",
    intro: "The moments that break trust are the ones where something fails. Each one got a clear, helpful screen instead of an error message.",
    rows: [
        { icon: "search_off", p: "No desks are free", a: "Sync suggests another day or floor. If you delegate the search, it can watch for a match within your limits and ask before making a wider change." },
        { icon: "build", p: "A room breaks", a: "A notification explains the problem, with a replacement already held. Six people are affected, so it waits for your OK." },
        { icon: "timer", p: "You don't show up", a: "The hold counts down, then the desk goes back to people who need it." },
        { icon: "cloud_off", p: "The connection drops", a: "Home shows your saved plan and what still works. Pending changes need a fresh availability and permission check when the connection returns." },
    ],
    steps: [
        { img: "edge1", t: "Nothing free", d: "Three ways round it, or let Sync handle it.", alt: "Nothing free on Floor 5 that day, with three alternatives and Let me handle it" },
        { img: "edge2", t: "A room breaks", d: "A notification with the fix already held.", alt: "Notification: Your 4 PM lost its room, Sync is holding Atlas" },
        { img: "edge3", t: "No-show", d: "The hold counts down, then the desk goes back.", alt: "Check in screen with a hold that expires in 102 minutes" },
        { img: "edge4", t: "Offline", d: "The saved plan, what still works, what is waiting.", alt: "Offline home: the saved plan, what still works and what is waiting to sync" },
    ] as Step[],
}
const PRODUCT = {
    title: "From Figma to an interactive prototype",
    intro: "I used Claude Code with the Figma MCP to take Sync from screens to an interactive web prototype. Agent behavior and booking data are simulated throughout. It demonstrates the proposed interaction, with no live AI model or booking integrations.",
    stats: [
        { k: "Interactive flows", v: "explore sign-up, booking and autonomy settings" },
        { k: "Light + dark", v: "themes, checked for readable contrast" },
        { k: "Simulated data", v: "demonstrates proposed behavior; no live integrations" },
    ],
    cta: "Try the live prototype",
    steps: [
        { img: "prod1", tag: "Light", t: "Browse", d: "Every free desk, best for you first.", alt: "Book a space in the light theme: free desks ranked best for you first" },
        { img: "prod2", tag: "Dark", t: "Live map", d: "Who sits where, and your desk on the floor.", alt: "Floor 5 map in the dark theme with your desk and your team highlighted" },
        { img: "prod3", tag: "Light", t: "Notifications", d: "Each one opens the flow it is about.", alt: "Notifications in the light theme: booked, moving, an AV fault and an approved change" },
        { img: "prod4", tag: "Dark", t: "Book anything", d: "Desk, room or parking, from any screen.", alt: "What do you need? sheet in the dark theme: a desk, a meeting room, a parking bay, or just tell me" },
    ] as Step[],
}
const LEARN = {
    title: "What I learned",
    intro: "This sprint produced a design concept and a simulated prototype. Desk research shaped the scenarios; real-world reliability and usability remain to be validated.",
    items: [
        { t: "Design the permission, then the screen.", d: "Designing an agent shifted my focus from the steps a person takes to the actions software may take for them. I made autonomy explicit for desks, rooms and parking, with exceptions that still ask." },
        { t: "Background work needs a visible record.", d: "Microsoft’s Agent UX principles helped me treat status, reasons and history as part of the main flow. “Why this desk” sits beside the recommendation; Activity keeps decisions available for review." },
        { t: "Recovery is more than an Undo button.", d: "HAX’s correction guidance pushed me to design edit, pause and manual takeover. A released room can be taken by someone else, so recovery must offer another option when exact reversal is impossible." },
        { t: "A prototype makes the next questions clearer.", d: "Anthropic’s distinction between workflows and agents helped separate flexible planning from fixed booking checks. The simulated prototype explores that interaction; the next step is testing comprehension, recovery and permission boundaries with workplace users." },
    ],
}

const READS = [
    { t: "Your calendar", d: "Times, titles and sizes only. Never attendees or notes." },
    { t: "Your preferences", d: "Desk type, floor, team, quiet zones, office and drive days." },
    { t: "Live occupancy", d: "What is free now, what frees up later, what just broke." },
    { t: "Your rules", d: "Autonomy per desk, room and parking, plus guardrails." },
]
const ENGINE = [
    { t: "Score every option", d: "Walk to your next meeting, team, desk type, floor, quiet" },
    { t: "Check your autonomy", d: "Full auto, Confirm first or Manual, per resource" },
    { t: "Check guardrails", d: "Building, money, other people, your days, confidence" },
    { t: "Choose a mode", d: "Act, ask or suggest, and say which rule decided it" },
]
const OUTCOMES = [
    { k: "act", t: "Acts, then tells you", d: "Full auto and no guardrail tripped. Logged with its reasons." },
    { k: "ask", t: "Asks first", d: "Confirm first, or any guardrail. Says exactly why it is asking." },
    { k: "suggest", t: "Suggests only", d: "Manual, or paused. You book everything yourself." },
]
const MODE_SUB: Record<string, string> = { Act: "Acts, then tells you", Ask: "Waits for your tap", Suggest: "You book it yourself" }
const MATRIX = [
    { t: "A routine change", d: "Desk freed up, meeting moved, room cancelled", m: ["Suggest", "Ask", "Act"] },
    { t: "A guardrail trips", d: "Another building, money, other people, outside your days, under 70% sure", m: ["Suggest", "Ask", "Ask"] },
    { t: "Sync is paused", d: "You switched it off for today", m: ["Suggest", "Ask", "Ask"] },
]

/* ---------- building blocks ---------- */

/* scale-down-to limits the longest side, so each candidate is described by its real width.
   Without this, tall phone screenshots were served at a quarter of the width they need. */
/* Compact, shared evidence blocks. All copy remains selectable and responsive. */
function SyncEvidence({ kind, mobile = false }: { kind: "glance" | "decision" | "references" | "validation"; mobile?: boolean }) {
    const target = (name: string) => "#" + (mobile ? "scm-" : name === "meet" ? "sc-" : "sa-") + name
    return <div className="sx"><style dangerouslySetInnerHTML={{ __html: EVIDENCE_CSS }} />
        {kind === "glance" && <div className="sx-glance">
            <p className="sx-label">The agent design, at a glance</p>
            <div className="sx-summary">
                {[
                    ["01", "Delegation", "Plans desk, room + parking around a changing day.", "meet"],
                    ["02", "Boundaries", "Manual, confirm-first or auto. Risk still triggers a check.", "decides"],
                    ["03", "Trust", "Reasons, activity history, pause and recovery stay visible.", "control"],
                ].map(([n,t,d,link]) => <a className="sx-summary-item" href={target(link)} key={n}><span className="sx-count">{n}</span><strong>{t} <span aria-hidden="true">↗</span></strong><span>{d}</span></a>)}
            </div>
            <p className="sx-note"><strong>The design shift:</strong> from filling out bookings to delegating a goal, reviewing exceptions and correcting actions.</p>
        </div>}
        {kind === "decision" && <div className="sx-decision">
            <p className="sx-label">Proposed agent loop · one meeting moves</p>
            <ol className="sx-loop">
                {[
                    ["01", "Observe", "Calendar change", "Review moves to 16:30. Atlas is unavailable."],
                    ["02", "Plan", "Agent proposes", "Find a room that fits the time, team and equipment."],
                    ["03", "Check", "Rules constrain", "Check availability, permissions and the user’s autonomy setting."],
                    ["04", "Act + verify", "Tool result confirms", "Book only within permission. Report success or ask for help."],
                ].map(([n,t,k,d]) => <li key={n}><span className="sx-count">{n}</span><h3>{t}</h3><p className="sx-label">{k}</p><p>{d}</p></li>)}
            </ol>
            <div className="sx-checkpoint"><span aria-hidden="true">↳</span><div><strong>Human checkpoint</strong><p>A fee, another building, an affected colleague or unclear context? Show the change and wait for approval.</p></div></div>
            <p className="sx-return"><span aria-hidden="true">↺</span> Outcome + user correction feed the next plan. Feedback never grants wider permission.</p>
            <div className="sx-modes" aria-label="Autonomy modes">
                <div><span className="sx-label">Manual</span><strong>Suggest</strong><p>You make the booking.</p></div>
                <div><span className="sx-label">Confirm first</span><strong>Ask → act</strong><p>You approve each proposal.</p></div>
                <div><span className="sx-label">Full auto</span><strong>Act → report</strong><p>Only inside agreed limits.</p></div>
            </div>
            <p className="sx-note"><strong>Paused means no new actions.</strong> The existing plan stays visible; the user can book manually.</p>
            <details className="sx-details"><summary>Why an agent, and where fixed rules belong</summary><p>The proposed agent chooses a new plan as the workday changes. Availability checks, permissions and booking confirmation stay deterministic. A fixed “if meeting moves, move room” workflow is enough when the options and steps are predictable.</p><p>Calendar content is context, not permission. A production system must restrict connected tools, verify their results and stop for help when it cannot recover.</p><a href="https://www.anthropic.com/engineering/building-effective-agents" target="_blank" rel="noopener noreferrer">Reference: Anthropic · workflows and agents ↗</a></details>
        </div>}
        {kind === "references" && <div className="sx-references">
            <p className="sx-label">The guidance behind the design decisions</p>
            <div className="sx-ref-row"><span className="sx-ref-n">01</span><div><h3>Make background work visible</h3><p>Microsoft connects trust with transparency and control. I translated that into live task steps, “Why this desk” and an Activity record.</p></div><a href="https://microsoft.design/articles/ux-design-for-agents/" target="_blank" rel="noopener noreferrer" className="sx-source"><img loading="lazy" decoding="async" className="sx-ms-logo" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANgAAAAuCAYAAABK69fpAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyhpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTMyIDc5LjE1OTI4NCwgMjAxNi8wNC8xOS0xMzoxMzo0MCAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QTAwQkM2Mzk4NDBBMTFFNjhDQkVCOTdDMjE1NkM3RkQiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QTAwQkM2Mzg4NDBBMTFFNjhDQkVCOTdDMjE1NkM3RkQiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTUuNSAoV2luZG93cykiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpBMkM5MzFBNDcwQTExMUU2QUVERkExNDU3ODU1M0I3QiIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpBMkM5MzFBNTcwQTExMUU2QUVERkExNDU3ODU1M0I3QiIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PgQJy/MAAAxESURBVHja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" alt="Microsoft" width="108" height="23" /><span className="sx-source-title">UX design for agents ↗</span></a></div>
            <div className="sx-ref-row"><span className="sx-ref-n">02</span><div><h3>Make correction part of the flow</h3><p>HAX recommends making AI mistakes easy to correct. I kept edit, pause and manual takeover close to each action, with alternatives when Undo cannot restore a space.</p></div><a href="https://www.microsoft.com/en-us/haxtoolkit/guideline/support-efficient-correction/" target="_blank" rel="noopener noreferrer" className="sx-source"><img loading="lazy" decoding="async" className="sx-ms-logo" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANgAAAAuCAYAAABK69fpAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyhpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTMyIDc5LjE1OTI4NCwgMjAxNi8wNC8xOS0xMzoxMzo0MCAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QTAwQkM2Mzk4NDBBMTFFNjhDQkVCOTdDMjE1NkM3RkQiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QTAwQkM2Mzg4NDBBMTFFNjhDQkVCOTdDMjE1NkM3RkQiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTUuNSAoV2luZG93cykiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpBMkM5MzFBNDcwQTExMUU2QUVERkExNDU3ODU1M0I3QiIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpBMkM5MzFBNTcwQTExMUU2QUVERkExNDU3ODU1M0I3QiIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PgQJy/MAAAxESURBVHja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" alt="Microsoft" width="108" height="23" /><span className="sx-source-title">HAX · Support efficient correction ↗</span></a></div>
            <div className="sx-ref-row"><span className="sx-ref-n">03</span><div><h3>Separate planning from permission</h3><p>Anthropic describes agents checking tool results and returning to people at checkpoints. I applied that to a plan → check → act loop, with confirm-first and exceptions in Full auto.</p></div><a href="https://www.anthropic.com/engineering/building-effective-agents" target="_blank" rel="noopener noreferrer" className="sx-source"><span className="sx-brand"><img loading="lazy" decoding="async" className="sx-ai-logo" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NS40IiB2aWV3Qm94PSIwIDAgNDYgMzIiIGZpbGw9Im5vbmUiPjxwYXRoIGQ9Ik0zMi43MyAwSDI1Ljc4NDZMMzguNDQ5OSAzMkg0NS4zOTUzTDMyLjczIDBaIiBmaWxsPSIjMTgxODE4Ij48L3BhdGg+PHBhdGggZD0iTTEyLjY2NTMgMEwwIDMySDcuMDgxNjdMOS42NzE5MyAyNS4yOEgyMi45MjE5TDI1LjUxMjIgMzJIMzIuNTkzOUwxOS45Mjg2IDBIMTIuNjY1M1pNMTEuOTYyNiAxOS4zMzcxTDE2LjI5NjkgOC4wOTE0M0wyMC42MzEzIDE5LjMzNzFIMTEuOTYyNloiIGZpbGw9IiMxODE4MTgiPjwvcGF0aD48L3N2Zz4=" alt="" width="34" height="24" /><span>Anthropic</span></span><span className="sx-source-title">Building effective agents ↗</span></a></div>
            <p className="sx-note">These are my applications of the guidance to Sync. The sources informed the concept; they do not validate its usability or reliability.</p>
        </div>}
        {kind === "validation" && <div className="sx-validation">
            <p className="sx-label">Next validation · questions to test</p>
            <div className="sx-modes">
                <div><strong>Understand</strong><p>Can someone predict when Sync will ask? Measure correct predictions.</p></div>
                <div><strong>Recover</strong><p>Can they fix a wrong booking? Measure completion, time and failed recovery.</p></div>
                <div><strong>Respect limits</strong><p>Test stale data, lost access and partial booking failures. Count unauthorized actions.</p></div>
            </div>
        </div>}
    </div>
}
const EVIDENCE_CSS = `
.sx{font-family:'Schibsted Grotesk',sans-serif;--sx-blue:#0a5ce0;--sx-line:#d6e2f5;--sx-tint:#eef4ff;--sx-copy:15px;width:100%;min-width:0;container-type:inline-size;color:#17202f}
.sx,.sx *,.sx *::before,.sx *::after{box-sizing:border-box}.sx :where(div,li,a){min-width:0}.sx :where(p,h3,a){overflow-wrap:break-word}.sx :where(p,h3,ol){margin:0;padding:0}.sx p{font-size:var(--sx-copy);line-height:1.55}.sx strong,.sx h3{font-size:16px;font-weight:600;line-height:1.35}.sx .sx-label{font:700 12px/1.4 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#245391}
.sx-glance{border-block:1px solid var(--sx-line);padding:24px 0;display:grid;gap:20px}.sx-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.sx-summary-item{display:grid;gap:8px;color:inherit!important;text-decoration:none}.sx-summary-item>strong>span{color:var(--sx-blue)}.sx-summary-item>span:last-child{font-size:var(--sx-copy);line-height:1.55;color:#3b4148}.sx-count{width:30px;height:30px;display:grid;place-items:center;border-radius:50%;background:#dce9ff;color:#124fba;font:700 12px/1 'Schibsted Grotesk',sans-serif}.sx .sx-note{font-size:14px;line-height:1.5;color:#536174}.sx-note strong{font-size:inherit}.sx a:focus-visible,.sx summary:focus-visible{outline:3px solid var(--sx-blue);outline-offset:4px}.sx a:hover{text-decoration:underline;text-underline-offset:3px}
.sx-decision{display:grid;gap:24px;background:#f3f7fe;border:1px solid var(--sx-line);border-radius:20px;padding:28px}.sx-loop{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.sx-loop li{position:relative;display:flex;flex-direction:column;gap:10px;background:white;border:1px solid var(--sx-line);border-radius:12px;padding:18px 14px}.sx-loop li::after{content:none;}/* explicit numbered sequence */.sx-loop li:not(:last-child)::after{content:none;position:absolute;right:-15px;top:24px;color:var(--sx-blue);font-size:18px;z-index:1}.sx-loop .sx-label{font-size:11px}.sx-checkpoint{display:flex;align-items:flex-start;gap:16px;padding:18px 20px;border-left:3px solid var(--sx-blue);background:#e2edff;border-radius:0 12px 12px 0}.sx-checkpoint>span{color:var(--sx-blue);font-size:28px}.sx-checkpoint p{margin-top:6px}.sx-return{color:#245391;border-bottom:1px solid var(--sx-line);padding-bottom:24px}.sx-return>span{font-size:22px;margin-right:8px}.sx-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.sx-modes>div{display:flex;flex-direction:column;gap:8px}.sx-modes>div+div{border-left:1px solid var(--sx-line);padding-left:20px}.sx-details{border-top:1px solid var(--sx-line);padding-top:18px}.sx-details summary{cursor:pointer;color:#174d99;font-size:15px;font-weight:600;line-height:1.5}.sx-details p{margin-top:14px}.sx-details a{display:inline-block;margin-top:14px}.sx a:not(.sx-summary-item){font-size:14px;font-weight:600;color:#0a53c6;text-underline-offset:3px}
.sx-references{display:flex;flex-direction:column;gap:20px}.sx-ref-row{display:grid;grid-template-columns:28px minmax(0,1fr) 190px;gap:16px;align-items:start;border-top:1px solid var(--sx-line);padding-top:20px}.sx-ref-n{font-size:13px;font-weight:700;color:var(--sx-blue)}.sx-ref-row p{margin-top:6px}.sx-ref-row a{line-height:1.5}.sx-validation{display:grid;gap:20px;border:1px solid var(--sx-line);border-radius:16px;padding:24px}

/* Official source logos: retain the reference column and link destinations. */
.sx-ref-row .sx-source{display:flex;flex-direction:column;align-items:flex-start;gap:10px;text-decoration:none}.sx-source .sx-brand{display:flex;align-items:center;gap:8px;color:#181818;font-size:16px;font-weight:600;line-height:24px}.sx .sx-ms-logo{display:block;width:108px;height:23px;max-width:100%;object-fit:contain}.sx .sx-ai-logo{display:block;width:34px;height:24px;max-width:none;object-fit:contain}.sx-source .sx-source-title{font-size:14px;line-height:1.5;color:#0a53c6}.sx-source:hover .sx-source-title{text-decoration:underline;text-underline-offset:3px}

@container (max-width:700px){.sx-summary{grid-template-columns:1fr;gap:18px}.sx-summary-item{grid-template-columns:30px 1fr;column-gap:12px}.sx-summary-item>span:last-child{grid-column:2}.sx-summary-item .sx-count{grid-row:1/3}.sx-decision{padding:20px}.sx-loop{grid-template-columns:1fr;gap:18px}.sx-loop li{display:grid;grid-template-columns:30px 1fr}.sx-loop li .sx-count{grid-row:1/4}.sx-loop li p{grid-column:2}.sx-loop li:not(:last-child)::after{content:'↓';right:auto;left:26px;top:auto;bottom:-20px}.sx-modes{grid-template-columns:1fr;gap:16px}.sx-modes>div+div{border-left:0;padding-left:0;border-top:1px solid var(--sx-line);padding-top:16px}.sx-ref-row{grid-template-columns:24px 1fr;gap:10px}.sx-ref-row a{grid-column:2}.sx-validation{padding:20px}.sx-checkpoint{padding:16px}}
@container (min-width:700px){.sx{--sx-copy:16px}.sx strong,.sx h3{font-size:18px}}
`

function srcSet(i: Img) {
    if (!i.src.startsWith(FU)) return undefined
    const long = Math.max(i.w, i.h)
    return [1024, 2048]
        .filter((s) => s < long)
        .map((s) => `${sized(i.src, Math.round((i.w * s) / long))} ${Math.round((i.w * s) / long)}w`)
        .concat(`${i.src} ${i.w}w`)
        .join(", ")
}

function Picture(p: { k: string; alt: string; className?: string; sizes?: string; eager?: boolean }) {
    const i = IMG[p.k]
    return (
        <img
            className={p.className}
            src={i.src}
            srcSet={srcSet(i)}
            sizes={p.sizes || "430px"}
            width={i.w}
            height={i.h}
            alt={p.alt}
            loading={p.eager ? "eager" : "lazy"}
            decoding="async"
        />
    )
}

function Icon(p: { name: string }) {
    return <span className="scm-ms" aria-hidden="true">{p.name}</span>
}

function Section(p: { n: number; id: string; title: string; end?: string; children: React.ReactNode }) {
    return (
        <section className="scm-sec" aria-labelledby={p.id}>
            <p className="scm-num" aria-hidden="true">({String(p.n).padStart(2, "0")})</p>
            <h2 id={p.id} className="scm-h2">
                {p.title}
                {p.end && <span className="scm-dot">{p.end}</span>}
            </h2>
            {p.children}
        </section>
    )
}

/* A sideways rail: a labelled, focusable region holding an ordered list. */
function Rail(p: { label: string; count: number; className?: string; children: React.ReactNode }) {
    return (
        <div className="scm-railwrap">
            <p className="scm-hint" aria-hidden="true">
                Swipe to see all {p.count} <span className="scm-ms">arrow_forward</span>
            </p>
            <div className="scm-rail" role="region" aria-label={p.label} tabIndex={0}>
                <ol className={"scm-rail-list " + (p.className || "")}>{p.children}</ol>
            </div>
        </div>
    )
}

function Steps(p: { label: string; steps: Step[]; level?: 3 | 4 }) {
    const H = (p.level === 4 ? "h4" : "h3") as any
    return (
        <Rail label={p.label} count={p.steps.length}>
            {p.steps.map((s, i) => (
                <li key={s.t} className="scm-rail-item">
                    <div className={s.framed ? "scm-phone" : "scm-phone scm-phone-baked"}>
                        <Picture k={s.img} alt={s.alt} sizes="240px" />
                    </div>
                    {s.tag && <p className="scm-tag">{s.tag}</p>}
                    <H className="scm-rail-t">
                        <span className="scm-sr">{`${i + 1} of ${p.steps.length}: `}</span>
                        {s.t}
                    </H>
                    <p className="scm-rail-d">{s.d}</p>
                </li>
            ))}
        </Rail>
    )
}

/* A wide board or table at a readable size, panned sideways. */
function Pan(p: { label: string; children: React.ReactNode }) {
    return (
        <div className="scm-railwrap">
            <p className="scm-hint" aria-hidden="true">
                Scroll sideways <span className="scm-ms">swipe</span>
            </p>
            <div className="scm-pan" role="region" aria-label={p.label} tabIndex={0}>
                {p.children}
            </div>
        </div>
    )
}

function Quote(p: { icon: string; children: React.ReactNode }) {
    return (
        <blockquote className="scm-quote">
            <Icon name={p.icon} />
            <p>{p.children}</p>
        </blockquote>
    )
}

function Part(p: { kicker: string; title: string; text: string }) {
    return (
        <div className="scm-part" role="note">
            <p className="scm-part-k">{p.kicker}</p>
            <p className="scm-part-t">{p.title}</p>
            <p className="scm-part-d">{p.text}</p>
        </div>
    )
}

function Decides() {
    return (
        <div className="scm-decides">
            <div className="scm-map">
                <p className="scm-map-h">What Sync reads</p>
                <ul className="scm-map-list">
                    {READS.map((r) => (
                        <li key={r.t} className="scm-map-in">
                            <strong>{r.t}</strong>
                            <span>{r.d}</span>
                        </li>
                    ))}
                </ul>
                <span className="scm-map-arrow scm-ms" aria-hidden="true">south</span>
                <p className="scm-map-h">How it decides</p>
                <div className="scm-engine">
                    <p className="scm-engine-h">Decision engine</p>
                    <ol>
                        {ENGINE.map((e, i) => (
                            <li key={e.t}>
                                <span className="scm-engine-n" aria-hidden="true">{i + 1}</span>
                                <div>
                                    <strong>{e.t}</strong>
                                    <span>{e.d}</span>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
                <span className="scm-map-arrow scm-ms" aria-hidden="true">south</span>
                <p className="scm-map-h">What you see</p>
                <ul className="scm-map-list">
                    {OUTCOMES.map((o) => (
                        <li key={o.t} className={`scm-map-out scm-${o.k}`}>
                            <strong>{o.t}</strong>
                            <span>{o.d}</span>
                        </li>
                    ))}
                </ul>
                <div className="scm-loop">
                    <p className="scm-map-h">The loop back</p>
                    <p>Undo anything until it starts · “Was this right?” on every action · Forget a pattern · Pause Sync</p>
                    <p className="scm-loop-sub">→ what Sync learns, and how far it may go, updates on the spot</p>
                </div>
            </div>
            <Pan label="Autonomy × guardrails table">
                <table className="scm-matrix">
                    <caption>Autonomy × guardrails</caption>
                    <thead>
                        <tr>
                            <th scope="col"><span className="scm-sr">Situation</span></th>
                            <th scope="col">Manual</th>
                            <th scope="col">Confirm first</th>
                            <th scope="col">Full auto</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MATRIX.map((r) => (
                            <tr key={r.t}>
                                <th scope="row">
                                    <strong>{r.t}</strong>
                                    <span>{r.d}</span>
                                </th>
                                {r.m.map((m, j) => (
                                    <td key={j}>
                                        <span className={`scm-mode scm-${m.toLowerCase()}`}>
                                            <strong>{m}</strong>
                                            <span>{MODE_SUB[m]}</span>
                                        </span>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Pan>
        </div>
    )
}

interface SyncCaseMobileProps {
    accent?: string
    liveUrl?: string
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function SyncCaseMobile(props: SyncCaseMobileProps) {
    const topRootRef = React.useRef<HTMLElement>(null)
    const { accent = "rgb(10, 92, 224)", liveUrl = "https://sync-web-phi.vercel.app" } = props
    const liveLabel = liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    let n = 0
    const next = () => ++n

    return (
        <div className="scm-shell">
            <style dangerouslySetInnerHTML={{ __html: FONTS }} />
            <style dangerouslySetInnerHTML={{ __html: css(accent) }} />
            <CaseStudyBackToTop rootRef={topRootRef} accent={accent} breakpoint="phone" />
            <article ref={topRootRef} className="scm" aria-label="Sync case study">
                <header className="scm-hero">
                    <div className="scm-hero-card">
                        <h1 className="scm-h1">Sync</h1>
                        <p className="scm-tagline">Aims to ease the daily booking ritual, and return the space nobody is using.</p>
                        <Picture k="hero" className="scm-hero-img" eager alt="Sync Agent: two Sync screens, the welcome screen and the Home dashboard with the day booked. Callouts: Desk H2-12 near Design, booked 3:30 PM, before you asked; Parking P12, Level B1, you drive on Tuesdays." />
                    </div>
                    <CaseStudyDetails
                        responsibilities="Desk research · UX/UI design · Prototyping"
                        timeline="1-day sprint"
                        course=""
                        industry="Workplace technology"
                        teammates=""
                        accent={accent}
                        background="transparent"
                    />
                </header>

                <Section n={next()} id="scm-overview" title={TITLES.overview}>
                    <p className="scm-intro">A booking assistant for hybrid offices: plan the desk, room and parking around a changing workday. I designed when it acts, when it asks, and how people stay in control. Agent behavior and booking data are simulated in the prototype.</p>
                    <SyncEvidence kind="glance" mobile />
                    <Picture k="overview" className="scm-wide" alt="Three Sync screens: Atlas is back in the pool, the Home dashboard with the day booked, and Booking your Tuesday" />
                </Section>

                <Section n={next()} id="scm-context" title={TITLES.context}>
                    <p className="scm-intro">Modern corporate offices increasingly run on a hot-desking model, where employees no longer own a fixed seat. Hybrid workers come in only on selected days, mainly for meetings and collaboration, and must book whatever resources they need each time.</p>
                </Section>

                <Section n={next()} id="scm-challenge" title={TITLES.challenge}>
                    <p className="scm-intro">Hot-desking freed the floor plan but pushed the work onto people. Every day meant re-booking a desk, chasing rooms that vanished when a meeting moved, and living with ghost bookings that hoarded space nobody used.</p>
                    <Rail label="Three frictions, 3 cards" count={3} className="scm-challenges">
                        {CHALLENGES.map((c, i) => (
                            <li key={c.img} className="scm-challenge">
                                <Picture k={c.img} alt={c.alt} sizes="280px" />
                                <div className="scm-challenge-cap">
                                    <span className="scm-challenge-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                                    <p>{c.text}</p>
                                </div>
                            </li>
                        ))}
                    </Rail>
                    <div className="scm-brief">
                        <p className="scm-label">Brief</p>
                        <p className="scm-brief-t">Design an agentic AI that handles all of this proactively, while keeping the user firmly in control: actions explained, correction available, and autonomy bounded by the limits the user sets.</p>
                    </div>
                </Section>

                <Section n={next()} id="scm-approach" title={TITLES.approach}>
                    <p className="scm-intro">Before shaping the interactions, I reviewed Microsoft’s Agent UX principles, its HAX guidance on correction, and Anthropic’s Building effective agents. I used them to define three decisions: make background work visible, keep correction close to the action, and put explicit checkpoints around autonomy.</p>
                    <p className="scm-body">A booking form asks people to choose every resource. An agent asks them to delegate a goal, then needs to show what it may do, what changed, and when it needs help. I designed those boundaries before polishing the screens.</p>
                    <SyncEvidence kind="references" mobile />
                    <Pan label="My approach, FigJam board">
                        <Picture k="approach" className="scm-board" alt={APPROACH_ALT} sizes="760px" />
                    </Pan>
                </Section>

                <Section n={next()} id="scm-strategy" title={TITLES.strategy}>
                    <div className="scm-strat">
                        <div className="scm-strat-card">
                            <span className="scm-tile scm-tile-lg" aria-hidden="true"><Icon name="track_changes" /></span>
                            <h3 className="scm-strat-t">Business Objective</h3>
                            <p>Manage and utilise meeting rooms, desks and parking efficiently, reducing the friction of booking and ensuring a seamless hybrid work culture.</p>
                        </div>
                        <div className="scm-strat-card scm-strat-blue">
                            <span className="scm-tile scm-tile-lg scm-tile-inv" aria-hidden="true"><Icon name="bolt" /></span>
                            <h3 className="scm-strat-t">Solution Overview</h3>
                            <p>An agentic AI-powered app that works quietly in the background, reducing the load on employees.</p>
                        </div>
                    </div>
                    <div className="scm-goals">
                        <Picture k="pyramid" className="scm-pyramid" alt="" sizes="120px" />
                        <ol className="scm-goal-list" aria-label="Goals, from the top of the pyramid">
                            {GOALS.map((g) => <li key={g}>{g}</li>)}
                        </ol>
                    </div>
                    <ul className="scm-caps" aria-label="What the agent does">
                        {CAPABILITIES.map((c) => (
                            <li key={c.t}>
                                <span className="scm-tile" aria-hidden="true"><Icon name={c.icon} /></span>
                                <div>
                                    <strong>{c.t}</strong>
                                    <span>{c.d}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Section>

                <Section n={next()} id="scm-users" title={TITLES.users} end="?">
                    <p className="scm-body">Concept personas based on desk research, not interview participants. Their quotes express the needs explored in this concept.</p>
                    {PERSONAS.map((p) => (
                        <div key={p.name} className="scm-persona">
                            <div className="scm-persona-head">
                                <Picture k={p.img} className="scm-persona-img" alt={`Portrait of ${p.name}`} sizes="120px" />
                                <div className="scm-persona-id">
                                    <h3>{p.name}</h3>
                                    <p>{p.role}</p>
                                </div>
                            </div>
                            <h4 className="scm-label">Demographics</h4>
                            <dl className="scm-dl">
                                <div><dt>Age:</dt><dd>{p.age}</dd></div>
                                <div><dt>Work Style:</dt><dd>{p.style}</dd></div>
                                <div><dt>About:</dt><dd>{p.about}</dd></div>
                            </dl>
                            <blockquote className="scm-persona-q"><p>"{p.quote}"</p></blockquote>
                            <h4 className="scm-label">Pain Points</h4>
                            <ul className="scm-bullets">{p.pains.map((x) => <li key={x}>{x}</li>)}</ul>
                            <h4 className="scm-label">Needs and Goals</h4>
                            <ul className="scm-bullets">{p.needs.map((x) => <li key={x}>{x}</li>)}</ul>
                        </div>
                    ))}
                </Section>

                <Section n={next()} id="scm-journey" title={TITLES.journey}>
                    <p className="scm-body">A desk-research journey hypothesis, ready to test with workplace users.</p>
                    <Pan label="User journey map table">
                        <table className="scm-journey">
                            <caption className="scm-sr">User journey map: four stages of a booking day</caption>
                            <thead>
                                <tr>
                                    <td />
                                    {STAGES.map((s) => <th key={s} scope="col">{s}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {JOURNEY_ROWS.map((r) => (
                                    <tr key={r.k}>
                                        <th scope="row">{r.k}</th>
                                        {r.v.map((v, i) => (
                                            <td key={i}>
                                                {r.emoji && <span aria-hidden="true">{r.emoji[i]} </span>}
                                                {v}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Pan>
                </Section>

                <Section n={next()} id="scm-ideas" title={TITLES.ideas}>
                    <Pan label="Ideation sketches">
                        <div className="scm-sketches">
                            <Picture k="sketch1" className="scm-board scm-paper" alt={SKETCH_ALT[0]} sizes="720px" />
                            <Picture k="sketch2" className="scm-board scm-paper" alt={SKETCH_ALT[1]} sizes="720px" />
                        </div>
                    </Pan>
                </Section>

                <Section n={next()} id="scm-meet" title={TITLES.meet}>
                    <p className="scm-lede">A concept for an assistant that plans your spaces, explains its choices, and acts within the permissions you set.</p>
                    <Rail label="What Sync does, 3 cards" count={3} className="scm-features">
                        {FEATURES.map((f) => (
                            <li key={f.t}>
                                <span className="scm-tile scm-tile-lg scm-tile-inv" aria-hidden="true"><Icon name={f.icon} /></span>
                                <h3 className="scm-feature-t">{f.t}</h3>
                                <p>{f.d}</p>
                            </li>
                        ))}
                    </Rail>

                    <h3 className="scm-h3 scm-sub">Agent interactions</h3>
                    <p className="sync-source-note">Design decision · Following <a href="https://microsoft.design/articles/ux-design-for-agents/" target="_blank" rel="noopener noreferrer">Microsoft’s transparency and control principles ↗</a>, I gave autonomy, status and memory their own visible controls.</p>
                    <p className="scm-body">Three screens set up the relationship with the assistant: how much it may do on its own, what it&apos;s doing right now, and what it remembers about you.</p>
                    <Steps label="Agent interactions, 3 screens" steps={INTERACTIONS} level={4} />

                    <h3 className="scm-h3 scm-sub">The hero flow</h3>
                    <p className="scm-body">The final high-fidelity screens, following Neha through a single office day, from an auto-booked morning to a mid-day reroute she never had to touch.</p>
                    <Steps label="The hero flow, 6 steps" steps={HERO_FLOW} level={4} />
                    <p className="scm-aside">The screens explore auto and confirm-first modes. Their confidence scores need calibration before release; a percentage alone is not evidence that a booking is safe.</p>

                    <h3 className="scm-h3 scm-sub">Ghost bookings and cancelling, on the user's terms</h3>
                    <p className="scm-body">The whole promise of Sync is that it frees space others need without ever acting behind the user's back. These two flows are where that principle is tested, so they got the most attention.</p>
                    <h4 className="scm-h4">The ghost-booking guardrail</h4>
                    <p className="scm-body">A meeting is cancelled but the room stays held in Neha's name. Sync flags it as a ghost booking, explains who's waiting, and hands the decision back to her.</p>
                    <Steps label="The ghost-booking guardrail, 3 steps" steps={GHOST} level={4} />
                    <Quote icon="shield">Ghost-booking cleanup asks before release. Auto rebooking follows the chosen permissions; timed holds follow their visible expiry.</Quote>
                    <h4 className="scm-h4">Cancelling and changing manually</h4>
                    <p className="scm-body">When Neha wants to steer, the agent steps back. Any booking can be opened, changed, or cancelled directly, with the AI offering to re-plan only if asked.</p>
                    <Steps label="Cancelling and changing manually, 3 steps" steps={CANCEL} level={4} />
                    <Quote icon="pan_tool">“The agent is a default, never a lock-in. Manual override is always one tap away, and "Keep it as it is" is always an option.”</Quote>

                    <details className="sync-appendix">
                    <summary>Explore the design system and components</summary><div className="sync-appendix-content">
                    <p className="scm-body">To move fast on a big brief, I used <span className="scm-claude">Claude Code</span> with the <span className="scm-figma">Figma MCP</span> to build Sync&apos;s design system first: colour tokens, type, variables, and components with variants, all inside Figma.</p>
                    <Picture k="dsCover" className="scm-wide" alt="Sync, your AI agent for a seamless workplace experience: Design System. Claude Code and Figma connected through MCP." />
                    <div className="scm-type">
                        <h4 className="scm-type-h">Typography</h4>
                        <p className="scm-type-name">Inter</p>
                        <p className="scm-type-weights"><span style={{ fontWeight: 400 }}>Regular</span><span style={{ fontWeight: 500 }}>Medium</span><span style={{ fontWeight: 600 }}>Semi-Bold</span><span style={{ fontWeight: 700 }}>Bold</span></p>
                        <p className="scm-type-abc" aria-hidden="true">A B C D E F G H I J K L M N O P Q R S T U V W X Y Z a b c d e f g h i j k l m n o p q r s t u v w x y z 1 2 3 4 5 6 7 8 9 0</p>
                        <h4 className="scm-type-h">Color Palette</h4>
                        <ul className="scm-swatches">
                            {["#0066ff", "#ff8d67", "#4fe3b6"].map((hex) => (
                                <li key={hex}>
                                    <span className="scm-swatch" style={{ background: hex }} aria-hidden="true" />
                                    <span className="scm-swatch-l">{hex}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <h4 className="scm-h4">Components</h4>
                    <Pan label={"Components: " + COMPONENT_NAMES.join(", ")}>
                        <div className="scm-crop-top"><Picture k="dsComponents" alt="Sync components on a dark canvas: Button in each state, Resource Card, Bottom bar, and Input Fields in default, focus and error states" sizes="640px" /></div>
                    </Pan>
                    </div></details>

                </Section>

                <Part {...PART1} />

                <Section n={next()} id="scm-decides" title={DECIDES.title}>
                    <p className="scm-intro">{DECIDES.intro}</p>
                    <p className="sync-source-note">Design decision · <a href="https://www.anthropic.com/engineering/building-effective-agents" target="_blank" rel="noopener noreferrer">Anthropic: Building effective agents ↗</a> informed the feedback loop. Flexible planning stays separate from fixed permission and availability checks.</p>
                    <SyncEvidence kind="decision" mobile />
                </Section>

                <Section n={next()} id="scm-work" title={WORK.title}>
                    <p className="scm-intro">{WORK.intro}</p>
                    <ol className="scm-numlist">
                        {WORK.rows.map((r, i) => (
                            <li key={r.t}>
                                <span className="scm-numlist-n" aria-hidden="true">{i + 1}</span>
                                <div>
                                    <h3 className="scm-numlist-t">{r.t}</h3>
                                    <p className="scm-body">{r.d}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <Steps label="Showing its work, 3 screens" steps={WORK.steps} />
                    <p className="scm-aside"><Icon name="info" /><span>Microsoft’s Agent UX principles informed the visible status and Activity record. I explain choices through relevant inputs and outcomes, with details available when needed.</span></p>
                </Section>

                <Section n={next()} id="scm-control" title={CONTROL.title}>
                    <p className="scm-intro">{CONTROL.intro}</p>
                    <ul className="scm-qa">
                        {CONTROL.qa.map((x) => (
                            <li key={x.q}>
                                <h3 className="scm-q">“{x.q}”</h3>
                                <p className="scm-body">{x.a}</p>
                            </li>
                        ))}
                    </ul>
                    <Steps label="Staying in charge, 3 screens" steps={CONTROL.steps} />
                    <p className="sync-source-note">Design decision · <a href="https://www.microsoft.com/en-us/haxtoolkit/guideline/support-efficient-correction/" target="_blank" rel="noopener noreferrer">Microsoft HAX: support efficient correction ↗</a> informed pause, edit and recovery. Undo is offered only when reversal is possible.</p>
                </Section>

                <Section n={next()} id="scm-auto" title={AUTO.title}>
                    <p className="scm-intro">{AUTO.intro}</p>
                    <ol className="scm-time">
                        {AUTO.timeline.map((x) => (
                            <li key={x.time}>
                                <p className="scm-time-k">{x.time}</p>
                                <h3 className="scm-numlist-t">{x.t}</h3>
                                <p className="scm-body">{x.d}</p>
                            </li>
                        ))}
                    </ol>
                    <Steps label="Full auto, 4 screens" steps={AUTO.steps} />
                </Section>

                <Part {...PART2} />

                <Section n={next()} id="scm-edges" title={EDGES.title}>
                    <p className="scm-intro">{EDGES.intro}</p>
                    <ul className="scm-edges">
                        {EDGES.rows.map((r) => (
                            <li key={r.p}>
                                <p className="scm-edges-p"><Icon name={r.icon} /><span>{r.p}</span></p>
                                <p className="scm-body"><span className="scm-sr">What Sync does: </span>{r.a}</p>
                            </li>
                        ))}
                    </ul>
                    <Steps label="When things go wrong, 4 screens" steps={EDGES.steps} />
                </Section>

                <Section n={next()} id="scm-product" title={PRODUCT.title}>
                    <p className="scm-intro">{PRODUCT.intro}</p>
                    <div className="scm-cta">
                        <ul className="scm-stats">
                            {PRODUCT.stats.map((x) => (
                                <li key={x.k}>
                                    <strong>{x.k}</strong>
                                    <span>{x.v}</span>
                                </li>
                            ))}
                        </ul>
                        <a className="scm-btn" href={liveUrl} target="_blank" rel="noopener noreferrer">
                            {PRODUCT.cta}
                            <span className="scm-ms" aria-hidden="true">arrow_outward</span>
                            <span className="scm-sr"> at {liveLabel} (opens in a new tab)</span>
                        </a>
                    </div>
                    <Steps label="The working app in light and dark, 4 screens" steps={PRODUCT.steps} />
                </Section>

                <Section n={next()} id="scm-learn" title={LEARN.title}>
                    <p className="scm-intro">{LEARN.intro}</p>
                    <ol className="scm-learn">
                        {LEARN.items.map((l, i) => (
                            <li key={l.t}>
                                <span className="scm-learn-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                                <h3 className="scm-learn-t">{l.t}</h3>
                                <p className="scm-body">{l.d}</p>
                            </li>
                        ))}
                    </ol>
                    <SyncEvidence kind="validation" mobile />
                </Section>
            </article>
        </div>
    )
}

/* Adaptive: four fixed designs chosen by the component's own width, not a fluid layout.
   Type scale and spacing match the Hot Wheels (Race It Home) mobile case study. */
function css(accent: string) {
    return `
.scm-shell{position:relative;width:100%;container-type:inline-size;container-name:scm}
.scm{--w:390px;--g:20px;--rail:236px;--card:284px;--h2:30px;--intro:18px;
  --ink:rgb(23,24,28);--body:rgb(43,44,49);--muted:rgb(88,95,108);--accent:${accent};--line:rgb(221,223,226);--tint:rgb(234,241,255);--box:rgb(238,244,255);--note:rgb(23,58,130);
  position:relative;width:var(--w);margin:0 auto;box-sizing:border-box;padding:0 var(--g) 48px;color:var(--ink);font-family:${BODY};-webkit-text-size-adjust:100%;text-align:left}
@container scm (min-width:430px){.scm{--w:430px;--g:24px;--rail:252px;--card:300px;--h2:30px}.scm-h1{font-size:38px;line-height:42px}}
/* Desktop-sized container (the Desktop breakpoint): render nothing; the frames show there. */
@container scm (min-width:810px){.scm{display:none}}
@container scm (max-width:389.98px){.scm{--w:360px;--g:20px;--rail:224px;--card:268px;--h2:28px}}
@container scm (max-width:359.98px){.scm{--w:320px;--g:16px;--rail:208px;--card:252px;--h2:26px;--intro:17px}}
.scm *,.scm *::before,.scm *::after{box-sizing:border-box}
.scm :where(p,h1,h2,h3,h4,ul,ol,dl,dd,figure,blockquote,table){margin:0;padding:0}
.scm :where(ul,ol){list-style:none}
.scm :where(img){display:block;max-width:100%;height:auto}
.scm :where(a){color:var(--accent)}
.scm a:focus-visible,.scm [tabindex]:focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:8px}
.scm-sr{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
.scm-ms{font-family:'Material Symbols Rounded';font-weight:400;font-style:normal;font-size:20px;line-height:1;letter-spacing:normal;text-transform:none;white-space:nowrap;direction:ltr;font-feature-settings:'liga';-webkit-font-smoothing:antialiased;display:inline-block}

/* hero */
.scm-hero{padding-top:8px}
/* the hero image shares the card colour, so it runs edge to edge with no box inside the box */
.scm-hero-card{border-radius:16px;overflow:hidden;background:rgb(241,247,252);padding:28px 0 0}
.scm-hero-card .scm-h1,.scm-hero-card .scm-tagline{margin-left:20px;margin-right:20px}
.scm-h1{font-family:${HEAD};font-weight:700;font-size:34px;line-height:38px;letter-spacing:-1px;color:var(--accent)}
.scm-tagline{font-family:${BODY};font-weight:500;font-size:18px;line-height:27px;color:var(--ink);margin-top:14px;max-width:320px}
.scm-hero-img{width:100%;max-width:none;margin:20px 0 0}
.scm-meta{display:grid;grid-template-columns:1fr 1fr;gap:20px 16px;padding:28px 0 0}
.scm-meta dt{font-family:${BODY};font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.scm-meta dd{display:flex;flex-direction:column;margin-top:6px}
.scm-meta strong{font-weight:600;font-size:16px;line-height:25px;color:var(--ink)}
.scm-meta span{font-size:14px;line-height:21px;color:var(--muted)}

/* sections */
.scm-sec{padding:56px 0 0;display:flex;flex-direction:column;gap:20px}
.scm-num{font-family:${BODY};font-weight:700;font-size:16px;line-height:20px;color:var(--accent);margin-bottom:-8px}
.scm-h2{font-family:${HEAD};font-weight:700;font-size:var(--h2);line-height:1.18;letter-spacing:-0.025em;color:var(--ink)}
.scm-dot{color:var(--accent)}
.scm-h3{font-family:${BODY};font-weight:600;font-size:21px;line-height:1.32;letter-spacing:-0.015em;color:var(--ink)}
.scm-sub{margin-top:16px}
.scm-h4{font-family:${BODY};font-weight:600;font-size:18px;line-height:24px;color:var(--ink);margin-top:8px}
.scm-intro{font-weight:500;font-size:var(--intro);line-height:1.5;color:var(--ink)}
.scm-body{font-weight:400;font-size:16px;line-height:1.58;color:var(--body)}
.scm-lede{font-family:${HEAD};font-weight:700;font-size:22px;line-height:28px;color:var(--ink)}
.scm-label{font-family:${HEAD};font-weight:700;font-size:13px;line-height:16px;letter-spacing:1px;text-transform:uppercase;color:var(--accent)}
.scm-wide{width:100%;border-radius:12px}
.scm-link{text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}

/* rails and pans: full-bleed to the screen edge, content keeps the gutter */
.scm-railwrap{display:flex;flex-direction:column;gap:8px;margin:0 calc(var(--g) * -1)}
.scm-hint{display:flex;align-items:center;gap:4px;padding:0 var(--g);font-size:13px;font-weight:500;color:var(--muted)}
.scm-hint .scm-ms{font-size:16px}
.scm-rail,.scm-pan{position:relative;overflow-x:auto;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:4px 0 10px}
.scm-rail{scroll-snap-type:x mandatory;scroll-padding:0 var(--g)}
.scm-rail::-webkit-scrollbar,.scm-pan::-webkit-scrollbar{display:none}
.scm-rail:focus-visible,.scm-pan:focus-visible{outline-offset:-3px}
.scm-rail-list{display:flex;gap:16px;padding:0 var(--g);width:max-content;align-items:stretch}
.scm-rail-item{width:var(--rail);flex:none;scroll-snap-align:start;display:flex;flex-direction:column;gap:8px}
.scm-pan > *{margin:0 var(--g)}
.scm-board{width:760px;max-width:none;border-radius:12px}
.scm-board-sq{width:640px}
/* the components export has a light band across its top 12.5%; show only the canvas below it */
.scm-crop-top{width:640px;border-radius:12px;overflow:hidden;aspect-ratio:1960/1718;background:rgb(30,30,30)}
.scm-crop-top img{width:640px;max-width:none;margin-top:-12.6%}
.scm-paper{border:1px solid var(--line);background:#fff}
.scm-sketches{display:flex;gap:16px;width:max-content}
.scm-sketches .scm-board{width:720px}
.scm-phone{border-radius:28px;background:rgb(12,12,14);padding:6px;box-shadow:0 12px 28px rgba(10,20,40,.18);margin-bottom:10px}
.scm-phone img{width:100%;border-radius:22px}
.scm-phone-baked{background:none;padding:0;box-shadow:none;border-radius:0}
.scm-phone-baked img{border-radius:0;filter:drop-shadow(0 12px 18px rgba(10,20,40,.18))}
.scm-tag{align-self:flex-start;border-radius:999px;background:var(--tint);color:rgb(0,82,204);font-family:${BODY};font-weight:700;font-size:12px;line-height:1.3;letter-spacing:.03em;text-transform:uppercase;padding:4px 10px}
.scm-rail-t{font-weight:700;font-size:18px;line-height:24px;color:var(--ink)}
.scm-rail-d{font-size:14px;line-height:21px;color:var(--body)}

/* challenge + brief */
.scm-challenge{width:var(--card);flex:none;scroll-snap-align:start;border-radius:12px;overflow:hidden;background:rgb(12,45,134);display:flex;flex-direction:column}
.scm-challenge img{width:100%;aspect-ratio:16/13;object-fit:cover}
.scm-challenge-cap{flex:1;display:flex;flex-direction:column;gap:8px;padding:14px 16px 18px;background:linear-gradient(180deg,rgb(29,79,196) 0%,rgb(12,45,134) 100%);color:#fff}
.scm-challenge-n{font-family:${BODY};font-weight:700;font-size:13px;color:rgb(206,222,255)}
.scm-challenge-cap p{font-size:16px;line-height:25px;font-weight:500}
.scm-brief{display:flex;flex-direction:column;gap:10px;padding-top:12px}
.scm-brief-t{font-family:${HEAD};font-weight:700;font-size:22px;line-height:28px;color:var(--ink)}

/* strategy */
.scm-strat{display:flex;flex-direction:column;gap:16px}
.scm-strat-card{border-radius:18px;padding:22px;border:1px solid rgb(205,216,240);background:rgb(249,250,251);display:flex;flex-direction:column;gap:12px}
.scm-strat-card p{font-size:16px;line-height:25px;color:var(--body)}
.scm-strat-blue{border:0;background:linear-gradient(160deg,rgb(31,91,224) 0%,rgb(11,43,128) 100%)}
.scm-strat-blue .scm-strat-t,.scm-strat-blue p{color:#fff}
.scm-strat-t{font-family:${HEAD};font-weight:600;font-size:20px;line-height:26px;color:var(--ink)}
.scm-tile{width:40px;height:40px;flex:none;border-radius:11px;background:var(--tint);display:grid;place-items:center;color:rgb(0,92,230)}
.scm-tile-lg{width:48px;height:48px;border-radius:12px}
.scm-tile-lg .scm-ms{font-size:24px}
.scm-tile-inv{background:rgba(255,255,255,.16);color:#fff}
.scm-goals{display:grid;grid-template-columns:104px 1fr;gap:16px;align-items:center;padding-top:8px}
.scm-pyramid{width:104px}
.scm-goal-list{display:flex;flex-direction:column;gap:10px}
.scm-goal-list li{font-weight:700;font-size:16px;line-height:25px;color:rgb(16,44,120);padding-left:14px;border-left:3px solid rgb(29,79,196)}
.scm-caps{display:flex;flex-direction:column;gap:16px}
.scm-caps li{display:flex;gap:14px;align-items:flex-start}
.scm-caps div{display:flex;flex-direction:column;gap:2px}
.scm-caps strong{font-weight:700;font-size:16px;line-height:25px;color:rgb(16,44,120)}
.scm-caps span{font-size:14px;line-height:21px;color:var(--body)}

/* personas */
.scm-persona{border-radius:16px;background:#fff;border:1px solid rgb(214,226,250);box-shadow:0 3px 0 rgb(29,79,196);padding:18px;display:flex;flex-direction:column;gap:12px}
.scm-persona+.scm-persona{margin-top:8px}
.scm-persona-head{display:flex;gap:14px;align-items:flex-end;border-radius:12px;overflow:hidden;background:linear-gradient(180deg,rgb(44,99,230) 0%,rgb(12,47,138) 100%);padding:12px 12px 0}
.scm-persona-img{width:104px;flex:none;align-self:flex-end}
.scm-persona-id{padding-bottom:16px;color:#fff}
.scm-persona-id h3{font-family:${HEAD};font-weight:700;font-size:26px;line-height:31px;letter-spacing:-.5px;color:#fff}
.scm-persona-id p{font-style:italic;font-weight:500;font-size:16px;line-height:25px;margin-top:2px;color:#fff}
.scm-persona-q{background:var(--box);border-radius:10px;padding:14px 16px}
.scm-persona-q p{font-style:italic;font-weight:500;font-size:18px;line-height:27px;color:rgb(16,44,120)}
.scm-persona .scm-label{margin-top:6px}
.scm-dl{display:flex;flex-direction:column;gap:8px}
.scm-dl div{display:flex;flex-direction:column;gap:1px}
.scm-dl dt{font-weight:700;font-size:14px;line-height:21px;color:var(--ink)}
.scm-dl dd{font-weight:500;font-size:16px;line-height:25px;color:var(--body)}
.scm-bullets{display:flex;flex-direction:column;gap:6px}
.scm-bullets li{font-weight:500;font-size:16px;line-height:25px;color:var(--ink);padding-left:16px;position:relative}
.scm-bullets li::before{content:"";position:absolute;left:3px;top:10px;width:5px;height:5px;border-radius:3px;background:var(--accent)}

/* journey table (pans sideways, row labels stay put) */
.scm-journey{border-collapse:separate;border-spacing:0;width:760px;border-radius:14px;overflow:hidden;border:1px solid rgb(205,216,240);background:#fff;table-layout:fixed}
.scm-journey th,.scm-journey td{padding:12px;font-size:14px;line-height:21px;vertical-align:top;text-align:left;border-top:1px solid rgb(229,233,240)}
.scm-journey thead th{background:linear-gradient(180deg,rgb(29,79,196) 0%,rgb(12,45,134) 100%);color:#fff;font-weight:600;font-size:16px;border-top:0}
.scm-journey thead td{background:#fff;border-top:0;width:124px}
.scm-journey tbody th{position:sticky;left:0;z-index:1;background:rgb(162,196,255);color:rgb(12,30,80);font-weight:700;width:124px}
.scm-journey td{color:var(--ink)}

/* meet sync */
.scm-features li{width:var(--card);flex:none;scroll-snap-align:start;border-radius:14px;padding:20px;background:linear-gradient(160deg,rgb(31,91,224) 0%,rgb(11,43,128) 100%);color:#fff;display:flex;flex-direction:column;gap:8px}
.scm-feature-t{font-weight:700;font-size:18px;line-height:24px;color:#fff;margin-top:4px}
.scm-features p{font-size:14px;line-height:21px;color:#fff}
.scm-claude{color:rgb(184,82,52);font-weight:600}
.scm-figma{color:var(--accent);font-weight:600}
.scm-type{border-radius:16px;background:#fff;border:1px solid rgb(214,226,250);padding:20px;color:var(--ink);font-family:${UI};display:flex;flex-direction:column;gap:12px}
.scm-type-h{font-family:${BODY};font-weight:700;font-size:13px;line-height:16px;letter-spacing:1px;text-transform:uppercase;color:var(--accent)}
.scm-type-name{font-size:40px;line-height:1;font-weight:400;text-transform:uppercase}
.scm-type-weights{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:16px;line-height:25px}
.scm-type-abc{font-size:14px;line-height:21px;letter-spacing:.06em;color:var(--muted);margin-bottom:6px}
.scm-swatches{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.scm-swatches li{border-radius:10px;overflow:hidden;border:1px solid var(--line)}
.scm-swatch{display:block;height:44px}
.scm-swatch-l{display:block;padding:8px;font-size:13px;line-height:1.4;color:var(--ink);background:#fff}

/* quotes */
.scm-quote{display:flex;gap:14px;align-items:flex-start;border-radius:14px;padding:20px;background:linear-gradient(160deg,rgb(31,91,224) 0%,rgb(11,43,128) 100%);color:#fff}
.scm-quote .scm-ms{font-size:24px;color:rgb(255,196,120);margin-top:2px}
.scm-quote p{font-weight:500;font-size:16px;line-height:25px;color:#fff}

/* how sync decides */
.scm-decides{display:flex;flex-direction:column;gap:16px;padding-top:8px}
.scm-map{display:flex;flex-direction:column;gap:10px}
.scm-map-h{font-family:${HEAD};font-weight:700;font-size:13px;line-height:16px;letter-spacing:1px;text-transform:uppercase;color:var(--accent)}
.scm-map-list{display:flex;flex-direction:column;gap:8px}
.scm-map-list li{border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:2px}
.scm-map-list strong{font-weight:700;font-size:16px;line-height:25px}
.scm-map-list span{font-size:14px;line-height:21px}
.scm-map-in{background:#fff;border:1px solid var(--line)}
.scm-map-in span{color:var(--muted)}
.scm-map-arrow{align-self:center;color:var(--muted)}
.scm-engine{border-radius:16px;background:rgb(0,102,255);padding:14px;display:flex;flex-direction:column;gap:10px}
.scm-engine-h{font-family:${HEAD};font-weight:700;font-size:22px;line-height:28px;color:#fff;padding:2px 2px 0}
.scm-engine ol{display:flex;flex-direction:column;gap:8px}
.scm-engine li{display:flex;gap:12px;align-items:flex-start;border-radius:12px;background:rgb(0,82,214);padding:12px}
.scm-engine-n{width:26px;height:26px;flex:none;border-radius:13px;background:#fff;color:rgb(0,82,214);display:grid;place-items:center;font-weight:700;font-size:14px}
.scm-engine div{display:flex;flex-direction:column;gap:2px;color:#fff}
.scm-engine strong{font-weight:700;font-size:16px;line-height:25px}
.scm-engine div span{font-size:14px;line-height:21px;color:#fff}
.scm-map-out.scm-act{background:rgb(210,238,227);color:rgb(4,92,64)}
.scm-map-out.scm-ask{background:rgb(234,241,255);color:rgb(0,70,190)}
.scm-map-out.scm-suggest{background:rgb(238,240,244);color:rgb(70,76,88)}
.scm-loop{border-radius:12px;border:1px solid var(--line);background:#fff;padding:14px;display:flex;flex-direction:column;gap:6px;margin-top:6px}
.scm-loop p{font-size:16px;line-height:25px;color:var(--ink);font-weight:500}
.scm-loop .scm-map-h{font-size:13px;color:var(--accent);font-weight:700}
.scm-loop .scm-loop-sub{font-weight:400;font-size:14px;line-height:21px;color:var(--muted)}
.scm-matrix{width:520px;border-collapse:separate;border-spacing:6px;table-layout:fixed}
.scm-matrix caption{text-align:left;font-family:${HEAD};font-weight:700;font-size:13px;line-height:16px;letter-spacing:1px;text-transform:uppercase;color:var(--accent);padding:0 6px 6px}
.scm-matrix thead th{font-weight:700;font-size:14px;line-height:1.25;color:var(--ink);text-align:center;vertical-align:bottom;padding:0 2px 4px}
.scm-matrix thead th:first-child{width:160px}
.scm-matrix tbody th{text-align:left;vertical-align:top;padding:8px 6px 8px 0}
.scm-matrix tbody th strong{display:block;font-weight:700;font-size:16px;line-height:1.3;color:var(--ink)}
.scm-matrix tbody th span{display:block;font-weight:400;font-size:12px;line-height:1.4;color:var(--muted);margin-top:2px}
.scm-matrix td{padding:0;vertical-align:middle}
.scm-mode{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:72px;border-radius:12px;text-align:center;padding:8px 6px}
.scm-mode strong{font-family:${HEAD};font-weight:700;font-size:17px}
.scm-mode span{font-size:12px;line-height:1.3}
.scm-mode.scm-act{background:rgb(210,238,227);color:rgb(4,92,64)}
.scm-mode.scm-ask{background:rgb(234,241,255);color:rgb(0,70,190)}
.scm-mode.scm-suggest{background:rgb(238,240,244);color:rgb(70,76,88)}

/* sections (10)–(16) */
.scm-part{position:relative;overflow:hidden;margin-top:56px;border-radius:18px;padding:28px 22px;background:linear-gradient(145deg,rgb(228,238,255) 0%,rgb(243,247,255) 75%);border:1px solid rgb(214,226,250);display:flex;flex-direction:column;gap:10px}
.scm-part-k{font-family:${BODY};font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.scm-part-t{font-family:${HEAD};font-weight:700;font-size:var(--h2);line-height:1.18;letter-spacing:-0.025em;color:var(--ink)}
.scm-part-d{font-weight:500;font-size:16px;line-height:25px;color:var(--body)}
.scm-asks{border-radius:14px;background:var(--tint);padding:18px;display:flex;flex-direction:column;gap:12px}
.scm-asks-h{display:flex;gap:8px;align-items:flex-start;font-weight:700;font-size:16px;line-height:1.35;color:var(--note)}
.scm-chips{display:flex;flex-wrap:wrap;gap:8px}
.scm-chips li{padding:7px 12px;border-radius:999px;background:#fff;font-size:14px;font-weight:500;color:var(--ink)}
.scm-numlist{display:flex;flex-direction:column;gap:18px}
.scm-numlist li{display:grid;grid-template-columns:30px 1fr;gap:12px;align-items:start}
.scm-numlist-n{width:28px;height:28px;border-radius:50%;background:var(--accent);color:#fff;font-family:${BODY};font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center}
.scm-numlist-t{font-family:${BODY};font-weight:700;font-size:18px;line-height:24px;color:var(--ink);margin-bottom:4px}
.scm-aside{display:flex;gap:10px;align-items:flex-start;border-radius:12px;border:1px dashed rgb(190,205,235);padding:14px 16px;font-size:15px;line-height:23px;color:var(--body)}
.scm-qa{display:flex;flex-direction:column;gap:12px}
.scm-qa li{border-radius:14px;background:#fff;padding:18px;display:flex;flex-direction:column;gap:8px;box-shadow:rgba(16,24,40,.04) 0 3px 13px,0 0 0 1px rgb(236,238,242)}
.scm-q{font-family:${HEAD};font-weight:700;font-size:21px;line-height:1.2;color:var(--accent)}
.scm-time{display:flex;flex-direction:column;border-left:2px solid var(--accent);margin-left:6px;padding-left:18px;gap:20px}
.scm-time li{position:relative}
.scm-time li::before{content:"";position:absolute;left:-26px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff;border:3px solid var(--accent);box-sizing:border-box}
.scm-time-k{font-family:${BODY};font-weight:700;font-size:14px;color:var(--accent);margin-bottom:4px}
.scm-edges{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.scm-edges li{display:flex;flex-direction:column;gap:6px;padding:16px 0;border-bottom:1px solid var(--line)}
.scm-edges-p{display:flex;align-items:center;gap:10px;font-weight:700;font-size:17px;color:var(--ink)}
.scm-edges-p .scm-ms{width:36px;height:36px;border-radius:10px;background:rgb(255,238,230);color:rgb(196,72,28);display:flex;align-items:center;justify-content:center;font-size:20px}
.scm-cta{border-radius:16px;background:var(--tint);border:1px solid rgb(214,226,250);padding:20px;display:flex;flex-direction:column;gap:18px}
.scm-stats{display:flex;flex-direction:column;gap:14px}
.scm-stats li{display:flex;flex-direction:column;gap:2px}
.scm-stats strong{font-family:${HEAD};font-size:20px;line-height:1.2;color:var(--ink)}
.scm-stats span{font-size:15px;line-height:22px;color:var(--body)}
.scm-btn{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 20px;border-radius:999px;background:var(--accent);color:#fff;font-weight:700;font-size:16px;text-decoration:none}
.scm-btn .scm-ms{color:#fff}
.scm-aside .scm-ms,.scm-asks-h .scm-ms{color:var(--accent)}
.scm-btn:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.scm-learn{display:flex;flex-direction:column}
.scm-learn li{display:flex;flex-direction:column;gap:6px;padding:18px 0;border-top:1px solid var(--line)}
.scm-learn-n{font-family:${HEAD};font-weight:700;font-size:30px;line-height:1;color:rgb(200,214,240)}
.scm-learn-t{font-family:${BODY};font-weight:600;font-size:21px;line-height:1.32;letter-spacing:-0.015em;color:var(--ink)}

@media (prefers-reduced-motion:reduce){.scm-rail,.scm-pan{scroll-behavior:auto}}

/* Hot Wheels mobile typography + rhythm; the entire hero stays unchanged. */
.scm-sec{--h2:30px;--intro:19px;gap:28px;padding-top:48px;margin-top:48px;border-top:1px solid var(--line)}
.scm-hero+.scm-sec{margin-top:0;border-top:0}.scm-num{font-size:13px;line-height:1;letter-spacing:.04em;margin-bottom:-14px}.scm-h2{line-height:1.15;letter-spacing:-.03em;scroll-margin-top:90px}.scm-h3{font-size:21px;line-height:1.3}.scm-h4{font-size:16px;line-height:1.35;letter-spacing:-.01em}.scm-intro{font-weight:400;line-height:1.55;color:var(--body)}.scm-body{line-height:1.65}.scm-lede,.scm-q,.scm-brief-t{font-family:${BODY};font-size:19px;font-weight:500;line-height:1.5;letter-spacing:0}.scm-sub{margin-top:36px}.scm-sub+*{margin-top:-8px}.scm-rail-t,.scm-numlist-t,.scm-feature-t{font-size:16px;font-weight:600;line-height:1.35}.scm-rail-d,.scm-aside,.scm-part-d{font-size:15px;line-height:1.55}.scm-label{font-family:${BODY};letter-spacing:.08em;line-height:1.3}.scm-part{margin-top:48px}.scm-part-t{font-size:30px;line-height:1.15;letter-spacing:-.03em}

/* Fluid width between breakpoints; carousels stay inside the reading margins. */
.scm-shell{min-width:0;max-width:100%}
.scm{width:100%;max-width:720px}
:where(.scm-sec)>*{min-width:0;max-width:100%}
.scm :where(p,h1,h2,h3,h4,dd){overflow-wrap:break-word}
.scm-railwrap{margin:0;min-width:0;max-width:100%}
.scm-hint{padding:0}
.scm-rail-list{padding:0 2px 0 0}
.scm-rail{scroll-padding:0}
.scm-pan>*{margin:0 2px 0 0}
.scm :where(.scm-rail-item,.scm-challenge,.scm-features>li){max-width:calc(100cqi - 2 * var(--g) - 2px)}
@container scm (min-width:600px){.scm{--g:32px;--rail:252px;--card:300px}}

.sync-source-note{font:400 15px/1.6 'Schibsted Grotesk',sans-serif;color:#536174;max-width:680px}
.sync-source-note a{color:#0a53c6;text-underline-offset:3px}
.sync-appendix{border-block:1px solid #d6e2f5;padding:20px 0;margin-top:24px}
.sync-appendix summary{cursor:pointer;font:600 18px/1.45 'Schibsted Grotesk',sans-serif;color:#174d99}
.sync-appendix summary:focus-visible{outline:3px solid #0a5ce0;outline-offset:4px}
.sync-appendix-content{display:flex;flex-direction:column;gap:24px;margin-top:24px;min-width:0}
`
}

addPropertyControls(SyncCaseMobile, {
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "rgb(10, 92, 224)" },
    liveUrl: { type: ControlType.String, title: "Prototype URL", defaultValue: "https://sync-web-phi.vercel.app" },
})


