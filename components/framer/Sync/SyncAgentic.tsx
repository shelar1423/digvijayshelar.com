"use client"
import { sized } from "@/lib/media"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

/* Sync case study, sections (10)–(16), desktop and tablet.

   Story: after "Meet Sync" the page turns to the hard question, how much an AI should do
   on its own (How Sync decides, Showing its work, You stay in charge, Full auto), then to a
   reality check (When things go wrong, the working app, what I learned). Two chapter bands
   mark those turns. Each section has its own layout so the page doesn't repeat one card
   template, and the copy avoids jargon. Phone screens are separate images with HTML
   captions, so nothing technical is baked into the pictures. Light surfaces only, no black
   boxes. Type scale, grid and rhythm match Breezy and Hot Wheels: 1160px column, 84px number
   gutter, a hairline and 48px between chapters, 24px between blocks, copy capped at 720px.
   SyncCaseMobile carries the same words for the Phone breakpoint. */

const HEAD = "'Bricolage Grotesque', sans-serif"
const BODY = "'Schibsted Grotesk', sans-serif"
const FONTS = ``

const FU = "/media/images/"
type Img = { src: string; w: number; h: number }
const phone = (id: string): Img => ({ src: FU + id + ".webp", w: 600, h: 1266 })

const DEFAULT_IMAGES: Record<string, Img> = {
    systemMap: { src: FU + "9AV9xAZITt1Y2KoTN7ua8rnUNw.webp", w: 2040, h: 1180 },
    matrix: { src: FU + "epav0j8LXtZjM2je27iihkojYdc.webp", w: 2040, h: 900 },
}

type Shot = { img: Img; tag?: string; t: string; alt: string }

const WORK_SHOTS: Shot[] = [
    { img: phone("OJv8gxCl1uMOSTvgLu3KooiIVz0"), tag: "While it works", t: "A task you can watch", alt: "Booking your Tuesday: each step checked off as Sync works, with a Cancel button" },
    { img: phone("gbJmgPK0tpdyvgoC1ryIqZsA"), tag: "When it needs you", t: "It asks before booking", alt: "Reserve these three? A sheet asking to confirm a desk, parking and room" },
    { img: phone("mcLgUI18tUIWsrjYB8bNZhafx4"), tag: "Afterwards", t: "A record you can check", alt: "Activity detail for Held Nook 3: why, the rule that allowed it, and Undo" },
]
const CONTROL_SHOTS: Shot[] = [
    { img: phone("FVAGXD04SEapZvsxMhyNrbZ5Q"), tag: "Limits", t: "Rules it must follow", alt: "Autonomy set to Full auto, with the list of cases where Sync will still ask first" },
    { img: phone("zuR44Xv2k3dPrrW76zVzPIp43gY"), tag: "Pause", t: "One switch to stop it", alt: "You tab: what Sync has learned, each removable, and the Sync is on switch" },
    { img: phone("CvDmZZg94jVg9SUxJ0sumF9zGc"), tag: "Undo", t: "Review and recover", alt: "What I did: every action Sync took today, including one that was undone" },
]
const AUTO_SHOTS: Shot[] = [
    { img: phone("JKIQW2LKbMrFpPtVgRVvqhUK0CU"), t: "Planned overnight", alt: "Lock screen notification: Your Tuesday is handled" },
    { img: phone("Id2hMi0yNxzbSYVReGTBigx8UIk"), t: "Room moved for you", alt: "I moved your room: Quarry booked, Atlas released, and why" },
    { img: phone("mbxsZtEwkASUSBPq1wCgYB0k"), t: "Still asks", alt: "Thursday needs a bigger room: the only fit is in another building, so Sync is asking" },
    { img: phone("dkCnN1yv6pKFTOdMzKOSbuY"), t: "Undone", alt: "Undone: Nook 3 is held for you again" },
]
const EDGE_SHOTS: Shot[] = [
    { img: phone("s8wZir8EPFlaz6jorbgjyGj2gc"), t: "Nothing free", alt: "Nothing free on Floor 5 that day, with three alternatives and Let me handle it" },
    { img: phone("lWtkrCHQXUDU1qVZKBJZBqKxyng"), t: "A room breaks", alt: "Notification: Your 4 PM lost its room, Sync is holding Atlas" },
    { img: phone("qCtCqfstzzwl2wKgSecmEsAywz0"), t: "No-show", alt: "Check in screen with a hold that expires in 102 minutes" },
    { img: phone("VcgCJsXAqJE8SQSGBEQ4uusSBE"), t: "Offline", alt: "Offline home: the saved plan, what still works and what is waiting to sync" },
]
const PRODUCT_SHOTS: Shot[] = [
    { img: phone("br6g2Z9KeLvtDVQJJtr9jcOaQ"), tag: "Light", t: "Browse", alt: "Book a space in the light theme: free desks ranked best for you first" },
    { img: phone("zJX4PnUrOJiCclLn5rvHewMb24w"), tag: "Dark", t: "Live map", alt: "Floor 5 map in the dark theme with your desk and your team highlighted" },
    { img: phone("BUvdcdNo7sbTb2t4SQZJLOML2Y"), tag: "Light", t: "Notifications", alt: "Notifications in the light theme: booked, moving, an AV fault and an approved change" },
    { img: phone("HivI4xAFybztLPannOw1XDlSOAg"), tag: "Dark", t: "Book anything", alt: "What do you need? sheet in the dark theme: a desk, a meeting room, a parking bay, or just tell me" },
]

/* ---------- copy ---------- */

const COPY = {
    part1: {
        kicker: "The hard part",
        title: "How much should an AI do on its own?",
        text: "Booking a desk is easy. Letting software book it for you is not. The next four sections are about the rules behind Sync: when it acts by itself, when it asks, and how you can review and correct what it did.",
    },
    decides: {
        title: "How Sync decides",
        intro: "A changing day needs a new plan, not new permissions. This proposed loop separates the agent’s judgement from the rules that constrain its actions.",
        mapCaption: "What Sync reads, how it decides, and what you see as a result.",
        askTitle: "Whatever your setting, Sync always asks when",
        asks: ["It's in another building", "It costs money", "Other people are affected", "It's not one of your office days", "The context is uncertain"],
        matrixCaption: "The same situation leads to a different result depending on the setting you chose.",
    },
    work: {
        title: "Showing its work",
        intro: "An assistant that works silently feels like a black box. So Sync always shows three things: what it's doing, when it needs you, and what it did.",
        rows: [
            { t: "You can watch it work", d: "Live steps show progress, such as “Finding a desk near your team”. Cancel stops further work; completed actions stay in the log for review." },
            { t: "It asks before it commits", d: "When a rule says so, Sync pauses and hands you the decision before anything is booked, and tells you which rule made it ask." },
            { t: "Everything is written down", d: "The Activity log keeps each action and its reason, with recovery options you can check later." },
        ],
        note: "I used AG-UI, an open standard for how AI agents talk to apps, as a checklist. It lists everything an agent can do, so each of those moments got a clear place on screen.",
    },
    control: {
        title: "You stay in charge",
        intro: "Trust isn't one feature. It's having a clear answer to the four questions people ask about any assistant.",
        qa: [
            { q: "Why did it pick that?", a: "Tap a booking to see the relevant preferences, availability and alternatives. The confidence scores shown in the screens are illustrative, not calibrated." },
            { q: "Can I stop it?", a: "One switch pauses Sync. It stops acting on its own, and your bookings stay as they are." },
            { q: "Can I take it back?", a: "The concept provides Undo before a booking starts. If a released space is no longer available, recovery must offer alternatives instead of promising an exact reversal." },
            { q: "Can it go beyond what I allowed?", a: "The design keeps permission changes explicit: only you can widen its limits. Feedback changes preferences, not what Sync is allowed to do." },
        ],
    },
    auto: {
        title: "Full auto, with limits",
        intro: "Some people want to hand over completely. Full auto is for them. It still reports everything it does, and still asks on the big calls.",
        timeline: [
            { time: "6:31 AM", t: "Planned overnight", d: "A lock-screen summary lists what Sync booked while you slept." },
            { time: "1:01 PM", t: "The meeting moves, the room follows", d: "Sync books a new room, lets the old one go, then tells you what changed and why." },
            { time: "Thursday", t: "A call it won't make alone", d: "A 12-person workshop only fits in another building, so even Full auto waits for you." },
            { time: "Any time", t: "One tap back", d: "Review every action in “What I did”, with Undo where reversal is still possible." },
        ],
    },
    part2: {
        kicker: "Reality check",
        title: "Does it hold up when things go wrong?",
        text: "The concept also explores failure, recovery and an interactive prototype. These scenarios still need validation with workplace users.",
    },
    edges: {
        title: "When things go wrong",
        intro: "The moments that break trust are the ones where something fails. Each one got a clear, helpful screen instead of an error message.",
        rows: [
            { icon: "search_off", p: "No desks are free", a: "Sync suggests another day or floor. If you delegate the search, it can watch for a match within your limits and ask before making a wider change." },
            { icon: "build", p: "A room breaks", a: "A notification explains the problem, with a replacement already held. Six people are affected, so it waits for your OK." },
            { icon: "timer", p: "You don't show up", a: "The hold counts down, then the desk goes back to people who need it." },
            { icon: "cloud_off", p: "The connection drops", a: "Home shows your saved plan and what still works. Pending changes need a fresh availability and permission check when the connection returns." },
        ],
    },
    product: {
        title: "From Figma to an interactive prototype",
        intro: "I used Claude Code with the Figma MCP to take Sync from screens to an interactive web prototype. Agent behavior and booking data are simulated throughout. It demonstrates the proposed interaction, with no live AI model or booking integrations.",
        stats: [
            { k: "Interactive flows", v: "explore sign-up, booking and autonomy settings" },
            { k: "Light + dark", v: "themes, checked for readable contrast" },
            { k: "Simulated data", v: "demonstrates proposed behavior; no live integrations" },
        ],
        cta: "Try the live prototype",
    },
    learn: {
        title: "What I learned",
        intro: "This sprint produced a design concept and a simulated prototype. Desk research shaped the scenarios; real-world reliability and usability remain to be validated.",
        items: [
            { t: "Design the permission, then the screen.", d: "Designing an agent shifted my focus from the steps a person takes to the actions software may take for them. I made autonomy explicit for desks, rooms and parking, with exceptions that still ask." },
            { t: "Background work needs a visible record.", d: "Microsoft’s Agent UX principles helped me treat status, reasons and history as part of the main flow. “Why this desk” sits beside the recommendation; Activity keeps decisions available for review." },
            { t: "Recovery is more than an Undo button.", d: "HAX’s correction guidance pushed me to design edit, pause and manual takeover. A released room can be taken by someone else, so recovery must offer another option when exact reversal is impossible." },
            { t: "A prototype makes the next questions clearer.", d: "Anthropic’s distinction between workflows and agents helped separate flexible planning from fixed booking checks. The simulated prototype explores that interaction; the next step is testing comprehension, recovery and permission boundaries with workplace users." },
        ],
    },
}

/* Compact, shared evidence blocks. All copy remains selectable and responsive. */
function SyncEvidence({ kind, mobile = false }: { kind: "glance" | "decision" | "references" | "validation"; mobile?: boolean }) {
    const target = (name: string) => "#" + (mobile ? "scm-" : name === "meet" ? "sc-" : "sa-") + name
    return <div className="sx"><style>{EVIDENCE_CSS}</style>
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

function Ms(p: { name: string }) {
    return <span className="sa-ms" aria-hidden="true">{p.name}</span>
}

function Section(p: { n: number; id: string; title: string; intro: React.ReactNode; children: React.ReactNode }) {
    return (
        <section className="sa-sec" aria-labelledby={p.id}>
            <p className="sa-num" aria-hidden="true">({String(p.n).padStart(2, "0")})</p>
            <div className="sa-col">
                <h2 id={p.id} className="sa-h2">{p.title}</h2>
                <p className="sa-intro">{p.intro}</p>
                {p.children}
            </div>
        </section>
    )
}

function Part(p: { kicker: string; title: string; text: string }) {
    return (
        <div className="sa-part" role="note">
            <p className="sa-part-k">{p.kicker}</p>
            <p className="sa-part-t">{p.title}</p>
            <p className="sa-part-d">{p.text}</p>
        </div>
    )
}

function Shots(p: { label: string; shots: Shot[] }) {
    return (
        <ol className={"sa-shots sa-shots-" + p.shots.length} aria-label={p.label}>
            {p.shots.map((s, i) => (
                <li key={s.t} className="sa-shot">
                    <img className="sa-phone" src={s.img.src} srcSet={srcSet(s.img)} sizes="240px" width={s.img.w} height={s.img.h} alt={s.alt} loading="lazy" decoding="async" />
                    {s.tag && <p className="sa-tag">{s.tag}</p>}
                    <h3 className="sa-shot-t">
                        <span className="sa-sr">{`${i + 1} of ${p.shots.length}: `}</span>
                        {s.t}
                    </h3>
                </li>
            ))}
        </ol>
    )
}

function Figure(p: { img: Img; alt: string; caption: string }) {
    return (
        <figure className="sa-fig">
            <img className="sa-img" src={p.img.src} srcSet={srcSet(p.img)} sizes="(min-width: 1200px) 1020px, 100vw" width={p.img.w} height={p.img.h} alt={p.alt} loading="lazy" decoding="async" />
            <figcaption className="sa-cap">{p.caption}</figcaption>
        </figure>
    )
}

interface SyncAgenticProps {
    startNumber?: number
    accent?: string
    ink?: string
    liveUrl?: string
    showChapters?: boolean
    [key: string]: any
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function SyncAgentic(props: SyncAgenticProps) {
    const {
        startNumber = 10,
        accent = "rgb(10, 92, 224)",
        ink = "rgb(23, 24, 28)",
        liveUrl = "https://sync-web-phi.vercel.app",
        showChapters = true,
    } = props
    const img = (key: string): Img => {
        const d = DEFAULT_IMAGES[key]
        const o = props[key]
        return o && o.src ? { src: o.src, w: d.w, h: d.h } : d
    }
    const liveLabel = liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    const C = COPY
    let n = startNumber - 1
    const next = () => ++n

    return (
        <div className="sa-root">
            <style>{FONTS}</style>
            <style>{css(accent, ink)}</style>

            {showChapters && <Part {...C.part1} />}

            <Section n={next()} id="sa-decides" title={C.decides.title} intro={C.decides.intro}>
                <p className="sync-source-note">Design decision · <a href="https://www.anthropic.com/engineering/building-effective-agents" target="_blank" rel="noopener noreferrer">Anthropic: Building effective agents ↗</a> informed the feedback loop. Flexible planning stays separate from fixed permission and availability checks.</p>
                <SyncEvidence kind="decision" />
            </Section>

            <Section n={next()} id="sa-work" title={C.work.title} intro={C.work.intro}>
                <ol className="sa-trio">
                    {C.work.rows.map((r, i) => (
                        <li key={r.t} className="sa-trio-i">
                            <span className="sa-trio-n" aria-hidden="true">{i + 1}</span>
                            <h3 className="sa-t">{r.t}</h3>
                            <p className="sa-b">{r.d}</p>
                        </li>
                    ))}
                </ol>
                <Shots label="Showing its work, 3 screens" shots={WORK_SHOTS} />
                <p className="sa-aside"><Ms name="info" /><span>Microsoft’s Agent UX principles informed the visible status and Activity record. I explain choices through relevant inputs and outcomes, with details available when needed.</span></p>
            </Section>

            <Section n={next()} id="sa-control" title={C.control.title} intro={C.control.intro}>
                <ul className="sa-qa">
                    {C.control.qa.map((x) => (
                        <li key={x.q} className="sa-qa-i">
                            <h3 className="sa-q">“{x.q}”</h3>
                            <p className="sa-a">{x.a}</p>
                        </li>
                    ))}
                </ul>
                <Shots label="Staying in charge, 3 screens" shots={CONTROL_SHOTS} />
                <p className="sync-source-note">Design decision · <a href="https://www.microsoft.com/en-us/haxtoolkit/guideline/support-efficient-correction/" target="_blank" rel="noopener noreferrer">Microsoft HAX: support efficient correction ↗</a> informed pause, edit and recovery. Undo is offered only when reversal is possible.</p>
            </Section>

            <Section n={next()} id="sa-auto" title={C.auto.title} intro={C.auto.intro}>
                <ol className="sa-time">
                    {C.auto.timeline.map((s) => (
                        <li key={s.time} className="sa-time-i">
                            <span className="sa-time-dot" aria-hidden="true" />
                            <p className="sa-time-k">{s.time}</p>
                            <h3 className="sa-t">{s.t}</h3>
                            <p className="sa-b">{s.d}</p>
                        </li>
                    ))}
                </ol>
                <Shots label="Full auto, 4 screens" shots={AUTO_SHOTS} />
            </Section>

            {showChapters && <Part {...C.part2} />}

            <Section n={next()} id="sa-edges" title={C.edges.title} intro={C.edges.intro}>
                <ul className="sa-rows">
                    {C.edges.rows.map((r) => (
                        <li key={r.p} className="sa-row">
                            <p className="sa-row-p"><Ms name={r.icon} /><span>{r.p}</span></p>
                            <span className="sa-row-arrow sa-ms" aria-hidden="true">arrow_forward</span>
                            <p className="sa-row-a"><span className="sa-sr">What Sync does: </span>{r.a}</p>
                        </li>
                    ))}
                </ul>
                <Shots label="When things go wrong, 4 screens" shots={EDGE_SHOTS} />
            </Section>

            <Section n={next()} id="sa-product" title={C.product.title} intro={C.product.intro}>
                <div className="sa-cta">
                    <ul className="sa-stats">
                        {C.product.stats.map((s) => (
                            <li key={s.k}>
                                <strong>{s.k}</strong>
                                <span>{s.v}</span>
                            </li>
                        ))}
                    </ul>
                    <a className="sa-btn" href={liveUrl} target="_blank" rel="noopener noreferrer">
                        {C.product.cta}
                        <Ms name="arrow_outward" />
                        <span className="sa-sr"> at {liveLabel} (opens in a new tab)</span>
                    </a>
                </div>
                <Shots label="The working app in light and dark, 4 screens" shots={PRODUCT_SHOTS} />
            </Section>

            <Section n={next()} id="sa-learn" title={C.learn.title} intro={C.learn.intro}>
                <ol className="sa-learn">
                    {C.learn.items.map((l, i) => (
                        <li key={l.t} className="sa-learn-i">
                            <span className="sa-learn-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                            <div>
                                <h3 className="sa-learn-t">{l.t}</h3>
                                <p className="sa-b">{l.d}</p>
                            </div>
                        </li>
                    ))}
                </ol>
                <SyncEvidence kind="validation" />
            </Section>
        </div>
    )
}

function css(accent: string, ink: string) {
    return `
/* Shared case-study system (Breezy, Hot Wheels): seven type roles, 1160px column,
   84px number gutter, hairline + 48px between chapters, 24px between blocks. */
.sa-root{--accent:${accent};--ink:${ink};--ink-2:rgb(43,44,49);--muted:rgb(67,68,75);--line:rgb(226,232,242);--tint:rgb(234,241,255);--card:#fff;
  --type-section:30px;--type-subhead:21px;--type-lead:18px;--type-body:16px;--type-caption:14px;
  --copy-width:720px;--copy-wide:880px;--space-block:24px;--space-chapter:36px;
  width:100%;display:flex;flex-direction:column;position:relative;color:var(--ink);font-family:${BODY}}
@media (min-width:900px){.sa-root{--type-section:38px;--type-subhead:23px;--type-lead:20px;--type-body:18px;--type-caption:15px;--space-chapter:48px}}
.sa-root :where(h2,h3,p,ol,ul,li,figure){margin:0;padding:0}
.sa-root :where(ol,ul){list-style:none}
.sa-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.sa-ms{font-family:'Material Symbols Rounded';font-weight:400;font-style:normal;font-size:20px;line-height:1;letter-spacing:normal;text-transform:none;white-space:nowrap;direction:ltr;font-feature-settings:'liga';-webkit-font-smoothing:antialiased;color:var(--accent);flex:none}

.sa-sec{width:100%;max-width:1160px;margin:0 auto;box-sizing:border-box;padding:var(--space-chapter) 24px 0;display:grid;grid-template-columns:84px minmax(0,1fr);gap:0 16px}
.sa-sec::before{content:"";grid-column:1/-1;height:1px;background:var(--line);margin-bottom:var(--space-chapter)}
.sa-num{padding-top:8px;font-family:${BODY};font-weight:700;font-size:var(--type-lead);line-height:28px;color:var(--accent)}
.sa-col{min-width:0;display:flex;flex-direction:column;gap:var(--space-block)}
.sa-h2{font-family:${HEAD};font-weight:700;font-size:var(--type-section);line-height:1.18;letter-spacing:-0.025em;color:var(--ink)}
.sa-intro{font-family:${BODY};font-weight:500;font-size:var(--type-lead);line-height:1.5;color:var(--ink);max-width:var(--copy-width)}
.sa-t{font-family:${BODY};font-weight:600;font-size:18px;line-height:1.35;letter-spacing:-0.01em;color:var(--ink)}
.sa-b{font-family:${BODY};font-size:16px;line-height:1.58;color:var(--ink-2)}

/* chapter band: sits on the same grid as the sections */
.sa-part{position:relative;overflow:hidden;box-sizing:border-box;width:calc(100% - 48px);max-width:1112px;margin:var(--space-chapter) auto 0;padding:48px 48px 48px 124px;border-radius:24px;background:linear-gradient(135deg,rgb(228,238,255) 0%,rgb(243,247,255) 70%);border:1px solid rgb(214,226,250);color:var(--ink);display:flex;flex-direction:column;gap:12px}
.sa-part::after{content:"";position:absolute;right:-120px;top:-160px;width:520px;height:520px;border-radius:50%;background:radial-gradient(closest-side,${accent},transparent);opacity:.14;pointer-events:none;z-index:0}
.sa-part > *{position:relative;z-index:1}
.sa-part-k{font-family:${BODY};font-weight:700;font-size:var(--type-caption);letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.sa-part-t{font-family:${HEAD};font-weight:700;font-size:var(--type-section);line-height:1.18;letter-spacing:-0.025em;max-width:var(--copy-wide)}
.sa-part-d{font-weight:500;font-size:var(--type-lead);line-height:1.5;color:var(--ink-2);max-width:var(--copy-width)}

/* figures */
.sa-fig{display:flex;flex-direction:column;gap:12px}
.sa-img{width:100%;height:auto;display:block;border-radius:20px;background:rgb(247,249,252)}
.sa-cap{font-size:var(--type-caption);line-height:1.5;color:var(--muted)}

/* always-ask chips */
.sa-asks{display:flex;flex-direction:column;gap:14px;padding:20px 24px;border-radius:18px;background:var(--tint)}
.sa-asks-h{display:flex;align-items:center;gap:10px;font-weight:600;font-size:var(--type-body);color:rgb(23,58,130)}
.sa-chips{display:flex;flex-wrap:wrap;gap:10px}
.sa-chip{padding:8px 14px;border-radius:999px;background:#fff;font-size:var(--type-caption);font-weight:500;color:var(--ink);box-shadow:0 1px 2px rgba(16,24,40,.06)}

/* numbered trio */
.sa-trio{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:1px solid var(--line)}
.sa-trio-i{display:flex;flex-direction:column;gap:8px;padding:24px 24px 4px 0}
.sa-trio-i + .sa-trio-i{padding-left:24px;border-left:1px solid var(--line)}
.sa-trio-n{width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;font-family:${BODY};font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;margin-bottom:6px}

/* phone rows */
.sa-shots{display:grid;gap:24px;padding:36px 28px 32px;border-radius:24px;background:rgb(244,246,250)}
.sa-shots-3{grid-template-columns:repeat(3,1fr)}
.sa-shots-4{grid-template-columns:repeat(4,1fr)}
.sa-shot{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px}
.sa-phone{width:100%;max-width:240px;height:auto;display:block;margin-bottom:12px;filter:drop-shadow(0 18px 28px rgba(12,18,36,.18))}
.sa-tag{font-family:${BODY};font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.sa-shot-t{font-family:${BODY};font-weight:600;font-size:var(--type-body);line-height:1.35;color:var(--ink)}

.sa-aside{display:flex;gap:12px;align-items:flex-start;padding:16px 20px;border-radius:14px;border:1px dashed rgb(190,205,235);font-size:var(--type-caption);line-height:1.55;color:var(--ink-2);max-width:var(--copy-wide)}

/* Q&A */
.sa-qa{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.sa-qa-i{display:flex;flex-direction:column;gap:10px;padding:24px 24px 26px;border-radius:18px;background:var(--card);box-shadow:0 3px 14px rgba(16,24,40,.05);border:1px solid rgb(236,238,242)}
.sa-q{font-family:${HEAD};font-weight:600;font-size:22px;line-height:1.4;letter-spacing:-0.01em;color:var(--accent)}
.sa-a{font-size:16px;line-height:1.58;color:var(--ink-2)}

/* timeline */
.sa-time{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;padding-top:28px}
.sa-time::before{content:"";position:absolute;left:8px;right:8px;top:7px;height:2px;background:linear-gradient(90deg,var(--accent),rgb(190,205,235))}
.sa-time-i{position:relative;display:flex;flex-direction:column;gap:6px}
.sa-time-dot{position:absolute;top:-28px;left:0;width:16px;height:16px;border-radius:50%;background:#fff;border:3px solid var(--accent);box-sizing:border-box}
.sa-time-k{font-family:${BODY};font-weight:700;font-size:var(--type-caption);color:var(--accent);margin-top:6px}

/* problem -> response rows */
.sa-rows{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.sa-row{display:grid;grid-template-columns:260px 32px 1fr;align-items:center;gap:16px;padding:18px 0;border-bottom:1px solid var(--line)}
.sa-row-p{display:flex;align-items:center;gap:12px;font-weight:600;font-size:18px;color:var(--ink)}
.sa-row-p .sa-ms{width:40px;height:40px;border-radius:12px;background:rgb(253,238,237);color:rgb(209,84,76);display:flex;align-items:center;justify-content:center}
.sa-row-arrow{color:rgb(170,178,192)}
.sa-row-a{font-size:16px;line-height:1.58;color:var(--ink-2)}

/* product CTA */
.sa-cta{display:flex;align-items:center;justify-content:space-between;gap:32px;padding:28px 32px;border-radius:20px;background:var(--tint);border:1px solid rgb(214,226,250);color:var(--ink)}
.sa-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;flex:1}
.sa-stats li{display:flex;flex-direction:column;gap:4px}
.sa-stats strong{font-family:${HEAD};font-weight:700;font-size:22px;line-height:1.2;letter-spacing:-.3px}
.sa-stats span{font-size:var(--type-caption);line-height:1.45;color:var(--ink-2)}
.sa-btn{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 22px;border-radius:999px;background:var(--accent);color:#fff;font-weight:600;font-size:16px;text-decoration:none;transition:transform .15s ease}
.sa-btn .sa-ms{color:#fff}
.sa-btn:hover{transform:translateY(-1px)}
.sa-root a:focus-visible{outline:3px solid var(--accent);outline-offset:3px}

/* learnings */
.sa-learn{display:flex;flex-direction:column}
.sa-learn-i{display:grid;grid-template-columns:72px 1fr;gap:16px;padding:24px 0;border-top:1px solid var(--line)}
.sa-learn-n{font-family:${HEAD};font-weight:700;font-size:var(--type-section);line-height:1;color:rgb(200,214,240)}
.sa-learn-t{font-family:${BODY};font-weight:600;font-size:var(--type-subhead);line-height:1.32;letter-spacing:-0.015em;color:var(--ink);margin-bottom:6px}
.sa-learn .sa-b{font-size:var(--type-body);max-width:var(--copy-width)}

@media (max-width:1199px){
  .sa-shots-4{grid-template-columns:repeat(2,1fr)}
  .sa-time{grid-template-columns:1fr 1fr;row-gap:40px;padding-top:0}
  .sa-time::before,.sa-time-dot{display:none}
  .sa-time-i{border-top:2px solid var(--accent);padding-top:14px}
  .sa-row{grid-template-columns:220px 32px 1fr}
  .sa-cta{flex-direction:column;align-items:flex-start}
}
@media (max-width:809px){
  .sa-sec{grid-template-columns:1fr;padding:var(--space-chapter) 16px 0}
  .sa-num{padding:0 0 8px}
  .sa-part{width:calc(100% - 32px);padding:32px 24px}
  .sa-trio,.sa-qa,.sa-shots-3,.sa-time,.sa-stats{grid-template-columns:1fr}
  .sa-trio-i + .sa-trio-i{padding-left:0;border-left:0;border-top:1px solid var(--line)}
  .sa-row{grid-template-columns:1fr;gap:8px}
  .sa-row-arrow{display:none}
  .sa-learn-i{grid-template-columns:1fr}
  .sa-img{border-radius:12px}
}
@media (prefers-reduced-motion:reduce){.sa-btn{transition:none}}

/* Same Hot Wheels roles as Sync's first nine sections; preserve all section layouts. */
.sa-root{--type-section:30px;--type-subhead:21px;--type-lead:19px;--type-body:16px;--type-caption:15px;--copy-width:680px;--space-block:28px;--space-chapter:48px;--space-head:28px}
@container sc (min-width:700px){.sa-root{--type-section:34px;--type-subhead:22px;--type-lead:20px;--type-body:17px;--type-caption:16px;--space-block:32px;--space-chapter:64px;--space-head:36px}}
@container sc (min-width:900px){.sa-root{--type-section:40px;--type-subhead:24px;--type-lead:21px;--type-body:18px;--space-chapter:72px;--space-head:40px}}
.sa-h2,.sa-part-t{line-height:1.15;letter-spacing:-.03em}.sa-h2{margin-bottom:calc(var(--space-head) - var(--space-block));scroll-margin-top:90px}.sa-intro,.sa-part-d{font-weight:400;line-height:1.55;color:var(--ink-2)}.sa-t,.sa-row-p{font-size:var(--type-body);line-height:1.35}.sa-b,.sa-a,.sa-row-a{font-size:var(--type-caption);line-height:1.55}.sa-cap{line-height:1.55}.sa-q{font-family:${BODY};font-size:var(--type-lead);font-weight:500;line-height:1.5;letter-spacing:0}.sa-num{font-size:13px;line-height:1;letter-spacing:.04em}.sa-learn .sa-b{line-height:1.65}

/* The agent sections are siblings of .sc: they need their own sizing reset. */
.sa-root,.sa-root *,.sa-root *::before,.sa-root *::after{box-sizing:border-box}
.sa-root{min-width:0;max-width:1160px;margin:0 auto;container:sa / inline-size}
:where(.sa-col)>*{min-width:0;max-width:100%}
.sa-root :where(p,h2,h3,span){overflow-wrap:break-word}
.sa-trio,.sa-shots-3,.sa-stats{grid-template-columns:repeat(3,minmax(0,1fr))}
.sa-shots-4,.sa-time{grid-template-columns:repeat(4,minmax(0,1fr))}
.sa-qa{grid-template-columns:repeat(2,minmax(0,1fr))}
.sa-root :where(li,div){min-width:0}
.sa-part{width:calc(100% - 148px);max-width:1012px;margin-left:auto;margin-right:24px;padding:36px}
@container sa (max-width:1099.98px){.sa-sec{grid-template-columns:1fr}.sa-num{padding:0 0 8px}.sa-part{width:calc(100% - 48px);margin-right:24px;padding:32px}.sa-shots-4,.sa-time{grid-template-columns:repeat(2,minmax(0,1fr))}.sa-cta{flex-direction:column;align-items:stretch}.sa-row{grid-template-columns:200px 24px minmax(0,1fr)}}
@container sa (max-width:699.98px){.sa-sec{padding-left:16px;padding-right:16px}.sa-part{width:calc(100% - 32px);margin-right:16px;padding:24px}.sa-trio,.sa-qa,.sa-time,.sa-stats,.sa-shots-3{grid-template-columns:1fr}.sa-row{grid-template-columns:1fr}.sa-row-arrow{display:none}.sa-learn-i{grid-template-columns:36px minmax(0,1fr)}}

.sync-source-note{font:400 15px/1.6 'Schibsted Grotesk',sans-serif;color:#536174;max-width:680px}
.sync-source-note a{color:#0a53c6;text-underline-offset:3px}
.sync-appendix{border-block:1px solid #d6e2f5;padding:20px 0;margin-top:24px}
.sync-appendix summary{cursor:pointer;font:600 18px/1.45 'Schibsted Grotesk',sans-serif;color:#174d99}
.sync-appendix summary:focus-visible{outline:3px solid #0a5ce0;outline-offset:4px}
.sync-appendix-content{display:flex;flex-direction:column;gap:24px;margin-top:24px;min-width:0}
`
}

addPropertyControls(SyncAgentic, {
    startNumber: { type: ControlType.Number, title: "First number", defaultValue: 10, min: 1, max: 30, step: 1, displayStepper: true },
    showChapters: { type: ControlType.Boolean, title: "Chapter bands", defaultValue: true },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "rgb(10, 92, 224)" },
    ink: { type: ControlType.Color, title: "Text", defaultValue: "rgb(23, 24, 28)" },
    liveUrl: { type: ControlType.String, title: "Prototype URL", defaultValue: "https://sync-web-phi.vercel.app" },
    systemMap: { type: ControlType.ResponsiveImage, title: "System map" },
    matrix: { type: ControlType.ResponsiveImage, title: "Decision matrix" },
})


