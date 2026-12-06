"use client"
// The onboarding, See why and progress screens are live, rebuilt in code from the Figma
// frames (components/framer/EliteFitLive.tsx): they play a short demo and respond to taps.
// EliteFit: a premium health and fitness tracker (Revolut design home task).
// Built on the Race It Home case-study system (type roles, section rhythm, Take callouts,
// phone frames), re-themed through the shared colour variables.
// Storyline: one person (Arjun) and one morning question carry the whole study, from the
// problem, through research and decisions, to the screens and what I learned.
// Layout rules: open columns with a thin top rule instead of filled boxes; filled panels only
// where weight is earned (insights, personas, problem); no gradients; one idea per block;
// every block fades up once as it enters the viewport.
// Section ids (ef-ch-NN) feed ProjectChapterRail, which draws the running-track rail.
import * as React from "react"
import { useEffect, useRef } from "react"
import { CSS } from "@/components/framer/RaceItHomeV3Styles"
import { PAGE_CSS, Take, Sub, Phones, Phone, Floating, isStill, reducedMotion, useCountUp } from "@/components/framer/RaceItHomeV3Parts"
// @ts-ignore Framer code component module
import CaseStudyDetails from "@/components/framer/CaseStudyDetails"
import EliteFitHero from "@/components/framer/EliteFitHero"
import { LiveGoal, LiveFrequency, LiveStats, LiveProgress, LiveWeekly, LiveWhy, LiveMove, LiveAdjust, LivePhone } from "@/components/framer/EliteFitLive"

const s = (f: string) => "/media/elitefit/" + f + ".webp"

export const EF_CHAPTERS: [string, string][] = [
    ["01", "The brief"],
    ["02", "Listening first"],
    ["03", "What kept coming up"],
    ["04", "Who I designed for"],
    ["05", "The problem"],
    ["06", "Choosing what to build"],
    ["07", "Flows and wireframes"],
    ["08", "Ideas I threw away"],
    ["09", "Onboarding"],
    ["10", "A normal morning"],
    ["11", "Then real life"],
    ["12", "No double logging"],
    ["13", "Am I getting fitter?"],
    ["14", "Wearables and AI"],
    ["15", "Calm at 6 am"],
    ["16", "What I learned"],
]

function Sec(p: { n: string; title: React.ReactNode; lead?: React.ReactNode; children: React.ReactNode }) {
    const name = (EF_CHAPTERS.find((c) => c[0] === p.n) || ["", ""])[1]
    return (
        <section className="rh-ch" id={"ef-ch-" + p.n} data-ch={p.n} aria-labelledby={"ef-t-" + p.n}>
            <div className="rh-ch-head rv">
                <div className="rh-eyebrow">
                    <b>{p.n}</b>
                    <i aria-hidden="true" />
                    <span>{name}</span>
                </div>
                <h2 className="t-h2" id={"ef-t-" + p.n}>{p.title}</h2>
                {p.lead && <p className="t-lead">{p.lead}</p>}
            </div>
            <div className="rh-flow">{p.children}</div>
        </section>
    )
}

const EF_CSS = `
.rh.ef{--green:#0E7A55;--greenD:#0A5A3F;--greenM:#3FAE82;--greenT:#E6F3EB;--greenL:#C5E6D5;--yellow:#C9A46A;--yellowT:#F7F0E3;--blueT:#E6F3EB;--ink2:#15130F;--surf2:#F7F3EC;--surf:#F7F3EC;--line:#ECE5DA;--ink:#15130F;--body:#3D3833;--muted:#655D56;--espresso:#2B2018;
  --emerald:linear-gradient(135deg,#0A5A3F 0%,#1F9468 100%);
  --s-sec:64px;--s-head:36px;--s-block:44px;--s-group:88px;--s-tight:24px;--ef-gap:28px}
@container rh (min-width:900px){.rh.ef{--s-sec:104px;--s-head:52px;--s-block:56px;--s-group:120px;--s-tight:28px;--ef-gap:40px}}
.rh.ef .rh-mk{--ul:#7ED3AA}
.rh.ef .rh-take-kicker,.rh.ef .rh-take-kicker *{color:var(--green)}
.rh.ef .rh-ch-head .t-lead{max-width:600px}
.rh.ef .rh-sub .t-body{max-width:600px}

/* Scroll reveal, only once JS sets .ef-anim, so the page is complete without it. */
.ef-anim .rv{opacity:0;transform:translateY(24px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1)}
.ef-anim .rv.ef-in{opacity:1;transform:none}
.ef-anim .ef-stagger>*{opacity:0;transform:translateY(20px);transition:opacity .6s cubic-bezier(.2,.7,.2,1),transform .6s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i,0) * 70ms)}
.ef-anim .ef-stagger.ef-in>*{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.ef-anim .rv,.ef-anim .ef-stagger>*{opacity:1;transform:none;transition:none}}

/* iPhone 15 Pro frame. The screen keeps its exact 393:852 shape; the bezel is padding
   around it, so designs are never squeezed. Dynamic Island: 126×37 pt, 11 pt from the top. */
/* Frame size follows the phone: the bezel is 2.8% (iPhone 15 Pro) and the metal rings are in
   container units, so a small phone keeps a thin frame and the screen fills the mockup. */
.rh.ef .rh-fig,.rh.ef .ef-anno-ph,.rh.ef .ef-reveal-phones figure{container-type:inline-size}
.rh.ef .rh-phone{aspect-ratio:auto;height:auto;overflow:visible;padding:2.8%;border-radius:14.5%/6.7%;background:#060607;
  box-shadow:0 0 0 .45cqi #8d929b,0 0 0 .9cqi #3a3d43,0 0 0 1.2cqi #9ba0a8,0 8cqi 16cqi -6cqi rgba(16,17,40,.4)}
.rh.ef .rh-phone::before{content:"";position:absolute;right:-5px;top:24%;width:3px;height:11%;border-radius:0 3px 3px 0;background:linear-gradient(90deg,#6f747c,#a7acb4)}
.rh.ef .rh-phone::after{content:"";position:absolute;left:-5px;top:17%;width:3px;height:6%;border-radius:3px 0 0 3px;background:linear-gradient(270deg,#6f747c,#a7acb4)}
.rh.ef .rh-phone-screen{height:auto;aspect-ratio:393/852;border-radius:12.4%/5.75%}
.rh.ef .rh-phone-screen>img{object-fit:cover}
.rh.ef .rh-phone-screen::after{content:"";position:absolute;z-index:2;left:50%;top:1.3%;width:32%;height:4.3%;translate:-50% 0;border-radius:999px;background:#000;pointer-events:none}
.rh.ef .rh-phones{gap:44px 16px;grid-template-columns:repeat(2,minmax(0,1fr));justify-items:center}
.rh.ef .rh-phones>.rh-fig:last-child:nth-child(odd){grid-column:1/-1;width:calc(50% - 8px)}
/* From tablet up, a row of phones always fills its space evenly: phones grow to the space they
   have (up to --pw), the gap scales with the viewport, and short rows (2 or 3) sit centred. */
@container rh (min-width:600px){
  .rh.ef .rh-phones{--pg:clamp(28px,4.5cqi,72px);display:flex;flex-wrap:wrap;justify-content:center;gap:56px var(--pg);max-width:none}
  .rh.ef .rh-phones>.rh-fig{flex:0 0 max(140px,min(var(--pw,260px),calc((100% - (var(--n) - 1) * var(--pg)) / var(--n))))}
  .rh.ef .rh-phones>.rh-fig .rh-phone,.rh.ef .rh-phones>.rh-fig figcaption{width:100%}
}
.rh.ef .rh-fig{width:100%;align-items:center}
.rh.ef .rh-fig .rh-phone,.rh.ef .rh-fig figcaption{width:min(100%,var(--pw,240px))}
.rh.ef .rh-fig figcaption{margin-top:6px}

/* Type roles beyond the shared ones. */
.ef-k{font:700 12px/1.3 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--green)}
.ef-num{font:700 clamp(40px,5cqi,54px)/1 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;letter-spacing:-.035em;color:var(--c,var(--green))}
.ef-it{font:600 var(--t4)/1.3 'Schibsted Grotesk',sans-serif;color:var(--ink);margin:0}
.ef-ib{font:400 var(--t6)/1.6 'Schibsted Grotesk',sans-serif;color:var(--body);margin:0}

/* Key numbers: one emerald, with a soft gradient for depth. */
.ef-num,.ef-bar strong,.ef-insight strong,.ef-time,.ef-donut li b,.ef-lesson::before{background:var(--emerald);-webkit-background-clip:text;background-clip:text;color:transparent!important}
/* Open columns: a thin rule on top, no box. */
.ef-cols{display:grid;grid-template-columns:minmax(0,1fr);gap:36px var(--ef-gap)}
@container rh (min-width:700px){.ef-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.ef-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}
.ef-col{display:flex;flex-direction:column;gap:12px;padding-top:20px;border-top:1px solid var(--line);min-width:0}
.ef-col.ef-accent{border-top:0;padding:28px 28px 30px;border-radius:24px;background:var(--t,var(--surf2));box-shadow:inset 0 0 0 1px rgba(120,90,50,.06)}

/* Opening scene. */
.ef-open{display:grid;grid-template-columns:minmax(0,1fr);gap:32px;align-items:center}
@container rh (min-width:820px){.ef-open{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px}}
.ef-open img{width:100%;max-width:420px;margin:0 auto}
.ef-open-copy{display:flex;flex-direction:column;gap:18px}
.ef-time{font:700 clamp(40px,5cqi,54px)/1 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;letter-spacing:-.03em;color:var(--green)}
.ef-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.ef-chips span{padding:9px 14px;border-radius:99px;background:var(--surf2);font:500 14px/1 'Schibsted Grotesk',sans-serif;color:var(--body)}
.ef-brief{display:flex;flex-wrap:wrap;gap:10px 28px;padding-top:20px;border-top:1px solid var(--line)}
.ef-brief span{font:500 var(--t6)/1.4 'Schibsted Grotesk',sans-serif;color:var(--body)}
.ef-brief b{color:var(--ink);font-weight:600}

.ef-bars{display:flex;flex-direction:column;gap:30px;max-width:760px}
.ef-bar{display:grid;grid-template-columns:120px minmax(0,1fr);gap:10px 24px;align-items:center}
.ef-bar strong{grid-row:span 2;font:700 clamp(40px,5cqi,54px)/1 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;color:var(--c);letter-spacing:-.035em}
.ef-bar p{margin:0;display:flex;justify-content:space-between;gap:12px;font:600 var(--t5)/1.3 'Schibsted Grotesk',sans-serif}
.ef-bar p small{font:400 14px/1.3 'Schibsted Grotesk',sans-serif;color:var(--muted);white-space:nowrap}
@container rh (max-width:560px){.ef-bar{grid-template-columns:92px minmax(0,1fr);gap:8px 14px}}
.ef-track{height:10px;border-radius:99px;background:#EFE8DC;overflow:hidden}
.ef-track i{display:block;height:100%;width:calc(var(--w) * 1%);border-radius:inherit;background:linear-gradient(90deg,#3FAE82,#0E7A55)}

.ef-list{display:flex;flex-direction:column;gap:16px;margin:4px 0 0;padding:0;list-style:none}
.ef-list li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 10px;font:400 var(--t6)/1.35 'Schibsted Grotesk',sans-serif}
.ef-list li b{font-weight:600}
.ef-list li::after{content:"";grid-column:1/-1;height:4px;border-radius:9px;background:linear-gradient(90deg,var(--c,var(--green)) calc(var(--w) * 1%),#EFE8DC 0)}

.ef-insights{display:grid;grid-template-columns:minmax(0,1fr);gap:20px}
@container rh (min-width:620px){.ef-insights{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container rh (min-width:1000px){.ef-insights{grid-template-columns:repeat(4,minmax(0,1fr))}}
.ef-insight{--c:var(--green);display:flex;flex-direction:column;gap:8px;padding:24px 24px 26px;border-radius:24px;background:var(--surf2);box-shadow:inset 0 0 0 1px rgba(120,90,50,.06);min-width:0}

.ef-insight img{width:100%;aspect-ratio:1/1;object-fit:contain;object-position:bottom;margin-bottom:10px}
.ef-insight strong{font:700 clamp(40px,5cqi,54px)/1 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;letter-spacing:-.035em;color:var(--c)}
.ef-insight q{font:italic 400 14px/1.5 'Schibsted Grotesk',sans-serif;color:var(--muted);margin-top:auto;padding-top:14px}

.ef-personas{display:grid;grid-template-columns:minmax(0,1fr);gap:24px}
@container rh (min-width:820px){.ef-personas{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ef-persona{display:grid;grid-template-columns:132px minmax(0,1fr);gap:6px 24px;padding:32px;border-radius:28px;background:var(--surf2);align-content:start}
.ef-persona img{grid-row:span 3;width:132px;height:168px;object-fit:contain;object-position:bottom}
.ef-persona .ef-k{align-self:end}
.ef-persona h3{font:600 var(--t3)/1.3 'Schibsted Grotesk',sans-serif;letter-spacing:-.015em;margin:0}
.ef-persona blockquote{grid-column:1/-1;margin:24px 0 8px;font:500 var(--t4)/1.45 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.ef-persona dl{grid-column:1/-1;margin:0;display:flex;flex-direction:column}
.ef-persona dl>div{display:grid;grid-template-columns:120px minmax(0,1fr);gap:12px;padding:14px 0;border-top:1px solid rgba(0,0,0,.07)}
.ef-persona dt{font:700 12px/1.5 'Schibsted Grotesk',sans-serif;color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
.ef-persona dd{margin:0;font:400 var(--t6)/1.5 'Schibsted Grotesk',sans-serif}

.ef-matrix-wrap{overflow-x:auto}
.ef-matrix{width:100%;min-width:640px;border-collapse:collapse;font:400 var(--t6)/1.3 'Schibsted Grotesk',sans-serif}
.ef-matrix th{font:700 12px/1.35 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);text-align:center;padding:0 10px 18px;vertical-align:bottom}
.ef-matrix th:first-child,.ef-matrix td:first-child{text-align:left;padding-left:0}
.ef-matrix td{padding:18px 10px;text-align:center;border-top:1px solid var(--line)}
.ef-matrix td small{display:block;margin-top:3px;color:var(--muted);font-size:12px}
.ef-matrix tr.ef-ours td{font-weight:600;color:var(--ink);border-top:0;background:var(--greenT)}
.ef-matrix tr.ef-ours td:first-child{padding-left:12px;border-radius:16px 0 0 16px}.ef-matrix tr.ef-ours td:last-child{border-radius:0 16px 16px 0}
.ef-dot{display:inline-block;width:14px;height:14px;border-radius:50%;border:1.5px solid var(--green);vertical-align:middle}
.ef-dot-full{background:var(--green)}
.ef-dot-half{background:linear-gradient(90deg,var(--green) 50%,transparent 50%)}
.ef-dot-none{border-color:#c4c8d0}
.ef-swipe{display:none;margin:10px 0 0;font:500 14px/1.3 'Schibsted Grotesk',sans-serif;color:var(--muted)}
@container rh (max-width:680px){.ef-swipe{display:block}}
.ef-legend{display:flex;gap:20px;flex-wrap:wrap;margin-top:18px;font:400 14px/1 'Schibsted Grotesk',sans-serif;color:var(--muted)}
.ef-legend span{display:inline-flex;gap:6px;align-items:center}

.ef-tags{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 0;padding:0;list-style:none}
.ef-tags li{padding:9px 14px;border-radius:99px;background:#fff;font:500 14px/1.3 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.ef-tags.ef-muted li{background:#fff;color:var(--muted)}

.ef-rows{display:flex;flex-direction:column}
.ef-row{display:grid;grid-template-columns:minmax(0,1fr);gap:6px 32px;padding:24px 0;border-top:1px solid var(--line)}
.ef-row:last-child{border-bottom:1px solid var(--line)}
@container rh (min-width:800px){.ef-row{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);align-items:baseline}}
.ef-row b{font:600 var(--t5)/1.4 'Schibsted Grotesk',sans-serif}
.ef-row p{margin:0;font:400 var(--t6)/1.6 'Schibsted Grotesk',sans-serif;color:var(--body)}

.ef-flows{display:flex;flex-direction:column}
.ef-flow{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;padding:26px 0;border-top:1px solid var(--line)}
.ef-flow:last-child{border-bottom:1px solid var(--line)}
@container rh (min-width:900px){.ef-flow{grid-template-columns:180px minmax(0,1fr);align-items:center}}
.ef-flow>p{margin:0}
.ef-flow>p small{display:block;font:700 12px/1.3 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.ef-flow>p b{display:block;margin-top:4px;font:600 var(--t5)/1.3 'Schibsted Grotesk',sans-serif}
.ef-flow ol{display:flex;flex-wrap:wrap;gap:12px 0;margin:0;padding:0;list-style:none;align-items:center}
.ef-flow li{display:flex;align-items:center;font:500 14px/1.3 'Schibsted Grotesk',sans-serif}
.ef-flow li span{padding:10px 15px;border-radius:99px;background:var(--surf2)}
.ef-flow li.key span{background:var(--green);color:#fff}
.ef-flow li+li::before{content:"";width:20px;height:1.5px;background:#D5D9DE;margin:0 4px}
@container rh (max-width:599px){.ef-flow ol{flex-direction:column;align-items:flex-start;gap:0}.ef-flow li{flex-direction:column;align-items:flex-start}.ef-flow li+li::before{width:1.5px;height:10px;margin:0 0 0 22px}
  .rh.ef .ef-pipe{flex-direction:column;align-items:flex-start}.rh.ef .ef-pipe>span{width:100%}.rh.ef .ef-pipe>i{display:block;width:1.5px;height:14px;margin:0 0 0 28px}}

.ef-pipe{display:flex;flex-wrap:wrap;gap:14px 0;align-items:center}
.ef-pipe>span{display:flex;flex-direction:column;gap:3px;padding:16px 22px;border-radius:18px;background:var(--surf2)}
.ef-pipe>span b{font:600 var(--t6)/1.3 'Schibsted Grotesk',sans-serif}
.ef-pipe>span small{font:400 14px/1.3 'Schibsted Grotesk',sans-serif;color:var(--muted)}
.ef-pipe>span:last-child{background:var(--green);color:#fff}
.ef-pipe>span:last-child small{color:rgba(255,255,255,.75)}
.ef-pipe>i{width:28px;height:1.5px;background:#D5D9DE;margin:0 6px}

.ef-pairs{display:grid;grid-template-columns:minmax(0,1fr);gap:64px var(--ef-gap)}
@container rh (min-width:760px){.ef-pairs{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container rh (min-width:1060px){.ef-pairs{grid-template-columns:repeat(3,minmax(0,1fr))}}
.ef-pair{display:flex;flex-direction:column;gap:12px;min-width:0}
.ef-pair-imgs{display:grid;grid-template-columns:1fr 24px 1fr;align-items:center;gap:8px;padding:22px;border-radius:24px;background:var(--surf2)}
.ef-pair-imgs figure{margin:0;display:flex;flex-direction:column;gap:10px;align-items:center}
.ef-pair-imgs img{width:100%;aspect-ratio:393/852;object-fit:cover;border-radius:12px;box-shadow:0 0 0 1px #e3e5ea;background:#fff}
.ef-pair-imgs figcaption{font:700 12px/1 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.ef-pair-imgs figure.now figcaption{color:var(--green)}
.ef-pair-imgs>span{text-align:center;color:var(--muted)}
.ef-pair .ef-k{color:var(--muted);margin-top:4px}

.ef-anno{display:grid;grid-template-columns:minmax(0,1fr);gap:48px;align-items:center}
@container rh (min-width:820px){.ef-anno{grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:96px}}
.ef-anno .rh-phone{max-width:320px;margin:0 auto}
.ef-anno-ph{position:relative;max-width:320px;width:100%;margin:0 auto}
.ef-pin{position:absolute;z-index:3;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:var(--green);color:#fff;font:700 12px/28px 'Schibsted Grotesk',sans-serif;text-align:center;box-shadow:0 0 0 3px #fff,0 6px 14px -4px rgba(0,0,0,.45);pointer-events:none}
.ef-anno li::before{background:var(--green)!important;color:#fff!important}
/* Notes fade up one by one; each pin pops in with its note. Visible by default (no JS, reduced motion). */
.ef-anno li:nth-child(1){--i:0}.ef-anno li:nth-child(2){--i:1}.ef-anno li:nth-child(3){--i:2}.ef-anno li:nth-child(4){--i:3}
.ef-anim .ef-anno li{opacity:0;transform:translateY(14px)}
.ef-anim .ef-anno .ef-pin{opacity:0;transform:scale(.4)}
.ef-anim .ef-anno.ef-in li{opacity:1;transform:none;transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1);transition-delay:calc(.35s + var(--i) * .45s)}
.ef-anim .ef-anno.ef-in .ef-pin{opacity:1;transform:none;transition:opacity .35s ease,transform .45s cubic-bezier(.34,1.56,.64,1);transition-delay:calc(.35s + var(--i) * .45s)}
@media (prefers-reduced-motion:reduce){.ef-anim .ef-anno li,.ef-anim .ef-anno .ef-pin{opacity:1;transform:none;transition:none}}
.ef-anno ol{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:32px;counter-reset:a}
.ef-anno li{display:grid;grid-template-columns:36px minmax(0,1fr);gap:6px 18px}
.ef-anno li::before{counter-increment:a;content:counter(a,decimal-leading-zero);grid-row:span 2;width:36px;height:36px;border-radius:50%;background:var(--greenT);color:var(--green);font:700 13px/36px 'Schibsted Grotesk',sans-serif;text-align:center}


.ef-swatches{display:flex;gap:8px;flex-wrap:wrap;margin-top:4px}
.ef-swatches i{width:36px;height:36px;border-radius:10px;background:var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.ef-type{display:flex;flex-direction:column;gap:10px;margin-top:4px}
.ef-type span{display:flex;justify-content:space-between;align-items:baseline;gap:10px;border-bottom:1px solid var(--line);padding-bottom:10px;font-family:'Geist','Schibsted Grotesk',sans-serif}
.ef-type small{font:400 12px/1 'Schibsted Grotesk',sans-serif;color:var(--muted)}

.ef-lessons{display:flex;flex-direction:column;counter-reset:l}
.ef-lesson{display:grid;grid-template-columns:minmax(0,1fr);gap:8px 32px;padding:28px 0;border-top:1px solid var(--line)}
.ef-lesson:last-child{border-bottom:1px solid var(--line)}
@container rh (min-width:820px){.ef-lesson{grid-template-columns:72px minmax(0,1fr) minmax(0,1.2fr);align-items:baseline}}
.ef-lesson::before{counter-increment:l;content:counter(l,decimal-leading-zero);font:700 28px/1 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;color:var(--green)}
.ef-next ul{margin:4px 0 0;padding:0;list-style:none}
.ef-next li{padding:13px 0;border-top:1px solid var(--line);font:500 var(--t6)/1.4 'Schibsted Grotesk',sans-serif}
/* Closing: one panel, Arjun standing on its bottom edge, the last line beside him. */
.ef-outro{display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;gap:8px;margin-top:var(--s-block);padding:clamp(28px,4cqi,48px) clamp(24px,4cqi,56px) 0;border-radius:28px;background:var(--surf2);overflow:hidden}
@container rh (min-width:760px){.ef-outro{grid-template-columns:clamp(120px,13cqi,160px) minmax(0,600px);justify-content:center;justify-items:stretch;align-items:center;gap:clamp(32px,5cqi,72px);padding-top:clamp(24px,3cqi,36px)}}
.ef-outro p{margin:0;padding-bottom:clamp(8px,2cqi,24px);font:700 var(--t2)/1.15 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;letter-spacing:-.03em;max-width:620px;text-wrap:balance;text-align:left}
.ef-outro img{display:block;width:100%;max-width:160px;height:auto;align-self:end}
@container rh (max-width:759px){.ef-outro p{text-align:center;padding-bottom:0}.ef-outro img{order:2;max-width:150px}}
.ef-app{display:flex;align-items:center;gap:12px}
.ef-logo{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:var(--bg);box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}
.ef-logo img{width:20px;height:20px}
.ef-logo img[src$="garmin.svg"]{width:30px;height:30px}
.ef-logo svg{width:24px;height:24px}
.ef-logo b{font:800 7.5px/1 'Schibsted Grotesk',sans-serif;color:#fff;letter-spacing:.04em}
.ef-app small{display:block;margin-top:3px;color:var(--muted);font-size:12px;font-weight:400}
.ef-rules{display:grid;grid-template-columns:minmax(0,1fr);gap:0;counter-reset:r}
@container rh (min-width:760px){.ef-rules{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:var(--ef-gap)}}
@container rh (min-width:1060px){.ef-rules{grid-template-columns:repeat(4,minmax(0,1fr))}}
.ef-rule{display:flex;flex-direction:column;gap:10px;padding:24px 24px 26px;border-radius:24px;background:var(--surf2);box-shadow:inset 0 0 0 1px rgba(120,90,50,.06)}
.ef-rule img{order:-1;width:100%;aspect-ratio:1/1;object-fit:contain;object-position:bottom;margin-bottom:10px}
/* The affinity map: the real research artifact, opens full size. */
.ef-affinity{margin:0 0 var(--s-block);display:flex;flex-direction:column;gap:14px}
.ef-affinity a{display:block;border-radius:20px;overflow:hidden;background:#1b1b1b;box-shadow:0 0 0 1px var(--line)}
.ef-affinity img{display:block;width:100%;height:auto;transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.ef-affinity a:hover img{transform:scale(1.015)}
.ef-affinity figcaption{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;font:400 var(--t6)/1.5 'Schibsted Grotesk',sans-serif;color:var(--body)}
.ef-affinity figcaption a{background:none;box-shadow:none;border-radius:0;font-weight:600;color:var(--green);text-decoration:none;white-space:nowrap}
/* What our AI won't do: screen + quote + what it does instead. */
.ef-wont{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;margin-bottom:var(--s-group)}
@container rh (min-width:860px){.ef-wont{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}}
.ef-wont-card{display:grid;grid-template-columns:clamp(110px,14cqi,150px) minmax(0,1fr);gap:20px;align-items:start;padding:20px;border-radius:24px;background:var(--surf2);box-shadow:inset 0 0 0 1px rgba(120,90,50,.06)}
.ef-wont-shot{aspect-ratio:3/4;border-radius:16px;overflow:hidden;background:#000;box-shadow:0 0 0 3px #0b0b0d}
.ef-wont-shot img{display:block;width:100%;height:100%;object-fit:cover}
.ef-wont-copy{display:flex;flex-direction:column;gap:10px;min-width:0}
.ef-wont-copy h3{display:flex;gap:10px;align-items:baseline}
.ef-wont-copy h3 i{flex:none;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#EAE3D8;color:var(--ink);font:700 12px/1 'Schibsted Grotesk',sans-serif;font-style:normal;transform:translateY(2px)}
.ef-wont-copy q{font:italic 400 var(--t6)/1.5 'Schibsted Grotesk',sans-serif;color:var(--muted)}
.ef-wont-copy .ef-ib b{color:var(--green);font-weight:600}
.ef-rule::before{counter-increment:r;content:"Rule " counter(r);font:700 12px/1.3 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--green)}
.ef-scene{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:center;padding:clamp(24px,4cqi,48px);border-radius:28px;background:var(--surf2)}
@container rh (min-width:820px){.ef-scene{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:56px}}
.ef-scene .ef-time{font-size:clamp(32px,4.4cqi,48px)}
.ef-edges{display:grid;grid-template-columns:minmax(0,1fr);gap:0 var(--ef-gap)}
@container rh (min-width:760px){.ef-edges{grid-template-columns:repeat(2,minmax(0,1fr))}}
.ef-edge{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;padding:22px 0;border-top:1px solid var(--line)}
.ef-turns{display:flex;flex-direction:column;gap:clamp(56px,8cqi,96px)}
.ef-turn{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:center}
@container rh (min-width:860px){.ef-turn{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:72px}.ef-turn:nth-child(even) .ef-turn-imgs{order:2}}
.ef-turn-imgs{display:grid;grid-template-columns:1fr 28px 1fr;align-items:center;gap:10px;padding:clamp(20px,3cqi,36px);border-radius:28px;background:var(--surf2)}
.ef-turn-imgs figure{margin:0;display:flex;flex-direction:column;gap:12px;align-items:center}
.ef-turn-imgs img{width:100%;aspect-ratio:393/852;object-fit:cover;border-radius:14px;box-shadow:0 0 0 1px #e3e5ea;background:#fff}
.ef-turn-imgs figcaption{font:700 12px/1 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.ef-turn-imgs figure.now figcaption{color:var(--green)}
.ef-turn-imgs>span{text-align:center;color:var(--muted)}
.ef-turn-copy{display:flex;flex-direction:column;gap:14px;max-width:460px}
.ef-turn-copy .ef-k{color:var(--muted)}
.ef-turn-copy h3{font:600 var(--t3)/1.3 'Schibsted Grotesk',sans-serif;letter-spacing:-.015em;margin:0}
/* Captions sit clearly below each phone. */
.rh.ef .rh-fig figcaption{margin-top:26px;gap:6px}
/* Acts and the product reveal. */
.ef-act{display:flex;flex-direction:column;gap:14px;margin-top:var(--s-sec);padding-top:calc(var(--s-sec) * 1.2)}
.rh-main>.ef-act:first-child{margin-top:0;padding-top:clamp(24px,4cqi,56px)}
.ef-act .t-lead{max-width:560px}
.ef-act-t{margin:0;font:700 clamp(44px,6.4cqi,80px)/.98 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;letter-spacing:-.045em;color:var(--ink);text-wrap:balance}
.ef-act+.rh-ch{border-top:0;margin-top:clamp(32px,4cqi,56px);padding-top:0}
.ef-reveal{position:relative;isolation:isolate;overflow:hidden;margin-top:var(--s-sec);padding:clamp(32px,6cqi,80px) clamp(20px,5cqi,72px) clamp(28px,4cqi,48px);border-radius:32px;background:#F3EBDF url(/media/elitefit/hero-dawn.webp) center 75%/cover no-repeat;display:flex;flex-direction:column;align-items:center;gap:clamp(32px,5cqi,64px);text-align:center}
.ef-reveal::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(255,249,241,.94) 0%,rgba(255,249,241,.72) 45%,rgba(255,249,241,.5) 100%)}
.ef-reveal .ef-act-t{color:var(--espresso)}.ef-reveal .t-lead{color:#3E3129}
.ef-reveal-copy{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:640px}
.ef-reveal-phones{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,4cqi,56px);width:100%;max-width:880px;align-items:end}
.ef-reveal-phones figure{margin:0;display:flex;flex-direction:column;gap:18px}
.ef-reveal-phones figure:nth-child(2){transform:translateY(calc(-1 * clamp(12px,3cqi,40px)))}
.ef-anim .ef-reveal-phones.ef-stagger>figure:nth-child(2){transform:translateY(20px)}
.ef-anim .ef-reveal-phones.ef-stagger.ef-in>figure:nth-child(2){transform:translateY(calc(-1 * clamp(12px,3cqi,40px)))}
.ef-reveal-phones figcaption b{display:block;font:600 var(--t5)/1.3 'Schibsted Grotesk',sans-serif;color:var(--espresso)}
.ef-reveal-phones figcaption span{display:inline-block;margin-top:4px;padding:3px 10px;border-radius:99px;background:rgba(255,249,241,.85);font:500 14px/1.4 'Schibsted Grotesk',sans-serif;color:#3E3129}
.ef-reveal-note{margin:0;padding:12px 20px;border-radius:16px;background:rgba(255,249,241,.88);font:500 var(--t6)/1.5 'Schibsted Grotesk',sans-serif;color:#3E3129;max-width:560px}
.ef-reveal+.rh-ch{border-top:0}
/* Design system: a dark spec sheet, rendered live from the tokens. */
@font-face{font-family:'Geist';font-weight:100 900;font-style:normal;font-display:swap;src:url(/fonts/Geist-latin-wght.woff2) format('woff2')}
.ef-ds{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(32px,4cqi,48px) clamp(32px,5cqi,64px);padding:clamp(24px,4.5cqi,56px);border-radius:28px;background:#0A0A0C;color:#fff;font-family:'Geist','Inter',sans-serif;-webkit-font-smoothing:antialiased}
@container rh (min-width:900px){.ef-ds{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.ef-ds-block{display:flex;flex-direction:column;gap:18px;min-width:0}
.ef-ds-k{font:600 12px/1.3 'Geist',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#9A9AA3}
.ef-ds-group{display:flex;flex-direction:column;gap:10px}
.ef-ds-group>small{font:500 13px/1 'Geist',sans-serif;color:#5E5E66}
.ef-ds-sw{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.ef-ds-sw figure{margin:0;display:flex;flex-direction:column;gap:8px;min-width:0}
.ef-ds-sw i{display:block;aspect-ratio:16/10;border-radius:12px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
.ef-ds-sw figcaption{display:flex;flex-direction:column;gap:2px;font:500 12px/1.3 'Geist',sans-serif;min-width:0}
.ef-ds-sw figcaption b{font-weight:500;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ef-ds-sw figcaption span{color:#9A9AA3}
.ef-ds-type{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.ef-ds-type li{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.08)}
.ef-ds-type li span{line-height:1.15;letter-spacing:-.01em;color:#fff;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ef-ds-type li small{flex:none;font:500 12px/1 'Geist',sans-serif;color:#9A9AA3}
.ef-ds-comp{display:flex;flex-direction:column;gap:14px;align-items:flex-start}
.ef-ds-calls{display:flex;flex-wrap:wrap;gap:8px}
.ef-ds-calls span{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);font:500 15px/1 'Geist',sans-serif}
.ef-ds-calls i{width:8px;height:8px;border-radius:50%}
.ef-ds-cta,.ef-ds-ghost{width:100%;max-width:340px;height:48px;border:0;border-radius:24px;font:500 16px/1 'Geist',sans-serif;cursor:default}
.ef-ds-cta{background:#fff;color:#0A0A0C}
.ef-ds-ghost{background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);color:#fff}
.ef-ds-chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ef-ds-chips span{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(255,255,255,.10);font:500 15px/1 'Geist',sans-serif;color:rgba(255,255,255,.75)}
.ef-ds-chips span.on{background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.6);color:#fff;padding-right:8px}
.ef-ds-chips em{font-style:normal;width:20px;height:20px;border-radius:50%;background:#fff;color:#0A0A0C;display:grid;place-items:center;font:500 12px/1 'Geist',sans-serif}
.ef-ds-chips span.better{height:24px;padding:0 8px;background:rgba(255,255,255,.10);box-shadow:none;color:#5EE0A1;font-size:12px}
.ef-ds-chips span.delta{height:auto;padding:0;background:none;box-shadow:none;color:#5EE0A1;font-size:14px;font-weight:400}
.ef-ds-space{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.ef-ds-space li{display:flex;align-items:center;gap:12px}
.ef-ds-space i{display:block;height:12px;border-radius:3px;background:#5EE0A1;opacity:.85}
.ef-ds-space small,.ef-ds-radius small{font:500 12px/1 'Geist',sans-serif;color:#9A9AA3}
.ef-ds-radius{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:14px}
.ef-ds-radius li{display:flex;flex-direction:column;align-items:center;gap:8px}
.ef-ds-radius i{display:block;width:48px;height:48px;background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35)}
@container rh (max-width:599px){.ef-ds-sw{grid-template-columns:repeat(2,minmax(0,1fr))}.ef-ds-sw i{aspect-ratio:3/1}.ef-ds-type li{flex-direction:column;align-items:flex-start;gap:6px}.ef-ds-type li span{white-space:normal}}
.ef-ds-why{display:grid;grid-template-columns:minmax(0,1fr);gap:20px var(--ef-gap);margin-top:var(--s-block)}
@container rh (min-width:760px){.ef-ds-why{grid-template-columns:repeat(3,minmax(0,1fr))}}
.ef-ds-why>div{display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid var(--line)}
/* The brief: one grey panel holding four white cards, like the Hot Wheels panels. */
.ef-brief-panel{display:flex;flex-direction:column;gap:32px;padding:clamp(24px,4cqi,48px);border-radius:28px;background:var(--surf2)}
.ef-brief-top{display:flex;flex-direction:column;gap:12px}
.ef-brief-top p{margin:0;font:500 clamp(21px,2.4cqi,28px)/1.35 'Schibsted Grotesk',sans-serif;letter-spacing:-.01em;color:var(--ink)}
.ef-brief-cards{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
@container rh (min-width:560px){.ef-brief-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container rh (min-width:960px){.ef-brief-cards{grid-template-columns:repeat(4,minmax(0,1fr))}}
.ef-brief-cards a{display:flex;flex-direction:column;gap:8px;padding:22px 22px 20px;border-radius:20px;background:#fff;box-shadow:0 0 0 1px var(--line);color:inherit;text-decoration:none;transition:box-shadow .2s,transform .2s}
.ef-brief-cards a:focus-visible{outline:2px solid var(--green);outline-offset:3px}
.ef-brief-cards a:hover{box-shadow:0 0 0 1px var(--greenL),0 12px 28px -18px rgba(15,60,40,.35);transform:translateY(-2px)}
.ef-brief-cards .ef-ic{width:44px;height:44px;padding:11px;margin-bottom:10px;border-radius:12px;background:var(--greenT);color:var(--green)}
.ef-brief-cards .ef-it{flex:1}
.ef-brief-cards em{font-style:normal;margin-top:10px;font:600 14px/1.4 'Schibsted Grotesk',sans-serif;color:var(--green)}
@container rh (max-width:559px){.ef-brief-cards a{display:grid;grid-template-columns:44px minmax(0,1fr);gap:4px 16px;padding:18px}.ef-brief-cards .ef-ic{grid-row:span 3;margin:0}.ef-brief-cards em{margin-top:4px}}
/* Wireframes: plain greyscale screens, no device frame. */
.ef-wires{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 16px}
@container rh (min-width:620px){.ef-wires{grid-template-columns:repeat(3,minmax(0,1fr))}}
@container rh (min-width:980px){.ef-wires{grid-template-columns:repeat(6,minmax(0,1fr));gap:20px 16px}}
.ef-wires figure{margin:0;display:flex;flex-direction:column;gap:14px}
.ef-wires img{width:100%;aspect-ratio:393/852;object-fit:cover;border-radius:14px;background:#fff;box-shadow:0 0 0 1px var(--line),0 14px 30px -22px rgba(16,17,20,.35)}
.ef-wires figcaption{font:500 14px/1.4 'Schibsted Grotesk',sans-serif;color:var(--body)}
.ef-srclogo{width:44px;height:44px;display:block;margin-bottom:4px}
/* Research sources with their logos. */
.ef-src{display:flex;align-items:center;gap:12px}
.ef-src .ef-logo{width:40px;height:40px;border-radius:12px}
.ef-src .ef-logo img{width:22px;height:22px}
/* Paying: donut + reasons. */
.ef-pay{display:grid;grid-template-columns:minmax(0,1fr);gap:40px;align-items:center}
@container rh (min-width:820px){.ef-pay{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:80px}}
.ef-donut{display:flex;align-items:center;gap:28px}
.ef-donut svg{width:180px;height:180px;flex:none}
.ef-donut circle.seg{fill:none;transition:stroke-dasharray 1.2s cubic-bezier(.2,.7,.2,1)}
.ef-anim .ef-donut:not(.ef-in) circle.seg{stroke-dasharray:0 100 !important}
.ef-donut ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px}
.ef-donut li{display:grid;grid-template-columns:12px auto;gap:2px 10px;align-items:center;font:400 14px/1.3 'Schibsted Grotesk',sans-serif;color:var(--body)}
.ef-donut li i{width:12px;height:12px;border-radius:4px;background:var(--c)}
.ef-donut li b{grid-column:2;font:700 26px/1 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;color:var(--c)}
.ef-donut li span{grid-column:2}
/* Problem and how-might-we: open and light, no dark box. */
.ef-prob{display:grid;grid-template-columns:minmax(0,1fr);gap:40px}
.ef-prob-line{display:flex;flex-direction:column;gap:16px}
.ef-prob-line p{margin:0;font:700 var(--t2)/1.15 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;letter-spacing:-.025em;max-width:860px;color:var(--ink);text-wrap:balance}
.ef-prob-line mark{background:linear-gradient(transparent 62%,var(--greenL) 0);color:inherit;padding:0 2px}
.ef-hmw2{display:flex;flex-direction:column;gap:28px;padding:clamp(28px,4.4cqi,56px);border-radius:28px;background:var(--surf2)}
.ef-hmw2 p{margin:0;font:500 clamp(21px,2.4cqi,28px)/1.35 'Schibsted Grotesk',sans-serif;letter-spacing:-.01em;max-width:780px;color:var(--ink)}
.ef-eq{display:flex;align-items:center;flex-wrap:wrap;gap:16px 18px}
.ef-eq figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:10px;font:500 14px/1 'Schibsted Grotesk',sans-serif;color:var(--body)}
.ef-eq figure .ef-ic{width:64px;height:64px;padding:18px;border-radius:50%;background:#fff;color:var(--ink);box-shadow:0 0 0 1px rgba(0,0,0,.06)}
.ef-eq>span{font:400 24px/1 'Schibsted Grotesk',sans-serif;color:var(--muted);margin-bottom:24px}
.ef-calls{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:24px}
.ef-calls b{display:inline-flex;align-items:center;gap:8px;padding:12px 18px 12px 14px;border-radius:99px;background:#fff;color:var(--ink);box-shadow:0 0 0 1px var(--line);font:600 var(--t5)/1 'Schibsted Grotesk',sans-serif}
.ef-calls .ef-ic{width:20px;height:20px;color:var(--green)}
@container rh (max-width:560px){.ef-eq{gap:12px 10px}.ef-eq figure .ef-ic{width:50px;height:50px;padding:14px}.ef-eq>span{font-size:18px}.ef-calls{flex-basis:100%;margin-bottom:0}}
.ef-logo-ef{background:none;box-shadow:none;overflow:hidden}
.ef-logo-ef img{width:36px!important;height:36px!important}
.rhf .rhf-top{background:#0E7A55;box-shadow:0 10px 26px rgba(14,122,85,.3)}
.rhf .rhf-top:hover{background:#0A6B49}
`

function Bar(p: { to: number; label: string; meta: string; c: string }) {
    const ref = useRef<HTMLDivElement>(null)
    const { v } = useCountUp(ref, p.to, 1300)
    return (
        <div className="ef-bar" ref={ref} style={{ ["--c" as any]: p.c }}>
            <strong>{Math.round(v)}%</strong>
            <p>{p.label}<small>{p.meta}</small></p>
            <div className="ef-track"><i style={{ ["--w" as any]: v }} /></div>
        </div>
    )
}

// Flat line icons in the app's own style (2px strokes, round caps).
const IC: Record<string, React.ReactNode> = {
    sleep: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />,
    recovery: <><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /><path d="M7.5 12h2.5l1.5-2.5 2 4.5 1.5-2h1.5" /></>,
    training: <><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9.5v5M20.5 9.5v5M6.5 12h11" /></>,
    train: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />,
    goeasy: <><path d="M4 16c3-1 5-4 8-4s5 3 8 4" /><path d="M4 20h16M12 4v4M5.6 6.6l2 2M18.4 6.6l-2 2" /></>,
    rest: <><path d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5z" /><path d="M15 4h3l-3 3.5h3" /></>,
    heart: <><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /><path d="M7.5 12h2.5l1.5-2.5 2 4.5 1.5-2h1.5" /></>,
    plan: <><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M8 3v4M16 3v4M4 10h16M9 14.5l2 2 4-4" /></>,
    chart: <><path d="M4 19h16" /><path d="M5 15l4-4 3 3 6-7" /><path d="M15 7h3v3" /></>,
    watch: <><rect x="6.5" y="6.5" width="11" height="11" rx="3" /><path d="M9 6.5 9.5 3h5l.5 3.5M9 17.5l.5 3.5h5l.5-3.5M12 9.5v2.5l1.5 1" /></>,
}
const Ic = ({ n }: { n: string }) => (
    <svg className="ef-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{IC[n]}</svg>
)

const Dot = ({ v }: { v: 0 | 1 | 2 }) => <span className={"ef-dot " + (v === 2 ? "ef-dot-full" : v === 1 ? "ef-dot-half" : "ef-dot-none")} aria-label={v === 2 ? "Does it well" : v === 1 ? "Partly" : "Doesn’t"} />

const RINGS = (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#fa114f" strokeWidth="2.6" strokeDasharray="44 57" strokeLinecap="round" transform="rotate(-90 12 12)" />
        <circle cx="12" cy="12" r="6" stroke="#a6ff00" strokeWidth="2.6" strokeDasharray="30 38" strokeLinecap="round" transform="rotate(-90 12 12)" />
        <circle cx="12" cy="12" r="3" stroke="#00f0ff" strokeWidth="2.6" strokeDasharray="14 19" strokeLinecap="round" transform="rotate(-90 12 12)" />
    </svg>
)
const LOGO = "/media/elitefit/logos/"
const MATRIX: [string, string, React.ReactNode, string, (0 | 1 | 2)[]][] = [
    ["WHOOP", "2 of 35 use it", <b key="w">WHOOP</b>, "#0b0b0b", [0, 2, 1, 1, 0]],
    ["Apple Fitness", "15 of 35 use it", RINGS, "#0b0b0b", [1, 1, 1, 0, 0]],
    ["Google Fitbit", "12 of 35 use it", <img key="f" src={LOGO + "fitbit.svg"} alt="" />, "#00B0B9", [1, 1, 1, 1, 1]],
    ["Garmin", "5 of 35 use it", <img key="g" src={LOGO + "garmin.svg"} alt="" />, "#000000", [2, 1, 1, 1, 0]],
    ["Strava", "10 of 35 use it", <img key="s" src={LOGO + "strava.svg"} alt="" />, "#FC4C02", [0, 1, 0, 0, 1]],
]

// The three turns that shaped the product (the ones Digvijay presents), then three smaller ones.
const TURNS: [string, string, string, string, string, string][] = [
    ["Onboarding", "first-bluetooth", "ob-connect", "My first onboarding paired the watch by Bluetooth.", "Then I learned a third-party app can’t read a watch’s sensors. Brands share data through their own apps.", "So onboarding became: connect the apps you already use. That also solved double logging."],
    ["Today", "first-rings", "wire-today", "My first Today screen was a dashboard of rings.", "People already understand their data. More charts wasn’t the answer.", "It became one word, with the reason one tap away."],
    ["AI", "first-chat", "wire-ai", "My first AI idea was a chatbot coach.", "People told me “more AI” is a reason they cancel.", "So the AI never starts a conversation. One suggestion, its reasons, and he decides."],
]
// What the AI won't do: each line is a real quote from the affinity map, and the screen that answers it.
const WONT: [string, string, string, string, string][] = [
    ["It won’t nag him when he’s ill.", "Vague, unpersonalised or pushy AI is not useful and leads to drop-off (e.g. an AI coach nagging to exercise while sick)", "When his body needs rest, the call changes to Go easy and says why.", "today-goeasy", "20%"],
    ["It won’t start a chat.", "I don’t want AI in everything (or anything).", "One suggestion card he can read in a second, or dismiss.", "plan-suggestion", "62%"],
    ["It won’t guess without showing its working.", "The AI coach is awful. It has often given me incorrect information.", "Every suggestion lists its reasons and where the data came from.", "ai-insight", "35%"],
    ["It won’t change his plan without a yes.", "The piling on of AI “features” that I can’t turn off or opt out of is already irritating.", "“Keep Sunday” is one tap, just like accepting.", "plan-move", "88%"],
]

// The EliteFit design system, straight from the Figma variables (collection "EliteFit", Dark).
const DS_COLOURS: [string, [string, string, string][]][] = [
    ["Surfaces", [["bg/base", "#000000", "#000000"], ["bg/sheet", "#141419", "#141419"], ["glass/fill", "rgba(255,255,255,.06)", "White 6%"], ["glass/strong", "rgba(255,255,255,.10)", "White 10%"]]],
    ["Text", [["text/primary", "#FFFFFF", "#FFFFFF"], ["text/secondary", "#9A9AA3", "#9A9AA3"], ["text/tertiary", "#5E5E66", "#5E5E66"], ["text/accent", "#8DA2FF", "#8DA2FF"]]],
    ["Status", [["status/train", "#5EE0A1", "#5EE0A1"], ["status/easy", "#F5C065", "#F5C065"], ["status/rest", "#8B93FF", "#8B93FF"], ["status/alert", "#FF5C61", "#FF5C61"]]],
]
const DS_TYPE: [string, number, number, string, boolean?][] = [
    ["Display", 64, 500, "Train"],
    ["H1", 32, 600, "You’re getting fitter."],
    ["H2", 24, 500, "days a week"],
    ["Label", 16, 500, "Upper body strength"],
    ["Body", 16, 400, "Short night and a tired heart."],
    ["Caption", 14, 400, "25 min more than usual"],
    ["Overline", 12, 500, "Step 2 of 3", true],
]

const PAIRS: [string, string, string, string, string][] = [
    ["Onboarding", "first-rows", "wire-frequency", "Seven rows to pick one number.", "A + / − stepper with a ring that fills."],
    ["Onboarding", "first-list", "wire-morning", "Seven metrics to switch on, one by one.", "Pick any 3 stats. Edit them later."],
    ["Today", "first-readiness", "wire-today", "A big readiness score to decode.", "The score shrinks. The call leads."],
    ["Plan", "first-takeover", "wire-plan", "Half the screen, jargon, and a push to accept.", "One line in plain words. He decides."],
    ["Logging", "first-autolog", "wire-logged", "“Logged automatically”, with no way to check it.", "He confirms, or fixes what the watch missed."],
    ["Progress", "first-numbers", "wire-progress", "Rows of numbers that don’t say if he’s improving.", "One verdict against his own past."],
]

// A part divider: the case study reads in three acts.
const Act = (p: { n: string; title: string; lead: string }) => (
    <div className="ef-act rv">
        <span className="ef-k">Part {p.n}</span>
        <p className="ef-act-t">{p.title}</p>
        <p className="t-lead">{p.lead}</p>
    </div>
)

// Phones where some screens are live components. Same markup as the shared Phones grid.
type Mix = { src?: string; live?: React.ReactNode; label: string; cap: string }
function MixPhones(p: { items: Mix[]; m: number; pw?: number }) {
    return (
        <div className="rh-phones" style={{ ["--n" as any]: p.items.length, ["--m" as any]: p.m, ["--pw" as any]: p.pw ? p.pw + "px" : undefined }}>
            {p.items.map((it) => (
                <figure className="rh-fig rv" key={it.label}>
                    {it.live ? <LivePhone>{it.live}</LivePhone> : <Phone src={it.src!} alt={it.label} />}
                    <figcaption>
                        <span className="t-label c-green">{it.label}</span>
                        <span className="t-small">{it.cap}</span>
                    </figcaption>
                </figure>
            ))}
        </div>
    )
}

export default function EliteFitCase(props: { style?: React.CSSProperties }) {
    const ref = useRef<HTMLDivElement>(null)
    const still = isStill()
    // One fade-up per block as it enters the viewport; grids stagger their children.
    useEffect(() => {
        const root = ref.current
        if (!root || still || reducedMotion() || typeof IntersectionObserver === "undefined") return
        root.querySelectorAll<HTMLElement>(".ef-stagger").forEach((g) => Array.from(g.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i))))
        const nodes = Array.from(root.querySelectorAll<HTMLElement>(".rv, .ef-stagger, .ef-anno"))
        root.classList.add("ef-anim")
        const io = new IntersectionObserver(
            (es) => es.forEach((e) => {
                if (!e.isIntersecting) return
                e.target.classList.add("ef-in", "rh-in")
                io.unobserve(e.target)
            }),
            { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
        )
        nodes.forEach((n) => io.observe(n))
        return () => io.disconnect()
    }, [still])
    const jump = (e: React.MouseEvent, n: string) => {
        const el = ref.current?.querySelector<HTMLElement>("#ef-ch-" + n)
        if (!el) return
        e.preventDefault()
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: reducedMotion() ? "auto" : "smooth" })
    }

    return (
        <div className="rih-page" style={props.style}>
            <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
            <div className="rh-shell">
                <style dangerouslySetInnerHTML={{ __html: CSS + EF_CSS }} />
                <article className={"rh ef" + (still ? " rh-still" : "")} ref={ref} aria-label="EliteFit case study">
                    <Floating root={ref} />
                    <header className="rh-hero" id="rh-overview">
                        <div className="rh-layout">
                            <EliteFitHero />
                        </div>
                        <div className="rh-hero-grid">
                            <div className="rh-hero-main" style={{ gridColumn: "1 / -1" }}>
                                <p className="rh-kicker rh-hero-kicker">EliteFit</p>
                                <h1 className="t-display">Wake up knowing how to train.</h1>
                                <p className="t-lead">A premium fitness tracker that turns sleep, recovery and training into one clear call for today.</p>
                                <dl className="rh-research-method" aria-label="Summary" style={{ marginTop: 20 }}>
                                    <div>
                                        <dt>Problem</dt>
                                        <dd>Plenty of health data, and still no answer to “should I train hard or rest?”</dd>
                                    </div>
                                    <div>
                                        <dt>What I made</dt>
                                        <dd>One call each morning, a plan that bends around bad nights, and progress against your own past.</dd>
                                    </div>
                                    <div>
                                        <dt>My role</dt>
                                        <dd>Solo, end to end: research, flows, wireframes, hi-fi screens and the design system.</dd>
                                    </div>
                                </dl>
                                <div className="rh-actions">
                                    <a className="rh-btn rh-btn-solid" href="#ef-meet" onClick={(e) => { const el = ref.current?.querySelector<HTMLElement>("#ef-meet"); if (!el) return; e.preventDefault(); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: reducedMotion() ? "auto" : "smooth" }) }}>
                                        See the final screens ↓
                                    </a>
                                    <a className="rh-btn rh-btn-line" href="#ef-ch-01" onClick={(e) => jump(e, "01")}>
                                        Read the story ↓
                                    </a>
                                </div>
                                <div className="rh-tags">
                                    {["Mobile app", "Health and fitness", "UX research", "Product design"].map((t) => (
                                        <span className="rh-tag" key={t}>{t}</span>
                                    ))}
                                </div>
                            </div>
                            <div style={{ gridColumn: "1 / -1", width: "100%", marginTop: 28 }}>
                                <CaseStudyDetails
                                    responsibilities="UX research · Product design · Design system"
                                    timeline="1 week"
                                    course="Revolut design home task"
                                    industry="Health and fitness"
                                    accent="#0E7A55"
                                />
                                <p className="rh-note" style={{ marginTop: 16 }}>*EliteFit is a concept for a design task. Health data shown is illustrative.</p>
                            </div>
                        </div>
                    </header>

                    <div className="rh-layout">
                        <div className="rh-main">
                            <Act n="1" title="The problem" lead="His apps track everything about his body. They still don’t tell him what to do today." />

                            <Sec n="01" title="Twenty numbers. Zero answers.">
                                <Sub label="How it started" title="One week to design a premium fitness tracker for Revolut.">
                                    <p className="t-body">Most fitness apps try to stand out by showing more data. Before designing anything, I asked a simpler question: what would make an app feel premium to someone who already tracks everything?</p>
                                </Sub>
                                <div className="ef-brief-panel rv">
                                    <div className="ef-brief-top">
                                        <span className="ef-k">The brief · Revolut design home task</span>
                                        <p>Design a premium health and fitness tracker.</p>
                                    </div>
                                    <div className="ef-brief-cards ef-stagger">
                                        {[
                                            ["Flow 1", "Track heart rate, sleep and activity", "heart", "10"],
                                            ["Flow 2", "A personal plan, and tracking progress", "plan", "11"],
                                            ["Flow 3", "Detailed analytics with a premium feel", "chart", "13"],
                                            ["Bonus", "Luxury wearables and AI advice", "watch", "14"],
                                        ].map(([k, title, icon, n]) => (
                                            <a key={k} href={"#ef-ch-" + n} onClick={(e) => jump(e, n)}>
                                                <Ic n={icon} />
                                                <span className="ef-k">{k}</span>
                                                <span className="ef-it">{title}</span>
                                                <em>Chapter {n} →</em>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                                <Sub label="A typical morning" title="So I started with one person’s morning." />
                                <div className="ef-open rv">
                                    <img src={s("arjun-overwhelmed")} alt="Illustration of Arjun puzzling over many floating stats around his watch" loading="lazy" />
                                    <div className="ef-open-copy">
                                        <span className="ef-time">6:40 am</span>
                                        <p className="t-lead">Arjun works out five times a week. Every morning his apps give him twenty numbers.</p>
                                        <div className="ef-chips">
                                            {["HRV 62 ms", "Resting HR 54", "Sleep 7h 40m", "Strain 12.4", "Load 340", "Readiness 82"].map((c) => <span key={c}>{c}</span>)}
                                        </div>
                                        <p className="t-body">None of them answers the one thing he wants to know: should I train hard today, or rest?</p>
                                    </div>
                                </div>
                            </Sec>

                            <Sec n="02" title="86% understand their data. 11% act on it." lead="Before designing, I asked people who already track their health what gets in their way.">
                                <div className="ef-cols ef-cols-3 ef-stagger">
                                    {[
                                        ["40", "survey answers", "Google Forms, posted on r/SampleSize. 35 use an app or wearable.", "googleforms"],
                                        ["18", "Reddit threads", "r/whoop, r/Garmin, r/ouraring, r/running and more.", "reddit"],
                                        ["50+", "app reviews", "Recent 1 to 3 star App Store reviews of the apps they use.", "appstore"],
                                    ].map(([n, t, d, logo]) => (
                                        <div className="ef-col ef-accent" key={t}>
                                            <img className="ef-srclogo" src={"/media/elitefit/logos/" + logo + "-color.svg"} alt="" />
                                            <span className="ef-num">{n}</span>
                                            <h3 className="ef-it">{t}</h3>
                                            <p className="ef-ib">{d}</p>
                                        </div>
                                    ))}
                                </div>
                                <Sub label="One number changed the project" title="People understand their data. They don’t know what to do with it." />
                                <div className="ef-bars rv">
                                    <Bar to={86} label="understand their data well" meta="30 of 35" c="var(--green)" />
                                    <Bar to={50} label="use it day to day" meta="14 of 28" c="var(--green)" />
                                    <Bar to={11} label="say it changes what they do" meta="4 of 35" c="var(--green)" />
                                </div>
                                <Sub label="Who answered" title="Everyone checks something different."><p className="t-body">Number of people, out of 40. Some picked more than one.</p></Sub>
                                <div className="ef-cols ef-cols-3 ef-stagger">
                                    {[
                                        ["Working towards", [["Staying healthy", 25], ["Building strength", 22], ["Losing weight", 14], ["Endurance", 14]], "var(--green)"],
                                        ["Check first", [["Sleep", 10], ["Steps", 8], ["Heart rate / HRV", 4], ["Readiness", 3]], "var(--green)"],
                                        ["Apps they use", [["Apple Fitness", 15], ["Fitbit / Google", 12], ["Strava", 10], ["Garmin", 5]], "var(--green)"],
                                    ].map(([t, rows, c]) => (
                                        <div className="ef-col" key={t as string} style={{ ["--c" as any]: c as string }}>
                                            <span className="ef-k">{t as string}</span>
                                            <ul className="ef-list">
                                                {(rows as [string, number][]).map(([l, n]) => (
                                                    <li key={l} style={{ ["--w" as any]: (n / 25) * 100 }}>
                                                        <span>{l}</span>
                                                        <b>{n}</b>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </Sec>

                            <Sec n="03" title="Four things kept coming up." lead="I sorted every answer and quote into groups. Four problems came up again and again.">
                                <figure className="ef-affinity rv">
                                    <a href="/media/elitefit/affinity-map.webp" target="_blank" rel="noopener" aria-label="Open the full affinity map in a new tab">
                                        <img src={s("affinity-map")} alt="Affinity map: quotes from the survey, Reddit and app reviews, grouped into nine clusters such as Tell me what to do today, I don’t trust the numbers, and AI that adds nothing" loading="lazy" />
                                    </a>
                                    <figcaption><span>The affinity map: nine clusters from 40 survey answers, 18 Reddit threads and 50+ app reviews. Each colour is one source.</span><a href="/media/elitefit/affinity-map.webp" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
                                </figure>
                                <div className="ef-insights ef-stagger">
                                    {[
                                        ["arjun-overwhelmed", "35%", "want one simple call each morning", "Data doesn’t say what to do", "Should I train hard or rest?"],
                                        ["insight-twice", "2×", "the same workout, logged twice", "Tracking feels like extra work", "I have to track activities twice."],
                                        ["insight-wrong", "26%", "say wrong data frustrates them most", "Wrong numbers break trust", "How can I trust recommendations based on questionable data?"],
                                        ["insight-progress", "20%", "can’t tell if they’re improving", "Progress is invisible", "Anything beyond a week is summarised."],
                                    ].map(([art, n, sub, title, quote]) => (
                                        <div className="ef-insight" key={title}>
                                            <img src={s(art)} alt="" loading="lazy" />
                                            <strong>{n}</strong>
                                            <p className="ef-ib">{sub}</p>
                                            <h3 className="ef-it">{title}</h3>
                                            <q>{quote}</q>
                                        </div>
                                    ))}
                                </div>
                                <Sub label="And one about paying" title="People only keep paying when the app is useful every day." />
                                <div className="ef-pay rv">
                                    <div className="ef-donut rv">
                                        <svg viewBox="0 0 42 42" role="img" aria-label="Of 35 app users: 12 pay now, 7 cancelled, 16 never paid">
                                            <circle cx="21" cy="21" r="15.9" fill="none" stroke="#EFE8DC" strokeWidth="5.5" />
                                            {[[12, 0, "#0E7A55"], [7, 12, "#3FAE82"], [16, 19, "#C5E6D5"]].map(([v, o, c]) => (
                                                <circle key={c as string} className="seg" cx="21" cy="21" r="15.9" stroke={c as string} strokeWidth="5.5" pathLength="35" style={{ strokeDasharray: `${v} ${35 - (v as number)}`, strokeDashoffset: -(o as number) }} transform="rotate(-90 21 21)" />
                                            ))}
                                        </svg>
                                        <ul>
                                            <li style={{ ["--c" as any]: "#0E7A55" }}><i /><b>12</b><span>pay now</span></li>
                                            <li style={{ ["--c" as any]: "#3FAE82" }}><i /><b>7</b><span>cancelled</span></li>
                                            <li style={{ ["--c" as any]: "#C5E6D5" }}><i /><b>16</b><span>never paid</span></li>
                                        </ul>
                                    </div>
                                    <div className="ef-col">
                                        <span className="ef-k">Why people who pay, pay</span>
                                        <ul className="ef-list">
                                            {[["Deeper insights", 67], ["Personalised plans", 42], ["Recovery guidance", 42]].map(([l, n]) => (
                                                <li key={l as string} style={{ ["--w" as any]: n }}><span>{l}</span><b>{n}%</b></li>
                                            ))}
                                        </ul>
                                        <p className="ef-ib" style={{ marginTop: 8 }}>They cancel when an app nags, or when they stop feeling the value every day.</p>
                                    </div>
                                </div>
                                <Take kicker="In their words" img={s("sick-ai")}>“The last thing I need is an AI coach telling me I’m not exercising enough while sick in bed.”</Take>
                            </Sec>

                            <Sec n="04" title="I designed for Arjun." lead="Most people like him already pay for an app. I checked every screen against Meera too.">
                                <div className="ef-personas ef-stagger">
                                    {[
                                        ["arjun-chalk", "Primary", "The fitness enthusiast", "Arjun, 38 · works out 5+ times a week", "“Should I train hard or rest?”", "Readiness, HRV, training load", "One clear call, and a plan that follows his recovery", "Numbers without meaning"],
                                        ["meera", "Secondary", "The everyday tracker", "Meera, 27 · works out 1 to 4 times a week", "“How does my sleep affect my day?”", "Sleep, steps, calories", "What last night means for today", "Clutter, and basics behind a paywall"],
                                    ].map(([img, k, t, who, q, checks, wants, blocks]) => (
                                        <div className="ef-persona" key={t}>
                                            <img src={s(img)} alt={"Illustration of " + who.split(",")[0]} loading="lazy" />
                                            <span className="ef-k">{k}</span>
                                            <h3>{t}</h3>
                                            <p className="ef-ib">{who}</p>
                                            <blockquote>{q}</blockquote>
                                            <dl>
                                                <div><dt>Checks first</dt><dd>{checks}</dd></div>
                                                <div><dt>Wants</dt><dd>{wants}</dd></div>
                                                <div><dt>In the way</dt><dd>{blocks}</dd></div>
                                            </dl>
                                        </div>
                                    ))}
                                </div>
                            </Sec>

                            <Sec n="05" title="No app connects recovery to the plan." lead="WHOOP tells you how recovered you are, but doesn’t plan your training. Apple and Garmin plan your training, but ignore how you slept.">
                                <div className="rv">
                                    <div className="ef-matrix-wrap">
                                        <table className="ef-matrix">
                                            <thead>
                                                <tr><th>App</th><th>Your data</th><th>Are you improving?</th><th>What to do today</th><th>Plan follows recovery</th><th>Plan fits your life</th></tr>
                                            </thead>
                                            <tbody>
                                                {MATRIX.map(([name, use, logo, bg, v]) => (
                                                    <tr key={name}>
                                                        <td>
                                                            <span className="ef-app">
                                                                <span className="ef-logo" style={{ ["--bg" as any]: bg }}>{logo}</span>
                                                                <span>{name}<small>{use}</small></span>
                                                            </span>
                                                        </td>
                                                        {v.map((x, i) => <td key={i}><Dot v={x} /></td>)}
                                                    </tr>
                                                ))}
                                                <tr className="ef-ours">
                                                    <td><span className="ef-app"><span className="ef-logo ef-logo-ef"><img src={s("logo")} alt="" /></span><span>EliteFit</span></span></td>
                                                    {[0, 1, 2, 3, 4].map((i) => <td key={i}><Dot v={2} /></td>)}
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <p className="ef-swipe" aria-hidden="true">Swipe to see all columns →</p>
                                    <div className="ef-legend"><span><Dot v={2} /> Does it well</span><span><Dot v={1} /> Partly</span><span><Dot v={0} /> Doesn’t</span></div>
                                </div>
                                <div className="ef-prob">
                                    <div className="ef-prob-line rv">
                                        <span className="ef-k">The problem, in one line</span>
                                        <p>He has all the data, but <mark>no clear answer</mark> on what to do today.</p>
                                    </div>
                                    <div className="ef-hmw2 rv">
                                        <span className="ef-k">How might we</span>
                                        <p>…turn a fitness enthusiast’s sleep, recovery and training into one clear call for today?</p>
                                        <div className="ef-eq" aria-label="Sleep plus recovery plus training gives one call: Train, Go easy or Rest">
                                            <figure><Ic n="sleep" />Sleep</figure><span aria-hidden="true">+</span>
                                            <figure><Ic n="recovery" />Recovery</figure><span aria-hidden="true">+</span>
                                            <figure><Ic n="training" />Training</figure><span aria-hidden="true">→</span>
                                            <div className="ef-calls">
                                                <b><Ic n="train" />Train</b>
                                                <b><Ic n="goeasy" />Go easy</b>
                                                <b><Ic n="rest" />Rest</b>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <Sub label="Four rules from the research" title="Every screen had to pass all four." />
                                <div className="ef-rules ef-stagger">
                                    {[
                                        ["One call, not a dashboard", "35% wanted a simple call each morning."],
                                        ["No extra work", "People hate logging the same workout twice."],
                                        ["Numbers he can trust", "Shown against his own normal, and easy to correct."],
                                        ["AI that never pushes", "One suggestion. He decides."],
                                    ].map(([t, d], i) => (
                                        <div className="ef-rule" key={t}>
                                            <img src={s("rule-" + (i + 1))} alt="" loading="lazy" />
                                            <h3 className="ef-it">{t}</h3>
                                            <p className="ef-ib">{d}</p>
                                        </div>
                                    ))}
                                </div>
                            </Sec>

                            <Act n="2" title="Finding the answer" lead="I sketched 18 ideas as simple grey wireframes, and kept only the ones that passed the four rules." />

                            <Sec n="06" title="18 ideas. I kept the ones that answer “what should I do today?”" lead="8 made it in and 5 are parked for later. The other 5 broke one of the four rules.">
                                <div className="ef-cols ef-cols-2 ef-stagger">
                                    <div className="ef-col ef-accent" style={{ ["--t" as any]: "var(--greenT)" }}>
                                        <span className="ef-k">Built</span>
                                        <ul className="ef-tags">
                                            {["Today’s call, with why", "A plan from his goal and history", "Plan adapts to bad nights", "Connect every app once", "Watch logs, he confirms", "Progress vs his own past", "Pin the stats he cares about", "Fix wrong data"].map((x) => <li key={x}>{x}</li>)}
                                        </ul>
                                    </div>
                                    <div className="ef-col ef-accent">
                                        <span className="ef-k" style={{ color: "var(--muted)" }}>Later or parked</span>
                                        <ul className="ef-tags ef-muted">
                                            {["“How do you feel?” check-in", "Sync error states", "Cues during a session", "Live human coaching", "Voice journalling"].map((x) => <li key={x}>{x}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            </Sec>

                            <Sec n="07" title="One onboarding, three everyday flows." lead="I mapped the flows on paper first, then wireframed every screen before adding any colour.">
                                <div className="ef-flows ef-stagger">
                                    {[
                                        ["Start", "Onboarding", ["Connects his apps", "Adds a watch, optional", "Picks a goal", "Picks 3 stats", "Lands on Today"], [] as number[]],
                                        ["Flow 1", "Track your health", ["Sees his stats", "Gets the call", "Taps “See why”", "Opens sleep or heart", "Starts the session"], [1]],
                                        ["Flow 2", "Plan and progress", ["Bad night", "Plan suggests a change", "Accepts or keeps", "Watch records the run", "Confirms or edits"], [2, 4]],
                                        ["Flow 3", "Analytics", ["Opens Progress", "Reads the verdict", "Compares with last month", "Reads the weekly report"], []],
                                    ].map(([k, t, steps, keys]) => (
                                        <div className="ef-flow" key={t as string}>
                                            <p><small>{k as string}</small><b>{t as string}</b></p>
                                            <ol>{(steps as string[]).map((x, i) => <li key={x} className={(keys as number[]).includes(i) ? "key" : undefined}><span>{x}</span></li>)}</ol>
                                        </div>
                                    ))}
                                </div>
                                <Sub label="How the data gets in" title="No Bluetooth. His data arrives through the apps he already uses." />
                                <div className="ef-pipe rv" aria-label="Watch or ring, then the brand’s app, then Apple Health, then EliteFit">
                                    <span><b>His watch or ring</b><small>Apple Watch, Garmin, Oura, WHOOP</small></span><i />
                                    <span><b>The brand’s app</b><small>Garmin Connect, Oura, WHOOP</small></span><i />
                                    <span><b>Apple Health</b><small>or Health Connect</small></span><i />
                                    <span><b>EliteFit</b><small>One call for today</small></span>
                                </div>
                                <Sub label="Wireframes" title="Every screen started as a grey wireframe, so changing my mind was quick." />
                                <div className="ef-wires ef-stagger">
                                    {[["wire-morning", "Pick 3 stats"], ["wire-today", "One word for today"], ["wire-ai", "Go easy, with reasons"], ["wire-plan", "One quiet suggestion"], ["wire-logged", "Confirm the run"], ["wire-progress", "Verdict first"]].map(([f, c]) => (
                                        <figure key={f}><img src={s(f)} alt={"Wireframe: " + c} loading="lazy" /><figcaption>{c}</figcaption></figure>
                                    ))}
                                </div>
                            </Sec>

                            <Sec n="08" title="Three ideas I changed, and why." lead="Most of my first ideas broke one of the four rules. Because they were only wireframes, they were easy to drop.">
                                <div className="ef-turns">
                                    {TURNS.map(([k, was, now, first, learned, became]) => (
                                        <div className="ef-turn rv" key={was}>
                                            <div className="ef-turn-imgs">
                                                <figure><img src={s(was)} alt="" loading="lazy" /><figcaption>First idea</figcaption></figure>
                                                <span aria-hidden="true">→</span>
                                                <figure className="now"><img src={s(now)} alt="" loading="lazy" /><figcaption>Kept</figcaption></figure>
                                            </div>
                                            <div className="ef-turn-copy">
                                                <span className="ef-k">{k}</span>
                                                <h3>{first}</h3>
                                                <p className="ef-ib">{learned}</p>
                                                <p className="ef-ib"><b style={{ color: "var(--ink)", fontWeight: 600 }}>{became}</b></p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <Sub label="Smaller changes" title="Details I made simpler." />
                                <div className="ef-pairs ef-stagger">
                                    {PAIRS.map(([k, was, now, why, fix]) => (
                                        <div className="ef-pair" key={was}>
                                            <div className="ef-pair-imgs">
                                                <figure><img src={s(was)} alt="" loading="lazy" /><figcaption>First idea</figcaption></figure>
                                                <span aria-hidden="true">→</span>
                                                <figure className="now"><img src={s(now)} alt="" loading="lazy" /><figcaption>Kept</figcaption></figure>
                                            </div>
                                            <span className="ef-k">{k}</span>
                                            <p className="ef-ib">{why}</p>
                                            <h3 className="ef-it">{fix}</h3>
                                        </div>
                                    ))}
                                </div>
                            </Sec>

                            <div className="ef-reveal rv" id="ef-meet">
                                <div className="ef-reveal-copy">
                                    <span className="ef-k">Part 3 · The product</span>
                                    <p className="ef-act-t">Meet EliteFit.</p>
                                    <p className="t-lead">One clear call each morning. A plan that adjusts when life gets in the way. Progress compared with his own past.</p>
                                </div>
                                <div className="ef-reveal-phones ef-stagger">
                                    {[["today-goeasy", "Go easy", "Softer light"], ["today-train", "Train", "Bright and open"], ["today-rest", "Rest", "Dim and still"]].map(([f, w, d]) => (
                                        <figure key={f}>
                                            <Phone src={s(f)} alt={"Today screen, the call is " + w} />
                                            <figcaption><b>{w}</b><span>{d}</span></figcaption>
                                        </figure>
                                    ))}
                                </div>
                                <p className="ef-reveal-note">The background changes with the call, so he can tell how today looks before he reads a word.</p>
                            </div>

                            <Sec n="09" title="Personal from day one, in under two minutes." lead="Onboarding asks only what his apps can’t tell us. Everything else comes from Apple Health.">
                                <MixPhones
                                    items={[
                                        { src: s("intro-call"), label: "Apps first", cap: "No double logging." },
                                        { src: s("ob-connect"), label: "Start with what he has", cap: "Installed apps on top." },
                                        { live: <LiveGoal />, label: "One goal, six tiles", cap: "The plan is built around it. Tap a goal to try it." },
                                        { live: <LiveFrequency />, label: "One number, one control", cap: "Press + or − and the ring and wording follow." },
                                        { live: <LiveStats />, label: "He picks what he sees", cap: "Any 3 stats. Tap one off, then pick another." },
                                    ]}
                                    m={3}
                                />
                            </Sec>

                            <Sec n="10" title="One word, the moment he wakes up." lead="On a normal morning, Arjun opens Today and sees one call: Train.">
                                <div className="ef-anno">
                                    <div className="ef-anno-ph">
                                        <Phone src={s("today-train")} alt="EliteFit Today screen: the call is Train" />
                                        {[["01", 66, 52.5], ["02", 56, 21.6], ["03", 34, 64.5], ["04", 5, 73]].map(([n, x, y]) => (
                                            <span className="ef-pin" key={n as string} style={{ left: x + "%", top: y + "%", ["--i" as any]: parseInt(n as string) - 1 }} aria-hidden="true">{n}</span>
                                        ))}
                                    </div>
                                    <ol>
                                        <li><h3 className="ef-it">One word, one reason</h3><p className="ef-ib">“You slept well and your heart has fully recovered.”</p></li>
                                        <li><h3 className="ef-it">His three stats on top</h3><p className="ef-ib">The ones he picked in onboarding. Edit is right there.</p></li>
                                        <li><h3 className="ef-it">The why is one tap away</h3><p className="ef-ib">“See why” opens the reasons without leaving Today.</p></li>
                                        <li><h3 className="ef-it">Act where he reads it</h3><p className="ef-ib">Today’s session starts right under the call.</p></li>
                                    </ol>
                                </div>
                                <Sub label="Every number against his own normal" title="Detail screens explain. They don’t just report.">
                                    <p className="t-body">“Report now” sits under every number, because wrong data was the top frustration.</p>
                                </Sub>
                                <MixPhones
                                    items={[
                                        { live: <LiveWhy />, label: "Why, in plain words", cap: "Tap “See why” and the reasons slide up over Today." },
                                        { src: s("sleep"), label: "What the night meant", cap: "Deep sleep came early." },
                                        { src: s("heart"), label: "Heart rate in plain words", cap: "It says “lower is better” instead of using jargon." },
                                        { src: s("steps"), label: "Steps for everyday trackers", cap: "When he moved most." },
                                    ]}
                                    m={2}
                                />
                            </Sec>

                            <Sec n="11" title="Then real life happens." lead="On Saturday he sleeps badly, and he’s coming down with a fever.">
                                <MixPhones
                                    items={[
                                        { src: s("today-goeasy"), label: "The call changes first", cap: "Train becomes Go easy." },
                                        { src: s("plan-suggestion"), label: "One suggestion, not an alert", cap: "Move Sunday’s marathon run to Tuesday?" },
                                        { live: <LiveMove />, label: "“Keep Sunday” is just as easy", cap: "Nothing changes without his yes. Tap Review to try it." },
                                        { src: s("plan-updated"), label: "He sees what moved", cap: "“Updated” tags explain why." },
                                    ]}
                                    m={2}
                                />
                            </Sec>

                            <Sec n="12" title="His watch records it. He just confirms." lead="He goes for an easy run. No logging twice.">
                                <MixPhones
                                    items={[
                                        { src: s("session"), label: "Know it before you start", cap: "Segments, pace and why it’s easy." },
                                        { live: <LiveAdjust />, label: "Short on time or sore?", cap: "Adjust gives a shorter session instead of skipping." },
                                        { src: s("logged"), label: "Matched to the plan", cap: "His watch app recorded it. He confirms." },
                                        { src: s("edit-workout"), label: "Fix what the watch missed", cap: "The plan updates from his fix." },
                                    ]}
                                    m={2}
                                />
                            </Sec>

                            <Sec n="13" title="Am I getting fitter?" lead="At the end of the month, Progress gives a verdict first, in plain words.">
                                <MixPhones
                                    items={[
                                        { live: <LiveProgress />, label: "Verdict first, then the detail", cap: "The trend draws in, then the page scrolls to what changed and what helps." },
                                        { live: <LiveWeekly />, label: "A weekly summary", cap: "Sessions, training mix and readiness by day, in one scroll." },
                                    ]}
                                    m={2}
                                    pw={300}
                                />
                            </Sec>

                            <Sec n="14" title="His watch connects in a tap. The AI only suggests." lead="His Garmin, Oura or WHOOP sync through their own apps, and today’s call arrives on his watch.">
                                <Phones
                                    items={[
                                        { src: s("devices"), label: "No Bluetooth pairing", cap: "Each brand syncs through its own app." },
                                        { src: s("ai-insight"), label: "AI that shows its working", cap: "One suggestion, its reasons and where the data came from." },
                                    ]}
                                    m={2}
                                    pw={300}
                                />
                                <Sub label="What our AI won’t do" title="The research drew four lines the AI never crosses.">
                                    <p className="t-body">Each one comes from a real quote in the “AI that adds nothing” cluster of the affinity map.</p>
                                </Sub>
                                <div className="ef-wont ef-stagger">
                                    {WONT.map(([title, quote, instead, img, pos]) => (
                                        <div className="ef-wont-card" key={title}>
                                            <div className="ef-wont-shot"><img src={s(img)} alt="" loading="lazy" style={{ objectPosition: "50% " + pos }} /></div>
                                            <div className="ef-wont-copy">
                                                <h3 className="ef-it"><i aria-hidden="true">✕</i>{title}</h3>
                                                <q>{quote}</q>
                                                <p className="ef-ib"><b>Instead:</b> {instead}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <Sub label="When things go wrong" title="What happens when something goes wrong." />
                                <div className="ef-edges ef-stagger">
                                    {[
                                        ["No watch?", "Phone steps and sleep still give a daily call."],
                                        ["Wrong data?", "“Report now” sits under every number, and he can edit a workout."],
                                        ["He disagrees?", "“I feel different today” and “Keep Sunday” are always one tap away."],
                                        ["Colour blind?", "Every colour comes with a word, so nothing depends on colour alone."],
                                    ].map(([t, d]) => (
                                        <div className="ef-edge" key={t}>
                                            <h3 className="ef-it">{t}</h3>
                                            <p className="ef-ib">{d}</p>
                                        </div>
                                    ))}
                                </div>
                            </Sec>

                            <Sec n="15" title="Easy to read the moment he wakes up." lead="He checks EliteFit straight after waking, so every screen has to make sense at a glance. One small, dark-first design system keeps every screen calm.">
                                <div className="ef-ds rv" aria-label="EliteFit design system">
                                    <section className="ef-ds-block">
                                        <span className="ef-ds-k">Colour</span>
                                        {DS_COLOURS.map(([group, sw]) => (
                                            <div className="ef-ds-group" key={group}>
                                                <small>{group}</small>
                                                <div className="ef-ds-sw">
                                                    {sw.map(([name, val, hex]) => (
                                                        <figure key={name}><i style={{ background: val }} /><figcaption><b>{name}</b><span>{hex}</span></figcaption></figure>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </section>
                                    <section className="ef-ds-block">
                                        <span className="ef-ds-k">Type · Geist</span>
                                        <ul className="ef-ds-type">
                                            {DS_TYPE.map(([role, size, weight, sample, upper]) => (
                                                <li key={role}><span style={{ fontSize: size as number, fontWeight: weight as number, textTransform: upper ? "uppercase" : undefined, letterSpacing: upper ? ".02em" : undefined }}>{sample}</span><small>{role} · {size} / {weight === 600 ? "Semibold" : weight === 500 ? "Medium" : "Regular"}</small></li>
                                            ))}
                                        </ul>
                                    </section>
                                    <section className="ef-ds-block">
                                        <span className="ef-ds-k">Components</span>
                                        <div className="ef-ds-comp">
                                            <div className="ef-ds-calls">
                                                {[["Train", "#5EE0A1"], ["Go easy", "#F5C065"], ["Rest", "#8B93FF"]].map(([w, c]) => <span key={w}><i style={{ background: c }} />{w}</span>)}
                                            </div>
                                            <button className="ef-ds-cta" tabIndex={-1}>Continue</button>
                                            <button className="ef-ds-ghost" tabIndex={-1}>I feel different today</button>
                                            <div className="ef-ds-chips">
                                                <span className="on">Sleep<em>1</em></span>
                                                <span>Heart rate</span>
                                                <span className="better">Better</span>
                                                <span className="delta">↑ 25m</span>
                                            </div>
                                        </div>
                                    </section>
                                    <section className="ef-ds-block">
                                        <span className="ef-ds-k">Spacing · 4 pt scale</span>
                                        <ul className="ef-ds-space">
                                            {[4, 8, 12, 16, 20, 24, 32].map((v) => <li key={v}><i style={{ width: v * 4 }} /><small>{v}</small></li>)}
                                        </ul>
                                        <span className="ef-ds-k" style={{ marginTop: 28 }}>Radius</span>
                                        <ul className="ef-ds-radius">
                                            {[8, 12, 16, 20, 24, 999].map((v) => <li key={v}><i style={{ borderRadius: v === 999 ? 999 : v }} /><small>{v === 999 ? "Pill" : v}</small></li>)}
                                        </ul>
                                    </section>
                                </div>
                                <div className="ef-ds-why ef-stagger">
                                    <div><h3 className="ef-it">Readable</h3><p className="ef-ib">One type scale in Geist, from Display 64 for the call to Overline 12 for labels.</p></div>
                                    <div><h3 className="ef-it">Accessible</h3><p className="ef-ib">White on black is 21:1. Every colour comes with a word, and primary buttons are 48 pt tall.</p></div>
                                    <div><h3 className="ef-it">Consistent</h3><p className="ef-ib">34 tokens, one glass card style and one primary button per screen.</p></div>
                                </div>
                            </Sec>

                            <Sec n="16" title="Two things I learned.">
                                <div className="ef-lessons ef-stagger">
                                    {[
                                        ["The most useful thing isn’t another chart. It’s the next step.", "86% understood their data and only 11% acted on it. Every screen after that tried to close that gap."],
                                        ["Research tells you what not to build.", "The chatbot coach looked like the premium feature. People told me it was a reason to cancel."],
                                    ].map(([t, d]) => (
                                        <div className="ef-lesson" key={t}>
                                            <h3 className="ef-it">{t}</h3>
                                            <p className="ef-ib">{d}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="ef-cols ef-cols-3 ef-next ef-stagger">
                                    {[
                                        ["What I’d test", ["The call with 5 athletes for a week", "Does the call feel right?", "Do they trust the suggestion?"]],
                                        ["What I’d fix first", ["Show yesterday’s workout in “See why”", "Design the sync error states", "A proper rest day"]],
                                        ["How I’d measure it", ["People who act on the call", "Plan changes accepted", "Data flagged as wrong"]],
                                    ].map(([k, items]) => (
                                        <div className="ef-col" key={k as string}>
                                            <span className="ef-k">{k as string}</span>
                                            <ul>{(items as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
                                        </div>
                                    ))}
                                </div>
                                <div className="ef-outro rv">
                                    <img src={s("arjun-run")} alt="" loading="lazy" />
                                    <p>Arjun still gets twenty numbers. He just doesn’t need to read them to know how to train.</p>
                                </div>
                            </Sec>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    )
}
