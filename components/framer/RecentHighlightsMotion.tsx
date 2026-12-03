"use client"
import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "@/lib/framer-compat"

type Props = {
    label: string
    usersTitle: string
    usersBody: string
    motionEnabled: boolean
    pluginUrl: string
    style?: React.CSSProperties
}

const CSS = `
.rh-motion { position:relative; isolation:isolate; color:#25232c; font-family:"Open Sans",Inter,Arial,sans-serif; container-type:inline-size; }
.rh-motion:before { content:""; position:absolute; inset:-32px 0; z-index:-1; pointer-events:none; background-color:#fff; background-image:url("/media/images/FG8mlvDxt9bFwrDSJcxt9YaD6tk.webp"); background-size:1200px auto; background-position:center top; background-repeat:repeat; }
.rh-motion * { box-sizing:border-box; }
.rh-inner { opacity:var(--exit-opacity,1); transform:translateY(var(--exit-y,0px)); }
@media (prefers-reduced-motion:reduce) { .rh-inner { opacity:1!important; transform:none!important; } }
.rh-inner { max-width:1120px; margin:0 auto; padding:22px 40px 30px; }
.rh-kicker { display:flex; align-items:center; gap:12px; font-size:10px; font-weight:600; letter-spacing:2px; color:#77727f; text-transform:uppercase; }

.rh-live { position:relative; width:11px; height:11px; flex:0 0 11px; border-radius:50%; background:#27b66e; box-shadow:0 0 0 4px #27b66e14; }
.rh-live:after { content:""; position:absolute; inset:-1px; border:1px solid #27b66e; border-radius:50%; animation:rh-pulse 2s ease-out infinite; }
@keyframes rh-pulse { 0% { transform:scale(1);opacity:.65; } 80%,100% { transform:scale(2.5);opacity:0; } }
.rh-spark > span { display:block; animation:rh-spin 12s linear infinite; }
.rh-spark.two > span { animation-direction:reverse; animation-duration:16s; }
@keyframes rh-spin { to { transform:rotate(360deg); } }
.rh-motion:not([data-animate="true"]) .rh-live:after,.rh-motion:not([data-animate="true"]) .rh-spark > span { animation-play-state:paused; }
.rh-reel-window { display:block; height:1.2em; width:.76em; overflow:hidden; }
.rh-motion[data-counter="pending"] .rh-reel { transform:translateY(0); }
.rh-motion[data-counter="pending"] .rh-digits { opacity:0; }
.rh-reel { display:flex; flex-direction:column; transform:translateY(calc(var(--stop) * -1.2em)); }
.rh-reel > span { display:block; height:1.2em; flex:0 0 1.2em; padding-top:.03em; }
.rh-confetti { position:absolute; inset:0; pointer-events:none; z-index:3; overflow:visible; }
.rh-confetti i { position:absolute; width:7px; height:11px; border-radius:2px; opacity:0; top:65%; }
@media (prefers-reduced-motion:reduce) { .rh-live:after,.rh-spark > span { animation:none!important; } .rh-confetti { display:none; } }
.rh-row { display:grid; grid-template-columns:.9fr 1.1fr; gap:72px; align-items:center; min-height:360px; position:relative; --p:1; --drift:0px; }
.rh-row + .rh-row { border-top:1px solid #e9e5ed; min-height:380px; margin-top:110px; grid-template-columns:1.1fr .9fr; }
.rh-row:first-of-type > .rh-visual { transform:translateX(-24px); }
.rh-row:first-of-type > .rh-copy { margin-left:32px; }
.rh-row + .rh-row > .rh-copy { margin-left:50px; }
.rh-row + .rh-row > .rh-visual { transform:translateX(18px); }
.rh-copy { position:relative; z-index:2; padding:24px 0; --title:1; --body:1; transform:translateY(calc(var(--drift) * -.45)); }
.rh-line { display:block; overflow:hidden; padding-bottom:.12em; margin-bottom:-.12em; }
.rh-line-inner { display:block; transform:translateY(calc((1 - var(--title)) * 110%)); opacity:var(--title); }
.rh-copy p { transform:translateY(calc((1 - var(--body)) * 24px)); opacity:var(--body); }
.rh-copy h3 { font-family:"Clash Display",Inter,Arial,sans-serif; font-size:36px; font-weight:600; letter-spacing:-.4px; line-height:1.09; margin:0 0 12px; white-space:pre-line; }
.rh-copy p { font-size:16px; font-weight:600; line-height:1.65; color:#625969; margin:0; max-width:330px; }
.rh-visual { position:relative; height:270px; display:flex; align-items:center; justify-content:center; perspective:800px; isolation:isolate; }
.rh-orbit { position:absolute; width:235px; height:235px; border:1px solid #e9e3ef; border-radius:50%; transform:translateY(10px) rotateX(66deg); }
.rh-orbit:after { content:""; position:absolute; inset:24px; border:1px dashed #e4dce9; border-radius:50%; }
.rh-shadow { position:absolute; bottom:31px; width:142px; height:22px; border-radius:50%; background:#382348; filter:blur(17px); opacity:.13; transform:scale(calc(.65 + var(--p) * .35)); }
.rh-logo { position:relative; width:110px; height:165px; transform-style:preserve-3d; transform:translate3d(calc((1 - var(--p)) * -72px),calc((1 - var(--p)) * 54px + var(--drift)),0) rotateX(calc(12deg + (1 - var(--p)) * 28deg)) rotateY(calc(-17deg - (1 - var(--p)) * 24deg)) rotateZ(calc(-9deg - (1 - var(--p)) * 19deg)); }
.rh-piece { position:absolute; width:55px; height:55px; background:var(--face); box-shadow:1px 1px var(--side),2px 2px var(--side),3px 3px var(--side),4px 4px var(--side),5px 5px var(--side),6px 6px var(--side),7px 7px var(--side),8px 8px var(--side),9px 9px var(--side),inset 1px 2px 3px #ffffff55; transform:translate3d(calc((1 - var(--p)) * var(--dx)),calc((1 - var(--p)) * var(--dy)),0); }
.rh-piece:nth-child(1) { top:0;left:0;border-radius:28px 0 0 28px;--face:#f46751;--side:#bd4333;--dx:-18px;--dy:-22px; }
.rh-piece:nth-child(2) { top:0;left:55px;border-radius:0 28px 28px 0;--face:#ff9a8a;--side:#c96258;--dx:21px;--dy:-26px; }
.rh-piece:nth-child(3) { top:55px;left:0;border-radius:28px 0 0 28px;--face:#a26af5;--side:#6b40b2;--dx:-28px;--dy:4px; }
.rh-piece:nth-child(4) { top:55px;left:55px;border-radius:50%;--face:#31b9ef;--side:#1686b6;--dx:35px;--dy:10px; }
.rh-piece:nth-child(5) { top:110px;left:0;border-radius:28px 0 28px 28px;--face:#35ce98;--side:#21916c;--dx:-12px;--dy:27px; }
.rh-approved { position:absolute; bottom:30px; left:calc(50% + 2px); display:flex; align-items:center; gap:7px; padding:9px 12px; border-radius:8px; border:1px solid #ddd8e3; background:#fff; font-size:10px; font-weight:600; letter-spacing:.2px; box-shadow:0 4px 0 #e9e4ed,0 10px 18px #3b23410c; transform:translateY(calc((1 - var(--p)) * 36px)) rotate(-7deg); white-space:nowrap; }
.rh-check { width:15px;height:15px;display:grid;place-items:center;border-radius:50%;background:#e5f4e9;color:#3c8151;font-size:10px; }
.rh-spark { position:absolute; color:#bbabc9; font-size:24px; font-weight:300; transform:translateY(calc(var(--drift) * -1.5)) rotate(calc(var(--p) * 45deg)); }
.rh-spark.one { top:49px;left:23%; } .rh-spark.two { right:16%;bottom:65px;font-size:17px; }
.rh-stat { gap:0; transform-style:preserve-3d; }
.rh-digits { display:flex; padding:0 14px 23px 0; position:relative; z-index:1; transform:translate(calc((1 - var(--p)) * 54px),calc(var(--drift) * 1.5)) rotate(calc(-7deg + (1 - var(--p)) * 14deg)); }
.rh-digit { display:block; font-family:Arial,Helvetica,sans-serif; font-weight:900; font-size:156px; line-height:1; letter-spacing:-7px; color:#d4bcef; text-shadow:1px 1px #a18ab9,2px 2px #a18ab9,3px 3px #a18ab9,4px 4px #a18ab9,5px 5px #a18ab9,6px 6px #a18ab9,7px 7px #a18ab9,8px 8px #a18ab9,9px 9px #a18ab9,10px 10px #a18ab9,11px 11px #a18ab9,12px 12px #a18ab9,13px 13px #a18ab9,14px 14px #a18ab9,17px 23px 20px #79618e25; -webkit-text-stroke:1px #b79bcc; transform-origin:50% 90%; --d:1; transform:translateY(calc((1 - var(--d)) * 92px)) rotateX(calc((1 - var(--d)) * -78deg)); }
.rh-stat-note { position:absolute; bottom:30px; font-size:9px; letter-spacing:2.4px; color:#9687a2; text-transform:uppercase; }

.rh-row:first-of-type { grid-template-columns:1.1fr .9fr; min-height:410px; gap:72px; }
.rh-row:first-of-type > .rh-copy { margin-left:24px; }
.rh-row:first-of-type > .rh-visual { transform:translateX(10px); }
.rh-line-inner { transition:transform 120ms ease-out, opacity 120ms ease-out; }
.rh-copy p { transition:transform 160ms ease-out, opacity 160ms ease-out; }
.rh-figma-cursor { position:absolute; width:0; height:0; pointer-events:none; z-index:20; opacity:0; }
.rh-figma-cursor .rh-logo { position:absolute; left:-13px; top:-18px; transform-origin:0 0; transform:scale(.27) rotateX(12deg) rotateY(-17deg) rotateZ(-9deg)!important; zoom:1!important; }
.rh-figma-cursor .rh-piece { transform:none!important; }
.rh-cursor-label { position:absolute; left:24px; top:16px; padding:6px 10px; border:1px solid #c4afd9; border-radius:6px; background:#fff; color:#574566; font-size:12px; font-weight:600; line-height:1.4; white-space:nowrap; box-shadow:0 3px 8px #38234814; }
.rh-row { color:inherit; text-decoration:none; }
.rh-row:focus-visible { outline:2px solid #8a60b2; outline-offset:4px; }
.rh-plugin-cta { display:inline-flex; align-items:center; gap:6px; margin-top:10px; padding:5px 9px; border:1px solid #c4afd9; border-radius:6px; color:#574566; font-size:11px; font-weight:600; line-height:1.4; }
.rh-row:hover .rh-plugin-cta { border-color:#8a60b2; background:#f8f4fc; }
@media (hover:hover) and (pointer:fine) {
 .rh-motion[data-cursor="active"],.rh-motion[data-cursor="active"] * { cursor:none!important; }
 .rh-motion[data-cursor="active"] .rh-figma-cursor { opacity:1; }
}
@container (max-width:600px) {
 .rh-row:first-of-type { min-height:330px; gap:20px; grid-template-columns:1.1fr .9fr; }

 .rh-row:first-of-type > .rh-visual,.rh-row + .rh-row > .rh-visual { transform:none; }
 .rh-row:first-of-type > .rh-copy,.rh-row + .rh-row > .rh-copy { margin-left:0; }
 .rh-inner { padding:20px 20px 24px; }
 .rh-row { gap:20px; min-height:250px; grid-template-columns:.9fr 1.1fr; }
 .rh-row + .rh-row { min-height:280px; margin-top:70px; grid-template-columns:1fr 1fr; }
 .rh-copy h3 { font-size:28px;letter-spacing:-.2px; }
 .rh-copy p { font-size:14px;line-height:1.6; }
 .rh-visual { height:230px; }
 .rh-logo { zoom:.8; }
 .rh-orbit { width:160px;height:160px; }
 .rh-approved { left:34%;bottom:27px;font-size:8px;padding:7px 8px;gap:4px; }
 .rh-digit { font-size:clamp(64px,19cqw,100px);letter-spacing:-6px;text-shadow:1px 1px #a18ab9,2px 2px #a18ab9,3px 3px #a18ab9,4px 4px #a18ab9,5px 5px #a18ab9,6px 6px #a18ab9,7px 7px #a18ab9,8px 8px #a18ab9,10px 15px 15px #79618e25; }
 .rh-spark.one { left:7%; } .rh-spark.two { right:0; }
 .rh-shadow { width:95px; }
 .rh-stat-note { font-size:8px;letter-spacing:1.5px;bottom:42px; }
}
@container (max-width:380px) {
 .rh-inner { padding-left:14px;padding-right:14px; }
 .rh-row { gap:12px; }
 .rh-copy h3 { font-size:24px; }
 .rh-digit { font-size:64px; }
 .rh-logo { zoom:.7; }
 .rh-approved { left:22%; }
 .rh-orbit { width:130px;height:130px; }
}
@media (prefers-reduced-motion:reduce) {
 .rh-motion[data-counter="pending"] .rh-digits { opacity:1; }
 .rh-motion[data-counter="pending"] .rh-reel { transform:translateY(calc(var(--stop) * -1.2em)); }
 .rh-logo { transform:rotateX(12deg) rotateY(-17deg) rotateZ(-9deg)!important; }
 .rh-piece,.rh-copy,.rh-digit,.rh-line-inner,.rh-copy p { transform:none!important; opacity:1!important; }
 .rh-digits { transform:rotate(-7deg)!important; }
 .rh-approved { transform:rotate(-7deg)!important; }
 .rh-spark { transform:none!important; }
}
/* One milestone, one entrance. */
.rh-inner { max-width:1120px; padding:34px 40px 40px; }
.rh-row:first-of-type { min-height:300px; grid-template-columns:1.05fr .95fr; gap:48px; }
.rh-row:first-of-type > .rh-copy { margin-left:0; }
.rh-row:first-of-type > .rh-visual { transform:none; }
.rh-copy { transform:none; padding:12px 0; }
.rh-kicker { font-size:11px; letter-spacing:1.35px; color:#655e6c; margin-bottom:22px; }
.rh-copy h3 { font-size:40px; line-height:1.16; letter-spacing:-.3px; margin-bottom:18px; }
.rh-copy p { font-size:16px; line-height:1.65; font-weight:500; color:#554e5c; max-width:340px; }
.rh-line { overflow:visible; margin:0; padding:0; }
.rh-line-inner,.rh-copy p { transform:none; opacity:1; transition:none; }
.rh-stat { height:280px; flex-direction:column; gap:0; }
.rh-digits { transform:rotate(-4deg); padding:0 14px 0 0; opacity:1; }
.rh-digit { transform:none; font-size:146px; }
.rh-stat-note { position:relative; bottom:auto; margin-top:4px; font-size:14px; font-weight:600; letter-spacing:.15px; color:#51445f; text-transform:none; }
.rh-shadow { bottom:60px; width:200px; height:16px; opacity:.09; }
.rh-spark.one { top:29px; left:auto; right:9%; font-size:21px; color:#9b7eb6; }
.rh-motion[data-counter="pending"] .rh-copy,
.rh-motion[data-counter="pending"] .rh-stat { opacity:0; transform:translateY(22px); }
.rh-motion[data-counter="pending"] .rh-digits { opacity:1; }
.rh-spark { transform:none; }
@container (max-width:700px) {
 .rh-inner { padding:28px 24px 32px; }
 .rh-row:first-of-type { grid-template-columns:1.1fr .9fr; gap:22px; min-height:280px; }
 .rh-copy h3 { font-size:30px; line-height:1.18; }
 .rh-copy p { font-size:14px; }
 .rh-digit { font-size:clamp(64px,16cqw,108px); }
 .rh-stat-note { font-size:12px; letter-spacing:0; bottom:auto; text-align:center; }
 .rh-shadow { width:110px; bottom:65px; }
 .rh-kicker { margin-bottom:18px; font-size:10px; }
}
@container (max-width:460px) {
 .rh-row:first-of-type { grid-template-columns:1fr; gap:8px; }
 .rh-row:first-of-type > .rh-copy { margin:0; }
 .rh-copy { max-width:330px; }
 .rh-stat { height:230px; width:260px; max-width:100%; justify-self:end; }
 .rh-digit { font-size:98px; }
 .rh-stat-note { font-size:14px; }
 .rh-shadow { bottom:43px; }
 .rh-spark.one { top:20px; }
}
@media (prefers-reduced-motion:reduce) {
 .rh-motion[data-counter="pending"] .rh-copy,.rh-motion[data-counter="pending"] .rh-stat { opacity:1; transform:none; }
}

/* Compact milestone notification */
.rh-inner { max-width:780px; padding:28px 28px 34px; }
.rh-row:first-of-type { display:grid; grid-template-columns:48px minmax(0,1fr) 126px; gap:20px; min-height:0; padding:24px 26px; border:1px solid #e5deec; border-radius:20px; background:rgba(255,255,255,.97); box-shadow:0 3px 0 #eee8f3,0 12px 30px #3823480b; }
.rh-copy { padding:0; }
.rh-kicker { margin:0 0 8px; font-size:10px; letter-spacing:.9px; color:#746b7b; }
.rh-live { width:7px; height:7px; flex-basis:7px; }
.rh-copy h3 { font-size:23px; letter-spacing:0; line-height:1.22; margin:0 0 6px; }
.rh-copy p { font-size:13px; font-weight:500; line-height:1.5; max-width:320px; color:#696070; }
.rh-line { display:inline; }
.rh-line + .rh-line:before { content:" "; }
.rh-line-inner { display:inline; }
.rh-stat { height:88px; width:126px; }
.rh-digit { font-size:49px; letter-spacing:-2px; text-shadow:1px 1px #a18ab9,2px 2px #a18ab9,3px 3px #a18ab9,4px 4px #a18ab9,5px 6px 8px #79618e20; -webkit-text-stroke:.4px #b79bcc; }
.rh-digits { transform:rotate(-4deg); padding:0 5px 0 0; }
.rh-stat-note { margin-top:0; font-size:11px; font-weight:600; color:#574566; }
.rh-shadow,.rh-spark { display:none; }
.rh-notification-icon { position:relative; width:48px; height:64px; }
.rh-notification-icon .rh-logo { position:absolute; top:2px; left:6px; transform-origin:0 0; transform:scale(.32) rotateX(12deg) rotateY(-17deg) rotateZ(-9deg)!important; zoom:1!important; }
.rh-notification-icon .rh-piece { transform:none!important; }
.rh-confetti i { width:5px; height:7px; }
.rh-motion[data-counter="pending"] .rh-row { opacity:0; transform:translateY(24px) scale(.97); }
.rh-motion[data-counter="pending"] .rh-copy,.rh-motion[data-counter="pending"] .rh-stat { opacity:1; transform:none; }
@container (max-width:600px) {
 .rh-inner { padding:24px 18px 30px; }
 .rh-row:first-of-type { grid-template-columns:34px minmax(0,1fr) 94px; gap:12px; padding:20px 18px; min-height:0; }
 .rh-notification-icon { width:34px; height:50px; }
 .rh-notification-icon .rh-logo { transform:scale(.25) rotateX(12deg) rotateY(-17deg) rotateZ(-9deg)!important; left:0; }
 .rh-copy h3 { font-size:20px; }
 .rh-copy p { font-size:12px; }
 .rh-stat { width:94px; height:78px; max-width:none; }
 .rh-digit { font-size:38px; }
 .rh-stat-note { font-size:10px; }
 .rh-kicker { font-size:9px; letter-spacing:.6px; gap:8px; }
}
@container (max-width:430px) {
 .rh-row:first-of-type { grid-template-columns:30px minmax(0,1fr) 80px; gap:10px; padding:18px 14px; border-radius:16px; }
 .rh-copy h3 { font-size:18px; }
 .rh-stat { width:80px; height:74px; }
 .rh-digit { font-size:33px; }
 .rh-stat-note { font-size:9px; }
 .rh-copy p { font-size:11px; }
}
@media (prefers-reduced-motion:reduce) { .rh-motion[data-counter="pending"] .rh-row { opacity:1;transform:none; } }

`

const clamp = (n: number) => Math.max(0, Math.min(1, n))
const ease = (n: number) => n * n * (3 - 2 * n)

/**
 * @framerIntrinsicWidth 880
 * @framerIntrinsicHeight 670
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function RecentHighlightsMotion({
    label = "Recent highlights",
    usersTitle = "My Figma plugin\nhit 500 users.",
    usersBody = "A little tool, now part of 500 creative workflows. Thank you for being here.",
    motionEnabled = true,
    pluginUrl = "https://www.figma.com/community/plugin/1515717687593530643/design-token-generator",
    style,
}: Props) {
    const root = React.useRef<HTMLElement>(null)
    const isStatic = useIsStaticRenderer()
    const pointerRef = React.useRef<HTMLDivElement>(null)
    const moveCursor = (event: React.PointerEvent<HTMLElement>) => {
        const el = root.current
        const cursor = pointerRef.current
        if (!el || !cursor || isStatic || event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
        const bounds = el.getBoundingClientRect()
        cursor.style.left = (event.clientX - bounds.left) + "px"
        cursor.style.top = (event.clientY - bounds.top) + "px"
        el.dataset.cursor = "active"
    }
    const leaveCursor = () => { if (root.current) root.current.dataset.cursor = "idle" }
    React.useEffect(() => {
        const el = root.current
        if (!el) return
        const rows = Array.from(el.querySelectorAll<HTMLElement>(".rh-row"))
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
        let frame = 0
        let celebrated = false
        let animations: Animation[] = []
        const cancelCelebration = () => { animations.forEach(a => a.cancel()); animations = [] }
        const celebrate = () => {
            cancelCelebration()
            el.dataset.counter = "complete"
            el.querySelectorAll<HTMLElement>(".rh-row").forEach((group,i) => {
                animations.push(group.animate([
                    {opacity:0,transform:"translateY(24px) scale(.97)",offset:0},
                    {opacity:1,transform:"translateY(-3px) scale(1.005)",offset:.75},
                    {opacity:1,transform:"translateY(0) scale(1)",offset:1}
                ], {duration:650,delay:i*70,fill:"backwards",easing:"cubic-bezier(.22,1,.36,1)"}))
            })
            el.querySelectorAll<HTMLElement>(".rh-reel").forEach((reel,i) => {
                const stop = [5,20,30][i]
                animations.push(reel.animate([{transform:"translateY(0)"},{transform:`translateY(${-stop * 1.2}em)`}],{duration:900+i*70,delay:90,fill:"backwards",easing:"cubic-bezier(.16,.65,.18,1)"}))
            })
            el.querySelectorAll<HTMLElement>(".rh-confetti i").forEach((piece,i) => {
                const direction = i % 2 ? -1 : 1
                const x = direction * (32 + (i * 37) % 135)
                const y = -(55 + (i * 23) % 115)
                const rotation = (i * 83) % 560 - 280
                animations.push(piece.animate([
                    {transform:"translate(0,0) rotate(0deg) scale(.4)",opacity:0,offset:0},
                    {opacity:1,offset:.08},
                    {transform:`translate(${x*.65}px,${y}px) rotate(${rotation*.5}deg) scale(1)`,opacity:1,offset:.42},
                    {transform:`translate(${x}px,${y+100}px) rotate(${rotation}deg) scale(.7)`,opacity:0,offset:1}
                ],{duration:1000,delay:1120+(i%5)*22,easing:"cubic-bezier(.16,.6,.35,1)"}))
            })
        }
        const paint = () => {
            frame = 0
            const still = isStatic || !motionEnabled || reduced.matches
            const vh = window.innerHeight
            const bounds = el.getBoundingClientRect()
            el.dataset.animate = String(!still && bounds.bottom > 0 && bounds.top < vh)
            if (still) { cancelCelebration(); celebrated = true; el.dataset.counter = "complete" }
            rows.forEach(row => {
                const rect = row.getBoundingClientRect()
                const p = still ? 1 : ease(clamp((vh * .93 - rect.top) / (vh * .56)))
                // Fade the notification as it passes the upper part of the viewport.
                const exit = still ? 0 : ease(clamp((vh * .3 - rect.bottom) / (vh * .22)))
                el.style.setProperty("--exit-opacity", String(1 - exit))
                el.style.setProperty("--exit-y", `${-exit * 14}px`)
                row.style.pointerEvents = exit > .95 ? "none" : "auto"
                if (exit > .95) el.dataset.cursor = "idle"
                row.style.setProperty("--p", String(p))
                if (row.querySelector(".rh-stat") && !still) {
                    if (rect.top < vh * .78 && rect.bottom > 0 && !celebrated) { celebrated = true; celebrate() }
                }
                row.querySelector<HTMLElement>(".rh-copy")?.style.setProperty("--title", String(still ? 1 : ease(clamp((p - .08) / .7))))
                row.querySelector<HTMLElement>(".rh-copy")?.style.setProperty("--body", String(still ? 1 : ease(clamp((p - .24) / .76))))
                const drift = still ? 0 : Math.max(-26, Math.min(26, (rect.top + rect.height / 2 - vh / 2) * .08))
                row.style.setProperty("--drift", drift + "px")
                row.querySelectorAll<HTMLElement>(".rh-digit").forEach((digit, i) => {
                    digit.style.setProperty("--d", String(still ? 1 : ease(clamp((p - i * .09) / .78))))
                })
            })
        }
        const schedule = () => { if (!frame) frame = requestAnimationFrame(paint) }
        paint()
        window.addEventListener("scroll", schedule, { passive: true, capture: true })
        window.addEventListener("resize", schedule, { passive: true })
        reduced.addEventListener("change", schedule)
        const observer = new ResizeObserver(schedule)
        observer.observe(el)
        return () => {
            cancelAnimationFrame(frame)
            cancelCelebration()
            window.removeEventListener("scroll", schedule, true)
            window.removeEventListener("resize", schedule)
            reduced.removeEventListener("change", schedule)
            observer.disconnect()
        }
    }, [isStatic, motionEnabled])

    return <section onPointerMove={moveCursor} onPointerLeave={leaveCursor} onPointerCancel={leaveCursor} ref={root} aria-label={label} data-counter={isStatic || !motionEnabled ? "complete" : "pending"} className="rh-motion" style={{ width:"100%", ...style, height:"auto", background:"transparent" }}>
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <div ref={pointerRef} className="rh-figma-cursor" aria-hidden="true"><div className="rh-logo">{[0,1,2,3,4].map(i => <span key={i} className="rh-piece" />)}</div><span className="rh-cursor-label">View plugin ↗</span></div>
        <div className="rh-inner">
            <a className="rh-row" href={pluginUrl} target="_blank" rel="noopener noreferrer" aria-label="View Design Token Generator on Figma Community" style={{pointerEvents:"auto"}}>
                <div className="rh-notification-icon" aria-hidden="true"><div className="rh-logo">{[0,1,2,3,4].map(i => <span key={i} className="rh-piece" />)}</div></div>
                <div className="rh-copy">
                    <div className="rh-kicker"><span className="rh-live" />{label}</div>
                    <h3>{usersTitle.split("\n").map((line,i) => <span className="rh-line" key={i}><span className="rh-line-inner">{line}</span></span>)}</h3><p>{usersBody}</p><span className="rh-plugin-cta">View plugin <span aria-hidden="true">↗</span></span>
                </div>
                <div className="rh-visual rh-stat" aria-hidden="true">
                    <div className="rh-shadow" />
                    <div className="rh-digits">{[5,20,30].map((stop,i) => <span className="rh-digit" key={i}><span className="rh-reel-window"><span className="rh-reel" style={{"--stop":stop} as React.CSSProperties}>{Array.from({length:stop+1},(_,n) => <span key={n}>{n % 10}</span>)}</span></span></span>)}</div>
                    <div className="rh-confetti">{Array.from({length:18},(_,i) => <i key={i} style={{left:i%2 ? "80%" : "20%",background:["#a26af5","#35ce98","#ff9a8a","#31b9ef","#eac45e"][i%5],borderRadius:i%3===0 ? "50%" : "2px"}} />)}</div>
                    <div className="rh-stat-note">users & counting</div>
                    <span className="rh-spark one"><span>+</span></span>
                </div>
            </a>
        </div>
    </section>
}
addPropertyControls(RecentHighlightsMotion, {
 label:{ type:ControlType.String, title:"Label", defaultValue:"Recent highlights" },
 usersTitle:{ type:ControlType.String, title:"Users title", defaultValue:"My Figma plugin\nhit 500 users.", displayTextArea:true },
 usersBody:{ type:ControlType.String, title:"Users text", defaultValue:"A little tool, now part of 500 creative workflows. Thank you for being here.", displayTextArea:true },
 motionEnabled:{ type:ControlType.Boolean, title:"Scroll motion", defaultValue:true },
 pluginUrl:{ type:ControlType.Link, title:"Plugin link", defaultValue:"https://www.figma.com/community/plugin/1515717687593530643/design-token-generator" },
})
