"use client"
import { sized } from "@/lib/media"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
// @ts-ignore Framer code component module
import CaseStudyBackToTop from "@/components/framer/CaseStudyBackToTop"
// @ts-ignore Framer code component module
import CaseStudyDetails from "@/components/framer/CaseStudyDetails"
// @ts-ignore sections (10)–(16), pinned to the verified refinement revision.
import SyncAgentic from "@/components/framer/Sync/SyncAgentic"

/* The whole Sync case study for the Desktop breakpoint, as one component.
   It replaces the old layer sections: hero and (01)–(09) live here, and (10)–(16) come from
   SyncAgentic, so the page is a single instance plus the shared "View these too" block.
   Same system as Breezy and Hot Wheels: 1160px column, 84px number gutter, a hairline and
   48px between chapters, 24px between blocks, copy capped at 720px, Bricolage headings and
   Schibsted text. Light surfaces only. Renders nothing below 810px, where SyncCaseMobile
   takes over with the same words. */

const HEAD = "'Bricolage Grotesque', sans-serif"
const BODY = "'Schibsted Grotesk', sans-serif"
const FONTS = ``

const FU = "/media/images/"
type Img = { src: string; w: number; h: number }
const im = (id: string, w: number, h: number): Img => ({ src: FU + id, w, h })

const IMG: Record<string, Img> = {
    heroBg: im("lM1MHBgpS7cG6PJZiyrD3hBlIw.webp", 2324, 1356),
    hero: im("svQEdmtnYOesxSWCvC1QIUJhUc.webp", 858, 1214),
    heroHome: im("jZY1DshZUL1gAeZqiwgSWfKC0Sk.webp", 904, 1960),
    overview: im("FvSJRDpDlV7oQNmT1Ix374pog.webp", 2320, 1470),
    ch1: im("38qcoQXyStyD2IojYLP83wod9KU.webp", 800, 856),
    ch2: im("SfCRcrwwsxz0WU5Nc5BRpOCRI.webp", 800, 858),
    ch3: im("USO5zHdNp0tuZPZ3Ae2wJzb3Fs.webp", 800, 854),
    approach: im("EhedjtS6fnGUH9sE4VSMlSN3Aw.webp", 2124, 1620),
    pyramid: im("W9X1GA4rKZuay6ZMPNlT7L2n3s.webp", 1480, 1480),
    neha: im("I945p3Z5zExY81qlk6s9R9aeNsM.webp", 1024, 1536),
    kabir: im("NtBSeAJ4T2WaGpmoubB1zxjPLz0.webp", 1104, 2072),
    sketch1: im("SN09p3HCovS43cwqsApCsWY8Us.webp", 2474, 1330),
    sketch2: im("pcciHn3x00hv3FKJCgsEmipvPg.webp", 2390, 1232),
    dsCover: im("seiFnNqpCJVZ9RYokHi6yPBCGWU.webp", 1960, 1236),
    dsComponents: im("ztfRSN6KBm2sNrYIaC1FWOS9B5Q.webp", 1960, 1964),
    aiAutonomy: im("gISUYhYNxF4p16fURd7JaLPBvs.webp", 434, 936),
    aiTransparent: im("WEJUIZolGqEjzHj1n8HxmXRL30.webp", 432, 936),
    aiMemory: im("AWoCDB04iVIuSm4UfQvj6DCeEA.webp", 434, 936),
    hf1: im("ItXioOwWGrw9r72VlkfoprB7aIA.webp", 1096, 2372),
    hf2: im("0R1DJ9GDmYCmmXlu96e4rrfVfk.webp", 1096, 2372),
    hf3: im("3GEL8eli0yIY9qlWJ1SPevsScw.webp", 1096, 2372),
    hf4: im("A9MstC78BAsDL8QfcXEK9BSmacc.webp", 1096, 2372),
    hf5: im("YZ83PgCZQKEfwyXyLBcXWWHNo.webp", 1096, 2372),
    hf6: im("4gl1EFF870NyuRg1dQIvlznNQ.webp", 1096, 2372),
    gh1: im("jdPQp6LFrqqaNsFhB0mC7DC2dE.webp", 864, 1872),
    gh2: im("MWNBqbwGjo5txkM68yOJPL7E.webp", 864, 1872),
    gh3: im("FLVhmQm6opeKJPo0uIQQzcgaeI.webp", 864, 1872),
    cn1: im("Z8FgjqyrAoy8zXZGfSzxBEC70.webp", 864, 1872),
    cn2: im("vzUfZLupjp68NyQziRJZYH2q2Us.webp", 864, 1872),
    cn3: im("tE3eSGbqBIfBeF0GtKaEl7xiE0.webp", 864, 1872),
}
const MEET_VIDEO = "/media/assets/342gUXEqLhxxSTUHy27U5xcLds.mp4"

/* ---------- content ---------- */

const META = [
    { k: "Role", v: "Product designer, end to end" },
    { k: "Team", v: "Solo concept, self-directed" },
    { k: "Duration", v: "1-day sprint" },
    { k: "Year", v: "April 2026" },
]

const CHALLENGES = [
    { img: "ch1", text: "Manual, repetitive booking every single morning", alt: "A tired employee juggling a calendar, a desk map and a parking list on floating screens" },
    { img: "ch2", text: "Rooms disappearing the moment a meeting shifts", alt: "A meeting slot turning red and moving on a floating schedule inside a glass meeting room" },
    { img: "ch3", text: "Ghost bookings holding space others are waiting on", alt: "An empty office desk still marked as booked, with faint outlines of people who never came" },
]

const APPROACH_ALT =
    "My approach, as a FigJam board. Understanding the context and user: what is hot-desking, how is it managed, who are the users, what does their day look like. " +
    "Identifying friction points: what is the friction, when does it occur, how does it affect people. " +
    "Ideating on agent interaction: what can the agent do, how much control does it get, when does it act. " +
    "Connecting business needs and user goals: efficient use of resources is efficient use of time. " +
    "Designing the solution: a scalable design system, human in the loop, a context-aware agent, privacy and security controls, and an easy manual override."

const CAPABILITIES = [
    { icon: "calendar_month", t: "Reads context", d: "Uses your calendar, location and past booking preferences." },
    { icon: "sync", t: "Re-routes automatically", d: "Proposes or rebooks when plans change, within your permissions." },
    { icon: "auto_awesome", t: "Books ahead", d: "Plans your office days and books what you'll need." },
]
const GOALS = ["Remove repetitive manual booking", "Free up “ghost-booked” spaces for others", "Make better use of shared desks, rooms and parking"]

const PERSONAS = [
    {
        img: "neha", name: "Neha", role: "Product Manager", age: "28",
        style: "Highly collaborative, constantly switching between focus work and meetings.",
        about: "Curious and adaptable product manager who enjoys solving complex problems and working closely with different teams.",
        quote: "My day changes by the hour, so my bookings should keep up without me babysitting them.",
        pains: ["Constant manual updates to existing bookings", "Filtering for the right room takes effort", "Different resources for each meeting"],
        needs: ["Meeting rooms with video-conferencing", "Sitting near different teams depending on the day", "Context-specific spaces, like a room with a large whiteboard"],
    },
    {
        img: "kabir", name: "Kabir", role: "Senior Data Analyst", age: "29",
        style: "Deep-focus worker, in the office 1 to 2 days a week, prefers a quiet environment.",
        about: "A methodical analyst who does his best thinking in long, uninterrupted blocks and plans his office days around the setup he needs.",
        quote: "I drive in for deep-focus days, and if my setup and parking aren't guaranteed, the trip is wasted.",
        pains: ["Struggles to find parking", "Misses his equipment setup when he forgets to book 48 hours ahead", "Doesn't always get a quiet space"],
        needs: ["A specific setup, like dual monitors", "Quiet zones for concentration", "A guaranteed parking spot for his long commute"],
    },
]

const STAGES = ["Plan the day", "Book workspace", "Book supporting needs", "Changes happen"]
const JOURNEY_ROWS: { k: string; v: string[]; emoji?: string[] }[] = [
    { k: "User actions", v: ["Checks meetings, office location and timings", "Opens the booking platform and searches for a desk", "Books parking and meeting rooms separately", "Changes or cancels bookings by hand"] },
    { k: "Emotions", v: ["Neutral", "Frustrated", "Overwhelmed", "Annoyed"], emoji: ["😐", "😓", "😩", "😤"] },
    { k: "Pain points", v: ["Information is spread across calendar and workplace tools", "Manual search and selection", "Several tools and separate bookings", "Every change means more manual work"] },
    { k: "Opportunities", v: ["Understand the user's whole workday", "Recommend the right workspace", "Bundle desk, room and parking", "Adapt bookings to changes automatically"] },
]

const SKETCHES = [
    { img: "sketch1", cap: "Early notes and two first concepts: a summary card, and an edited calendar.", alt: "Ideation notes: how an AI agent could use the calendar and past habits to remove manual booking, and two concept sketches, a summary card with Change and Keep, and a calendar showing an agent re-route." },
    { img: "sketch2", cap: "Home screen sketches: the agent quietly re-routing, and a daily summary with clear controls.", alt: "Two home screen sketches: one where a delayed meeting gets a new room with Undo and Edit, and one with a morning summary of the desk, room and preferences, plus a + button for manual booking." },
]

const FEATURES = [
    { icon: "psychology", t: "Takes away the mental load", d: "When plans change, Sync proposes or handles rebooking within your chosen limits." },
    { icon: "event_available", t: "Cuts ghost bookings", d: "Forgotten bookings are flagged as soon as a meeting moves or is cancelled, and released once you agree." },
    { icon: "tune", t: "Keeps you in control", d: "Actions stay visible, with controls to undo, edit or take over." },
]

type Shot = { img: string; tag?: string; t: string; d: string; alt: string }

const INTERACTIONS: Shot[] = [
    { img: "aiAutonomy", t: "You set how much it does", d: "From fully automatic to confirm-first, separately for desks, rooms and parking.", alt: "Autonomy level screen: How much should I decide alone? Full auto, Confirm first (selected) and Manual" },
    { img: "aiTransparent", t: "You see it working", d: "Reading your calendar, finding desks, matching rooms, planning your commute.", alt: "Agent screen: Lining up your week, reading calendar, finding available desks, matching meeting rooms, optimizing your commute" },
    { img: "aiMemory", t: "You control what it remembers", d: "See what's stored, manage learning, export your data or erase it all.", alt: "Privacy and data screen: what Sync keeps, with controls to keep learning, review, export or forget everything" },
]

const HERO_FLOW: Shot[] = [
    { img: "hf1", tag: "Step 1", t: "The day, already booked", d: "By 6:31 AM Sync has held Neha's desk, parking and room from her calendar.", alt: "Home screen: I booked your whole day at 6:31 AM, today’s meetings and the desk, parking and room held" },
    { img: "hf2", tag: "Step 2", t: "A suggestion, not a command", d: "Sync proposes the best-fit space and leaves the final call to Neha.", alt: "Recommendation screen suggesting desk D5-08 for the 10 AM" },
    { img: "hf3", tag: "Step 3", t: "Why this desk", d: "One tap shows exactly why a desk was chosen.", alt: "Why this desk: 92% confidence, the factors it weighed and two alternatives" },
    { img: "hf4", tag: "Step 4", t: "The meeting moves", d: "At 1:01 PM Design Review shifts to 16:30 and the room is about to run out.", alt: "Meeting moved: Design Review moved to 16:30, Atlas is only held until 16:00" },
    { img: "hf5", tag: "Step 5", t: "Re-routed for her", d: "Sync lets the old room go and holds a new one, with parking.", alt: "Room moved: Nimbus held for 16:30 and Atlas released, with the reasons" },
    { img: "hf6", tag: "Step 6", t: "Nothing left to do", d: "Everything is confirmed and Neha never broke focus.", alt: "You’re all set: desk, parking and room confirmed" },
]

const GHOST: Shot[] = [
    { img: "gh1", tag: "Step 1", t: "Spotted on the list", d: "“Atlas · in 40 min” is still held, but plans have changed.", alt: "My bookings list with Atlas still held in 40 minutes" },
    { img: "gh2", tag: "Step 2", t: "Flagged, not deleted", d: "“Your 3 PM was cancelled.” Sync asks before letting the room go.", alt: "Ghost booking screen: your 3 PM was cancelled, two people are waiting for a Floor 5 room" },
    { img: "gh3", tag: "Step 3", t: "Handed back", d: "An hour of Floor 5 goes back to the two people waiting.", alt: "Atlas is back in the pool: one hour freed, two people were waiting" },
]

const CANCEL: Shot[] = [
    { img: "cn1", tag: "Step 1", t: "Open any booking", d: "Everything that's held, with plain Change and Cancel buttons.", alt: "Booking detail for desk D5-08 with Change and Cancel buttons" },
    { img: "cn2", tag: "Step 2", t: "Choose the change", d: "Change the time, swap the desk, move the day, or let Sync handle it.", alt: "Change booking: change the time, swap the desk, move to another day, or let the agent handle it" },
    { img: "cn3", tag: "Step 3", t: "Cancel cleanly", d: "The space goes straight back to everyone else.", alt: "Cancel this desk sheet explaining what happens, with Yes, cancel it" },
]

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

/* ---------- building blocks ---------- */

/* scale-down-to limits the longest side, so each candidate is described by its real width.
   Without this, tall phone screenshots were served at a quarter of the width they need. */
function srcSet(i: Img) {
    const long = Math.max(i.w, i.h)
    return [1024, 2048]
        .filter((s) => s < long)
        .map((s) => `${sized(i.src, Math.round((i.w * s) / long))} ${Math.round((i.w * s) / long)}w`)
        .concat(`${i.src} ${i.w}w`)
        .join(", ")
}

function Picture(p: { k: string; alt: string; className?: string; sizes?: string; eager?: boolean }) {
    const i = IMG[p.k]
    return <img className={p.className} src={i.src} srcSet={srcSet(i)} sizes={p.sizes || "1112px"} width={i.w} height={i.h} alt={p.alt} loading={p.eager ? "eager" : "lazy"} decoding="async" />
}

function Ms(p: { name: string }) {
    return <span className="sc-ms" aria-hidden="true">{p.name}</span>
}

function Sec(p: { n: number; id: string; title?: string; children: React.ReactNode }) {
    return (
        <section className="sc-sec" id={p.title ? undefined : p.id} aria-labelledby={p.title ? p.id : undefined}>
            <p className="sc-num" aria-hidden="true">({String(p.n).padStart(2, "0")})</p>
            <div className="sc-col">
                {p.title && <h2 id={p.id} className="sc-h2">{p.title}</h2>}
                {p.children}
            </div>
        </section>
    )
}

function Phones(p: { label: string; shots: Shot[]; framed?: boolean; cols?: number }) {
    return (
        <ol className={"sc-phones sc-cols-" + (p.cols || p.shots.length)} aria-label={p.label}>
            {p.shots.map((s, i) => (
                <li key={s.t} className="sc-phone-i">
                    <div className={p.framed ? "sc-phone sc-framed" : "sc-phone"}>
                        <Picture k={s.img} alt={s.alt} sizes="260px" />
                    </div>
                    {s.tag && <p className="sc-tag">{s.tag}</p>}
                    <h4 className="sc-phone-t">
                        <span className="sc-sr">{`${i + 1} of ${p.shots.length}: `}</span>
                        {s.t}
                    </h4>
                    <p className="sc-phone-d">{s.d}</p>
                </li>
            ))}
        </ol>
    )
}

function Quote(p: { icon: string; children: React.ReactNode }) {
    return (
        <blockquote className="sc-quote">
            <Ms name={p.icon} />
            <p>{p.children}</p>
        </blockquote>
    )
}

interface SyncCaseProps {
    accent?: string
    liveUrl?: string
    showChapters?: boolean
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function SyncCase(props: SyncCaseProps) {
    const topRootRef = React.useRef<HTMLElement>(null)
    const { accent = "rgb(10, 92, 224)", liveUrl = "https://sync-web-phi.vercel.app", showChapters = true } = props

    return (
        <div className="sc-shell">
            <style dangerouslySetInnerHTML={{ __html: FONTS }} />
            <style dangerouslySetInnerHTML={{ __html: css(accent) }} />
            <CaseStudyBackToTop rootRef={topRootRef} accent={accent} breakpoint="desktop" />
            <article ref={topRootRef} className="sc" aria-label="Sync case study">
                {/* hero */}
                <div className="sc-hero">
                    <div className="sc-hero-card">
                        <Picture k="heroBg" className="sc-hero-bg" alt="" eager />
                        <div className="sc-hero-brand">
                            <p className="sc-wordmark">Sync</p>
                            <p className="sc-hero-sub">Aims to ease the daily booking ritual, and return the space nobody is using.</p>
                        </div>
                        <div className="sc-hero-agent"><Ms name="auto_awesome" /><span>SYNC AGENT<i /><i /></span></div>
                        <Picture k="hero" className="sc-hero-img" eager sizes="420px" alt="Sync welcome screen on an angled phone" />
                        <div className="sc-hero-home"><Picture k="heroHome" eager sizes="260px" alt="Sync home screen with the day already booked" /></div>
                        <div className="sc-hero-note sc-hero-desk"><strong>Desk H2-12 · near Design</strong><span>Booked 3:30 PM, before you asked</span></div>
                        <div className="sc-hero-note sc-hero-parking"><strong>Parking P12 · Level B1</strong><span>You drive on Tuesdays</span></div>
                    </div>
                </div>

                <Sec n={1} id="sc-overview">
                    <p className="sc-eyebrow">Sync · concept + interactive prototype</p>
                    <h1 className="sc-h1">What if your office booked itself around your day?</h1>
                    <p className="sc-lead">A booking assistant for hybrid offices: plan the desk, room and parking around a changing workday. I designed when it acts, when it asks, and how people stay in control. Agent behavior and booking data are simulated in the prototype.</p>
                    <CaseStudyDetails
                        responsibilities="Desk research · UX/UI design · Prototyping"
                        timeline="1-day sprint"
                        course=""
                        industry="Workplace technology"
                        teammates=""
                        accent={accent}
                        background="transparent"
                    />
                    <SyncEvidence kind="glance" />
                    <figure className="sc-stage">
                        <Picture k="overview" className="sc-stage-img" alt="Three Sync screens: Atlas is back in the pool, Home with the day booked, and Booking your Tuesday" />
                    </figure>
                </Sec>

                <Sec n={2} id="sc-context" title="The context">
                    <p className="sc-lead">Modern offices increasingly run on hot-desking, where employees no longer own a fixed seat. Hybrid workers come in only on some days, mainly for meetings and collaboration, and have to book whatever they need each time.</p>
                </Sec>

                <Sec n={3} id="sc-challenge" title="The challenge">
                    <p className="sc-lead">Hot-desking freed the floor plan but pushed the work onto people. Every day meant re-booking a desk, chasing rooms that vanished when a meeting moved, and living with ghost bookings that held space nobody used.</p>
                    <ol className="sc-three" aria-label="Three frictions">
                        {CHALLENGES.map((c, i) => (
                            <li key={c.img} className="sc-challenge">
                                <Picture k={c.img} alt={c.alt} sizes="360px" />
                                <div className="sc-challenge-cap">
                                    <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                                    <p>{c.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="sc-brief">
                        <p className="sc-eyebrow">Brief</p>
                        <p className="sc-callout">Design an AI assistant that handles all of this ahead of time, while keeping people firmly in control: actions explained, correction available, and autonomy bounded by the limits they set.</p>
                    </div>
                </Sec>

                <Sec n={4} id="sc-approach" title="My approach">
                    <p className="sc-lead">Before shaping the interactions, I reviewed Microsoft’s Agent UX principles, its HAX guidance on correction, and Anthropic’s Building effective agents. I used them to define three decisions: make background work visible, keep correction close to the action, and put explicit checkpoints around autonomy.</p>
                    <p className="sc-body">A booking form asks people to choose every resource. An agent asks them to delegate a goal, then needs to show what it may do, what changed, and when it needs help. I designed those boundaries before polishing the screens.</p>
                    <SyncEvidence kind="references" />
                    <figure className="sc-fig">
                        <Picture k="approach" className="sc-board" alt={APPROACH_ALT} />
                        <figcaption className="sc-cap">From understanding the context and the friction, to how much the agent should do, to the business need behind it.</figcaption>
                    </figure>
                </Sec>

                <Sec n={5} id="sc-strategy" title="Design strategy">
                    <div className="sc-two sc-eq">
                        <div className="sc-strat">
                            <span className="sc-tile"><Ms name="track_changes" /></span>
                            <h3 className="sc-h3">Business objective</h3>
                            <p className="sc-body">Use meeting rooms, desks and parking efficiently, take the friction out of booking, and support a smooth hybrid work culture.</p>
                        </div>
                        <div className="sc-strat sc-strat-blue">
                            <span className="sc-tile sc-tile-inv"><Ms name="bolt" /></span>
                            <h3 className="sc-h3">Solution</h3>
                            <p className="sc-body">An AI-powered app that works quietly in the background and takes the load off employees.</p>
                        </div>
                    </div>
                    <div className="sc-goals">
                        <Picture k="pyramid" className="sc-pyramid" alt="" sizes="200px" />
                        <div>
                            <p className="sc-eyebrow">Goals</p>
                            <ol className="sc-goal-list">{GOALS.map((g) => <li key={g}>{g}</li>)}</ol>
                        </div>
                    </div>
                    <ul className="sc-three" aria-label="What the agent does">
                        {CAPABILITIES.map((c) => (
                            <li key={c.t} className="sc-cap-i">
                                <span className="sc-tile"><Ms name={c.icon} /></span>
                                <h3 className="sc-item-t">{c.t}</h3>
                                <p className="sc-small">{c.d}</p>
                            </li>
                        ))}
                    </ul>
                </Sec>

                <Sec n={6} id="sc-users" title="Who is Sync for?">
                    <p className="sc-cap">Concept personas based on desk research, not interview participants. Their quotes express the needs explored in this concept.</p>
                    {PERSONAS.map((p) => (
                        <div key={p.name} className="sc-persona">
                            <div className="sc-persona-pic">
                                <Picture k={p.img} alt={`Portrait of ${p.name}`} sizes="300px" />
                                <div className="sc-persona-label"><h3 className="sc-persona-name">{p.name}</h3><p className="sc-persona-role">{p.role}</p></div>
                            </div>
                            <div className="sc-persona-body">
                                <h4 className="sc-persona-heading">Demographics</h4>
                                <dl className="sc-persona-dl">
                                    <div><dt>Age</dt><dd>{p.age}</dd></div>
                                    <div><dt>Work style</dt><dd>{p.style}</dd></div>
                                    <div><dt>About</dt><dd>{p.about}</dd></div>
                                </dl>
                                <blockquote className="sc-persona-q"><p>“{p.quote}”</p></blockquote>
                            </div>
                            <div className="sc-persona-details">
                                <div><h4 className="sc-persona-heading">Pain points</h4><ul className="sc-bullets">{p.pains.map((x) => <li key={x}>{x}</li>)}</ul></div>
                                <div><h4 className="sc-persona-heading">Needs and goals</h4><ul className="sc-bullets">{p.needs.map((x) => <li key={x}>{x}</li>)}</ul></div>
                            </div>
                        </div>
                    ))}
                </Sec>

                <Sec n={7} id="sc-journey" title="User journey map">
                    <p className="sc-lead">A desk-research journey hypothesis: from planning to the moment plans change. Each stage points to an opportunity for Sync, ready to test with users.</p>
                    <table className="sc-journey">
                        <caption className="sc-sr">User journey map: four stages of a booking day</caption>
                        <thead>
                            <tr>
                                <td />
                                {STAGES.map((s) => <th key={s} scope="col">{s}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {JOURNEY_ROWS.map((r) => (
                                <tr key={r.k} className={r.k === "Opportunities" ? "sc-opp" : undefined}>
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
                </Sec>

                <Sec n={8} id="sc-ideas" title="Ideas before interfaces">
                    {SKETCHES.map((s) => (
                        <figure key={s.img} className="sc-fig">
                            <Picture k={s.img} className="sc-board sc-paper" alt={s.alt} />
                            <figcaption className="sc-cap">{s.cap}</figcaption>
                        </figure>
                    ))}
                </Sec>

                <Sec n={9} id="sc-meet" title="Meet Sync">
                    <p className="sc-callout">A concept for an assistant that plans your spaces, explains its choices, and acts within the permissions you set.</p>
                    <video className="sc-video" src={MEET_VIDEO} autoPlay muted loop playsInline controls preload="metadata" aria-label="Sync walkthrough video" />
                    <ul className="sc-three" aria-label="What Sync does">
                        {FEATURES.map((f) => (
                            <li key={f.t} className="sc-feature">
                                <span className="sc-tile sc-tile-inv"><Ms name={f.icon} /></span>
                                <h3 className="sc-item-t">{f.t}</h3>
                                <p className="sc-small">{f.d}</p>
                            </li>
                        ))}
                    </ul>

                    <h3 className="sc-h3 sc-sub">Agent interactions</h3>
                    <p className="sync-source-note">Design decision · Following <a href="https://microsoft.design/articles/ux-design-for-agents/" target="_blank" rel="noopener noreferrer">Microsoft’s transparency and control principles ↗</a>, I gave autonomy, status and memory their own visible controls.</p>
                    <p className="sc-body">Three screens set up the relationship with the assistant: how much it may do on its own, what it’s doing right now, and what it remembers about you.</p>
                    <Phones label="Agent interactions, 3 screens" shots={INTERACTIONS} />

                    <h3 className="sc-h3 sc-sub">The hero flow</h3>
                    <p className="sc-body">The final screens, following Neha through one office day, from a morning that’s already booked to a mid-day re-route she never had to touch.</p>
                    <Phones label="The hero flow, 6 steps" shots={HERO_FLOW} framed cols={3} />
                    <p className="sc-cap">The screens explore auto and confirm-first modes. Their confidence scores need calibration before release; a percentage alone is not evidence that a booking is safe.</p>

                    <h3 className="sc-h3 sc-sub">Ghost bookings and cancelling, on your terms</h3>
                    <p className="sc-body">Sync’s promise is that it frees up space other people need without ever acting behind your back. These two flows are where that is tested, so they got the most attention.</p>
                    <h4 className="sc-h4">Catching a ghost booking</h4>
                    <p className="sc-body">A meeting is cancelled but the room is still held in Neha’s name. Sync flags it, says who’s waiting, and hands the decision back to her.</p>
                    <Phones label="Catching a ghost booking, 3 steps" shots={GHOST} framed />
                    <Quote icon="shield">Ghost-booking cleanup asks before release. Auto rebooking follows the chosen permissions; timed holds follow their visible expiry.</Quote>
                    <p className="sync-source-note">Design decision · <a href="https://www.microsoft.com/en-us/haxtoolkit/guideline/support-efficient-correction/" target="_blank" rel="noopener noreferrer">HAX: support efficient correction ↗</a> informed the edit and cancel paths below.</p>
                    <h4 className="sc-h4">Cancelling and changing by hand</h4>
                    <p className="sc-body">When Neha wants to steer, Sync steps back. Any booking can be opened, changed or cancelled directly, and Sync only re-plans if asked.</p>
                    <Phones label="Cancelling and changing by hand, 3 steps" shots={CANCEL} framed />
                    <Quote icon="pan_tool">Sync is a default, never a lock-in. A manual override is always one tap away, and “Keep it as it is” is always an option.</Quote>

                    <details className="sync-appendix">
                    <summary>Explore the design system and components</summary><div className="sync-appendix-content">
                    <p className="sc-body">To move fast on a big brief, I used <span className="sc-claude">Claude Code</span> with the <span className="sc-figma">Figma MCP</span> to build Sync’s design system first: colour tokens, type, variables, and components with variants, all inside Figma.</p>
                    <Picture k="dsCover" className="sc-board" alt="Sync design system cover: Claude Code and Figma connected through MCP." />
                    <div className="sc-two">
                        <div className="sc-spec">
                            <p className="sc-eyebrow">Typography</p>
                            <p className="sc-spec-name">Inter</p>
                            <p className="sc-spec-weights"><span style={{ fontWeight: 400 }}>Regular</span><span style={{ fontWeight: 500 }}>Medium</span><span style={{ fontWeight: 600 }}>Semi-bold</span><span style={{ fontWeight: 700 }}>Bold</span></p>
                            <p className="sc-spec-abc" aria-hidden="true">Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm 0123456789</p>
                        </div>
                        <div className="sc-spec">
                            <p className="sc-eyebrow">Colour</p>
                            <ul className="sc-swatches">
                                {[["#0066ff", "Primary"], ["#ff8d67", "Alert"], ["#4fe3b6", "Success"]].map(([hex, name]) => (
                                    <li key={hex}>
                                        <span className="sc-swatch" style={{ background: hex }} aria-hidden="true" />
                                        <span className="sc-swatch-l"><strong>{name}</strong>{hex}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <h4 className="sc-h4">Components</h4>
                    <div className="sc-crop-top">
                        <Picture k="dsComponents" alt="Sync components: Button in each state, Resource Card, Bottom bar, and Input Fields in default, focus and error states" />
                    </div>
                    </div></details>

                </Sec>
            </article>

            <div className="sc-rest">
                <SyncAgentic startNumber={10} accent={accent} liveUrl={liveUrl} showChapters={showChapters} />
            </div>
        </div>
    )
}

function css(accent: string) {
    return `
.sc-shell{position:relative;width:100%;container-type:inline-size;container-name:sc}
/* Phone breakpoint belongs to SyncCaseMobile. */
@container sc (max-width:809.98px){.sc,.sc-rest{display:none}}
.sc{--accent:${accent};--ink:rgb(23,24,28);--ink-2:rgb(43,44,49);--muted:rgb(67,68,75);--line:rgb(226,232,242);--tint:rgb(234,241,255);--card:#fff;
  --type-display:36px;--type-section:30px;--type-subhead:21px;--type-lead:18px;--type-body:16px;--type-caption:14px;
  --copy-width:720px;--copy-wide:880px;--space-block:24px;--space-chapter:36px;
  width:100%;display:flex;flex-direction:column;color:var(--ink);font-family:${BODY};box-sizing:border-box}
@container sc (min-width:900px){.sc{--type-display:52px;--type-section:38px;--type-subhead:23px;--type-lead:20px;--type-body:18px;--type-caption:15px;--space-chapter:48px}}
.sc *,.sc *::before,.sc *::after{box-sizing:border-box}
.sc :where(h1,h2,h3,h4,p,ol,ul,li,dl,dd,figure,blockquote,table){margin:0;padding:0}
.sc :where(ol,ul){list-style:none}
.sc img{display:block;max-width:100%;height:auto}
.sc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.sc-ms{font-family:'Material Symbols Rounded';font-weight:400;font-style:normal;font-size:22px;line-height:1;letter-spacing:normal;text-transform:none;white-space:nowrap;direction:ltr;font-feature-settings:'liga';-webkit-font-smoothing:antialiased;flex:none}

/* grid */
.sc-hero{width:100%;max-width:1160px;margin:0 auto;padding:0 24px}
.sc-sec{width:100%;max-width:1160px;margin:0 auto;padding:var(--space-chapter) 24px 0;display:grid;grid-template-columns:84px minmax(0,1fr);gap:0 16px}
.sc-sec::before{content:"";grid-column:1/-1;height:1px;background:var(--line);margin-bottom:var(--space-chapter)}
.sc-hero + .sc-sec::before{display:none}
.sc-num{padding-top:8px;font-weight:700;font-size:var(--type-lead);line-height:28px;color:var(--accent)}
.sc-col{min-width:0;display:flex;flex-direction:column;gap:var(--space-block)}

/* type */
.sc-h1{font-family:${HEAD};font-weight:700;font-size:var(--type-display);line-height:1.12;letter-spacing:-0.035em;max-width:var(--copy-wide);color:var(--ink)}
.sc-h2{font-family:${HEAD};font-weight:700;font-size:var(--type-section);line-height:1.18;letter-spacing:-0.025em;color:var(--ink)}
.sc-h3{font-weight:600;font-size:var(--type-subhead);line-height:1.32;letter-spacing:-0.015em;color:var(--ink)}
.sc-h4{font-weight:600;font-size:18px;line-height:1.35;color:var(--ink);margin-top:8px}
.sc-sub{margin-top:24px}
.sc-lead{font-weight:500;font-size:var(--type-lead);line-height:1.5;max-width:var(--copy-width);color:var(--ink)}
.sc-body{font-size:var(--type-body);line-height:1.58;max-width:var(--copy-width);color:var(--ink-2)}
.sc-small{font-size:16px;line-height:1.55;color:var(--ink-2)}
.sc-item-t{font-weight:600;font-size:18px;line-height:1.35;color:var(--ink)}
.sc-eyebrow{font-weight:700;font-size:13px;line-height:1.3;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.sc-callout{font-family:${HEAD};font-weight:600;font-size:22px;line-height:1.4;letter-spacing:-0.01em;max-width:var(--copy-wide);color:var(--ink)}
.sc-cap{font-size:var(--type-caption);line-height:1.5;color:var(--muted)}

/* hero */
.sc-hero-card{position:relative;overflow:hidden;border-radius:20px;background:rgb(241,247,252);aspect-ratio:16/9;container-type:inline-size}
.sc-hero-bg{position:absolute;left:0;top:45.4%;width:100%!important;max-width:none!important;height:auto!important}
.sc-hero-brand{position:absolute;z-index:2;left:7.9%;top:28%;width:45%;display:flex;flex-direction:column;gap:2.3cqi}
.sc-wordmark{font-family:Inter,sans-serif;font-weight:700;font-size:9.3cqi;line-height:1;letter-spacing:-.055em;color:#175ac6}
.sc-hero-sub{font-family:Inter,sans-serif;font-weight:500;font-size:2.05cqi;line-height:1.35;color:var(--ink);max-width:100%}
.sc-hero-img{position:absolute;z-index:1;left:49.3%;top:20%;width:31.1%!important;height:auto!important;max-width:none!important;object-fit:contain}
.sc-hero-home{position:absolute;z-index:2;left:69.5%;top:18%;width:20.7%;padding:.65%;background:#06080c;border-radius:3.1cqi;transform:rotate(13deg);box-shadow:0 2cqi 3cqi #10264b20}
.sc-hero-home img{width:100%;border-radius:2.5cqi}
.sc-hero-agent{position:absolute;z-index:3;top:5.5%;left:52.7%;display:flex;gap:1.2cqi;align-items:flex-start;color:#0066ff;font-size:1.2cqi;font-family:Inter,sans-serif}
.sc-hero-agent .sc-ms{padding:1cqi;border-radius:50%;background:#0066ff20;font-size:2cqi}
.sc-hero-agent span{padding-top:.5cqi}
.sc-hero-agent i{display:block;width:14cqi;height:.55cqi;background:#0066ff40;border-radius:2px;margin-top:.8cqi}
.sc-hero-agent i:last-child{width:17cqi;background:#0066ff80;margin-top:.55cqi}
.sc-hero-note{position:absolute;z-index:4;display:flex;flex-direction:column;gap:.55cqi;padding:.9cqi 1.1cqi;border:1px solid #bfd2f2;border-radius:.8cqi;background:#e9f0fa;color:#183460;font-family:Inter,sans-serif;font-size:.94cqi;line-height:1.4;box-shadow:0 .7cqi 2cqi #173b7410}
.sc-hero-note strong{font-weight:600}
.sc-hero-note span{font-size:.85cqi}
.sc-hero-desk{left:80%;top:11%;transform:rotate(15deg)}
.sc-hero-parking{left:84%;top:66%}

/* overview */
.sc-meta{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:6px}
.sc-meta div{display:flex;flex-direction:column;gap:9px}
.sc-meta div::before{content:"";height:2px;background:rgb(215,227,245)}
.sc-meta dt{font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.sc-meta dd{font-size:var(--type-caption);line-height:1.5;color:var(--ink-2)}
.sc-stage{border-radius:20px;overflow:hidden;margin-top:8px}
.sc-stage-img{width:100%}

/* grids and cards */
.sc-two{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}
.sc-eq{align-items:stretch}
.sc-three{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.sc-challenge{border-radius:16px;overflow:hidden;background:rgb(12,45,134);display:flex;flex-direction:column}
.sc-challenge img{width:100%;aspect-ratio:16/13;object-fit:cover}
.sc-challenge-cap{flex:1;display:flex;flex-direction:column;gap:8px;padding:16px 18px 20px;background:linear-gradient(180deg,rgb(29,79,196) 0%,rgb(12,45,134) 100%);color:#fff}
.sc-challenge-cap span{font-weight:700;font-size:13px;color:rgb(206,222,255)}
.sc-challenge-cap p{font-weight:500;font-size:17px;line-height:1.45}
.sc-brief{display:flex;flex-direction:column;gap:10px;padding:24px 28px;border-radius:18px;background:var(--tint)}
.sc-fig{display:flex;flex-direction:column;gap:12px}
.sc-board{width:100%;border-radius:16px}
.sc-paper{border:1px solid var(--line);background:#fff}
/* the components export has a light band across its top 12.5%; show only the canvas below it */
.sc-crop-top{border-radius:16px;overflow:hidden;aspect-ratio:1960/1718;background:rgb(30,30,30)}
.sc-crop-top img{width:100%;margin-top:-12.6%}
.sc-tile{width:44px;height:44px;border-radius:12px;background:var(--tint);color:var(--accent);display:flex;align-items:center;justify-content:center;margin-bottom:6px}
.sc-tile-inv{background:rgba(255,255,255,.16);color:#fff}
.sc-strat{border-radius:18px;padding:24px;border:1px solid rgb(214,226,250);background:#fff;display:flex;flex-direction:column;gap:10px}
.sc-strat-blue{border:0;background:linear-gradient(160deg,rgb(31,91,224) 0%,rgb(11,43,128) 100%)}
.sc-strat-blue .sc-h3,.sc-strat-blue .sc-body{color:#fff}
.sc-goals{display:grid;grid-template-columns:160px 1fr;gap:28px;align-items:center;padding:8px 0}
.sc-pyramid{width:160px}
.sc-goals > div{display:flex;flex-direction:column;gap:12px}
.sc-goal-list{display:flex;flex-direction:column;gap:12px}
.sc-goal-list li{font-weight:600;font-size:18px;line-height:1.4;color:rgb(16,44,120);padding-left:14px;border-left:3px solid rgb(29,79,196)}
.sc-cap-i{border-radius:16px;padding:20px;background:#fff;border:1px solid rgb(236,238,242);display:flex;flex-direction:column;gap:6px}
.sc-feature{border-radius:16px;padding:22px;background:linear-gradient(160deg,rgb(31,91,224) 0%,rgb(11,43,128) 100%);color:#fff;display:flex;flex-direction:column;gap:6px}
.sc-feature .sc-item-t,.sc-feature .sc-small{color:#fff}

/* personas */
.sc-persona{display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.07fr) minmax(0,1.03fr);gap:24px;border-radius:10px;background:#fff;border:1px solid #e4eaf3;padding:20px;align-items:stretch}
.sc-persona-pic{position:relative;min-height:460px;border-radius:8px;overflow:hidden;background:#eaf1ff}
.sc-persona-pic img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;object-position:center top}
.sc-persona-label{position:absolute;bottom:0;left:0;right:0;padding:68px 12px 28px;text-align:center;background:linear-gradient(transparent,rgba(9,26,64,.9));color:#fff}
.sc-persona-name{font-family:${HEAD};font-weight:700;font-size:32px;line-height:1.1;letter-spacing:-.02em;color:#fff}
.sc-persona-role{font-size:16px;font-style:italic;color:#fff;margin-top:6px}
.sc-persona-body{display:flex;flex-direction:column;gap:18px;padding:16px 0;min-width:0}
.sc-persona-heading{font-weight:700;font-size:14px;line-height:1.4;letter-spacing:.04em;text-transform:uppercase;color:var(--ink)}
.sc-persona-q{border-radius:8px;background:#eef4ff;padding:18px;margin-top:auto!important}
.sc-persona-q p{font-style:italic;font-weight:500;font-size:16px;line-height:1.5;color:#102c78}
.sc-persona-dl{display:flex;flex-direction:column;gap:16px}
.sc-persona-dl dt{display:inline;font-weight:700;font-size:16px;line-height:1.55;color:var(--ink)}
.sc-persona-dl dt::after{content:": "}
.sc-persona-dl dd{display:inline;font-size:16px;line-height:1.55;color:var(--ink-2)}
.sc-persona-details{display:flex;flex-direction:column;justify-content:center;gap:30px;padding:16px 0;min-width:0}
.sc-persona-details>div{display:flex;flex-direction:column;gap:14px}
.sc-bullets{display:flex;flex-direction:column;gap:10px}
.sc-bullets li{font-size:16px;line-height:1.5;color:var(--ink);padding-left:16px;position:relative}
.sc-bullets li::before{content:"";position:absolute;left:3px;top:9px;width:5px;height:5px;border-radius:3px;background:var(--accent)}

/* journey table */
.sc-journey{width:100%;border-collapse:separate;border-spacing:0;border-radius:16px;overflow:hidden;border:1px solid rgb(205,216,240);background:#fff;table-layout:fixed}
.sc-journey th,.sc-journey td{padding:16px;font-size:15px;line-height:1.5;vertical-align:top;text-align:left;border-top:1px solid rgb(229,233,240)}
.sc-journey thead th{background:linear-gradient(180deg,rgb(29,79,196) 0%,rgb(12,45,134) 100%);color:#fff;font-weight:600;font-size:16px;border-top:0}
.sc-journey thead td{background:linear-gradient(180deg,rgb(29,79,196) 0%,rgb(12,45,134) 100%);border-top:0;width:150px}
.sc-journey tbody th{background:rgb(214,228,255);color:rgb(12,30,80);font-weight:700;width:150px}
.sc-journey td{color:var(--ink)}
.sc-journey tr.sc-opp td{background:rgb(244,248,255);font-weight:600;color:rgb(16,44,120)}

/* phones */
.sc-phones{display:grid;gap:28px 24px;padding:36px 28px 32px;border-radius:24px;background:rgb(244,246,250)}
.sc-cols-3{grid-template-columns:repeat(3,1fr)}
.sc-phone-i{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px}
.sc-phone{width:100%;max-width:230px;margin-bottom:12px}
.sc-phone img{width:100%;filter:drop-shadow(0 16px 26px rgba(12,18,36,.16))}
.sc-framed{border-radius:30px;background:rgb(12,12,14);padding:6px;box-shadow:0 16px 30px rgba(12,18,36,.18)}
.sc-framed img{border-radius:24px;filter:none}
.sc-tag{font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.sc-phone-t{font-weight:600;font-size:var(--type-body);line-height:1.35;color:var(--ink)}
.sc-phone-d{font-size:15px;line-height:1.5;color:var(--ink-2);max-width:280px}

/* meet sync */
.sc-video{width:100%;aspect-ratio:1.7586;border-radius:16px;background:rgb(234,241,255);object-fit:cover;display:block}
.sc-claude{color:rgb(184,82,52);font-weight:600}
.sc-figma{color:var(--accent);font-weight:600}
.sc-spec{border-radius:18px;background:#fff;border:1px solid rgb(214,226,250);padding:22px 24px;display:flex;flex-direction:column;gap:12px;height:100%}
.sc-spec-name{font-family:Inter,sans-serif;font-size:44px;line-height:1;font-weight:500;letter-spacing:-0.02em}
.sc-spec-weights{display:flex;flex-wrap:wrap;gap:6px 18px;font-family:Inter,sans-serif;font-size:17px;color:var(--ink)}
.sc-spec-abc{font-family:Inter,sans-serif;font-size:15px;letter-spacing:.04em;color:var(--muted)}
.sc-swatches{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.sc-swatches li{border-radius:12px;overflow:hidden;border:1px solid var(--line)}
.sc-swatch{display:block;height:64px}
.sc-swatch-l{display:flex;flex-direction:column;gap:2px;padding:10px 12px;font-size:13px;color:var(--muted)}
.sc-swatch-l strong{font-size:14px;color:var(--ink)}
.sc-quote{display:flex;gap:14px;align-items:flex-start;border-radius:16px;padding:22px 24px;background:linear-gradient(160deg,rgb(31,91,224) 0%,rgb(11,43,128) 100%);color:#fff}
.sc-quote .sc-ms{color:rgb(255,196,120);margin-top:2px}
.sc-quote p{font-weight:500;font-size:18px;line-height:1.5;color:#fff}

/* The instance sits in a 1162px frame on desktop, so only collapse the gutter below 1100. */
@container sc (max-width:1099.98px){
  .sc-sec{grid-template-columns:1fr}
  .sc-num{padding:0 0 8px}
  .sc-meta{grid-template-columns:1fr 1fr}
  .sc-persona{gap:20px}

  .sc-journey th,.sc-journey td{padding:12px;font-size:14px}
  .sc-journey thead td,.sc-journey tbody th{width:120px}
}
.sc a:focus-visible,.sc video:focus-visible{outline:3px solid var(--accent);outline-offset:3px}

/* Hot Wheels typography + rhythm. Hero rules above intentionally unchanged. */
.sc{--type-display:36px;--type-section:30px;--type-subhead:21px;--type-lead:19px;--type-body:16px;--type-caption:15px;--copy-width:680px;--space-block:28px;--space-chapter:48px;--space-head:28px;--space-group:64px;--space-tight:20px}
@container sc (min-width:700px){.sc{--type-display:46px;--type-section:34px;--type-subhead:22px;--type-lead:20px;--type-body:17px;--type-caption:16px;--space-block:32px;--space-chapter:64px;--space-head:36px;--space-group:72px;--space-tight:24px}}
@container sc (min-width:900px){.sc{--type-display:56px;--type-section:40px;--type-subhead:24px;--type-lead:21px;--type-body:18px;--space-chapter:72px;--space-head:40px;--space-group:80px}}
.sc-h1{line-height:1.08}.sc-h2{line-height:1.15;letter-spacing:-.03em;margin-bottom:calc(var(--space-head) - var(--space-block))}.sc-h3{line-height:1.3}.sc-h4,.sc-item-t{font-size:var(--type-body);line-height:1.35;letter-spacing:-.01em}
.sc-lead{font-weight:400;line-height:1.55;color:var(--ink-2)}.sc-body{line-height:1.65}.sc-small,.sc-phone-d,.sc-cap{font-size:var(--type-caption);line-height:1.55}.sc-callout{font-family:${BODY};font-size:var(--type-lead);font-weight:500;line-height:1.5;letter-spacing:0}
.sc-sub{margin-top:calc(var(--space-group) - var(--space-block))}.sc-sub+*{margin-top:calc(var(--space-tight) - var(--space-block))}.sc-num{font-size:13px;line-height:1;letter-spacing:.04em}.sc-col{scroll-margin-top:90px}.sc-col>[id]{scroll-margin-top:90px}

/* Responsive containment: every card shares the section's content edge. */
.sc-shell,.sc-rest{min-width:0;max-width:100%}
:where(.sc-col)>*{min-width:0;max-width:100%}
.sc-two{grid-template-columns:repeat(2,minmax(0,1fr))}
.sc-three,.sc-cols-3,.sc-swatches{grid-template-columns:repeat(3,minmax(0,1fr))}
.sc :where(p,h1,h2,h3,h4,td,th){overflow-wrap:break-word}
@container sc (max-width:1099.98px){.sc-persona{grid-template-columns:minmax(0,.8fr) minmax(0,1fr)}.sc-persona-details{grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.sc-persona-pic{min-height:360px}}

.sync-source-note{font:400 15px/1.6 'Schibsted Grotesk',sans-serif;color:#536174;max-width:680px}
.sync-source-note a{color:#0a53c6;text-underline-offset:3px}
.sync-appendix{border-block:1px solid #d6e2f5;padding:20px 0;margin-top:24px}
.sync-appendix summary{cursor:pointer;font:600 18px/1.45 'Schibsted Grotesk',sans-serif;color:#174d99}
.sync-appendix summary:focus-visible{outline:3px solid #0a5ce0;outline-offset:4px}
.sync-appendix-content{display:flex;flex-direction:column;gap:24px;margin-top:24px;min-width:0}
`
}

addPropertyControls(SyncCase, {
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "rgb(10, 92, 224)" },
    liveUrl: { type: ControlType.String, title: "Prototype URL", defaultValue: "https://sync-web-phi.vercel.app" },
    showChapters: { type: ControlType.Boolean, title: "Chapter bands", defaultValue: true },
})


