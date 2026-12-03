"use client"
// Race It Home v3: the Hot Wheels case study as ONE responsive component.
// Layout system (27 Sep 2026, final): seven type roles, one spacing scale, one card, one panel,
// one callout, one pill. Modelled on long-form case studies by Karolis Kosas and Andrew Couldwell:
// few type sizes with big steps, identical gaps for identical elements, text on white, and selective
// scroll reveals. The hero banner loop, control tabs and chapter rail keep their existing motion.
import * as React from "react"
import { useEffect, useRef, useState, startTransition } from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"

import { CSS } from "@/components/framer/RaceItHomeV3Styles"
import { WaitSection } from "@/components/framer/RaceItHomeWait"
// @ts-ignore Framer code component module
import CaseStudyDetails from "@/components/framer/CaseStudyDetails"
import {
    PAGE_CSS,
    type RaceItHomeCodedPageProps,
    FU,
    img,
    CLOUD,
    vid,
    LIVE,
    VIBHA_SPARK,
    DISCOVERY_CHANCE,
    DISCOVERY_NOTIFICATION,
    CLOSING_HIGH_FIVE,
    REFLECTION_ART,
    TUG_VIDEO,
    ART,
    CHAPTERS,
    d,
    Sec,
    Sub,
    Take,
    Beat,
    replay,
    Phone,
    type Shot,
    Phones,
    Count,
    SkuChart,
    Chain,
    useOnScreen,
    isStill,
    reducedMotion,
    SURVEY,
    PRINCIPLES,
    useCountUp,
    SurveyCard,
    PrincipleArt,
    EVIDENCE,
    CONTROLS,
    CAMERA,
    CLEAN_SHOTS,
    BARS,
    WORKFLOW,
    OUTCOMES,
    TEST,
    EVOLUTION,
    MATCH,
    LAYERS,
    PROOF,
    FUNNEL,
    LEARNINGS,
    HERO,
    HERO_PHONES,
    LOGO_URL,
    LOGO_MASK,
    SPEED,
    BANNER_CSS,
    HeroBanner,
    ControlLab,
    ProofStat,
    FUNNEL_CSS,
    FunnelTable,
    StatusIcons,
    LivePhone,
    RAIL_CSS,
    FLOAT_CSS,
    toTop,
    Floating,
    playWhenAllowed,
} from "@/components/framer/RaceItHomeV3Parts"

// "How we built it" now sits after the learnings, so chapters 11–14 shift. Relabel them here
// (same array the chapter rail reads) instead of editing RaceItHomeV3Parts.
CHAPTERS.splice(10, 4, ["11", "Feedback"], ["12", "Business case"], ["13", "Learnings and next"], ["14", "The build"])

const CAMERA_HANDS_CSS = `
.rh-camera-frame{position:relative;isolation:isolate;padding-bottom:78px}
.rh-camera-frame>.rh-sub,.rh-camera-frame>.rh-phones{position:relative;z-index:1}
.rh-camera-frame>.rh-phones{margin-top:8px}
.rh-camera-em{color:inherit;font-weight:800;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.rh-camera-hand{position:absolute;z-index:2;width:196px;height:196px;background-image:url("/media/images/CWTCo7jOpTIxZVM7okm4C5sXTUQ.webp");background-size:200% 100%;background-repeat:no-repeat;pointer-events:none}
.rh-camera-hand-left{left:-84px;bottom:-26px;background-position:left center}
.rh-camera-hand-right{right:-50px;top:56px;background-position:right center}
@media(max-width:800px){
  .rh-camera-frame{padding-bottom:58px}
  .rh-camera-hand{width:128px;height:128px}
  .rh-camera-hand-left{left:-28px;bottom:-8px}
  .rh-camera-hand-right{right:-18px;top:30px}
}
`

/* Blinkit's own Hot Wheels moment: a small card that opens the film in a pop-up, so the
   "Why Blinkit" section stays the same length. Portalled to <body> so position: fixed is
   never trapped by a transformed Framer ancestor. */
const FILM_ID = "gaTWd2drFes"
const FILM_CSS = `
.rh-film{display:flex;align-items:center;gap:16px;width:100%;max-width:520px;margin:0;padding:10px 18px 10px 10px;border:1px solid var(--line,#e6e8eb);border-radius:16px;background:#fff;text-align:left;font:inherit;color:inherit;cursor:pointer;transition:border-color .2s,box-shadow .2s,transform .2s}
.rh-film:hover{border-color:#F8CB46;box-shadow:0 10px 24px -14px rgba(0,0,0,.35);transform:translateY(-1px)}
.rh-film:focus-visible{outline:3px solid #F8CB46;outline-offset:3px}
.rh-film-thumb{position:relative;flex:none;width:64px;height:84px;border-radius:10px;overflow:hidden;background:#111}
.rh-film-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.rh-film-thumb i{position:absolute;inset:0;display:grid;place-items:center;background:rgba(0,0,0,.22)}
.rh-film-thumb svg{width:26px;height:26px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.4))}
.rh-film-copy{display:flex;flex-direction:column;gap:4px;min-width:0}
.rh-film-copy b{font:600 17px/1.3 'Schibsted Grotesk',sans-serif;color:var(--ink,#111)}
.rh-film-copy small{font:400 14px/1.4 'Schibsted Grotesk',sans-serif;color:var(--muted,#697079)}
.rh-film-modal{position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;background:rgba(10,12,16,.84);animation:rh-film-in .2s ease}
.rh-film-box{width:min(calc(100vw - 48px),calc(78vh * 9 / 16));aspect-ratio:9/16;border-radius:18px;overflow:hidden;background:#000;box-shadow:0 30px 80px rgba(0,0,0,.5)}
.rh-film-box iframe{width:100%;height:100%;border:0;display:block}
.rh-film-close{position:fixed;top:16px;right:16px;width:44px;height:44px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#fff;color:#111;cursor:pointer}
.rh-film-close:focus-visible{outline:3px solid #F8CB46;outline-offset:3px}
.rh-film-src{font:500 13px/1.4 'Schibsted Grotesk',sans-serif;color:rgba(255,255,255,.8);text-decoration:underline;text-underline-offset:3px}
.rh-film-wrap{position:relative;display:block;width:100%;max-width:520px}
.rh-film-peek{position:absolute;z-index:6;left:10px;bottom:calc(100% + 12px);width:180px;aspect-ratio:9/16;margin:0;border-radius:16px;overflow:hidden;background:#111;box-shadow:0 24px 48px -16px rgba(0,0,0,.45),0 0 0 3px #fff;opacity:0;transform:translateY(8px) scale(.96);transform-origin:bottom left;transition:opacity .2s ease,transform .2s ease;pointer-events:none}
.rh-film-peek img{width:100%;height:100%;object-fit:cover;display:block}
.rh-film-wrap:hover .rh-film-peek,.rh-film-wrap:focus-within .rh-film-peek{opacity:1;transform:none}
@media (hover:none){.rh-film-peek{display:none}}
@keyframes rh-film-in{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.rh-film,.rh-film-modal,.rh-film-peek{transition:none;animation:none}}
`

function BlinkitFilm() {
    const [open, setOpen] = useState(false)
    const opener = useRef<HTMLButtonElement>(null)
    const closer = useRef<HTMLButtonElement>(null)
    useEffect(() => {
        if (!open) return
        closer.current?.focus()
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false)
        }
        window.addEventListener("keydown", onKey)
        const overflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        return () => {
            window.removeEventListener("keydown", onKey)
            document.body.style.overflow = overflow
            opener.current?.focus()
        }
    }, [open])
    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: FILM_CSS }} />
            <span className="rh-film-wrap">
            <span className="rh-film-peek" aria-hidden="true">
                <img src="/media/images/3RCpip8nXtwd9BT4pQ5pe8ZGE.webp" alt="" loading="lazy" />
            </span>
            <button type="button" ref={opener} className="rh-film rv" aria-haspopup="dialog" onClick={() => setOpen(true)}>
                <span className="rh-film-thumb">
                    <img src={`https://i.ytimg.com/vi/${FILM_ID}/hqdefault.jpg`} alt="" loading="lazy" />
                    <i aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l11-6.5z" /></svg>
                    </i>
                </span>
                <span className="rh-film-copy">
                    <span className="rh-kicker">And not to forget · Children’s Day 2025</span>
                    <b>Blinkit’s own Hot Wheels campaign</b>
                    <small>How many Hot Wheels fit in a bus stop? Watch the film.</small>
                </span>
            </button>
            </span>
            {open && typeof document !== "undefined" && createPortal(
                <div className="rh-film-modal" role="dialog" aria-modal="true" aria-label="Blinkit × Hot Wheels Children’s Day film" onClick={() => setOpen(false)}>
                    <button type="button" ref={closer} className="rh-film-close" aria-label="Close video" onClick={() => setOpen(false)}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                    </button>
                    <div className="rh-film-box" onClick={(e) => e.stopPropagation()}>
                        <iframe loading="lazy"
                            src={`https://www.youtube-nocookie.com/embed/${FILM_ID}?autoplay=1&rel=0&playsinline=1`}
                            title="How many Hot Wheels fit in a bus stop?"
                            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                            allowFullScreen
                        />
                    </div>
                    <a className="rh-film-src" href={`https://www.youtube.com/shorts/${FILM_ID}`} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                        Video: Cassius Clyde Pereira on YouTube ↗
                    </a>
                </div>,
                document.body
            )}
        </>
    )
}

/* Chapter 07: where each of version 1's screens went. The five old screens on one side,
   each tagged with the number of the spot it became on the result screen (or "Cut"), and
   the final result screen on the other with those numbers pinned on it. */
const MERGE_CSS = `
.rh-mm{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:start}
@container rh (min-width:820px){.rh-mm{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:40px}}
.rh-mm-before{display:flex;flex-direction:column;gap:12px}
.rh-mm-old{display:grid;grid-template-columns:repeat(2,minmax(0,150px));gap:16px}
.rh-mm-shot{display:flex;flex-direction:column;align-items:center;gap:8px;margin:0;text-align:center}
.rh-mm-thumb{position:relative;width:100%;aspect-ratio:9/19.5;border-radius:12px;overflow:hidden;background:#eef0f2;border:1px solid var(--line,#e6e8eb)}
.rh-mm-thumb img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.rh-mm-shot.is-cut .rh-mm-thumb img{filter:grayscale(1);opacity:.45}
.rh-mm-shot.is-cut .rh-mm-thumb::after{content:"";position:absolute;inset:0;background:linear-gradient(to top right,transparent calc(50% - 1.5px),#d64545 calc(50% - 1.5px),#d64545 calc(50% + 1.5px),transparent calc(50% + 1.5px))}
.rh-mm-shot figcaption{font:600 12px/1.25 'Schibsted Grotesk',sans-serif;color:var(--ink,#1f1f1f)}
.rh-mm-tag{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;padding:0 8px;border-radius:13px;font:800 12px/1 'Schibsted Grotesk',sans-serif;background:#0C831F;color:#fff}
.rh-mm-shot.is-cut .rh-mm-tag{background:#fde8e8;color:#b42318}
.rh-mm-note{font:400 14px/1.45 'Schibsted Grotesk',sans-serif;color:var(--muted,#697079);margin:4px 0 0}
.rh-mm-after{display:grid;grid-template-columns:minmax(0,200px) minmax(0,1fr);gap:20px;align-items:center}
@container rh (max-width:520px){.rh-mm-after{grid-template-columns:minmax(0,1fr)}.rh-mm-phone{max-width:220px;margin:0 auto}}
.rh-mm-phone{position:relative}
.rh-mm-pin{position:absolute;z-index:3;width:24px;height:24px;margin:-12px 0 0 -12px;display:grid;place-items:center;border-radius:50%;background:#0C831F;color:#fff;font:800 12px/1 'Schibsted Grotesk',sans-serif;box-shadow:0 0 0 2px #fff,0 4px 10px rgba(0,0,0,.35);pointer-events:none}
.rh-mm-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.rh-mm-list li{display:grid;grid-template-columns:24px minmax(0,1fr);gap:10px;align-items:start;font:500 15px/1.4 'Schibsted Grotesk',sans-serif;color:var(--ink,#1f1f1f)}
.rh-mm-list li i{font-style:normal;width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:#0C831F;color:#fff;font:800 12px/1 'Schibsted Grotesk',sans-serif}
.rh-mm-list li small{display:block;font-weight:400;font-size:13px;color:var(--muted,#697079)}
`

const MERGE_OLD: [string, string, string][] = [
    ["N8JtgcmYpEYP2ouy0sezaxyY.webp", "Campaign overview", "Cut"],
    ["aA31EJwZ6g0T7tdzMFmFwlkrJo.webp", "Car selection", "Cut"],
]

// [number, left %, top %, old screen, where it went] on the final result screen
const MERGE_PINS: [string, number, number, string, string][] = [
    ["1", 82.3, 13.4, "Invite a friend", "Now the share button"],
    ["2", 19.1, 42.4, "Rewards", "Now one line"],
    ["3", 15.4, 60.1, "Leaderboard", "Now the top racers and your rank"],
]

function MergeMap() {
    return (
        <div className="rh-mm rv">
            <style dangerouslySetInnerHTML={{ __html: MERGE_CSS }} />
            <div className="rh-mm-before">
                <p className="rh-kicker c-muted">Cut · two screens</p>
                <div className="rh-mm-old">
                    {MERGE_OLD.map(([src, label, to]) => (
                        <figure className={"rh-mm-shot" + (to === "Cut" ? " is-cut" : "")} key={label}>
                            <div className="rh-mm-thumb">
                                <img src={img(src)} alt={label + (to === "Cut" ? ", cut" : ", moved to spot " + to)} loading="lazy" />
                            </div>
                            <figcaption>{label}</figcaption>
                            <span className="rh-mm-tag">{to === "Cut" ? "Cut" : "→ " + to}</span>
                        </figure>
                    ))}
                </div>
                <p className="rh-mm-note">The race now starts from Blinkit’s home banner. The other three moved onto the result screen.</p>
            </div>
            <div>
                <p className="rh-kicker">Now · one result screen</p>
                <div className="rh-mm-after" style={{ marginTop: 12 }}>
                    <div className="rh-mm-phone">
                        <Phone src={img("SGTzrERCM1qWvfVFcGxRY7L9Y.webp")} alt="The final result screen" />
                        {MERGE_PINS.map(([n, x, y]) => (
                            <span className="rh-mm-pin" key={n} style={{ left: x + "%", top: y + "%" }} aria-hidden="true">
                                {n}
                            </span>
                        ))}
                    </div>
                    <ol className="rh-mm-list">
                        {MERGE_PINS.map(([n, , , label, detail]) => (
                            <li key={n}>
                                <i aria-hidden="true">{n}</i>
                                <span>
                                    {label}
                                    <small>{detail}</small>
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    )
}

/* Chapter 13: the result screen before and after the reward fix, with the one line that
   changed boxed and labelled on each, so the difference reads at a glance. */
const RC_CSS = `
.rh-rc{display:grid;grid-template-columns:repeat(2,minmax(0,220px));justify-content:center;gap:clamp(20px,5vw,56px)}
.rh-rc figure{margin:0;display:flex;flex-direction:column;gap:12px}
.rh-rc-phone{position:relative}
.rh-rc-box{position:absolute;z-index:3;left:21%;top:36.9%;width:58%;height:6.6%;border-radius:8px;pointer-events:none}
.rh-rc-tag{position:absolute;z-index:4;left:50%;top:43.5%;transform:translate(-50%,-35%);white-space:nowrap;padding:4px 9px;border-radius:999px;font:800 11px/1.2 'Schibsted Grotesk',sans-serif;pointer-events:none;box-shadow:0 4px 10px rgba(0,0,0,.3)}
.rh-rc-before .rh-rc-box{border:2.5px solid #F04438;box-shadow:0 0 0 3px rgba(240,68,56,.25)}
.rh-rc-before .rh-rc-tag{background:#F04438;color:#fff}
.rh-rc-after .rh-rc-box{border:2.5px solid #F8CB46;box-shadow:0 0 0 3px rgba(248,203,70,.3)}
.rh-rc-after .rh-rc-tag{background:#F8CB46;color:#1f1f1f}
@container rh (max-width:480px){.rh-rc{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.rh-rc-tag{font-size:9px;padding:3px 7px}}
`

function RewardCompare() {
    const items: [string, string, string, string, string][] = [
        ["before", "Ji4C7QAR8EpKe6N8L37HLg6Rw.webp", "₹25 Blinkit Cash", "Before", "₹25 Blinkit Cash, claimed on another screen. Not tied to the car."],
        ["after", "SGTzrERCM1qWvfVFcGxRY7L9Y.webp", "10% off Hot Wheels · 24h", "After", "10% off Hot Wheels for 24 hours, on the same screen as Shop now."],
    ]
    return (
        <div className="rh-rc rv">
            <style dangerouslySetInnerHTML={{ __html: RC_CSS }} />
            {items.map(([k, src, tag, label, cap]) => (
                <figure className={"rh-fig rh-rc-" + k} key={k}>
                    <div className="rh-rc-phone">
                        <Phone src={img(src)} alt={label + " result screen"} />
                        <span className="rh-rc-box" aria-hidden="true" />
                        <span className="rh-rc-tag" aria-hidden="true">{tag}</span>
                    </div>
                    <figcaption>
                        <span className={"t-label " + (k === "before" ? "c-ink" : "c-green")}>{label}</span>
                        <span className="t-small">{cap}</span>
                    </figcaption>
                </figure>
            ))}
        </div>
    )
}

/* Chapter 13: the fix, shown on the rewards screen itself. Two boxes mark the discount
   ladder and the District Pass, numbered to match the notes beside the phone. */
const LADDER_CSS = `
.rh-lm{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,260px) minmax(0,1fr);gap:clamp(20px,3vw,40px);align-items:stretch}
.rh-lm-phone{position:relative;grid-column:2;grid-row:1}
.rh-lm-side{display:flex;flex-direction:column;min-width:0}
.rh-lm-side.is-left{grid-column:1;grid-row:1;text-align:right}
.rh-lm-side.is-right{grid-column:3;grid-row:1}
.rh-lm-side.is-left::before{content:"";flex:58}
.rh-lm-side.is-left::after{content:"";flex:22}
.rh-lm-side.is-right::before{content:"";flex:1}
.rh-lm-side.is-right::after{content:"";flex:0 0 2%}
.rh-lm-note>i{font-style:normal;display:inline-grid;place-items:center;width:28px;height:28px;margin-bottom:10px;border-radius:50%;background:#0C831F;color:#fff;font:800 13px/1 'Schibsted Grotesk',sans-serif}
.rh-lm-note.is-prize>i{background:#F8CB46;color:#1f1f1f}
.rh-lm-note .rh-kicker{margin:0 0 4px}
.rh-lm-note .t-h3{margin:0 0 6px}
.rh-lm-note .t-body{margin:0}
.rh-lm-box{position:absolute;z-index:3;border-radius:10px;pointer-events:none;border:2.5px solid #0C831F;box-shadow:0 0 0 3px rgba(12,131,31,.22)}
.rh-lm-box.is-prize{border-color:#F8CB46;box-shadow:0 0 0 3px rgba(248,203,70,.35)}
.rh-lm-n{position:absolute;z-index:4;width:24px;height:24px;margin:-12px 0 0 -12px;display:grid;place-items:center;border-radius:50%;background:#0C831F;color:#fff;font:800 12px/1 'Schibsted Grotesk',sans-serif;box-shadow:0 0 0 2px #fff,0 4px 10px rgba(0,0,0,.3);pointer-events:none}
.rh-lm-n.is-prize{background:#F8CB46;color:#1f1f1f}
@container rh (max-width:720px){
  .rh-lm{grid-template-columns:minmax(0,1fr);gap:22px}
  .rh-lm-phone{grid-column:1;grid-row:1;width:100%;max-width:240px;margin:0 auto}
  .rh-lm-side.is-left,.rh-lm-side.is-right{grid-column:1;grid-row:auto;text-align:left}
  .rh-lm-side::before,.rh-lm-side::after{display:none}
}
`

// [number, left %, top %, width %, height %, kicker, title, body, prize?]
const LADDER_MARKS: [string, number, number, number, number, string, string, string, boolean][] = [
    ["1", 2, 55.6, 96, 32.6, "Instant", "Points climb a discount ladder", "1,000 points unlocks 5% off every Hot Wheels car, up to 20% at 8,000. It lasts 24 hours.", false],
    ["2", 2.5, 89.4, 95, 8.4, "At the end", "Rank wins a District Pass", "The top 3 in each city, decided once when the three-day drop ends.", true],
]

function LadderMap() {
    const note = ([n, , , , , kicker, title, body, prize]: typeof LADDER_MARKS[number]) => (
        <div className={"rh-lm-side " + (prize ? "is-right" : "is-left")} key={n}>
            <div className={"rh-lm-note" + (prize ? " is-prize" : "")}>
                <i aria-hidden="true">{n}</i>
                <p className="rh-kicker">{kicker}</p>
                <p className="t-h3">{title}</p>
                <p className="t-body">{body}</p>
            </div>
        </div>
    )
    return (
        <div className="rh-lm rv">
            <style dangerouslySetInnerHTML={{ __html: LADDER_CSS }} />
            {note(LADDER_MARKS[0])}
            <div className="rh-lm-phone">
                <Phone src={img("nbBJp4DlZHXdtdUUzo2SaxNUqRI.webp")} alt="Rewards: the discount ladder and the District Pass" />
                {LADDER_MARKS.map(([n, x, y, w, h, , , , prize]) => (
                    <React.Fragment key={n}>
                        <span className={"rh-lm-box" + (prize ? " is-prize" : "")} style={{ left: x + "%", top: y + "%", width: w + "%", height: h + "%" }} aria-hidden="true" />
                        <span className={"rh-lm-n" + (prize ? " is-prize" : "")} style={{ left: x + "%", top: y + "%" }} aria-hidden="true">{n}</span>
                    </React.Fragment>
                ))}
            </div>
            {note(LADDER_MARKS[1])}
        </div>
    )
}

/* Edge cases for the race reward. Tap a case to see its screen. */
const WHAT_IF: [string, string, string][] = [
    ["…the cart already has items?", "The reward bar stays away. That spot belongs to the cart.", "cJQr5Ds4P1nWqJ3S1zfHxM.webp"],
    ["…they skip Shop now?", "Home shows it once. Then the listing stays quiet.", "5fOZTHVdumXWsS8iDorq2OLbc.webp"],
    ["…they race again on the same step?", "The 24 hours don’t extend. It’s a reason to buy, not to grind.", "6VPqOiuI7nCJKwiImwo1GAOPU.webp"],
    ["…they reach a higher step?", "The new percentage, and a fresh 24 hours.", "Rq1d1qUEla4hITcQoDlR6LKkU.webp"],
    ["…they open a car, then the cart?", "The bill takes off exactly what the card showed.", "IY17L3lw8WVt5IY5SpEkoD1t8zk.webp"],
    ["…24 hours pass?", "Prices go back to normal. The next race turns it on again.", "gz94U44hepttVuQsIYDYKSZWq8.webp"],
]

function WhatIf() {
    const [on, setOn] = useState(0)
    return (
        <div className="rh-whatif rv">
            <div className="rh-whatif-head">
                <div>
                    <p className="rh-wi-sticker" aria-label="Edge cases: what if">
                        <span>WHAT IF…?</span>
                    </p>
                    <p className="t-small">Six edge cases. Tap one to see the screen.</p>
                </div>
                <img className="rh-whatif-art" src={img("2Dsyxb34E2sw3aC3LYNlgzcjA.webp")} alt="" loading="lazy" />
            </div>
            <div className="rh-whatif-body">
                <div className="rh-whatif-phone">
                    <Phone src={img(WHAT_IF[on][2])} alt={WHAT_IF[on][0]} />
                </div>
                <ul className="rh-whatif-list">
                    {WHAT_IF.map(([t, b], i) => (
                        <li className="t-body" key={t}>
                            <button type="button" aria-pressed={on === i} onClick={() => startTransition(() => setOn(i))}>
                                <b>{t}</b>
                                <span>{b}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

/* Chapter 09: the three home sketches, each laid over the screen it became. The sketch shows
   first; once it is on screen the divider slides to the middle, and people can drag it. */
const SKETCH_CSS = `
.rh-sk{position:relative;display:block;width:100%;aspect-ratio:720/1558;overflow:hidden;background:#fff;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:ew-resize;outline:none}
.rh-sk:focus-visible{box-shadow:inset 0 0 0 3px #F8CB46}
.rh-sk .rh-sk-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;display:block;pointer-events:none;opacity:1}
.rh-sk-top{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--p)) 0 0);transition:clip-path .9s cubic-bezier(.2,.7,.2,1)}
.rh-sk-line{position:absolute;top:0;bottom:0;left:var(--p);width:2px;margin-left:-1px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.18);transition:left .9s cubic-bezier(.2,.7,.2,1);pointer-events:none}
.rh-sk.is-drag .rh-sk-top,.rh-sk.is-drag .rh-sk-line{transition:none}
.rh-sk-knob{position:absolute;top:50%;left:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:#fff;color:#1f1f1f;display:grid;place-items:center;box-shadow:0 4px 12px rgba(0,0,0,.3)}
.rh-sk-tag{position:absolute;bottom:10px;padding:5px 9px;border-radius:999px;font:700 11px/1 'Schibsted Grotesk',sans-serif;pointer-events:none}
.rh-sk-tag.is-sketch{left:10px;background:#1f1f1f;color:#fff}
.rh-sk-tag.is-built{right:10px;background:#F8CB46;color:#1f1f1f}
@media (prefers-reduced-motion:reduce){.rh-sk-top,.rh-sk-line{transition:none}}
`

// [sketch, the build it became, name, what happened to it]
const SKETCHES: [string, string, string, string][] = [
    ["EZQBppUKintJ2tMgLpcWvGtxk.webp", "QdlvcD38UxkJcc2Qf1oN0dUrs.webp", "Feature cards", "Five tiles. Built, it felt like a separate app."],
    ["ioppEEhNFnuquR5SNuA1T2IzrM.webp", "7IWeJpRGyjPWpzkTEzO8dLFIwPM.webp", "Countdown reveal", "One mystery car under a cover. Focused, but nothing to shop."],
    ["ZWJhViaeHIRpEtQPIsMwj5f10s.webp", "BmFddhv3aOAsahC3h3wKMBUNE.webp", "Artwork behind everything", "Closer, but the big timer and price cards didn’t look like Blinkit."],
]

function SketchCompare({ sketch, built, name }: { sketch: string; built: string; name: string }) {
    const [p, setP] = useState(100)
    const [drag, setDrag] = useState(false)
    const box = useRef<HTMLDivElement>(null)
    const touched = useRef(false)
    useEffect(() => {
        const el = box.current
        if (!el || isStill() || reducedMotion() || typeof IntersectionObserver === "undefined") return
        let timer: ReturnType<typeof setTimeout> | undefined
        const io = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return
            io.disconnect()
            timer = setTimeout(() => {
                if (!touched.current) setP(50)
            }, 900)
        }, { threshold: 0.6 })
        io.observe(el)
        return () => {
            io.disconnect()
            if (timer) clearTimeout(timer)
        }
    }, [])
    const at = (x: number) => {
        const r = box.current?.getBoundingClientRect()
        if (r) setP(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)))
    }
    return (
        <div
            ref={box}
            className={"rh-sk" + (drag ? " is-drag" : "")}
            style={{ ["--p" as any]: p + "%" }}
            role="slider"
            tabIndex={0}
            aria-label={name + ": sketch and build"}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(p)}
            aria-valuetext={Math.round(p) + "% sketch"}
            onPointerDown={(e) => {
                touched.current = true
                setDrag(true)
                e.currentTarget.setPointerCapture(e.pointerId)
                at(e.clientX)
            }}
            onPointerMove={(e) => {
                if (drag) at(e.clientX)
            }}
            onPointerUp={() => setDrag(false)}
            onPointerCancel={() => setDrag(false)}
            onKeyDown={(e) => {
                if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
                e.preventDefault()
                touched.current = true
                setP((v) => Math.max(0, Math.min(100, v + (e.key === "ArrowLeft" ? -10 : 10))))
            }}
        >
            <img className="rh-sk-img" src={img(built)} alt={name + ", as built"} loading="lazy" />
            <span className="rh-sk-tag is-built">Built</span>
            <div className="rh-sk-top">
                <img loading="lazy" decoding="async" className="rh-sk-img" src={img(sketch)} alt={name + ", the paper sketch"} />
                <span className="rh-sk-tag is-sketch">Sketch</span>
            </div>
            <span className="rh-sk-line" aria-hidden="true">
                <i className="rh-sk-knob">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg>
                </i>
            </span>
        </div>
    )
}

function SketchRow() {
    return (
        <div className="rh-phones rh-timeline" style={{ ["--n" as any]: 3, ["--m" as any]: 3, ["--pw" as any]: "220px" }}>
            <style dangerouslySetInnerHTML={{ __html: SKETCH_CSS }} />
            {SKETCHES.map(([sketch, built, name, cap], i) => (
                <figure className="rh-fig rv" key={name}>
                    <span className="rh-step-badge" style={{ ["--si" as any]: i }}>
                        {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="rh-phone">
                        <div className="rh-phone-screen">
                            <SketchCompare sketch={sketch} built={built} name={name} />
                        </div>
                    </div>
                    <figcaption>
                        <span className="t-label c-green">{name}</span>
                        <span className="t-small">{cap}</span>
                    </figcaption>
                </figure>
            ))}
        </div>
    )
}

/* ---------- component ---------- */

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function RaceItHomeV3(props: RaceItHomeCodedPageProps) {
    const ref = useRef<HTMLDivElement>(null)
    const demo = props.demoUrl
    const [attempt, setAttempt] = useState(0)
    const still = isStill()
    const tug = useRef<HTMLVideoElement>(null)
    // React sets muted as a property, not an attribute, and iOS Safari only autoplays when the
    // attribute is there. Set both, then start it (unless the viewer prefers reduced motion).
    useEffect(() => {
        if (!reducedMotion()) playWhenAllowed(tug.current)
    }, [])
    useEffect(() => {
        if (still || reducedMotion() || typeof IntersectionObserver === "undefined") return
        const root = ref.current
        if (!root) return
        const nodes = Array.from(root.querySelectorAll<HTMLElement>(
            '.rh-ch[data-ch="04"] .rh-ch-head, .rh-ch[data-ch="08"] .rh-ch-head, .rh-ch[data-ch="11"] .rh-ch-head, .rh-ch[data-ch="11"] .rh-q, .rh-ch[data-ch="13"] .rh-ch-head, .rv-go'
        ))
        nodes.forEach((node) => node.classList.add("rh-reveal"))
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return
                entry.target.classList.add("rh-in")
                observer.unobserve(entry.target)
            })
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 })
        nodes.forEach((node) => observer.observe(node))
        return () => observer.disconnect()
    }, [still])
    const jump = (e: React.MouseEvent, n: string) => {
        const el = ref.current?.querySelector<HTMLElement>("#rh-ch-" + n)
        if (!el) return
        e.preventDefault()
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: reducedMotion() ? "auto" : "smooth" })
    }

    return (
        <div className="rih-page" style={props.style}>
            <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
            <div className="rh-shell">
                <style dangerouslySetInnerHTML={{ __html: CSS }} />
                <article className={"rh" + (still ? " rh-still" : "")} ref={ref} aria-label="Race It Home case study">
                    <Floating root={ref} />
                    <header className="rh-hero" id="rh-overview">
                        <HeroBanner />
                        <div className="rh-hero-grid">
                            <div className="rh-hero-main" style={{ gridColumn: "1 / -1" }}>
                                <p className="rh-kicker rh-hero-kicker">
                                    Race It Home
                                </p>
                                <h1 className="t-display">
                                    What if you could race a Hot Wheels car without opening the pack?
                                </h1>
                                <p className="t-lead">
                                    An AR racing concept for Hot Wheels collectors and players, designed around a product drop.
                                </p>
                                <dl className="rh-research-method" aria-label="Summary" style={{ marginTop: 20 }}>
                                    <div>
                                        <dt>Problem</dt>
                                        <dd>Collectors keep cars sealed. Players want to race them.</dd>
                                    </div>
                                    <div>
                                        <dt>What we made</dt>
                                        <dd>An AR race inside Blinkit that lets people play with the car before buying it, while the pack stays sealed.</dd>
                                    </div>
                                    <div>
                                        <dt>My role</dt>
                                        <dd>Interaction design and the browser prototype build, in a two-person team over two weeks.</dd>
                                    </div>
                                </dl>
                                <div className="rh-actions">
                                    <a className="rh-btn rh-btn-solid" href={LIVE} target="_blank" rel="noopener">
                                        Open the prototype ↗
                                    </a>
                                    <a className="rh-btn rh-btn-line" href="#rh-ch-15" onClick={(e) => jump(e, "15")}>
                                        Try the demo ↓
                                    </a>
                                </div>
                                <div className="rh-tags">
                                    {["Immersive commerce", "Product thinking", "Interaction design"].map((t) => (
                                        <span className="rh-tag" key={t}>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div style={{ gridColumn: "1 / -1", width: "100%", marginTop: 28 }}>
                                <CaseStudyDetails
                                    responsibilities="Product design · Interaction design · Development"
                                    timeline="2 weeks"
                                    course="Interaction Design for Immersive Systems"
                                    industry="Immersive commerce"
                                    teammates="Vibha Shree M S"
                                    accent="#e3342f"
                                />
                                <p className="rh-note" style={{ marginTop: 16 }}>*Unofficial concept. Not affiliated with Blinkit or Mattel.</p>
                            </div>
                        </div>
                    </header>

                    <div className="rh-layout">
                        <div className="rh-main">
                            <Sec n="01" title="Open it or keep it sealed?">
                                <div className="rh-beat rv">
                                    <div className="rh-beat-copy">
                                        <span className="rh-kicker">How it started</span>
                                        <p className="t-lead">The project started with a disagreement.</p>
                                        <p className="t-body">
                                            Vibha showed me her Hot Wheels collection, still sealed in its packs. I’d grown up opening mine and racing them. She cared just as much about the cars, but enjoyed them differently.
                                        </p>
                                    </div>
                                    <div className="rh-spark-scene" role="group" aria-label="Vibha excitedly showing her Hot Wheels collection">
                                        <figure className="rh-spark-frame">
                                            <img src={img("4MuWv4lyJ83qvFF5nO9Cu9fwQ.webp")} alt="Vibha’s sealed Hot Wheels collection" loading="lazy" />
                                            <figcaption>Vibha’s Hot Wheels collection, the one that started the question.</figcaption>
                                        </figure>
                                        <img className="rh-spark-vibha" src={VIBHA_SPARK} alt="Illustration of Vibha presenting her collection" loading="lazy" />
                                    </div>
                                </div>

                                <Sub label="Two ways to value the same car" title="Same car, two ways to enjoy it." />
                                <video
                                    ref={tug}
                                    className="rv"
                                    src={TUG_VIDEO}
                                    poster="https://res.cloudinary.com/dv5hapwlg/video/upload/so_0.6/v1790580887/Boy_and_girl_playing_tug-of-war_20260928125945_om30cn.jpg"
                                    muted
                                    loop
                                    playsInline
                                    preload="auto"
                                    aria-label="A boy and a girl playing tug-of-war over a Hot Wheels car: play versus preserve"
                                    style={{ display: "block", width: "100%", maxWidth: 640, aspectRatio: "16 / 9", marginInline: "auto", borderRadius: "var(--r)", objectFit: "cover" }}
                                />
                                <div className="rh-vs">
                                    <div className="rh-person rh-person-play rv">
                                        <div className="rh-person-head">
                                            <img loading="lazy" decoding="async" src={img("rgLanhlVDWE3PurWYpV4NggvzGs.webp")} alt="" />
                                            <div>
                                                <p className="rh-kicker">Play</p>
                                                <p className="t-h3">Me</p>
                                            </div>
                                        </div>
                                        <p className="t-body">I’m not a Hot Wheels collector. To me, the value is in opening the car, moving it and playing with it.</p>
                                    </div>
                                    <span className="rh-vs-badge" aria-hidden="true">
                                        VS
                                    </span>
                                    <div className="rh-person rh-person-keep rv">
                                        <div className="rh-person-head">
                                            <img loading="lazy" decoding="async" src={img("2olECIZwDK6p9ebmny6P5W2fus.webp")} alt="" />
                                            <div>
                                                <p className="rh-kicker">Preserve</p>
                                                <p className="t-h3">Vibha</p>
                                            </div>
                                        </div>
                                        <p className="t-body">Vibha is a collector. For her, rarity, condition and keeping the card intact are part of what makes the car valuable.</p>
                                    </div>
                                </div>

                                <Sub label="Primary research" title="Was this just us?">
                                    <p className="t-body">We wanted to know whether other collectors felt the same way.</p>
                                    <p className="t-body">We asked collectors across India what they do with a car that is still on its card.</p>
                                </Sub>
                                <dl className="rh-research-method rv" aria-label="Survey method">
                                    <div>
                                        <dt>Method</dt>
                                        <dd>Google Forms survey</dd>
                                    </div>
                                    <div>
                                        <dt>Participants</dt>
                                        <dd>37 Hot Wheels collectors and enthusiasts</dd>
                                    </div>
                                    <div>
                                        <dt>Community</dt>
                                        <dd>r/HotWheelsIndia</dd>
                                    </div>
                                </dl>
                                <div className="rh-survey rv rv-go">
                                    <p className="rh-split-head">
                                        What collectors do with a car still on its card <span>Single choice · n = 37</span>
                                    </p>
                                    <div className="rh-split" role="img" aria-label="54% open it and play, 24% keep it sealed, 16% buy two, 5% say it depends on rarity">
                                        {[[54, "#0C831F"], [24, "#213F76"], [16, "#8A6500"], [5, "#B9BCC1"]].map(([w, c], i) => (
                                            <span key={i} style={{ ["--w" as any]: w, ["--c" as any]: c, ["--d" as any]: 100 + i * 170 + "ms" }}>
                                                {w}%
                                            </span>
                                        ))}
                                    </div>
                                    <div className="rh-stats">
                                        {SURVEY.map((s, i) => <SurveyCard key={s.short} item={s} index={i} />)}
                                    </div>
                                    <p className="rh-note">Another 5% said it depends on rarity. Percentages are rounded.</p>
                                </div>
                                <Take kicker="Insight">Some people want to race the car. Others want to keep it sealed. We needed to support both.</Take>

                                <Sub label="Who we’re designing for" title="Adults who already collect, and already shop on quick commerce." />
                                <style dangerouslySetInnerHTML={{ __html: `
.rh-who{display:grid;grid-template-columns:minmax(0,1fr);gap:14px 18px}
@container rh (min-width:760px){.rh-who{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}}
.rh-who>div{border-top:2px solid #0C831F;padding-top:12px;display:flex;flex-direction:column;gap:6px}
.rh-who b{font:800 clamp(28px,4.4cqi,38px)/1 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;color:#0C831F}
` }} />
                                <div className="rh-who rv">
                                    {[
                                        ["81%", "are 18 to 34. 30 of 37."],
                                        ["57%", "own between 51 and 200 cars. Real collections, not a first toy."],
                                        ["70%", "already buy Hot Wheels on quick-commerce apps."],
                                    ].map(([n, t]) => (
                                        <div key={n}>
                                            <b>{n}</b>
                                            <p className="t-small">{t}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="rh-hmw rv rv-go">
                                    <p className="rh-kicker">How might we</p>
                                    <p className="t-take">
                                        let people <span className="hl-g">experience a Hot Wheels car</span> while <span className="hl-y">keeping the pack sealed</span>?
                                    </p>
                                </div>

                                <Sub label="Design principles" title="Three things the experience needed" />
                                <div className="rh-grid rh-g3">
                                    {PRINCIPLES.map(([kind, t, s]) => (
                                        <div className="rh-card rh-principle rv" key={t}>
                                            <PrincipleArt kind={kind} />
                                            <p className="t-h3">{t}</p>
                                            <p className="t-small">{s}</p>
                                        </div>
                                    ))}
                                </div>


                            </Sec>

                            <Sec n="02" tone="blue" title="People already try products in AR.">
                                <p className="t-body">AR let us bring the car into someone’s space without opening the pack.</p>
                                <div className="rh-grid rh-g3">
                                    {EVIDENCE.map((e, i) => (
                                        <div className="rh-card rh-evi rv" key={i}>
                                            <img src={img(e.im)} alt="" loading="lazy" />
                                            <div className="rh-evi-body">
                                                <p className="t-num">{e.stat}</p>
                                                <p className="t-body t-strong">{e.t}</p>
                                                <p className="t-small">{e.d}</p>
                                                <a className="rh-src" href={e.href} target="_blank" rel="noopener">
                                                    {e.src}
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="rh-research-pair rv" aria-label="What the research told us">
                                    <div>
                                        <p className="rh-kicker">What we knew</p>
                                        <p>People were already comfortable trying products virtually.</p>
                                    </div>
                                    <span className="rh-rp-arrow" aria-hidden="true">→</span>
                                    <div>
                                        <p className="rh-kicker">What we still needed to learn</p>
                                        <p>Would moving a Hot Wheels car around a real room actually be fun?</p>
                                    </div>
                                </div>
                            </Sec>

                            <Sec
                                n="03"
                                title="First, we put the car in a room."
                                lead="The first AR prototype placed a car in a real room. Players could move it forward, backward and side to side."
                            >
                                <div className="rh-proto">
                                    <Phones
                                        pw={220}
                                        items={[
                                            { src: img("bR4bP18ECOsDpMaAur28nOUetA.webp"), label: "AR placement", tone: "ink", cap: "The car dropped into the room on a detected surface." },
                                            {
                                                src: img("bihBFTYlJgndzROmjFozTRC5Y04.webp"),
                                                video: "https://res.cloudinary.com/devwmmx5j/video/upload/q_auto,w_1280/v1790445904/ScreenRecording_09-26-2026_21-29-03_1_nkbsqc.mp4",
                                                label: "Free driving",
                                                tone: "ink",
                                                cap: "Forward, back, left, right. No track and no objective.",
                                            },
                                        ]}
                                    />
                                    <div className="rh-card rh-lacking rv rv-go">
                                        <p className="rh-kicker">It worked. But nothing really happened.</p>
                                        <p className="t-h3" style={{ marginBottom: 6 }}>
                                            What was lacking?
                                        </p>
                                        {["No destination", "No challenge", "No progression"].map((t, i) => (
                                            <p className="rh-lack" key={t} style={{ ["--i" as any]: i }}>
                                                {t}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                                <Take kicker="What next">
                                    AR made the car feel present. Now we had to give it somewhere to go.
                                </Take>
                            </Sec>

                            <Sec n="04" title="We gave the car somewhere to go.">
                                <Beat label="From novelty to purpose" src={ART.track} alt="Cartoon character setting a blue toy car on an orange track coming out of a phone" flip>
                                    <p className="t-lead">A track gave the car a start and a finish.</p>
                                    <p className="t-body">Then we mapped every control to how you actually play on a real Hot Wheels track.</p>
                                </Beat>
                                <Sub label="Three control decisions" title="Every control works the way a real Hot Wheels track does.">
                                    <p className="t-body">Pick a control to compare the first build with the final one.</p>
                                </Sub>
                                <ControlLab />

                                <div className="rh-camera-frame">
                                    <style dangerouslySetInnerHTML={{ __html: CAMERA_HANDS_CSS }} />
                                    <span className="rh-camera-hand rh-camera-hand-left" aria-hidden="true" />
                                    <span className="rh-camera-hand rh-camera-hand-right" aria-hidden="true" />
                                    <Sub label={(<>Lights, <em className="rh-camera-em">camera</em>, race</>) as any} title="A camera angle for each moment">
                                        <p className="t-body">We used a chase view for racing and jumps, and a side view for the loop.</p>
                                    </Sub>
                                    <Phones m={2} pw={180} items={CAMERA.map((c) => ({ src: img(c.src), label: c.t + " · " + c.angle, cap: c.cap }))} />
                                </div>
                                <Take kicker="What made the race work">
                                    Pull the lever to start, steer towards pickups, and follow the car through jumps and loops.
                                </Take>
                                <p className="t-lead t-strong rv rh-play-real">This is where the play started to feel real.</p>
                            </Sec>

                            <Sec
                                n="05"
                                title="Then we came back to the question we started with."
                                lead="We had a race for players. Collectors still needed a way to look closely at the car without opening the pack."
                            >
                                <div className="rh-grid rh-g2">
                                    <div className="rh-mode rh-mode-collector rv">
                                        <div className="rh-mode-head">
                                            <p className="rh-kicker">For the collector</p>
                                            <p className="t-h3">View it</p>
                                            <Chain className="rh-chain" items={["Place", "Explore", "Rotate", "Zoom"]} />
                                        </div>
                                        <div className="rh-mode-body">
                                            <Phones
                                                pw={170}
                                                items={[
                                                    { src: img("kxq1bj1Mm4bwzYrVhTv0jil4YI.webp"), label: "AR in your space", tone: "ink" },
                                                    { src: img("Eu9U1Axcb5wGEH1kfVcqsQpdOn4.webp"), label: "3D fallback", tone: "ink" },
                                                ]}
                                            />
                                            <p className="t-small">Place the car in your room, rotate it and look closer. Use the 3D viewer when AR isn’t available.</p>
                                        </div>
                                    </div>
                                    <div className="rh-mode rh-mode-player rv">
                                        <div className="rh-mode-head">
                                            <p className="rh-kicker">For the player</p>
                                            <p className="t-h3">Play it</p>
                                            <Chain className="rh-chain" items={["Launch", "Steer", "Collect", "Jump", "Race"]} />
                                        </div>
                                        <div className="rh-mode-body">
                                            <Phones
                                                pw={170}
                                                items={[
                                                    { src: img("LPvzuC5tvExTcm6iLwO26v6AM0.webp"), label: "The start line" },
                                                    { src: CLEAN_SHOTS.loop, label: "The loop" },
                                                ]}
                                            />
                                            <p className="t-small">Race across your room, collect groceries and drive through the loop.</p>
                                        </div>
                                    </div>
                                </div>
                                <Take tone="decision" kicker="The resolution">
                                    Collectors can explore the car. Players can race it. Both can keep the pack sealed.
                                </Take>
                            </Sec>

                            <Sec n="06" title="Where would people find the race?" lead="Our survey gave us the first clue.">
                                <div className="rh-card rh-seventy rv">
                                    <img className="rh-seventy-img" src={img("nBHuSeI5Hzclv13sby0SgfUjc.webp")} alt="" loading="lazy" />
                                    <div className="rh-seventy-copy" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                        <Count to={70} suf="%" className="t-num" />
                                        <p className="t-lead t-strong">already buy Hot Wheels through quick-commerce platforms.</p>
                                        <div className="rh-logos">
                                            {["rBMwZxhAjKvcanoECKs6OVEhbo.webp", "tFPeIvzGllAZN2twvyyR8oPrgA.webp", "B9TwCSIcuNvBAPwDfwfoldDiNE0.webp", "7eQtyIp5VTVCcU1Xt21Xf8GPgk.webp", "O4J23EEpJWhAtjsVLINd1DpzXY.webp"].map((l) => (
                                                <img loading="lazy" decoding="async" key={l} src={img(l)} alt="" />
                                            ))}
                                        </div>
                                        <p className="rh-note">From our survey, n = 37. We didn’t need to invent a new destination for the experience.</p>
                                    </div>
                                </div>

                                <Sub label="So why Blinkit?" title="Hot Wheels already had a shelf here.">
                                    <p className="t-body">Blinkit sells Hot Wheels through an official Mattel partnership, and has listed more of them than any other quick-commerce app.</p>
                                </Sub>
                                <div className="rh-collage rv" aria-label="Hot Wheels and Blinkit">
                                    <img src={img("tNSrlVT40z10DkBKUQZwDQub1yk.webp")} alt="Hot Wheels" loading="lazy" />
                                    <div className="rh-blinkit-mark" aria-label="Blinkit, India's Last Minute App">
                                        <strong>
                                            blink<span>it</span>
                                        </strong>
                                        <small>India’s Last Minute App</small>
                                    </div>
                                    <img src={img("YfocS0uixG4g6muUlkITEzHE5dI.webp")} alt="Hot Wheels cars" loading="lazy" />
                                </div>
                                <SkuChart feedUrl={props.skuFeedUrl} />

                                <Sub label="Blinkit’s own app" title="Interaction is already part of shopping here." />
                                <div className="rh-blinkit">
                                    <Phones
                                        pw={210}
                                        items={[
                                            { src: img("6lRQqaRti0c1KWdaTcsLZdvA6y4.webp"), label: "Scream for ice cream", cap: "Scream into the phone. The app turns how loud you were into the discount." },
                                            {
                                                src: img("vHZt9I7rkf1Nn9s0yUV2aSrec.webp"),
                                                video: vid("v1790169859/ScreenRecording_09-23-2026_18-53-04_1_cteuxk.mp4"),
                                                label: "Doorbell sound preview",
                                                cap: "Hear the bell on the product page, before deciding to buy it.",
                                            },
                                        ]}
                                    />
                                    <div className="rh-card rh-blinkit-card rv">
                                        <p className="rh-wordmark" aria-label="Blinkit">
                                            blink<span>it</span>
                                        </p>
                                        <p className="t-body">Two interactive moments already live inside Blinkit. That made the app a believable home for the campaign.</p>
                                        <div className="rh-checks">
                                            {["A banner that says Play Now, not Buy Now.", "Designed to live inside Blinkit. Tested as a linked web prototype.", "A product page already does more than show a photograph."].map((t) => (
                                                <p className="rh-check" key={t}>
                                                    {t}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <BlinkitFilm />
                            </Sec>

                            <Sec
                                n="07"
                                title="Our first version tried to do too much."
                                lead="We added car selection, rewards, a leaderboard and invites. Together, those screens made the campaign feel like a separate app."
                            >
                                <div className="rh-bloat rv">
                                    <div className="rh-bloat-head">
                                        <p className="rh-kicker">Version 1 had five separate destinations</p>
                                        <p className="rh-note">Campaign overview, car selection, rewards, leaderboard, invites</p>
                                    </div>
                                    <Phones
                                        m={3}
                                        pw={170}
                                        items={[
                                            { src: img("N8JtgcmYpEYP2ouy0sezaxyY.webp"), label: "Campaign overview", tone: "ink" },
                                            { src: img("aA31EJwZ6g0T7tdzMFmFwlkrJo.webp"), label: "Car selection", tone: "ink" },
                                            { src: img("cWxilI1RBWptj46AbKpgJjL3ZhU.webp"), label: "Racing rewards", tone: "ink" },
                                            { src: img("oN3gySScuT4iAzWfazTSrzMKUD8.webp"), label: "Leaderboard", tone: "ink" },
                                            { src: img("6nTnWbiDogxYNhejKT55vXFUAIU.webp"), label: "Invite a friend", tone: "ink" },
                                        ]}
                                    />
                                </div>
                                <div className="rh-quote rv">
                                    <img src={img("QZcXtHN5PYP26rmipr2AeqXFhWw.webp")} alt="" loading="lazy" />
                                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                        <p className="rh-kicker c-muted">Feedback on the first version</p>
                                        <blockquote>“This feels like a Hot Wheels app, not something inside Blinkit.”</blockquote>
                                    </div>
                                </div>
                                <Beat label="The turn" src={ART.subtraction} alt="Cartoon character removing extra screens and keeping a simpler three-step experience">
                                    <p className="t-lead">We cut the extra screens.</p>
                                    <p className="t-body">We moved the score, leaderboard and invite into the race results, with a direct link to shop.</p>
                                </Beat>
                                <MergeMap />
                                <Take tone="decision" kicker="The lesson">
                                    Fewer screens made the race easier to get into and the shop easier to reach.
                                </Take>
                            </Sec>

                            <Sec n="08" tone="yellow" title="Discovery shouldn’t depend on luck.">
                                <div className="rh-entry">
                                    <figure className="rh-entry-phone rv">
                                        <Phone src={img("FZmtPsvOz3utOFWtzS4jBCudxSE.webp")} alt="The Race It Home banner on the Blinkit home screen" />
                                        <figcaption>Where the campaign lives. How it got this look comes next.</figcaption>
                                    </figure>
                                    <div className="rh-entry-side">
                                        <p className="rh-kicker c-muted">How people found Zepto’s last Hot Wheels drop</p>
                                        <div className="rh-home">
                                            <div className="rh-tile rv">
                                                <img className="rh-discovery-art" src={DISCOVERY_CHANCE} alt="A male hand discovers a toy car while scrolling a shopping app" loading="lazy" />
                                                <p className="rh-tile-tag">Found it by chance</p>
                                                <div className="rh-discovery-number">
                                                    <Count to={30} suf="%" className="t-num" />
                                                </div>
                                                <span className="rh-discovery-meter" style={{ ["--meter" as any]: "30%" }} aria-hidden="true" />
                                                <p className="t-small">found Zepto’s drop in the app by chance.</p>
                                            </div>
                                            <div className="rh-tile rv">
                                                <img className="rh-discovery-art" src={DISCOVERY_NOTIFICATION} alt="A male hand taps a toy car notification on a phone" loading="lazy" />
                                                <p className="rh-tile-tag">Came from a notification</p>
                                                <div className="rh-discovery-number">
                                                    <Count to={8} suf="%" className="t-num" />
                                                </div>
                                                <span className="rh-discovery-meter" style={{ ["--meter" as any]: "8%" }} aria-hidden="true" />
                                                <p className="t-small">heard about it through an app notification.</p>
                                            </div>
                                            <div className="rh-decision rv">
                                                <p className="rh-kicker">The design decision</p>
                                                <p className="t-lead">
                                                    <strong>Give the campaign a visible place on the home screen,</strong>
                                                    <span> so discovery doesn’t depend on chance or a notification people might miss.</span>
                                                </p>
                                            </div>
                                        </div>
                                        <p className="rh-note">From our survey, n = 37.</p>
                                    </div>
                                </div>
                                <WaitSection />
                            </Sec>

                            <Sec n="09" title="Making the campaign fit Blinkit">
                                <p className="t-body">
                                    Three directions, from sketch to build. All three were still Hot Wheels screens. Studying how Blinkit runs its own campaigns changed that.
                                </p>
                                <p className="t-small">Drag across a screen to compare the sketch with the build.</p>
                                <SketchRow />

                                <Sub label="Matching Blinkit" title="The campaign references shared three parts.">
                                    <p className="t-body">The Blinkit campaigns we studied paired themed lettering with a playful control and shopping categories. We used that structure for Hot Wheels.</p>
                                </Sub>
                                <div className="rh-match rv rv-go">
                                    {MATCH.map((m) => (
                                        <figure className={m.ours ? "rh-match-ours" : ""} key={m.tag}>
                                            <span className="rh-match-tag">{m.tag}</span>
                                            <div className="rh-match-phone">
                                                <Phone src={m.src} alt={m.alt} />
                                                {m.regions.map(([x, y, w, h, k]) => (
                                                    <span className="rh-match-region" key={k} style={{ left: x + "%", top: y + "%", width: w + "%", height: h + "%", ["--k" as any]: k }}>
                                                        <b>{k}</b>
                                                    </span>
                                                ))}
                                            </div>
                                        </figure>
                                    ))}
                                </div>
                                <ol className="rh-patterns">
                                    {LAYERS.map(([t, d], i) => (
                                        <li className="rh-pattern rv" key={t}>
                                            <i>{i + 1}</i>
                                            <p className="t-h3">{t}</p>
                                            <p className="t-small">{d}</p>
                                        </li>
                                    ))}
                                </ol>
                                <p className="rh-note">
                                    References:{" "}
                                    <a className="rh-src" href="https://60fps.design/shots/blinkit-diwali-theme-change-lights-interaction" target="_blank" rel="noopener">
                                        Diwali interaction ↗
                                    </a>
                                    {" · "}
                                    Scream for Ice-Cream, from the Blinkit app
                                </p>
                                <Take tone="decision" kicker="The shift">
                                    It looks like Hot Wheels, and works like Blinkit.
                                </Take>
                            </Sec>

                            <Sec n="10" title="The final campaign" lead="The full flow, from the Blinkit home screen to the car in your space.">
                                <Sub label="The campaign" title="What the campaign looks like">
                                    <p className="t-body">Players get three races a day, enough to try again and beat their score.</p>
                                </Sub>
                                <img className="rh-campaign-img rv" src={img("3mGuGYfLdTPvEhIdojzcx94ntM.webp")} alt="3 days, 3 races a day, 1 immersive experience" loading="lazy" />
                                <style dangerouslySetInnerHTML={{ __html: `
.rh-moments.rh-moments-4{grid-template-columns:repeat(2,minmax(0,1fr))}
@container rh (min-width:900px){.rh-moments.rh-moments-4{grid-template-columns:minmax(0,1fr) 24px minmax(0,1fr) 24px minmax(0,1fr) 24px minmax(0,1fr);gap:6px}}
` }} />
                                {[
                                    [
                                        { src: "FZmtPsvOz3utOFWtzS4jBCudxSE.webp", l: "Blinkit home" },
                                        { src: "ii8olItnp45i2B0OjHiRDSoDf5Q.webp", l: "AR race" },
                                        { src: "Ji4C7QAR8EpKe6N8L37HLg6Rw.webp", l: "Result" },
                                        { src: "2fakOiGGsUD7Jvf1sYooT05VRo4.webp", l: "Rewards" },
                                    ],
                                    [
                                        { src: "3iRTnL5VEyiNK9058hpw1LiJnTI.webp", l: "After 3 daily races" },
                                        { src: "R1FBegx22HLiFJZOcO6NdrI4A8E.webp", l: "Shop" },
                                        { src: "GRocuMHoEuwYYp4UfxSQ8r8Ks.webp", l: "Product page" },
                                        { src: "kxq1bj1Mm4bwzYrVhTv0jil4YI.webp", l: "In your space" },
                                    ],
                                ].map((row, r) => (
                                    <div className="rh-moments rh-moments-4" key={r}>
                                        {row.map((m, i) => (
                                            <React.Fragment key={m.l}>
                                                {i > 0 && (
                                                    <span className="rh-arrow" aria-hidden="true">
                                                        →
                                                    </span>
                                                )}
                                                <figure className="rh-fig rv" style={{ ["--pw" as any]: "240px" }}>
                                                    <span className="rh-step-badge">{String(r * 4 + i + 1).padStart(2, "0")}</span>
                                                    <Phone src={img(m.src)} alt={m.l} />
                                                    <figcaption>
                                                        <span className="t-label c-green">{m.l}</span>
                                                    </figcaption>
                                                </figure>
                                            </React.Fragment>
                                        ))}
                                    </div>
                                ))}

                                <div className="rh-commerce-bridge rv">
                                    <div className="rh-commerce-bridge-copy">
                                        <p className="t-lead">Play creates the interest.</p>
                                        <p className="t-h2">Commerce stays one tap away.</p>
                                    </div>
                                    <img src={img("8lgZOscTz84au1zTFl9hbNRGjw.webp")} alt="Shop now button" loading="lazy" />
                                </div>
                                <p className="t-body">We kept stock, sold-out and delivery states out of scope. This concept is about the experience before someone buys.</p>
                                <Sub label="Edge cases" title="AR is optional. The race stays available.">
                                    <p className="t-body">No camera access or AR support? The same race opens automatically in 3D. Hover a case to see its screen.</p>
                                </Sub>
                                <style dangerouslySetInnerHTML={{ __html: `
.rh-edge4{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
@container rh (min-width:560px){.rh-edge4{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container rh (min-width:820px){.rh-edge4{grid-template-columns:repeat(3,minmax(0,1fr))}}
.rh-edge4 .rh-edge-card{position:relative;cursor:default;outline:none;transition:border-color .2s,box-shadow .2s}
.rh-edge4 .rh-edge-card:hover,.rh-edge4 .rh-edge-card:focus-visible{border-color:#0C831F;box-shadow:0 12px 28px -18px rgba(0,0,0,.35)}
.rh-edge-card .rh-edge-icon{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;background:#eff6ef;color:#25813b;margin-bottom:18px}
.rh-edge-card .rh-edge-icon svg{width:24px;height:24px}
.rh-edge-card .t-h3{margin:0 0 10px}
.rh-edge-card .t-body{margin:0}
.rh-edge-see{display:inline-flex;align-items:center;gap:6px;margin-top:14px;font:600 13px/1 'Schibsted Grotesk',sans-serif;color:#0C831F}
.rh-edge-peek{position:absolute;z-index:20;left:50%;bottom:calc(100% + 12px);width:176px;aspect-ratio:390/844;margin:0;border-radius:24px;overflow:hidden;background:#111;box-shadow:0 30px 60px -20px rgba(0,0,0,.55),0 0 0 4px #111;opacity:0;transform:translate(-50%,10px) scale(.96);transform-origin:bottom center;transition:opacity .2s ease,transform .2s ease;pointer-events:none}
.rh-edge-peek img{width:100%;height:100%;object-fit:cover;display:block}
.rh-edge-card:hover .rh-edge-peek,.rh-edge-card:focus-within .rh-edge-peek,.rh-edge-card:focus .rh-edge-peek{opacity:1;transform:translate(-50%,0)}
@media (prefers-reduced-motion:reduce){.rh-edge-peek{transition:none}}
` }} />
                                <div className="rh-edge4">
                                    {[
                                        ["Camera access declined", "The 3D race opens automatically. No extra screen or tap.", "L7zScr0NdcWsOfnz1SmcryXLns.webp", "M14 4h2l2 3h3v13H4M3 7h4l2-3M9 9a4 4 0 0 0 6 6M2 2l20 20"],
                                        ["AR isn’t supported", "Go straight into 3D. Same car, track and scoring.", "LPvzuC5tvExTcm6iLwO26v6AM0.webp", "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM10 5h4M11 19h2M10 11l2-1 2 1v3l-2 1-2-1z"],
                                        ["Tilt isn’t available", "Hold left or right to steer. Swipe up to jump.", "RKWtD0pcboOGVf14f7PIx29STI.webp", "M9 13V5a2 2 0 0 1 4 0v6l4 1a4 4 0 0 1 3 4l-1 5H9l-5-7a2 2 0 0 1 3-2l2 1zM3 4l-2 2 2 2M20 4l2 2-2 2"],
                                    ].map(([t, b, shot, icon]) => (
                                        <div className="rh-card rh-edge-card rv" key={t} tabIndex={0} aria-label={t + ". " + b}>
                                            <span className="rh-edge-peek" aria-hidden="true">
                                                <img src={img(shot)} alt="" loading="lazy" />
                                            </span>
                                            <span className="rh-edge-icon" aria-hidden="true">
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d={icon} />
                                                </svg>
                                            </span>
                                            <h4 className="t-h3">{t}</h4>
                                            <p className="t-body">{b}</p>
                                            <span className="rh-edge-see" aria-hidden="true">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></svg>
                                                See the screen
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </Sec>

                            <Sec n="11" title="What people said about the prototype" lead="Five to six collectors and car enthusiasts played the prototype. We gave no tasks. We watched and noted their reactions, plus one comment shared online.">
                                <p className="t-lead t-strong rv">Every tester’s first tap was Race now on the home screen.</p>
                                <div className="rh-test">
                                    <div className="rh-test-photos">
                                        <figure className="rh-test-photo rv">
                                            <img src={TEST.p1} alt="A collector racing the AR prototype on their phone at a desk" loading="lazy" />
                                        </figure>
                                        <figure className="rh-test-photo rv">
                                            <img src={TEST.p2} alt="A collector playing the AR race on their phone" loading="lazy" />
                                        </figure>
                                    </div>
                                    <div className="rh-quotes" aria-label="Prototype feedback">
                                        {TEST.quotes.map(([q, who], i) => (
                                            <blockquote className={"rh-q rv rh-q-" + i} key={who}>
                                                <p>{q}</p>
                                                <cite>{who}</cite>
                                            </blockquote>
                                        ))}
                                    </div>
                                </div>
                            </Sec>

                            <Sec
                                n="12"
                                title="Making the race pay for its spot"
                                lead="A slot on Blinkit’s home screen has a monetary value. The race had to earn it back in orders, not just in plays."
                            >
                                <Beat label="The question that changed it" src={img("nKXCEO6x9ebhY8lQNCNf7sTVgxY.webp")} alt="Hands holding a phone with a race track, an arrow leading to a basket with a toy car and a 10% off tag">
                                    <p className="t-lead">“How are you helping me convert?”</p>
                                    <p className="t-body">A designer asked this after playing the prototype, and they were right. The race paid out ₹25 Blinkit Cash, to spend on anything. Nothing pushed people to buy the car they had just raced.</p>
                                </Beat>

                                <Take kicker="The gap">
                                    The race built interest in Hot Wheels. The reward spent it on everything else.
                                </Take>
                                <Sub label="The fix" title="Tie every reward to the car.">
                                    <p className="t-body">Points now unlock a discount on Hot Wheels only, for 24 hours. The more you race, the cheaper the car gets, as long as you buy soon.</p>
                                </Sub>
                                <div className="rv">
                                    <Phones
                                        steps
                                        m={3}
                                        pw={180}
                                        items={[
                                            { src: img("nbBJp4DlZHXdtdUUzo2SaxNUqRI.webp"), label: "Rewards", cap: "Points climb a discount ladder. The top 3 in each city win a District Pass." },
                                            { src: img("9ZuALddG1gNHKMILBD8azCqjk.webp"), label: "Shop", cap: "Every car shows the discounted price, and a card confirms: Race reward applied." },
                                            { src: img("5fOZTHVdumXWsS8iDorq2OLbc.webp"), label: "Skipped Shop now?", cap: "A pop-up on home, shown once." },
                                        ]}
                                    />
                                </div>
                                <p className="rh-note">Percentages are illustrative. The real ladder would be set with the brand.</p>

                                <style dangerouslySetInnerHTML={{ __html: `

.rh-whatif{padding:28px 32px 32px;border-radius:20px;background:rgb(253,248,234);border:1px solid rgb(245,233,196)}
.rh-whatif-head{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:18px}
.rh-whatif-head p.t-small{margin:6px 0 0 4px}
.rh-whatif-art{width:150px;flex:none;display:block}
.rh-wi-sticker{display:inline-block;transform:rotate(-4deg);transform-origin:left center;margin:10px 0 8px 4px;padding:8px 18px 6px;background:radial-gradient(120% 140% at 30% 20%,#e3342f 0%,#b5121b 55%,#7d0a10 100%);border:3px solid #fff;border-radius:4px;box-shadow:0 0 0 3px #b5121b,0 10px 18px -8px rgba(80,0,0,.55)}
.rh-wi-sticker span{display:block;font-family:"Anton","Bebas Neue",Impact,"Arial Narrow",sans-serif;font-size:46px;line-height:1;letter-spacing:.02em;color:#f4f4f4;text-shadow:0 2px 0 #6b0a0f,0 3px 6px rgba(0,0,0,.35)}
.rh-whatif-body{display:grid;grid-template-columns:230px minmax(0,1fr);gap:32px;align-items:start}
.rh-whatif-phone{width:230px}
.rh-whatif-list{display:flex;flex-direction:column;gap:8px;margin:0;padding:0;list-style:none}
.rh-whatif-list button{display:block;width:100%;text-align:left;font:inherit;cursor:pointer;padding:12px 16px;border-radius:12px;border:1px solid transparent;background:transparent;transition:background .2s,border-color .2s}
.rh-whatif-list button:hover{background:rgba(255,255,255,.6)}
.rh-whatif-list button[aria-pressed="true"]{background:#fff;border-color:rgb(235,220,170);box-shadow:0 6px 16px -10px rgba(120,90,0,.35)}
.rh-whatif-list b{display:block;font-weight:700;color:rgb(17,20,24);margin-bottom:2px}
.rh-whatif-list span{display:block;color:rgb(75,85,99)}
.rh-whatif-list button[aria-pressed="false"] span{display:none}
@media (max-width:760px){.rh-wi-sticker span{font-size:36px}.rh-whatif{padding:22px 18px}.rh-whatif-art{width:96px}.rh-whatif-body{grid-template-columns:minmax(0,1fr);gap:18px}.rh-whatif-phone{width:200px;margin:0 auto}}
` }} />
                                <WhatIf />

                                <Sub label="The business case" title="Why the slot pays for itself" />
                                <div className="rh-grid rh-g3">
                                    {[
                                        ["Capped", "Three races a day limit how fast anyone climbs the ladder."],
                                        ["Targeted", "The discount covers Hot Wheels only, the shelf the campaign is selling."],
                                        ["Paid on purchase", "No order, no cost. The discount is spent only when someone buys."],
                                    ].map(([t, b]) => (
                                        <div className="rh-card rv" key={t}>
                                            <p className="t-h3">{t}</p>
                                            <p className="t-body">{b}</p>
                                        </div>
                                    ))}
                                </div>
                                <p className="rh-kicker">Product previews already lift orders elsewhere</p>
                                <div className="rh-grid rh-g3">
                                    {PROOF.map((p) => (
                                        <ProofStat key={p.t} item={p} />
                                    ))}
                                </div>

                                <Sub label="What I’d measure in a pilot" title="Three questions for a Blinkit pilot" />
                                <div className="rh-grid rh-g3 rh-outcomes">
                                    {OUTCOMES.map(([n, t, q, m, art]) => {
                                        /* The shop question, in the terms of the racer price. */
                                        const shop = t === "Shop"
                                        return (
                                            <div className="rh-card rh-outcome rv" key={t}>
                                                <img className="rh-outcome-art" src={img(art)} alt="" loading="lazy" />
                                                <span className="rh-outcome-rule" aria-hidden="true" />
                                                <p className="rh-outcome-number">{n}</p>
                                                <p className="t-h3">{t}</p>
                                                <p className="t-body">{shop ? "Do racers buy before their 24 hours run out?" : q}</p>
                                                <p className="rh-measure">
                                                    <span>Measure</span>
                                                    {shop ? "Racers who order within 24 hours, and the discount step they used" : m}
                                                </p>
                                            </div>
                                        )
                                    })}
                                </div>
                                <div className="rh-outcomes-note rv">
                                    <p>We haven’t measured these outcomes yet. A live pilot would show whether the race changes what people buy.</p>
                                </div>
                            </Sec>

                            <Sec n="13" title="What I learned from building it" lead="What I’ll carry into the next project.">
                                <Sub label="What I’ll carry forward" title="Four lessons for the next project" />
                                <div className="rh-learn">
                                    {LEARNINGS.map(([t, b], i) => (
                                        <div className="rh-lesson rv" key={t}>
                                            <span className="rh-lesson-n" aria-hidden="true">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            <p className="t-h3">{t}</p>
                                            <p className="t-body">{b}</p>
                                        </div>
                                    ))}
                                </div>
                            </Sec>

                            {/* The closing line and the high five, moved up so they close the story
                                before the live demo rather than after it. */}
                            <div className="rh-closing">
                                <div className="rh-closing-main">
                                    <p className="rh-closing-line">
                                        The right iteration isn’t always adding more. Sometimes it’s knowing what to <span className="g">remove.</span>
                                    </p>
                                    <img className="rh-closing-art" src={CLOSING_HIGH_FIVE} alt="Digvijay and Vibha celebrating the finished case study with a high five" loading="lazy" />
                                </div>
                            </div>

                            <section className="rh-ch rh-build-chapter" id="rh-ch-14" data-ch="14" aria-labelledby="rh-t-14">
                                <style>{`
.rh-build-disclosure>summary{display:block;cursor:pointer;list-style:none}
.rh-build-disclosure>summary::-webkit-details-marker{display:none}
.rh-build-disclosure>summary:focus-visible{outline:3px solid #0C831F;outline-offset:8px;border-radius:8px}
.rh-build-heading{display:flex;align-items:center;justify-content:space-between;gap:20px}
.rh-build-toggle{display:flex;align-items:center;justify-content:center;flex:none;width:44px;height:44px;border:1px solid var(--line,#e6e8eb);border-radius:50%;font-size:26px;font-weight:400}
.rh-build-toggle::before{content:"+"}
.rh-build-disclosure[open] .rh-build-toggle::before{content:"−"}
.rh-build-disclosure:not([open])>summary{margin-bottom:0}
.rh-build-disclosure .rh-flow .rv{opacity:1;transform:none}
                                `}</style>
                                <details className="rh-build-disclosure">
                                    <summary className="rh-ch-head">
                                        <div className="rh-eyebrow"><b>14</b><i aria-hidden="true" /><span>The build</span></div>
                                        <div className="rh-build-heading">
                                            <h2 className="t-h2" id="rh-t-14">How we built it</h2>
                                            <span className="rh-build-toggle" aria-hidden="true" />
                                        </div>
                                    </summary>
                                    <div className="rh-flow">
                                        <p className="t-lead">Every version in this story was a working build in the browser, not a mockup. That let anyone open it on their own phone, since we couldn’t test inside Blinkit.</p>
                                <Sub label="The final build" title="Three days, two people" />
                                <div className="rh-lanes">
                                    {WORKFLOW.map((w) => (
                                        <div className="rh-lane rv" key={w.n} style={{ ["--lc" as any]: w.c }}>
                                            <div className="rh-lane-head">
                                                <span className="rh-index">{w.n}</span>
                                                <span className="t-label">{w.who}</span>
                                            </div>
                                            <p className="t-h3">{w.t}</p>
                                            <p className="t-small">{w.d}</p>
                                            <div className="rh-pills">
                                                {w.chips.map((c) => (
                                                    <span className="rh-pill" key={c}>
                                                        {c}
                                                    </span>
                                                ))}
                                            </div>
                                            <img className={"rh-lane-img" + (w.plain ? " rh-plain" : "")} style={{ aspectRatio: w.ratio }} src={img(w.im)} alt="" loading="lazy" />
                                        </div>
                                    ))}
                                </div>
                                <Sub label="The AI-assisted workflow" title="Our calls, built faster with AI">
                                    <p className="t-body">We made the design calls and checked every build against the Blinkit app. Claude helped us turn them into code faster.</p>
                                </Sub>
                                <Chain className="rh-cycle" items={["Reference", "Design", "Build", "Check", "Refine"]} />
                                <div className="rh-ai rh-ai-flip rv" style={{ background: "rgb(253, 248, 234)", borderColor: "rgb(245, 233, 196)" }}>
                                    <div className="rh-ai-copy">
                                        <div className="rh-lane-head">
                                            <span className="rh-kicker">Design with intent</span>
                                        </div>
                                        <p className="t-h3">Trying variations, then refining them</p>
                                        <p className="t-body">
                                            We decided the interaction, hierarchy, spacing and visual direction. Claude helped us try variations quickly, and every one was checked against the real app.
                                        </p>
                                        <div className="rh-pills">
                                            {["Interaction", "Visual hierarchy", "Components", "Visual direction"].map((c) => (
                                                <span className="rh-pill" key={c}>
                                                    <i style={{ background: "rgb(245, 200, 66)" }} />
                                                    {c}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <figure className="rh-ai-fig">
                                        <img className="rh-ai-img" style={{ aspectRatio: "1.88" }} src={img("twcSMfLpw2vjiwglUD3oFE52528.webp")} alt="The Figma canvas: hundreds of audited screens" loading="lazy" />
                                        <figcaption className="rh-note">Our canvas: every screen checked against Blinkit.</figcaption>
                                    </figure>
                                </div>
                                <Take img={img("mmrfTSO7gZkf8YLbbnduaJx49C8.webp")} kicker="The takeaway">
                                    Claude helped us build faster. We checked and refined each interaction ourselves.
                                </Take>

                                    </div>
                                </details>
                            </section>

                            <Sec n="15" title="Race it on your phone." lead="Open the prototype in your browser. Supported phones can place the track in AR; other devices use camera mode or a 3D view.">
                                <div className="rh-try rv">
                                    <div className="rh-try-copy">
                                        <div className="rh-scan">
                                            <img className="rh-qr" src={img("89g6NJidHhqAF8Y25eP9IgK4wU.webp")} alt="QR code for the live prototype" loading="lazy" />
                                            <div>
                                                <p className="rh-kicker">Scan to race</p>
                                                <a className="rh-src" href={LIVE} target="_blank" rel="noopener" style={{ fontSize: 15 }}>
                                                    blinkit-hot-wheels.vercel.app ↗
                                                </a>
                                                <p className="t-small">Open it on your phone to race on your own floor.</p>
                                            </div>
                                        </div>
                                        <div className="rh-try-intro">
                                            <p className="t-h3">Or try it right here.</p>
                                            <p className="t-body">The live build runs inside this phone. Scroll, tap, and start a race.</p>
                                        </div>
                                        <div className="rh-where">
                                            <div>
                                                <p className="t-label">On a laptop</p>
                                                <p className="t-small">Play the full race in 3D and explore the campaign screens.</p>
                                            </div>
                                            <div>
                                                <p className="t-label">On your phone</p>
                                                <p className="t-small">Open the link or scan the code to race on your own floor in AR.</p>
                                            </div>
                                        </div>
                                        <div className="rh-actions">
                                            <a className="rh-btn rh-btn-solid" href={demo} target="_blank" rel="noopener noreferrer">
                                                Open in a new tab ↗
                                            </a>
                                            <button type="button" className="rh-btn rh-btn-line" onClick={() => setAttempt((n) => n + 1)}>
                                                Restart demo
                                            </button>
                                        </div>
                                    </div>
                                    <LivePhone url={demo} attempt={attempt} statusBg={props.statusBg} statusInk={props.statusInk} />
                                </div>
                            </Sec>

                            <div style={{ marginTop: "var(--s-sec)" }}>
                                <a className="rh-deep" href="/hotwheels-research">
                                    <span className="rh-deep-copy">
                                        <span className="rh-kicker">Deep dive</span>
                                        <span className="rh-deep-title">The research behind the decisions</span>
                                        <span className="t-small">Survey, market checks and feasibility.</span>
                                    </span>
                                    <span className="rh-btn rh-btn-solid">View the full research ↗</span>
                                </a>
                            </div>

                            <footer style={{ marginTop: "var(--s-sec)" }}>
                                <div className="rh-closing-foot">
                                    <p className="t-small">Thanks for reading. Race It Home, by Digvijay Shelar and Vibha Shree M S.</p>
                                    <button type="button" className="rh-totop" onClick={toTop}>
                                        <i aria-hidden="true"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" style={{ display: "block" }}><path d="m4.5 12 5.5-5.5 5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></i>Back to top
                                    </button>
                                </div>
                            </footer>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    )
}

addPropertyControls(RaceItHomeV3, {
    launchVideoUrl: { type: ControlType.String, title: "Launch video URL", defaultValue: CONTROLS[0].afterVideo },
    raceVideoUrl: { type: ControlType.String, title: "Race video URL", defaultValue: "" },
    jumpVideoUrl: { type: ControlType.String, title: "Jump video URL", defaultValue: CONTROLS[2].afterVideo },
    loopVideoUrl: { type: ControlType.String, title: "Loop video URL", defaultValue: "" },
    demoUrl: { type: ControlType.String, title: "Demo URL", defaultValue: "https://blinkit-hot-wheels.vercel.app/?me=1" },
    skuFeedUrl: { type: ControlType.String, title: "Daily SKU feed URL", defaultValue: "" },
    statusBg: { type: ControlType.Color, title: "Status bar", defaultValue: "#FFFFFF" },
    statusInk: { type: ControlType.Color, title: "Status text", defaultValue: "#000000" },
})
RaceItHomeV3.defaultProps = { demoUrl: "https://blinkit-hot-wheels.vercel.app/?me=1", skuFeedUrl: "", statusBg: "#FFFFFF", statusInk: "#000000" }
