"use client"
// EliteFit hero banner, in the same family as the other case-study heroes: the product
// lockup and one promise on the left, the real Today screen on the right, on the warm
// illustrated sunrise used across the case study.
// Kept deliberately quiet: one title, one line, and the call itself. The dark pill (the app's
// own sheet colour) cycles Train → Go easy → Rest with the phone, and the glow under the phone
// takes the matching status colour from the design system (status/train, status/easy, status/rest).
// Pure CSS, so the same scene renders the card thumbnail video frame by frame.
import * as React from "react"

const S = "/media/elitefit/"
const CALLS = [
    { src: S + "today-train.webp", word: "Train", c: "#5EE0A1" },
    { src: S + "today-goeasy.webp", word: "Go easy", c: "#F5C065" },
    { src: S + "today-rest.webp", word: "Rest", c: "#8B93FF" },
]
export const CYCLE = 9 // seconds for one Train → Go easy → Rest loop

const CSS = `
.efh-wrap{container-type:inline-size;width:100%}
.efh{--cyc:${CYCLE}s;position:relative;isolation:isolate;overflow:hidden;width:100%;aspect-ratio:16/9;border-radius:24px;
  background:#F6E6D6 url(${S}hero-dawn.webp) center 60%/cover no-repeat;color:#2B2018;font-family:'Schibsted Grotesk',system-ui,sans-serif}
.efh *{box-sizing:border-box}
.efh::before{content:"";position:absolute;inset:0;z-index:0;background:linear-gradient(90deg,rgba(255,248,240,.95) 0%,rgba(255,248,240,.82) 40%,rgba(255,248,240,0) 64%)}

.efh-copy{position:absolute;z-index:3;left:7%;top:50%;translate:0 -50%;width:42%;display:flex;flex-direction:column;align-items:flex-start;gap:2.4cqi}
.efh-brand{display:flex;align-items:center;gap:1.1cqi}
.efh-brand img{width:4cqi;height:4cqi;border-radius:1cqi;display:block;box-shadow:0 .5cqi 1.4cqi -.4cqi rgba(40,20,5,.45)}
.efh-brand b{font:600 2.5cqi/1 'Geist','Schibsted Grotesk',sans-serif;letter-spacing:-.02em}
.efh-title{margin:0;font:700 6cqi/1 'Bricolage Grotesque','Schibsted Grotesk',sans-serif;letter-spacing:-.045em}
.efh-sub{margin:-.6cqi 0 0;max-width:30cqi;font:400 1.55cqi/1.45 'Schibsted Grotesk',sans-serif;color:#4A3C31}
.efh-calls{display:flex;align-items:center;gap:2.2cqi;font:500 1.75cqi/1 'Geist','Schibsted Grotesk',sans-serif;color:#2B2018}
.efh-calls span{display:inline-flex;align-items:center;gap:.8cqi;opacity:.38;animation:efh-on var(--cyc) linear infinite}
.efh-calls span::before{content:"";width:.95cqi;height:.95cqi;border-radius:50%;background:var(--c);box-shadow:0 0 0 .22cqi rgba(255,255,255,.85)}
.efh-calls span:nth-child(2){animation-delay:calc(var(--cyc) * -.6667)}
.efh-calls span:nth-child(3){animation-delay:calc(var(--cyc) * -.3333)}
@keyframes efh-on{0%{opacity:1}30%{opacity:1}33.33%{opacity:.38}97%{opacity:.38}100%{opacity:1}}
.efh-glow{position:absolute;z-index:1;left:51%;top:28%;width:34cqi;height:34cqi}
.efh-glow i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(closest-side,var(--c),transparent);opacity:0;filter:blur(2cqi);animation:efh-glow var(--cyc) ease-in-out infinite}
@keyframes efh-glow{0%{opacity:.55}30%{opacity:.55}36%{opacity:0}94%{opacity:0}100%{opacity:.55}}

/* iPhone 15 Pro: the screen keeps its exact 393:852 shape; the bezel is padding around it. */
.efh-phone{position:absolute;z-index:2;padding:.95cqi;border-radius:4.2cqi;background:#060607;
  box-shadow:0 0 0 .14cqi #9ba0a8,0 0 0 .28cqi #3a3d43,0 0 0 .38cqi #c2c6cc,0 3cqi 6cqi -1.2cqi rgba(70,35,10,.55)}
.efh-phone::before{content:"";position:absolute;right:-.55cqi;top:24%;width:.28cqi;height:11%;border-radius:0 .3cqi .3cqi 0;background:linear-gradient(90deg,#7c818a,#c2c6cc)}
.efh-phone::after{content:"";position:absolute;left:-.55cqi;top:17%;width:.28cqi;height:6%;border-radius:.3cqi 0 0 .3cqi;background:linear-gradient(270deg,#7c818a,#c2c6cc)}
.efh-scr{position:relative;width:100%;aspect-ratio:393/852;border-radius:3.35cqi;overflow:hidden;background:#05060a}
.efh-scr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.efh-scr::after{content:"";position:absolute;z-index:3;left:50%;top:1.3%;width:32%;height:4.3%;translate:-50% 0;border-radius:999px;background:#000}
.efh-c{left:57%;top:6.5%;width:22cqi;z-index:3;animation:efh-float 6s ease-in-out infinite}
.efh-b{left:76%;top:20%;width:17cqi;z-index:2;rotate:5deg;animation:efh-float 7s ease-in-out -3s infinite}
@keyframes efh-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.2%)}}
.efh-s{opacity:0;animation:efh-show var(--cyc) linear infinite}
.efh-s:nth-of-type(2){animation-delay:calc(var(--cyc) * -.6667)}
.efh-s:nth-of-type(3){animation-delay:calc(var(--cyc) * -.3333)}
@keyframes efh-show{0%{opacity:1}30%{opacity:1}33.33%{opacity:0}97%{opacity:0}100%{opacity:1}}

@media (max-width:700px){.efh{aspect-ratio:4/5;background-position:62% center}
  .efh::before{background:linear-gradient(180deg,rgba(255,247,238,.95) 0%,rgba(255,247,238,.75) 45%,rgba(255,247,238,0) 70%)}
  .efh-copy{left:7%;right:7%;top:7%;translate:none;width:auto;gap:3.4cqi}
  .efh-brand img{width:7.5cqi;height:7.5cqi;border-radius:2cqi}.efh-brand b{font-size:4.8cqi}
  .efh-title{font-size:10cqi}.efh-sub{display:none}
  .efh-calls{font-size:3.4cqi;gap:4cqi}.efh-calls span{gap:1.6cqi}.efh-calls span::before{width:1.9cqi;height:1.9cqi}
  .efh-glow{left:14%;top:auto;bottom:-20%;width:70cqi;height:70cqi}
  .efh-c{left:22%;top:auto;bottom:-26%;width:46cqi}.efh-b{left:58%;top:auto;bottom:-36%;width:38cqi}
  .efh-phone{padding:2cqi;border-radius:9cqi}.efh-scr{border-radius:7.2cqi}}
@media (prefers-reduced-motion:reduce){.efh *{animation-play-state:paused !important}}
`

export default function EliteFitHero(p: { className?: string; style?: React.CSSProperties }) {
    return (
        <div className={"efh-wrap" + (p.className ? " " + p.className : "")} style={p.style}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="efh" role="img" aria-label="EliteFit: sleep, recovery and training become one call for today, Train, Go easy or Rest, shown on the app’s Today screen">
                <div className="efh-copy" aria-hidden="true">
                    <div className="efh-brand"><img src={S + "logo.webp"} alt="" /><b>EliteFit</b></div>
                    <p className="efh-title">One clear call<br />for today.</p>
                    <p className="efh-sub">Sleep, recovery and training, turned into one answer every morning.</p>
                    <div className="efh-calls">{CALLS.map((c) => <span key={c.word} style={{ ["--c" as any]: c.c }}>{c.word}</span>)}</div>
                </div>
                <div className="efh-glow" aria-hidden="true">{CALLS.map((c) => <i key={c.word} style={{ ["--c" as any]: c.c }} />)}</div>
                <div className="efh-phone efh-b" aria-hidden="true"><div className="efh-scr"><img src={S + "plan-updated.webp"} alt="" /></div></div>
                <div className="efh-phone efh-c" aria-hidden="true">
                    <div className="efh-scr">
                        {CALLS.map((c) => <img key={c.word} className="efh-s" src={c.src} alt="" />)}
                    </div>
                </div>
            </div>
        </div>
    )
}
