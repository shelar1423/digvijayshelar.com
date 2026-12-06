"use client"
// Live EliteFit screens, rebuilt in code from the Figma hi-fi frames (393 × 852 pt):
//   63:1214 Your goal · 71:2045 How often you train · 65:1391 Your morning stats · 157:10849 Progress
// Every colour, radius, spacing and type style below comes from the file's "EliteFit" variable
// collection (Dark mode) and its Geist text styles; see TOKENS. Icons are Lucide at the
// file's 1.46 pt stroke (20 px). Positions match the frames' layer geometry.
// Each screen plays a short demo loop while it is on screen, and every control is real.
// Touching a control pauses the demo for 8 s. Reduced motion: no demo, final state.
import * as React from "react"
import { useEffect, useRef, useState } from "react"

const W = 393, H = 852

/** Figma variables, collection "EliteFit", mode "Dark". */
const TOKENS = `
--bg-base:#000000;--bg-sheet:#141419;
--glass-fill:rgba(255,255,255,.06);--glass-stroke:rgba(255,255,255,.08);--glass-strong:rgba(255,255,255,.10);
--text-primary:#FFFFFF;--text-secondary:#9A9AA3;--text-tertiary:#5E5E66;--text-accent:#8DA2FF;
--icon-primary:var(--text-primary);--icon-accent:var(--text-accent);--icon-tertiary:var(--text-tertiary);--icon-inverse:var(--cta-text);
--cta-fill:#FFFFFF;--cta-text:#0A0A0C;
--status-train:#5EE0A1;--status-easy:#F5C065;--status-rest:#8B93FF;--status-alert:#FF5C61;
--ring-foreground:rgba(255,255,255,.90);
--sp-esm:4px;--sp-sm:8px;--sp-sm1:12px;--sp-md:16px;--sp-md1:20px;--sp-lg:24px;--sp-elg:32px;
--r-xs:8px;--r-compact:12px;--r-small:16px;--r-medium:20px;--r-large:24px;--r-pill:999px;`

/** Text styles (Geist, auto line height = 1.3125 at these sizes). */
const TYPE = `
.efl .et-display{color:inherit;font-size:64px;font-weight:500;line-height:1.3}
.efl .et-h1{font-size:32px;font-weight:600;line-height:1.3125}
.efl .et-h2{font-size:24px;font-weight:500;line-height:1.3}
.efl .et-label{font-size:16px;font-weight:500;line-height:1.3125}
.efl .et-body{font-size:16px;font-weight:400;line-height:1.3125}
.efl .et-caption{font-size:14px;font-weight:400;line-height:1.3}
.efl .et-overline{font-size:12px;font-weight:500;line-height:1.3333;text-transform:uppercase}
.efl .et-label-s{font-size:12px;font-weight:500;line-height:16px}
.efl .et-caption-s{font-size:12px;font-weight:400;line-height:16px}`

const CSS = `
@font-face{font-family:'Geist';font-weight:100 900;font-style:normal;font-display:swap;src:url(/fonts/Geist-latin-wght.woff2) format('woff2')}
.efl-fit{position:absolute;inset:0;overflow:hidden}
.efl{${TOKENS}position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;background:var(--bg-base);color:var(--text-primary);font-family:'Geist','Inter',system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden;user-select:none}
.efl *{box-sizing:border-box;margin:0}
${TYPE}
.efl button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.efl button:focus-visible{outline:2px solid var(--status-train);outline-offset:2px}
.efl .abs{position:absolute}
.efl-sb{position:absolute;left:0;right:0;top:0;height:62px}
.efl-sb>span{position:absolute;left:53px;top:22px;font:600 17px/22px -apple-system,'SF Pro Text','Geist',sans-serif}
.efl-sb svg{position:absolute;top:26px}
.efl-back{position:absolute;left:20px;top:78px;width:48px;height:48px;border-radius:var(--r-pill);background:var(--glass-fill);box-shadow:inset 0 0 0 1px var(--glass-stroke);display:grid;place-items:center;color:var(--icon-primary)}
.efl-head{position:absolute;left:20px;width:353px;top:152px;display:flex;flex-direction:column;gap:var(--sp-sm)}
.efl-head .et-overline,.efl-head .et-body{color:var(--text-secondary)}
.efl .efl-cta{position:absolute;left:20px;width:353px;top:772px;height:48px;border-radius:var(--r-large);background:var(--cta-fill);color:var(--cta-text);display:grid;place-items:center}
.efl-home{position:absolute;left:50%;bottom:8px;width:134px;height:5px;border-radius:3px;background:var(--text-primary);translate:-50% 0}
.efl-tap{position:absolute;z-index:20;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(255,255,255,.3);box-shadow:0 0 0 2px rgba(255,255,255,.6);pointer-events:none;animation:efl-tap .55s ease-out forwards}
@keyframes efl-tap{0%{transform:scale(.5);opacity:1}100%{transform:scale(1.4);opacity:0}}
@keyframes efl-in{0%{transform:translateY(12px);opacity:0}100%{transform:none;opacity:1}}
.efl svg{display:block}

/* 63:1214 Your goal: tiles 168×104, gap 8 / 16, glass + Radius/Medium */
.efl-goals{position:absolute;left:25px;top:316px;display:grid;grid-template-columns:168px 168px;gap:16px 8px}
.efl .efl-goal{position:relative;height:104px;border-radius:var(--r-medium);background:var(--glass-fill);box-shadow:inset 0 0 0 1px var(--glass-stroke);text-align:left;color:var(--icon-primary);transition:background .25s,box-shadow .25s,transform .15s}
.efl .efl-goal:active{transform:scale(.97)}
.efl-goal svg{position:absolute;left:17px;top:17px}
.efl-goal span{position:absolute;left:17px;top:66px;color:var(--text-primary)}
.efl .efl-goal.on{background:var(--glass-strong);box-shadow:inset 0 0 0 1px var(--ring-foreground)}

/* 71:2045 How often: card #fff 5%, Radius/Large; ring 176, inner radius 0.8 */
.efl-card{position:absolute;left:20px;top:336px;width:353px;height:348px;border-radius:var(--r-large);background:rgba(255,255,255,.05)}
.efl-ring{position:absolute;left:89px;top:50px}
.efl-ring path{transition:fill .35s}
.efl-num{position:absolute;left:89px;top:50px;width:176px;height:176px;display:grid;place-items:center}
.efl-num b{display:block;animation:efl-in .35s cubic-bezier(.2,.8,.2,1)}
.efl .efl-pm{position:absolute;top:118px;width:40px;height:40px;border-radius:var(--r-pill);background:var(--glass-fill);box-shadow:inset 0 0 0 .83px var(--glass-stroke);display:grid;place-items:center;color:var(--icon-primary);transition:transform .15s,background .2s}
.efl .efl-pm:active,.efl .efl-pm.hit{transform:scale(.9);background:var(--glass-strong)}
.efl .efl-pm:disabled{opacity:.35;cursor:default}
.efl-freq{position:absolute;left:0;right:0;top:242px;display:flex;flex-direction:column;align-items:center;gap:var(--sp-sm)}
.efl-freq .et-caption{color:rgba(255,255,255,.6)}
.efl-freq .et-caption b{font-weight:400;display:block;animation:efl-in .35s ease-out}

/* 65:1391 Morning stats: view card glass + Radius/Large, chips Radius/Pill */
.efl-view{position:absolute;left:20px;top:316px;width:353px;height:179px;border-radius:var(--r-large);background:var(--glass-fill);box-shadow:inset 0 0 0 1px var(--glass-stroke)}
.efl-view>.et-overline{position:absolute;left:17px;top:17px;color:rgba(255,255,255,.5)}
.efl-slots{position:absolute;left:17px;top:49px;display:flex}
.efl-slot{display:flex;flex-direction:column;align-items:center;gap:var(--sp-sm);width:96px}
.efl-slot:nth-child(2){margin:0 16px 0 16px}
.efl-slot:nth-child(3){margin-left:-1px}
.efl-slot i{width:60px;height:60px;border-radius:var(--r-pill);box-shadow:inset 0 0 0 3px var(--ring-foreground);display:grid;place-items:center;color:var(--icon-primary)}
.efl-slot .et-caption-s{color:rgba(255,255,255,.6);margin-top:0}
.efl-slot.empty i{box-shadow:none;border:2px dashed var(--glass-strong);color:var(--icon-tertiary)}
.efl-slot.empty .et-label,.efl-slot.empty .et-caption-s{color:var(--text-tertiary)}
.efl-slot.fresh>*{animation:efl-in .4s cubic-bezier(.2,.8,.2,1)}
.efl-chips{position:absolute;left:20px;top:527px;width:353px;display:flex;flex-wrap:wrap;gap:var(--sp-sm)}
.efl .efl-chip{display:flex;align-items:center;gap:var(--sp-sm);padding:8px 16px;border-radius:var(--r-pill);background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px var(--glass-strong);color:rgba(255,255,255,.75);transition:background .25s,box-shadow .25s,padding .25s}
.efl .efl-chip.on{padding:8px 8px 8px 16px;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.6);color:var(--text-primary)}
.efl-chip em{font-style:normal;width:20px;height:20px;border-radius:var(--r-pill);background:var(--cta-fill);color:var(--cta-text);display:grid;place-items:center;animation:efl-in .3s ease-out}
.efl-foot{position:absolute;left:49px;top:715px;width:295px;text-align:center;color:var(--text-secondary)}
.efl-toast{position:absolute;left:50%;top:150px;translate:-50% 0;padding:6px 12px;border-radius:var(--r-compact);background:var(--bg-sheet);box-shadow:inset 0 0 0 1px var(--glass-strong);color:var(--text-primary);white-space:nowrap;animation:efl-in .3s ease-out}

/* 157:10849 Progress */
.efl.prog{background:var(--bg-base)}
.efl-pt{position:absolute;left:20px;top:64px}
.efl-month{position:absolute;left:284px;top:78px;width:89px;height:34px;border-radius:var(--r-pill);background:var(--glass-fill);box-shadow:inset 0 0 0 1px var(--glass-stroke);display:flex;align-items:center;justify-content:center;gap:4px}
.efl-dates{position:absolute;left:20px;top:110px;color:var(--text-secondary)}
.efl-wr{position:absolute;left:20px;top:150px;width:353px;height:65px;border-radius:var(--r-medium);background:var(--glass-fill);backdrop-filter:blur(30px)}
.efl-wr>i{position:absolute;left:24px;top:15px;width:36px;height:36px;border-radius:var(--r-small);background:var(--glass-strong);display:grid;place-items:center;color:var(--status-train)}
.efl-wr>div{position:absolute;left:72px;top:12px;display:flex;flex-direction:column;gap:4px}
.efl-wr>div .et-overline{color:var(--text-secondary)}
.efl-wr>svg{position:absolute;left:313px;top:25px;color:var(--icon-primary)}
.efl-gc{position:absolute;left:20px;top:231px;width:353px;height:306px;border-radius:var(--r-large);background:var(--glass-fill);backdrop-filter:blur(30px)}
.efl-gc>.et-overline{position:absolute;left:38px;top:24px;color:var(--text-secondary)}
.efl-gc>.dot{position:absolute;left:24px;top:29px;width:6px;height:6px;border-radius:50%;background:var(--status-train)}
.efl-gc>.et-h1{position:absolute;left:24px;top:52px}
.efl-gc>.et-caption-s{position:absolute;left:24px;top:106px;width:305px;color:var(--text-secondary)}
.efl-chart{position:absolute;left:24px;top:150px}
.efl-gc>.efl-tip{position:absolute;left:231px;top:150px;width:92px;height:24px;border-radius:var(--r-xs);background:var(--cta-fill);color:var(--cta-text);display:grid;place-items:center;transition:opacity .4s,transform .4s}
.efl-gf{position:absolute;left:24px;top:266px;width:305px;display:flex;justify-content:space-between}
.efl-gf .et-caption-s{color:var(--text-tertiary)}
.efl-wc{position:absolute;left:20px;top:577px;color:var(--text-tertiary)}
.efl-mc{position:absolute;top:605px;width:171px;height:191px;border-radius:var(--r-large);background:var(--glass-fill);backdrop-filter:blur(30px)}
.efl-mc>.hd{position:absolute;left:20px;top:20px;display:flex;align-items:center;gap:4px;color:var(--text-secondary)}
.efl-mc>.hd svg{color:var(--icon-primary)}
.efl-mc>.val{position:absolute;left:20px;top:44px;display:flex;align-items:baseline;gap:4px;font-variant-numeric:tabular-nums}
.efl-mc>.val .et-caption-s{color:var(--text-secondary)}
.efl-mc>.was{position:absolute;left:20px;top:83px;color:var(--text-secondary)}
.efl-mc>.better{position:absolute;left:20px;top:107px;width:51px;height:24px;border-radius:var(--r-pill);background:var(--glass-strong);color:var(--status-train);display:grid;place-items:center}
.efl-mc>svg{position:absolute;left:20px;top:139px;color:var(--cta-fill)}
.efl-tabs{position:absolute;left:52px;top:766px;width:289px;height:64px;border-radius:var(--r-pill);background:rgba(30,30,34,.86);box-shadow:inset 0 0 0 1px var(--glass-stroke);backdrop-filter:blur(20px);display:grid;grid-template-columns:repeat(3,1fr);padding:4px}
.efl-tabs span{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-radius:var(--r-pill);color:var(--text-secondary)}
.efl-tabs span.on{background:var(--glass-strong);color:var(--text-primary)}
.efl-draw{transition:stroke-dashoffset 1.8s cubic-bezier(.4,0,.2,1)}

/* 93:707 Why Train: bottom sheet over Today */
.efl-base{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.efl-seewhy{position:absolute;left:12px;top:508px;width:100px;height:38px;border-radius:var(--r-xs)}
.efl-dim{position:absolute;inset:0;background:rgba(0,0,0,.8);opacity:0;pointer-events:none;transition:opacity .35s ease}
.efl-dim.on{opacity:1;pointer-events:auto}
.efl-sheet{position:absolute;left:0;top:346px;width:393px;height:506px;border-radius:var(--r-large) var(--r-large) 0 0;background:var(--bg-sheet);box-shadow:inset 0 1px 0 0 var(--glass-stroke),inset 1px 0 0 0 var(--glass-stroke),inset -1px 0 0 0 var(--glass-stroke);transform:translateY(100%);transition:transform .5s cubic-bezier(.32,.72,0,1)}
.efl-sheet.on{transform:none}
.efl-handle{position:absolute;left:173px;top:13px;width:48px;height:4px;border-radius:var(--r-xs);background:#D9D9D9}
.efl-sh-head{position:absolute;left:21px;top:41px;display:flex;flex-direction:column;gap:4px}
.efl-sh-head>span{display:flex;align-items:center;gap:4px;color:var(--text-secondary)}
.efl-sh-head svg{color:var(--icon-accent)}
.efl-reasons{position:absolute;left:16px;top:127px;width:361px;padding:8px;border-radius:var(--r-large);box-shadow:inset 0 0 0 1px var(--glass-stroke)}
.efl-reason{display:flex;align-items:center;gap:16px;height:67px;padding:12px 16px;opacity:0;transform:translateY(10px);transition:opacity .4s ease,transform .4s ease}
.efl-sheet.on .efl-reason{opacity:1;transform:none}
.efl-reason>i{position:relative;flex:none;width:40px;height:40px;border-radius:50%;background:var(--glass-strong);display:grid;place-items:center;color:var(--icon-primary)}
.efl-reason>i svg.arc{position:absolute;inset:0}
.efl-reason>div{flex:1;display:flex;flex-direction:column;gap:4px}
.efl-reason>div .et-caption{color:var(--text-secondary)}
.efl-reason>b{display:flex;flex-direction:column;align-items:flex-end;gap:4px;font-weight:inherit}
.efl-reason>b .et-caption{color:var(--status-train)}
.efl-sh-btns{position:absolute;left:20px;top:370px;width:353px;display:flex;flex-direction:column;gap:16px}
.efl .efl-sh-btns button{height:48px;border-radius:var(--r-large);display:grid;place-items:center}
.efl .efl-sh-btns .pri{background:var(--cta-fill);color:var(--cta-text)}
.efl .efl-sh-btns .sec{background:var(--glass-fill);box-shadow:inset 0 0 0 1px var(--glass-stroke);color:var(--text-primary)}

/* Shared sheet parts for 131:7281 and 134:8204 */
.efl-base.swap{transition:opacity .5s ease}
.efl-grad{position:relative;background:var(--glass-fill)}
.efl-grad::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:var(--bw,1.5px);background:linear-gradient(90deg,#7399FF 0%,#B885FF 50%,#FFB88C 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.efl-hit{position:absolute;border-radius:var(--r-pill)}
/* 131:7281 Move marathon run */
.efl-mv{top:418px;height:434px}
.efl-mv .efl-sh-head{top:41px;gap:4px}
.efl-mv .efl-sh-head>span{gap:8px}
.efl-mv .efl-sh-head .et-h1{width:351px}
.efl-mv-why{position:absolute;left:21px;top:169px;width:351px;color:rgba(255,255,255,.6)}
.efl-swap{position:absolute;left:21px;top:229px;width:351px;height:41px}
.efl-swap>span{position:absolute;top:0;width:151px;display:flex;flex-direction:column;align-items:center;gap:4px}
.efl-swap>span .et-overline{color:rgba(255,255,255,.5)}
.efl-swap>i{position:absolute;left:167px;top:22px;width:17px;text-align:center;font-style:normal;opacity:.6}
.efl-swap .run{transition:opacity .5s ease}
.efl .efl-mv-go{position:absolute;left:21px;top:316px;width:351px;height:56px;border-radius:var(--r-pill);background:rgba(255,255,255,.04);display:grid;place-items:center;color:var(--text-primary)}
.efl .efl-mv-keep{position:absolute;left:0;right:0;top:386px;height:24px;color:rgba(255,255,255,.6)}
/* 134:8204 Adjust session */
.efl-dim.lt{background:rgba(0,0,0,.65)}
.efl-ad{top:348px;height:504px;border-radius:36px 36px 0 0;box-shadow:none}
.efl-ad .efl-handle{top:12px}
.efl-ad-head{position:absolute;left:20px;top:40px;display:flex;flex-direction:column;gap:4px}
.efl-ad-head .et-caption{color:var(--text-secondary)}
.efl-ad-q{position:absolute;left:20px;color:var(--text-tertiary)}
.efl-ad-chips{position:absolute;left:20px;top:145px;width:353px;display:flex;flex-wrap:wrap;gap:8px}
.efl .efl-ad-chip{height:29px;padding:4px 8px;border-radius:var(--r-pill);background:var(--glass-fill);color:var(--text-primary);transition:background .25s,color .25s}
.efl .efl-ad-chip.out{box-shadow:inset 0 0 0 1px var(--glass-stroke);height:31px}
.efl .efl-ad-chip.on{background:var(--cta-fill);color:var(--cta-text)}
.efl-seg{position:absolute;left:20px;top:265px;width:353px;height:32px;border-radius:var(--r-pill);background:rgba(118,118,128,.24);padding:2px 2px;display:flex;gap:4px}
.efl-seg>i{position:absolute;left:2px;top:2px;width:114px;height:28px;border-radius:1000px;background:rgba(255,255,255,.27);transition:transform .35s cubic-bezier(.32,.72,0,1)}
.efl .efl-seg button{position:relative;flex:1;height:28px;font-size:13.33px;font-weight:500;color:var(--text-primary);border-radius:1000px}
.efl-hint{position:absolute;left:20px;top:321px;width:353px;height:70px;border-radius:var(--r-large);--bw:1px;display:flex;gap:12px;padding:16px;align-items:flex-start}
.efl-hint svg{flex:none;color:var(--icon-accent)}
.efl-hint .et-caption{color:var(--text-secondary)}
.efl-hint .et-caption b{font-weight:400;display:block;animation:efl-in .35s ease-out}
.efl .efl-ad-go{position:absolute;left:20px;top:415px;width:353px;height:48px;border-radius:var(--r-pill);background:var(--cta-fill);color:var(--cta-text);display:grid;place-items:center}

/* Scrolling pages (157:10847 Progress, 157:11133 Weekly report): fixed chrome, moving content */
.efl .efl-sb{z-index:6}
.efl-scroller{position:absolute;left:0;top:0;width:393px;transition:transform var(--sd,2.4s) cubic-bezier(.45,0,.2,1);will-change:transform}
.efl-scroller.manual{transition:none}
.efl-topfade{position:absolute;left:0;top:0;width:393px;height:96px;z-index:5;pointer-events:none;background:linear-gradient(180deg,#000 45%,rgba(0,0,0,0));transition:opacity .3s}
.efl-below{position:absolute;left:0;width:393px;background-repeat:no-repeat;background-size:393px auto}
.efl-fixed{position:absolute;left:0;width:393px;pointer-events:none}
.efl .efl-tabs{z-index:5}
.efl-swipe{position:absolute;z-index:20;left:196px;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:rgba(255,255,255,.28);box-shadow:0 0 0 2px rgba(255,255,255,.55);pointer-events:none;animation:efl-swipe .9s cubic-bezier(.3,0,.2,1) forwards}
@keyframes efl-swipe{0%{transform:translateY(var(--from));opacity:0}15%{opacity:1}100%{transform:translateY(var(--to));opacity:0}}
@media (prefers-reduced-motion:reduce){.efl *{animation:none!important;transition:none!important}}
`

/* ---------- Lucide icons, stroke 1.46 pt at 20 px ---------- */
const ic = (d: React.ReactNode, s = 20) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
const I = {
    heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
    dumbbell: <><path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" /><path d="m2.5 21.5 1.4-1.4" /><path d="m20.1 3.9 1.4-1.4" /><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z" /><path d="m9.6 14.4 4.8-4.8" /></>,
    activity: <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />,
    down: <><path d="M16 17h6v-6" /><path d="m22 17-8.5-8.5-5 5L2 7" /></>,
    moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
    flag: <><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><path d="M4 22v-7" /></>,
    battery: <><rect width="16" height="10" x="2" y="7" rx="2" ry="2" /><path d="M22 11v2M6 11v2M10 11v2M14 11v2" /></>,
    feet: <><path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" /><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" /><path d="M16 17h4M4 13h4" /></>,
    zap: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
    bars: <path d="M18 20V10M12 20V4M6 20v-6" />,
    back: <path d="m15 18-6-6 6-6" />,
    chev: <path d="m9 18 6-6-6-6" />,
    down2: <path d="m6 9 6 6 6-6" />,
    cal: <><path d="M8 2v4M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></>,
    plus: <path d="M5 12h14M12 5v14" />,
    sparkles: <><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /><path d="M20 3v4M22 5h-4M4 17v2M5 18H3" /></>,
    minus: <path d="M5 12h14" />,
}

function StatusBar() {
    return (
        <div className="efl-sb" aria-hidden="true">
            <span>9:41</span>
            <svg style={{ left: 282 }} width="19" height="12" viewBox="0 0 19 12" fill="currentColor"><rect x="0" y="7.5" width="3.2" height="4.5" rx="1" /><rect x="5.2" y="5" width="3.2" height="7" rx="1" /><rect x="10.4" y="2.5" width="3.2" height="9.5" rx="1" /><rect x="15.6" y="0" width="3.2" height="12" rx="1" /></svg>
            <svg style={{ left: 308 }} width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><path d="M8.5 11.7 6 9.1a3.6 3.6 0 0 1 5 0zM3.6 6.8a6.9 6.9 0 0 1 9.8 0l1.5-1.5a9 9 0 0 0-12.8 0zM.5 3.7a11.3 11.3 0 0 1 16 0L17 3.1A12.4 12.4 0 0 0 0 3.1z" /></svg>
            <svg style={{ left: 332 }} width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="24" height="12" rx="3.8" stroke="currentColor" opacity=".35" fill="none" /><rect x="2" y="2" width="21" height="9" rx="2.5" fill="currentColor" /><path d="M26 4.5v4c.6-.3 1-1 1-2s-.4-1.7-1-2z" fill="currentColor" opacity=".4" /></svg>
        </div>
    )
}

/* ---------- scaling + demo engine ---------- */
function useFit() {
    const box = useRef<HTMLDivElement>(null)
    const [k, setK] = useState(1)
    useEffect(() => {
        const el = box.current
        if (!el) return
        const ro = new ResizeObserver(() => setK(el.clientWidth / W))
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    return { box, k }
}
const reduced = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

/** Runs a looping demo script while the screen is visible; user input pauses it for 8 s. */
function useDemo(box: React.RefObject<HTMLDivElement | null>, steps: [number, () => void][], reset: () => void) {
    const pausedUntil = useRef(0)
    const stepsRef = useRef(steps)
    stepsRef.current = steps
    useEffect(() => {
        if (reduced()) return
        const el = box.current
        let visible = false, timer = 0, i = 0
        const tick = () => {
            if (!visible) return
            if (Date.now() < pausedUntil.current) { timer = window.setTimeout(tick, 500); return }
            const s = stepsRef.current
            if (i === 0 && typeof window !== "undefined" && !(window as any).__eflStart) (window as any).__eflStart = Date.now() // recording sync
            if (i >= s.length) { i = 0; reset() }
            const at = i++
            // Read the step when it fires, so it acts on the latest state, not a stale render.
            timer = window.setTimeout(() => { if (Date.now() >= pausedUntil.current) stepsRef.current[at][1](); tick() }, s[at][0])
        }
        const io = new IntersectionObserver(([e]) => {
            const was = visible
            visible = e.isIntersecting
            if (visible && !was) tick()
            if (!visible) window.clearTimeout(timer)
        }, { threshold: 0.35 })
        if (el) io.observe(el)
        return () => { io.disconnect(); window.clearTimeout(timer) }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    return () => { pausedUntil.current = Date.now() + 8000 }
}

type Tap = { x: number; y: number; n: number } | null
function useTap() {
    const [tap, setTap] = useState<Tap>(null)
    const show = (x: number, y: number) => setTap((t) => ({ x, y, n: (t?.n || 0) + 1 }))
    const node = tap ? <i key={tap.n} className="efl-tap" style={{ left: tap.x, top: tap.y }} /> : null
    return { show, node }
}

function Frame(p: { label: string; k: number; box: React.RefObject<HTMLDivElement | null>; cls?: string; children: React.ReactNode }) {
    return (
        <div className="efl-fit" ref={p.box}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className={"efl" + (p.cls ? " " + p.cls : "")} style={{ transform: `scale(${p.k})` }} role="group" aria-label={p.label}>
                <StatusBar />
                {p.children}
                <div className="efl-home" aria-hidden="true" />
            </div>
        </div>
    )
}

function Head(p: { step: string; title: string; sub: string }) {
    return (
        <>
            <span className="efl-back" aria-hidden="true">{ic(I.back)}</span>
            <div className="efl-head">
                <span className="et-overline">{p.step}</span>
                <p className="et-h1">{p.title}</p>
                <p className="et-body">{p.sub}</p>
            </div>
            <button className="efl-cta et-label" tabIndex={-1}>Continue</button>
        </>
    )
}

/* ---------- scrolling: programmatic demo + real wheel / trackpad ---------- */
function useScroll(max: number, k: number, pause: () => void) {
    const [y, setY] = useState(0)
    const [dur, setDur] = useState(2.4)
    const [manual, setManual] = useState(false)
    const [swipe, setSwipe] = useState<{ n: number; up: boolean } | null>(null)
    const to = (v: number, d: number) => { setManual(false); setDur(d); setSwipe((s) => ({ n: (s?.n || 0) + 1, up: v > y })); setY(Math.max(0, Math.min(max, v))) }
    const onWheel = (e: React.WheelEvent) => {
        if ((y <= 0 && e.deltaY < 0) || (y >= max && e.deltaY > 0)) return // let the page scroll at the ends
        e.stopPropagation(); pause(); setManual(true)
        setY((v) => Math.max(0, Math.min(max, v + e.deltaY / Math.max(k, 0.2))))
    }
    const swipeNode = swipe ? <i key={swipe.n} className="efl-swipe" style={{ top: 0, ["--from" as any]: swipe.up ? "620px" : "300px", ["--to" as any]: swipe.up ? "300px" : "620px" }} /> : null
    return { y, dur, manual, to, onWheel, swipeNode }
}

/* ---------- 157:11133 Weekly report: a full page that scrolls ---------- */
export function LiveWeekly() {
    const { box, k } = useFit()
    const H = 1565, MAX = H - 852
    const pauseRef = useRef<() => void>(() => {})
    const sc = useScroll(MAX, k, () => pauseRef.current())
    pauseRef.current = useDemo(box, [[1300, () => sc.to(MAX, 3.2)], [4200, () => sc.to(0, 2)], [2400, () => {}]], () => sc.to(0, 0.01))
    const S = "/media/elitefit/scroll/"
    return (
        <Frame label="Weekly report: scrolls through sessions, training mix, readiness by day, highlights and next week" k={k} box={box}>
            <div onWheel={sc.onWheel} style={{ position: "absolute", inset: 0 }}>
                <div className={"efl-scroller" + (sc.manual ? " manual" : "")} style={{ height: H, transform: `translateY(${-sc.y}px)`, ["--sd" as any]: sc.dur + "s" }}>
                    <img src={S + "weekly-bg.webp"} alt="" style={{ position: "absolute", left: 0, top: 0, width: 393, height: 440 }} />
                    <img src={S + "weekly-content.webp"} alt="" style={{ position: "relative", display: "block", width: 393, height: H }} />
                </div>
                <i className="efl-topfade" style={{ opacity: Math.min(1, sc.y / 60) }} />
                <img className="efl-fixed" src={S + "fade-bottom.webp"} alt="" style={{ top: 752, height: 100, zIndex: 4 }} />
                <img className="efl-fixed" src={S + "weekly-tabbar.webp"} alt="" style={{ top: 744, height: 114.7, zIndex: 5 }} />
                {sc.swipeNode}
            </div>
        </Frame>
    )
}

/* ---------- 63:1214 Your goal ---------- */
const GOALS: [string, React.ReactNode][] = [["Stay healthy", I.heart], ["Build strength", I.dumbbell], ["Build endurance", I.activity], ["Lose weight", I.down], ["Sleep better", I.moon], ["Train for an event", I.flag]]
const goalXY = (i: number) => [25 + (i % 2) * 176 + 84, 316 + Math.floor(i / 2) * 120 + 52]

export function LiveGoal() {
    const { box, k } = useFit()
    const [sel, setSel] = useState(1)
    const { show, node } = useTap()
    const pick = (i: number, demo = false) => { setSel(i); if (demo) { const [x, y] = goalXY(i); show(x, y) } }
    const pause = useDemo(box, [[1400, () => pick(2, true)], [1600, () => pick(5, true)], [1600, () => pick(0, true)], [1600, () => pick(1, true)], [1400, () => {}]], () => setSel(1))
    return (
        <Frame label="Onboarding: pick one goal" k={k} box={box}>
            <Head step="Step 2 of 3" title="What are you working towards?" sub="Pick one. We’ll build your plan around it." />
            <div className="efl-goals" role="radiogroup" aria-label="Goal">
                {GOALS.map(([t, d], i) => (
                    <button key={t} role="radio" aria-checked={sel === i} className={"efl-goal" + (sel === i ? " on" : "")} onClick={() => { pause(); pick(i) }}>
                        {ic(d)}<span className="et-label">{t}</span>
                    </button>
                ))}
            </div>
            {node}
        </Frame>
    )
}

/* ---------- 71:2045 How often you train ---------- */
// The seven arcs from the frame: 46.8° each, 4.6° apart, starting at 272° (Figma: 0° = 3 o'clock, clockwise).
const ARCS = [272, 323.4, 14.9, 66.3, 117.7, 169.1, 220.6]
const ROUTINE = ["", "Easing in", "Light routine", "Steady routine", "Steady routine", "Training hard", "Training hard", "Every single day"]
function Ring({ n }: { n: number }) {
    const R = 88, r = 88 * 0.8, c = 88
    const pt = (rad: number, deg: number) => { const a = (deg * Math.PI) / 180; return `${(c + rad * Math.cos(a)).toFixed(2)} ${(c + rad * Math.sin(a)).toFixed(2)}` }
    const sector = (s: number) => { const e = s + 46.8; return `M ${pt(R, s)} A ${R} ${R} 0 0 1 ${pt(R, e)} L ${pt(r, e)} A ${r} ${r} 0 0 0 ${pt(r, s)} Z` }
    return (
        <svg className="efl-ring" width="176" height="176" viewBox="0 0 176 176" aria-hidden="true">
            {ARCS.map((s, i) => (
                <path key={i} d={sector(s)} style={{ fill: i < n - 1 ? "var(--icon-primary)" : i === n - 1 ? "var(--status-train)" : "var(--glass-fill)" }} />
            ))}
        </svg>
    )
}
export function LiveFrequency() {
    const { box, k } = useFit()
    const [n, setN] = useState(4)
    const [hit, setHit] = useState<"" | "-" | "+">("")
    const { show, node } = useTap()
    const step = (d: number, demo = false) => {
        setN((v) => Math.max(1, Math.min(7, v + d)))
        if (demo) { show(d > 0 ? 337 : 57, 474); setHit(d > 0 ? "+" : "-"); window.setTimeout(() => setHit(""), 180) }
    }
    const pause = useDemo(box, [[1300, () => step(1, true)], [1100, () => step(1, true)], [1500, () => step(-1, true)], [1100, () => step(-1, true)], [1100, () => step(-1, true)], [1300, () => step(1, true)], [1200, () => {}]], () => setN(4))
    return (
        <Frame label="Onboarding: how many days a week you train" k={k} box={box}>
            <Head step="Step 2 of 3" title="How often do you train right now?" sub="Your plan uses this plus your age, height and weight from Apple Health." />
            <div className="efl-card">
                <Ring n={n} />
                <div className="efl-num et-display" aria-live="polite"><b key={n} style={{ fontWeight: 500 }}>{n}</b></div>
                <button className={"efl-pm" + (hit === "-" ? " hit" : "")} style={{ left: 17 }} aria-label="One day fewer" disabled={n <= 1} onClick={() => { pause(); step(-1) }}>{ic(I.minus, 24)}</button>
                <button className={"efl-pm" + (hit === "+" ? " hit" : "")} style={{ left: 297 }} aria-label="One day more" disabled={n >= 7} onClick={() => { pause(); step(1) }}>{ic(I.plus)}</button>
                <div className="efl-freq">
                    <span className="et-h2">{n === 1 ? "day a week" : "days a week"}</span>
                    <span className="et-caption"><b key={ROUTINE[n]}>{ROUTINE[n]}</b></span>
                </div>
            </div>
            {node}
        </Frame>
    )
}

/* ---------- 65:1391 Your morning stats ---------- */
const STATS: Record<string, { icon: React.ReactNode; v: string; big?: boolean }> = {
    Sleep: { icon: I.moon, v: "7h 40" },
    Steps: { icon: I.feet, v: "8.2k" },
    Readiness: { icon: I.battery, v: "82", big: true },
    "Heart rate": { icon: I.heart, v: "54 bpm" },
    "Active minutes": { icon: I.zap, v: "42 min", big: true },
    "Training load": { icon: I.bars, v: "340" },
}
const CHIP_ORDER = ["Sleep", "Steps", "Readiness", "Heart rate", "Active minutes", "Training load"]
const START = ["Readiness", "Sleep", "Steps"]
const PICKED = ["Readiness", "Steps", "Sleep"]
export function LiveStats() {
    const { box, k } = useFit()
    // Slots keep their place, so a new stat lands where the removed one was.
    const [slots, setSlots] = useState<(string | null)[]>(START)
    // Badges number the stats in the order he picked them (Readiness 1, Steps 2, Sleep 3 in the frame).
    const [picked, setPicked] = useState<string[]>(PICKED)
    const [fresh, setFresh] = useState<string | null>(null)
    const [full, setFull] = useState(0)
    const { show, node } = useTap()
    useEffect(() => { if (!full) return; const id = window.setTimeout(() => setFull(0), 1600); return () => window.clearTimeout(id) }, [full])
    const chips = useRef<Record<string, HTMLButtonElement | null>>({})
    const toggle = (s: string, demo = false) => {
        if (demo) { const b = chips.current[s]; if (b) show(20 + b.offsetLeft + b.offsetWidth / 2, 527 + b.offsetTop + b.offsetHeight / 2) }
        const at = slots.indexOf(s)
        if (at >= 0) { const c = [...slots]; c[at] = null; setSlots(c); setPicked(picked.filter((x) => x !== s)); return }
        const hole = slots.indexOf(null)
        if (hole < 0) { setFull((f) => f + 1); return }
        const c = [...slots]; c[hole] = s; setSlots(c); setPicked([...picked, s]); setFresh(s)
    }
    const pause = useDemo(box, [[1500, () => toggle("Steps", true)], [1300, () => toggle("Heart rate", true)], [1900, () => toggle("Sleep", true)], [1300, () => toggle("Training load", true)], [1900, () => toggle("Heart rate", true)], [1200, () => toggle("Steps", true)], [1200, () => toggle("Training load", true)], [1200, () => toggle("Sleep", true)], [1400, () => {}]], () => { setSlots(START); setPicked(PICKED); setFresh(null) })
    return (
        <Frame label="Onboarding: pick up to three stats for your morning view" k={k} box={box}>
            <Head step="Step 3 of 3" title="What do you want to see each morning?" sub="Pick up to 3. You can change this any time." />
            <div className="efl-view">
                <span className="et-overline">Your morning view</span>
                <div className="efl-slots">
                    {slots.map((s, i) => (
                        <div key={i + (s || "empty")} className={"efl-slot" + (s ? "" : " empty") + (s && s === fresh ? " fresh" : "")}>
                            <i>{s ? ic(STATS[s].icon, 24) : ic(I.plus, 20)}</i>
                            <span className="et-label">{s ? STATS[s].v : "—"}</span>
                            <span className="et-caption-s">{s || "Pick one"}</span>
                        </div>
                    ))}
                </div>
                {full > 0 && <span className="efl-toast et-caption-s" key={full}>Up to 3. Remove one first.</span>}
            </div>
            <div className="efl-chips" role="group" aria-label="Stats">
                {CHIP_ORDER.map((s) => {
                    const at = picked.indexOf(s)
                    return (
                        <button key={s} ref={(el) => { chips.current[s] = el }} aria-pressed={at >= 0} className={"efl-chip" + (at >= 0 ? " on" : "")} onClick={() => { pause(); toggle(s) }}>
                            {ic(STATS[s].icon, STATS[s].big ? 24 : 20)}<span className="et-label">{s}</span>{at >= 0 && <em className="et-label-s" key={at}>{at + 1}</em>}
                        </button>
                    )
                })}
            </div>
            <p className="efl-foot et-caption">*Data shown above is an illustrative data your actual stats may vary</p>
            {node}
        </Frame>
    )
}

/* ---------- 157:10849 Progress: the chart draws itself ---------- */
// Chart box 321 × 104 at (24, 150) inside the card; the line spans 313 × 65 from y 13.
const LINE = [46, 40, 48, 38, 44, 33, 39, 28, 34, 24, 30, 19, 25, 14, 20, 9, 14, 2]
function useCount(to: number, from: number, run: boolean, ms = 1500) {
    const [v, setV] = useState(from)
    useEffect(() => {
        if (!run) { setV(from); return }
        if (reduced()) { setV(to); return }
        let raf = 0; const t0 = performance.now()
        const f = (t: number) => { const p = Math.min(1, (t - t0) / ms); const e = 1 - Math.pow(1 - p, 3); setV(from + (to - from) * e); if (p < 1) raf = requestAnimationFrame(f) }
        raf = requestAnimationFrame(f)
        return () => cancelAnimationFrame(raf)
    }, [run, to, from, ms])
    return v
}
export function LiveProgress() {
    const { box, k } = useFit()
    const [run, setRun] = useState(false)
    const cw = 321, ch = 104
    const pts = LINE.map((y, i) => [(i * 313) / (LINE.length - 1), 13 + (y / 48) * 65] as const)
    const d = pts.map(([x, y], i) => (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)).join(" ")
    const [ex, ey] = pts[pts.length - 1]
    const hr = useCount(54, 57, run)
    const sec = useCount(26 * 60 + 40, 27 * 60 + 52, run, 1700)
    const PH = 1499, PMAX = PH - 852
    const pauseRef = useRef<() => void>(() => {})
    const sc = useScroll(PMAX, k, () => pauseRef.current())
    pauseRef.current = useDemo(box, [[300, () => setRun(true)], [3400, () => sc.to(PMAX, 2.8)], [3800, () => sc.to(0, 1.8)], [2200, () => setRun(false)], [600, () => {}]], () => { setRun(false); sc.to(0, 0.01) })
    useEffect(() => { if (reduced()) setRun(true) }, [])
    const spark = (path: string) => (
        <svg width="147" height="26" viewBox="0 0 147 26" aria-hidden="true">
            <path className="efl-draw" d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={run ? 0 : 1} />
            <circle cx="141" cy={path.endsWith("19") ? 19 : 19} r="3" fill="currentColor" style={{ opacity: run ? 1 : 0, transition: "opacity .3s 1.7s" }} />
        </svg>
    )
    return (
        <Frame label="Progress: heart recovery is improving, with a chart that draws itself, then the page scrolls" k={k} box={box} cls="prog">
            <div onWheel={sc.onWheel} style={{ position: "absolute", inset: 0 }}>
            <div className={"efl-scroller" + (sc.manual ? " manual" : "")} style={{ height: PH, transform: `translateY(${-sc.y}px)`, ["--sd" as any]: sc.dur + "s" }}>
            <img src="/media/elitefit/scroll/weekly-bg.webp" alt="" style={{ position: "absolute", left: 0, top: 0, width: 393, height: 440 }} />
            <p className="efl-pt et-h1">Progress</p>
            <span className="efl-dates et-caption-s">‹  27 Oct – 23 Nov  ›  vs last month</span>
            <span className="efl-month et-label-s">Month {ic(I.down2, 14)}</span>
            <div className="efl-wr">
                <i>{ic(I.cal, 18)}</i>
                <div><span className="et-overline">Weekly report · 16–22 Nov</span><span className="et-label">A strong week · 4 of 4 done</span></div>
                {ic(I.chev, 16)}
            </div>
            <div className="efl-gc">
                <i className="dot" />
                <span className="et-overline">Overall · improving</span>
                <p className="et-h1">You’re getting fitter.</p>
                <p className="et-caption-s">Better heart recovery and a faster 5K, with the same training time.</p>
                <svg className="efl-chart" width={cw} height={ch} viewBox={`0 0 ${cw} ${ch}`} aria-hidden="true">
                    <defs><linearGradient id="eflg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
                    <line x1="0" x2={cw} y1="65" y2="65" stroke="var(--cta-fill)" strokeOpacity=".3" strokeDasharray="3 4" />
                    <path d={d + ` L ${ex} ${ch} L 0 ${ch} Z`} fill="url(#eflg)" style={{ opacity: run ? 1 : 0, transition: "opacity .8s 1.2s" }} />
                    <path className="efl-draw" d={d} fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={run ? 0 : 1} />
                    <circle cx={ex} cy={ey} r="4.5" fill="var(--status-train)" stroke="var(--bg-sheet)" strokeWidth="3" style={{ opacity: run ? 1 : 0, transition: "opacity .3s 1.7s" }} />
                </svg>
                <span className="efl-tip et-caption-s" style={{ opacity: run ? 1 : 0, transform: run ? "none" : "translateY(6px)", transitionDelay: run ? "1.8s" : "0s" }}>Today · 62 ms</span>
                <div className="efl-gf"><span className="et-caption-s">Heart recovery · 1 Aug – 23 Nov</span><span className="et-label-s">Heart recovery up 8%</span></div>
            </div>
            <span className="efl-wc et-overline">What changed</span>
            <div className="efl-mc" style={{ left: 20 }}>
                <span className="hd et-overline">{ic(I.heart, 16)}Resting HR</span>
                <span className="val"><span className="et-h2">{Math.round(hr)}</span><span className="et-caption-s">bpm</span></span>
                <span className="was et-caption-s">57 last month</span>
                <span className="better et-label-s">Better</span>
                {spark("M2 8 L22 7 L42 11 L62 10 L82 13 L102 12 L122 16 L141 19")}
            </div>
            <div className="efl-mc" style={{ left: 203 }}>
                <span className="hd et-overline">{ic(I.feet, 16)}5K time</span>
                <span className="val"><span className="et-h2">{Math.floor(sec / 60)}:{String(Math.round(sec % 60)).padStart(2, "0")}</span><span className="et-caption-s">min</span></span>
                <span className="was et-caption-s">27:52 last month</span>
                <span className="better et-label-s">Better</span>
                {spark("M2 5 L22 7 L42 6 L62 10 L82 11 L102 14 L122 15 L141 19")}
            </div>
            {/* The rest of the page, below the fold, from the Figma frame (157:10849) */}
            <div className="efl-below" style={{ top: 800, height: PH - 800, backgroundImage: "url(/media/elitefit/scroll/progress-content.webp)", backgroundPosition: "0 -800px" }} />
            </div>
            <i className="efl-topfade" style={{ opacity: Math.min(1, sc.y / 60) }} />
            <img className="efl-fixed" src="/media/elitefit/scroll/fade-bottom.webp" alt="" style={{ top: 752, height: 100, zIndex: 4 }} />
            {sc.swipeNode}
            </div>
            <div className="efl-tabs" aria-hidden="true">
                <span className="et-caption-s">{ic(I.sun)}Today</span><span className="et-caption-s">{ic(I.cal)}Plan</span><span className="et-caption-s on">{ic(I.bars)}Progress</span>
            </div>
        </Frame>
    )
}


/* ---------- 93:707 Why Train: the "See why" bottom sheet ---------- */
const REASONS: [React.ReactNode, string, string, string, string, number][] = [
    [I.moon, "Sleep", "25 min more than usual", "7h 40m", "↑ 25m", 0.86],
    [I.activity, "Heart recovery", "Bounced back well", "62 ms", "↑ 9%", 0.72],
    [I.heart, "Resting heart rate", "Lower is better", "54 bpm", "↓ 2", 0.78],
]
export function LiveWhy() {
    const { box, k } = useFit()
    const [open, setOpen] = useState(false)
    const { show, node } = useTap()
    const pause = useDemo(box, [[1500, () => { show(56, 527); setOpen(true) }], [3800, () => { show(196, 804); setOpen(false) }], [1300, () => {}]], () => setOpen(false))
    useEffect(() => { if (reduced()) setOpen(true) }, [])
    const C = 2 * Math.PI * 18.5
    return (
        <Frame label="Today, then the See why bottom sheet with the three reasons behind Train" k={k} box={box}>
            <img className="efl-base" src="/media/elitefit/today-train.webp" alt="" />
            <button className="efl-seewhy" aria-label="See why" aria-expanded={open} onClick={() => { pause(); setOpen(true) }} />
            <div className={"efl-dim" + (open ? " on" : "")} onClick={() => { pause(); setOpen(false) }} />
            <div className={"efl-sheet" + (open ? " on" : "")} role="dialog" aria-label="Why train" aria-hidden={!open}>
                <i className="efl-handle" />
                <div className="efl-sh-head">
                    <span className="et-overline">{ic(I.sparkles, 14)}How we decided</span>
                    <p className="et-h1">Why “train”?</p>
                </div>
                <div className="efl-reasons">
                    {REASONS.map(([icon, t, sub, v, dlt, f], i) => (
                        <div className="efl-reason" key={t} style={{ transitionDelay: open ? 0.18 + i * 0.08 + "s" : "0s" }}>
                            <i>
                                <svg className="arc" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                                    <circle cx="20" cy="20" r="18.5" fill="none" stroke="var(--icon-primary)" strokeWidth="3" strokeLinecap="round" transform="rotate(-90 20 20)" strokeDasharray={C} strokeDashoffset={open ? C * (1 - f) : C} style={{ transition: `stroke-dashoffset 1s cubic-bezier(.4,0,.2,1) ${open ? 0.35 + i * 0.1 : 0}s` }} />
                                </svg>
                                {ic(icon, 16)}
                            </i>
                            <div><span className="et-label">{t}</span><span className="et-caption">{sub}</span></div>
                            <b><span className="et-label">{v}</span><span className="et-caption">{dlt}</span></b>
                        </div>
                    ))}
                </div>
                <div className="efl-sh-btns">
                    <button className="pri et-label" tabIndex={open ? 0 : -1}>View Weekly Report</button>
                    <button className="sec et-label" tabIndex={open ? 0 : -1} onClick={() => { pause(); setOpen(false) }}>I feel different today</button>
                </div>
            </div>
            {node}
        </Frame>
    )
}


/* ---------- 131:7281 Plan: move the marathon run (bottom sheet) ---------- */
export function LiveMove() {
    const { box, k } = useFit()
    const [open, setOpen] = useState(false)
    const [moved, setMoved] = useState(false)
    const [done, setDone] = useState(false)
    const { show, node } = useTap()
    const accept = () => { setOpen(false); setDone(true) }
    const pause = useDemo(box, [
        [1500, () => { show(196, 622); setOpen(true) }],
        [1100, () => setMoved(true)],
        [1900, () => { show(196, 734); accept() }],
        [2600, () => {}],
    ], () => { setOpen(false); setMoved(false); setDone(false) })
    useEffect(() => { if (reduced()) { setOpen(true); setMoved(true) } }, [])
    return (
        <Frame label="Plan: Review opens a sheet that moves the marathon run from Sunday to Tuesday, then the plan updates" k={k} box={box}>
            <img className="efl-base swap" src="/media/elitefit/plan-suggestion.webp" alt="" style={{ opacity: done ? 0 : 1 }} />
            <img className="efl-base swap" src="/media/elitefit/plan-updated.webp" alt="" style={{ opacity: done ? 1 : 0 }} />
            {!done && <button className="efl-hit" style={{ left: 41, top: 599, width: 311, height: 46 }} aria-label="Review the suggestion" onClick={() => { pause(); setOpen(true); window.setTimeout(() => setMoved(true), 700) }} />}
            {done && <button className="efl-hit" style={{ left: 20, top: 500, width: 353, height: 166 }} aria-label="Show the suggestion again" onClick={() => { pause(); setDone(false); setMoved(false) }} />}
            <div className={"efl-dim" + (open ? " on" : "")} onClick={() => { pause(); setOpen(false) }} />
            <div className={"efl-sheet efl-mv" + (open ? " on" : "")} role="dialog" aria-label="Move your marathon run to Tuesday" aria-hidden={!open}>
                <i className="efl-handle" />
                <div className="efl-sh-head">
                    <span className="et-overline">{ic(I.sparkles, 14)}Plan assistance</span>
                    <p className="et-h1">Move your marathon run to Tuesday</p>
                </div>
                <p className="efl-mv-why et-caption">Your body is still recovering from the fever. Sunday becomes your rest day. The other plan doesn’t change</p>
                <div className="efl-swap">
                    <span style={{ left: 0 }}><b className="et-overline" style={{ fontWeight: 500 }}>Sun</b><span className="et-label run" style={{ opacity: moved ? 0.45 : 1 }}>Marathon run</span></span>
                    <i className="et-label">→</i>
                    <span style={{ left: 200 }}><b className="et-overline" style={{ fontWeight: 500 }}>Tue</b><span className="et-label run" style={{ opacity: moved ? 1 : 0 }}>Marathon run</span></span>
                </div>
                <button className="efl-mv-go efl-grad et-label" tabIndex={open ? 0 : -1} onClick={() => { pause(); accept() }}>Move to Tuesday</button>
                <button className="efl-mv-keep et-label" tabIndex={open ? 0 : -1} onClick={() => { pause(); setOpen(false) }}>Keep Sunday</button>
            </div>
            {node}
        </Frame>
    )
}

/* ---------- 134:8204 Session: adjust this session (bottom sheet) ---------- */
const REASON_CHIPS = ["Short on time", "Feeling sore", "Move to another day", "Skip it"]
const MINS = [15, 20, 25]
const HINT: Record<number, string> = {
    15: "We’ll cut the walks and keep 15 min in zone 2. Your marathon run stays on Tuesday.",
    20: "We’ll shorten the walks and keep 15 min in zone 2. Your marathon run stays on Tuesday.",
    25: "We’ll keep short walks and 20 min in zone 2. Your marathon run stays on Tuesday.",
}
export function LiveAdjust() {
    const { box, k } = useFit()
    const [open, setOpen] = useState(false)
    const [reason, setReason] = useState(0)
    const [mins, setMins] = useState(15)
    const { show, node } = useTap()
    const segX = (m: number) => 20 + 2 + MINS.indexOf(m) * 118 + 57
    const pause = useDemo(box, [
        [1400, () => { show(80, 796); setOpen(true) }],
        [1500, () => { show(segX(20), 629); setMins(20) }],
        [1500, () => { show(segX(25), 629); setMins(25) }],
        [1500, () => { show(segX(15), 629); setMins(15) }],
        [1500, () => { show(196, 787); setOpen(false) }],
        [1200, () => {}],
    ], () => { setOpen(false); setMins(15); setReason(0) })
    useEffect(() => { if (reduced()) setOpen(true) }, [])
    return (
        <Frame label="Session: Adjust opens a sheet to shorten today’s easy run" k={k} box={box}>
            <img className="efl-base" src="/media/elitefit/session.webp" alt="" />
            <button className="efl-hit" style={{ left: 20, top: 768, width: 121, height: 56 }} aria-label="Adjust" onClick={() => { pause(); setOpen(true) }} />
            <div className={"efl-dim lt" + (open ? " on" : "")} onClick={() => { pause(); setOpen(false) }} />
            <div className={"efl-sheet efl-ad" + (open ? " on" : "")} role="dialog" aria-label="Adjust this session" aria-hidden={!open}>
                <i className="efl-handle" />
                <div className="efl-ad-head"><p className="et-h2">Adjust this session</p><span className="et-caption">Easy run · 30 min</span></div>
                <span className="efl-ad-q et-overline" style={{ top: 117 }}>What’s going on?</span>
                <div className="efl-ad-chips">
                    {REASON_CHIPS.map((c, i) => (
                        <button key={c} tabIndex={open ? 0 : -1} aria-pressed={reason === i} className={"efl-ad-chip et-label" + (reason === i ? " on" : "") + (i === 3 && reason !== 3 ? " out" : "")} onClick={() => { pause(); setReason(i) }}>{c}</button>
                    ))}
                </div>
                <span className="efl-ad-q et-overline" style={{ top: 237 }}>How much time do you have?</span>
                <div className="efl-seg" role="radiogroup" aria-label="Time you have">
                    <i style={{ transform: `translateX(${MINS.indexOf(mins) * 118}px)` }} />
                    {MINS.map((m) => <button key={m} role="radio" aria-checked={mins === m} tabIndex={open ? 0 : -1} onClick={() => { pause(); setMins(m) }}>{m} min</button>)}
                </div>
                <div className="efl-hint efl-grad">{ic(I.sparkles, 16)}<span className="et-caption"><b key={mins}>{HINT[mins]}</b></span></div>
                <button className="efl-ad-go et-label" tabIndex={open ? 0 : -1} onClick={() => { pause(); setOpen(false) }}>Update session</button>
            </div>
            {node}
        </Frame>
    )
}

/** Wraps a live screen in the case-study iPhone frame. */
export function LivePhone(p: { children: React.ReactNode }) {
    return (
        <div className="rh-phone">
            <div className="rh-phone-screen" style={{ position: "relative" }}>{p.children}</div>
        </div>
    )
}
