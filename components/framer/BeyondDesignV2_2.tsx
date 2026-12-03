"use client"
import * as React from "react"
// @ts-ignore CDN module is resolved by Framer at runtime.
import * as THREE from "three"
import { useRef, useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "motion/react"
import { addPropertyControls, ControlType, RenderTarget } from "@/lib/framer-compat"

type PersonalCard = { type:"image"|"text"; media:any; caption:string; tag:string; quote:string; accentColor:string }
type Achievement  = { quote:string; tag:string; accentColor:string; icon:any }

const GAME_H       = 480
const GAME_H_MOB   = 380
const GROUND_H     = 28
const BASE_MARIO_H = 52
const BASE_MARIO_W = 44
const BLOCK_TOP    = 60
const BLOCK_TOP_MOB= 40
const BLOCK_H      = 170
const BLOCK_H_MOB  = 120
const JUMP_FORCE   = -16
const GRAVITY      = 0.6
const MOVE_SPD     = 4
const CGAP         = 14
const MOBILE_BP    = 600

const CARD_DEFAULTS: PersonalCard[] = [
    { type:"text",  media:null, caption:"", tag:"Philosophy", quote:"Design is how it works,\nnot just how it looks.", accentColor:"rgb(18,18,18)" },
    { type:"image", media:null, caption:"Playing Games",       tag:"Gaming",  quote:"", accentColor:"" },
    { type:"image", media:null, caption:"Experiencing Sunset", tag:"Travel",  quote:"", accentColor:"" },
    { type:"image", media:null, caption:"Play With PawMates",  tag:"Pets",    quote:"", accentColor:"" },
    { type:"text",  media:null, caption:"", tag:"Thought",     quote:"Ship it.\nRefine it.\nRepeat.", accentColor:"rgb(31,103,241)" },
]
const ACH_DEFAULTS: Achievement[] = [
    { quote:"Microsoft Learn\nStudent Ambassador", tag:"Chapter Lead",   accentColor:"rgb(210,70,30)",  icon:null },
    { quote:"Featured on\nPackaging Of The World", tag:"Featured",       accentColor:"rgb(31,103,241)", icon:null },
    { quote:"Published Figma Plugin:\nDesign Token Generator", tag:"Figma Plugin", accentColor:"rgb(90,57,250)", icon:null },
    { quote:"2nd Runner-Up\nSODA CODE",            tag:"Hackathon",     accentColor:"rgb(0,148,90)",   icon:null },
]

const BRICK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="46"><rect width="128" height="46" fill="rgb(38,14,3)"/><rect x="1" y="1" width="60" height="21" rx="3" fill="rgb(192,106,50)"/><rect x="1" y="1" width="60" height="6" fill="rgba(230,145,75,0.42)"/><rect x="67" y="1" width="60" height="21" rx="3" fill="rgb(192,106,50)"/><rect x="67" y="1" width="60" height="6" fill="rgba(230,145,75,0.42)"/><rect x="0" y="25" width="31" height="20" rx="3" fill="rgb(192,106,50)"/><rect x="0" y="25" width="31" height="6" fill="rgba(230,145,75,0.42)"/><rect x="35" y="25" width="58" height="20" rx="3" fill="rgb(192,106,50)"/><rect x="35" y="25" width="58" height="6" fill="rgba(230,145,75,0.42)"/><rect x="97" y="25" width="31" height="20" rx="3" fill="rgb(192,106,50)"/><rect x="97" y="25" width="31" height="6" fill="rgba(230,145,75,0.42)"/></svg>`

const MARIO_BRICK: React.CSSProperties = {
    backgroundColor: "rgb(38,14,3)",
    backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(BRICK_SVG)}")`,
    backgroundSize: "128px 46px",
    backgroundRepeat: "repeat",
    border: "3px solid rgb(22,7,1)",
    boxShadow: "inset 2px 2px 0 rgba(255,200,140,0.14), inset -2px -2px 0 rgba(0,0,0,0.45)",
    borderRadius: 4,
}
const ACH_BLOCK = (col: string): React.CSSProperties => ({
    background:col, border:"3px solid rgba(0,0,0,0.4)",
    boxShadow:"inset 3px 3px 0 rgba(255,255,255,0.22), inset -3px -3px 0 rgba(0,0,0,0.3)", borderRadius:3,
})
const BRICK_PLAIN: React.CSSProperties = {
    background:"linear-gradient(to bottom, rgb(214,108,48) 0%, rgb(214,108,48) 8%, rgb(178,82,30) 8%, rgb(178,82,30) 100%)",
    border:"3px solid rgb(90,40,10)",
    boxShadow:"inset 3px 3px 0 rgba(255,200,140,0.35), inset -3px -3px 0 rgba(0,0,0,0.3)", borderRadius:3,
}

function isInViewport(el: HTMLElement | null): boolean {
    if (!el || typeof window === "undefined") return false
    const r = el.getBoundingClientRect()
    return r.bottom > 0 && r.top < window.innerHeight
}

const sfx = (url?: string, muted?: boolean) => {
    if (!url || typeof window === "undefined" || muted) return
    try { const a = new Audio(url); a.volume = 0.24; a.play().catch(()=>{}) } catch {}
}

/* ---------- Mute / Unmute Button ---------- */
function MuteButton({ muted, onToggle }: { muted: boolean; onToggle: () => void }) {
    return (
        <div style={{ position: "absolute", top: 16, right: 16, zIndex: 60, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{
                fontSize: 10,
                fontFamily: "'DM Mono', ui-monospace, Menlo, monospace",
                fontWeight: 500,
                color: "rgba(255,255,255,0.45)",
                letterSpacing: "0.08em",
                userSelect: "none",
            }}>
                {muted ? "unmute for sound" : "sound on"}
            </span>
            <motion.button
                onClick={onToggle}
                aria-label={muted ? "Unmute arcade sound" : "Mute arcade sound"}
                aria-pressed={!muted}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "2px solid rgba(255,255,255,0.18)",
                    background: muted ? "rgba(0,0,0,0.4)" : "rgba(255,255,255,0.18)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 0,
                    outline: "none",
                    flexShrink: 0,
                    transition: "background 0.2s, border-color 0.2s",
                }}
            >
                {muted ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="rgba(255,255,255,0.7)" />
                        <line x1="23" y1="9" x2="17" y2="15" />
                        <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="rgba(255,255,255,0.85)" />
                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                )}
            </motion.button>
        </div>
    )
}

function DPad({ onLeft, onLeftUp, onRight, onRightUp }: { onLeft:()=>void; onLeftUp:()=>void; onRight:()=>void; onRightUp:()=>void }) {
    const [lp, setLp] = useState(false)
    const [rp, setRp] = useState(false)
    const A = 30
    const arm = (active: boolean, br: string): React.CSSProperties => ({
        width:A, height:A, background: active ? "rgb(38,38,42)" : "rgb(60,60,64)",
        borderRadius: br, display:"flex", alignItems:"center", justifyContent:"center",
        userSelect:"none" as any, touchAction:"none",
        boxShadow: active ? "inset 2px 2px 4px rgba(0,0,0,0.55)" : "inset -1px -1px 0 rgba(255,255,255,0.07), inset 1px 1px 0 rgba(0,0,0,0.35)",
        transition:"background 0.05s, box-shadow 0.05s", color:"rgba(255,255,255,0.2)", fontSize:8, cursor:"pointer",
    })
    return (
        <div style={{ display:"grid", gridTemplateColumns:`${A}px ${A}px ${A}px`, gridTemplateRows:`${A}px ${A}px ${A}px`, gap:2 }}>
            <div/><div style={arm(false,"5px 5px 0 0")}>▲</div><div/>
            <div style={arm(lp,"5px 0 0 5px")} onPointerDown={e=>{ e.currentTarget.setPointerCapture(e.pointerId); setLp(true); onLeft() }} onPointerUp={()=>{ setLp(false); onLeftUp() }} onPointerCancel={()=>{ setLp(false); onLeftUp() }}>◀</div>
            <div style={{ width:A, height:A, background:"rgb(52,52,56)" }}/>
            <div style={arm(rp,"0 5px 5px 0")} onPointerDown={e=>{ e.currentTarget.setPointerCapture(e.pointerId); setRp(true); onRight() }} onPointerUp={()=>{ setRp(false); onRightUp() }} onPointerCancel={()=>{ setRp(false); onRightUp() }}>▶</div>
            <div/><div style={arm(false,"0 0 5px 5px")}>▼</div><div/>
        </div>
    )
}

function FaceBtn({ color, shadow, label, onDown }: { color:string; shadow:string; label:string; onDown:()=>void }) {
    const [p, setP] = useState(false)
    return (
        <div onPointerDown={e=>{ e.currentTarget.setPointerCapture(e.pointerId); setP(true); onDown() }} onPointerUp={()=>setP(false)} onPointerCancel={()=>setP(false)}
            style={{ width:32, height:32, borderRadius:"50%", background: p ? shadow : color, boxShadow: p ? "inset 0 2px 4px rgba(0,0,0,0.5)" : `0 3px 0 ${shadow}, inset 0 1px 0 rgba(255,255,255,0.35)`, transform: p ? "translateY(3px)" : "translateY(0)", transition:"transform 0.05s, background 0.05s, box-shadow 0.05s", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", userSelect:"none" as any, touchAction:"none", color:"rgba(255,255,255,0.92)", fontSize:9, fontWeight:500, fontFamily:"'DM Mono', ui-monospace, Menlo, monospace", letterSpacing:"0.1em" }}
        >{label}</div>
    )
}

function FaceCluster({ onJump }: { onJump:()=>void }) {
    const S = 32, G = 4
    const e: React.CSSProperties = { width:S, height:S }
    return (
        <div style={{ display:"grid", gridTemplateColumns:`${S}px ${S}px ${S}px`, gridTemplateRows:`${S}px ${S}px ${S}px`, gap:G }}>
            <div style={e}/><FaceBtn color="rgb(76,126,218)" shadow="rgb(36,72,148)" label="X" onDown={onJump}/><div style={e}/>
            <FaceBtn color="rgb(48,166,72)" shadow="rgb(24,98,38)" label="Y" onDown={onJump}/><div style={e}/><FaceBtn color="rgb(216,52,52)" shadow="rgb(138,22,22)" label="A" onDown={onJump}/>
            <div style={e}/><FaceBtn color="rgb(214,186,24)" shadow="rgb(138,108,8)" label="B" onDown={onJump}/><div style={e}/>
        </div>
    )
}

function PillBtn({ label }: { label:string }) {
    return (
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
            <div style={{ width:38, height:13, borderRadius:7, background:"rgb(96,96,102)", boxShadow:"0 2px 0 rgb(56,56,60), inset 0 1px 0 rgba(255,255,255,0.1)" }}/>
            <span style={{ fontSize:7, fontFamily:"'DM Mono', ui-monospace, Menlo, monospace", fontWeight:500, letterSpacing:"0.1em", textTransform:"uppercase", color:"rgba(255,255,255,0.25)" }}>{label}</span>
        </div>
    )
}

function FloatingCloud({ left, top, scale=1, xAmt=40, yAmt=10, dur=14 }: { left:string|number; top:number; scale?:number; xAmt?:number; yAmt?:number; dur?:number }) {
    return (
        <motion.div style={{ position:"absolute", left, top, pointerEvents:"none", scale, zIndex:0 }} animate={{ x:[0,xAmt,xAmt*0.4,0], y:[0,-yAmt,yAmt*0.6,0] }} transition={{ duration:dur, repeat:Infinity, ease:"easeInOut", times:[0,0.4,0.7,1] }}>
            <div style={{ position:"relative", width:80, height:44 }}>
                <div style={{ width:58,height:20,background:"rgba(255,255,255,0.92)",borderRadius:8,position:"absolute",bottom:0,left:2,boxShadow:"0 2px 8px rgba(0,0,0,0.06)" }}/>
                <div style={{ width:32,height:28,background:"rgba(255,255,255,0.92)",borderRadius:10,position:"absolute",bottom:12,left:8 }}/>
                <div style={{ width:24,height:22,background:"rgba(255,255,255,0.92)",borderRadius:8,position:"absolute",bottom:12,left:34 }}/>
                <div style={{ width:68,height:14,background:"rgba(255,255,255,0.85)",borderRadius:4,position:"absolute",bottom:0,left:0 }}/>
            </div>
        </motion.div>
    )
}

function Ground() {
    return (
        <div style={{ position:"absolute",bottom:0,left:0,right:0,height:GROUND_H,overflow:"hidden" }}>
            <div style={{ position:"absolute",top:0,left:0,right:0,height:10,background:"rgb(56,168,56)",borderTop:"2px solid rgb(80,210,80)",borderBottom:"2px solid rgb(36,120,36)" }}/>
            <div style={{ position:"absolute",top:10,left:0,right:0,bottom:0,background:"rgb(140,80,20)",display:"flex" }}>
                {Array.from({length:24}).map((_,i)=>( <div key={i} style={{ flex:1,borderRight:"1px solid rgba(0,0,0,0.15)" }}/> ))}
            </div>
        </div>
    )
}

function CardReveal({ card, onClose, maxHeight }: { card:PersonalCard; onClose:()=>void; maxHeight:number }) {
    const isText = card.type==="text", src = card.media?.src||""
    return (
        <motion.div initial={{ opacity:0, y:10, scale:0.9 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0, y:6, scale:0.93 }} transition={{ duration:0.18, ease:[0.22,1,0.36,1] }}
            style={{ background:"rgba(10,6,2,0.97)",border:"2px solid rgba(255,200,80,0.45)",borderRadius:8,boxShadow:"0 12px 40px rgba(0,0,0,0.6)",overflowX:"hidden",overflowY:"auto",width:"100%",maxHeight,boxSizing:"border-box",pointerEvents:"all" }}>
            <div style={{ background:"rgba(255,200,80,0.1)",padding:"7px 10px 7px 12px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid rgba(255,200,80,0.15)" }}>
                <span style={{ fontSize:8,fontFamily:"'DM Mono', ui-monospace, Menlo, monospace",fontWeight:500,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,200,80,0.8)" }}>{card.tag} ✦</span>
                <button onClick={onClose} style={{ background:"none",border:"none",cursor:"pointer",color:"rgba(255,255,255,0.4)",fontSize:11,padding:"0 0 0 8px",lineHeight:1 }}>✕</button>
            </div>
            {isText ? (
                <div style={{ padding:"14px 14px 16px" }}>
                    <p style={{ margin:0,fontSize:14,fontFamily:"'Clash Display', 'Inter', sans-serif",fontWeight:700,color:"#fff",lineHeight:1.42,whiteSpace:"pre-line",letterSpacing:"-0.01em" }}>{card.quote||"Add a quote"}</p>
                </div>
            ) : (
                <>
                    {src ? <img loading="lazy" decoding="async" src={src} alt={card.caption} style={{ width:"100%",height:128,objectFit:"cover",display:"block" }}/> : <div style={{ width:"100%",height:88,background:"rgb(28,16,4)",display:"flex",alignItems:"center",justifyContent:"center" }}><span style={{ fontSize:9,fontFamily:"'DM Mono', ui-monospace, Menlo, monospace",color:"rgba(255,180,100,0.3)",letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:500 }}>Upload image in Framer</span></div>}
                    {card.caption&&<div style={{ padding:"10px 12px 12px" }}><p style={{ margin:0,fontSize:13,fontFamily:"'Open Sans', sans-serif",fontWeight:600,color:"rgba(255,220,160,0.9)" }}>{card.caption}</p></div>}
                </>
            )}
        </motion.div>
    )
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function BeyondDesignV2(rawProps: any) {
    const props = { ...(BeyondDesignV2 as any).defaultProps, ...rawProps }
    const { title="Beyond Design", subtitle="My Achievements and the things I do when I'm not pushing pixels", cards=CARD_DEFAULTS, achievements=ACH_DEFAULTS, achievementIntroQuote="Moments\nthat matter.", rowGap=36, paddingH=48, paddingTop=100, paddingBottom=100, marioImage, marioLottieUrl="", marioScale=1, jumpSound, hitSound, revealSound, retroScreen=false, screenTexture=0.28, cabinetMode:requestedCabinetMode=false, cabinetEmail="digvijayux@gmail.com" } = props

    const shellRef=useRef<HTMLDivElement>(null)
    const [compact,setCompact]=useState(false)
    const cabinetMode=requestedCabinetMode && !compact
    useEffect(()=>{const el=shellRef.current;if(!el)return;const fit=()=>setCompact(el.clientWidth<768);const observer=new ResizeObserver(fit);observer.observe(el);fit();return()=>observer.disconnect()},[])
    const {play:playSound,muted,setMuted}=useArcadeAudio()
    const isCanvas = RenderTarget.current()===RenderTarget.canvas
    const cardList = CARD_DEFAULTS.map((d,i)=>({ ...d,...(Array.isArray(cards)?(cards[i]||{}):{}) }))
    const achList  = ACH_DEFAULTS.map((d,i) =>({ ...d,...(Array.isArray(achievements)?(achievements[i]||{}):{}) }))
    const marioSrc = marioImage?.src||marioImage||""
    const nCards   = cardList.length

    /* --- responsive: track own width --- */
    const sectionRef = useRef<HTMLElement>(null)
    const [sectionW, setSectionW] = useState(0)
    useEffect(()=>{
        const el = sectionRef.current
        if(!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver(e=>setSectionW(e[0].contentRect.width))
        ro.observe(el)
        return ()=>ro.disconnect()
    },[compact])
    const isMobile = sectionW > 0 && sectionW < MOBILE_BP
    const tvRef = useRef<HTMLDivElement>(null)
    const coinSlotRef = useRef<HTMLDivElement>(null)
    const [coinInserted,setCoinInserted] = useState(false)
    const [ticketCode,setTicketCode] = useState("")
    const [ticketReward,setTicketReward] = useState(-1)
    const ticketSequence = useRef(0)
    const acceptCoin = (inserted:boolean) => {
        setCoinInserted(inserted)
        if(inserted) {
            ticketSequence.current += 1
            const bytes = new Uint32Array(1)
            window.crypto.getRandomValues(bytes)
            setTicketReward(previous => previous < 0 ? bytes[0] % TICKET_REWARDS.length : (previous + 1 + bytes[0] % (TICKET_REWARDS.length - 1)) % TICKET_REWARDS.length)
            setTicketCode(`DS-${bytes[0].toString(36).toUpperCase().padStart(7,"0")}-${ticketSequence.current.toString(36).toUpperCase()}`)
        }
    }
    const [tvScale, setTvScale] = useState(1)
    const [tvHeight, setTvHeight] = useState<number | undefined>(undefined)
    useEffect(() => {
        if (!retroScreen || isCanvas || compact || !tvRef.current) { setTvScale(1); setTvHeight(undefined); return }
        const el = tvRef.current
        const fit = () => {
            const deckHeight = cabinetMode ? Math.min(240,Math.max(170,window.innerWidth*.2)) : 0
            const available = Math.max(160, window.innerHeight - (cabinetMode ? 120 : 48))
            const naturalHeight = el.offsetHeight
            const scale = Math.min(1, available / Math.max(1, naturalHeight + deckHeight - (cabinetMode?12:0)))
            setTvScale(previous => Math.abs(previous - scale) < 0.001 ? previous : scale)
            setTvHeight(Math.ceil(naturalHeight * scale))
        }
        const observer = new ResizeObserver(fit)
        observer.observe(el)
        window.addEventListener("resize", fit)
        fit()
        return () => { observer.disconnect(); window.removeEventListener("resize", fit) }
    }, [retroScreen, isCanvas, cabinetMode, compact])

    const effMarioScale = retroScreen ? Math.min(marioScale,1.15) : isMobile ? Math.min(marioScale, 1.15) : marioScale
    const MARIO_W    = Math.round(BASE_MARIO_W * effMarioScale)
    const MARIO_H    = Math.round(BASE_MARIO_H * effMarioScale)
    const gameH      = retroScreen ? 300 : isMobile ? GAME_H_MOB : GAME_H
    const blockTop   = retroScreen ? 28 : isMobile ? BLOCK_TOP_MOB : BLOCK_TOP
    const blockH     = retroScreen ? 78 : isMobile ? BLOCK_H_MOB : BLOCK_H
    const GROUND_LVL = gameH - GROUND_H - MARIO_H
    const effPadH    = isMobile ? Math.min(paddingH, 20) : paddingH

    /* Shared mute state for game and menu sounds. */
    const isMuted=muted
    const isMutedRef = useRef(true)
    isMutedRef.current = isMuted

    const jumpSoundRef   = useRef<string>("")
    const hitSoundRef    = useRef<string>("")
    const revealSoundRef = useRef<string>("")
    jumpSoundRef.current   = jumpSound || ARCADE_AUDIO.move
    hitSoundRef.current    = hitSound || ARCADE_AUDIO.select
    revealSoundRef.current = revealSound || ARCADE_AUDIO.back

    const gameRef      = useRef<HTMLDivElement>(null)
    const musicRef = useRef<HTMLAudioElement>(null)
    const startMusic = useArcadeMusic(musicRef, gameRef, shellRef, !compact && !isCanvas, muted)
    const toggleMute = useCallback(() => {
        if (muted) startMusic(true)
        setMuted(prev => !prev)
    }, [muted, startMusic])
    const mRef         = useRef({ x:60, y:GROUND_LVL, vx:0, vy:0, onGround:true, facing:1 })
    const jumpQ        = useRef(false)
    const prevJump     = useRef(false)
    const touch        = useRef({ left:false, right:false })
    const keysRef      = useRef({ left:false, right:false })
    const marioWRef    = useRef(MARIO_W)
    const marioHRef    = useRef(MARIO_H)
    const groundLvlRef = useRef(GROUND_LVL)
    const blockTopRef  = useRef(blockTop)
    const blockHRef    = useRef(blockH)
    marioWRef.current    = MARIO_W
    marioHRef.current    = MARIO_H
    groundLvlRef.current = GROUND_LVL
    blockTopRef.current  = blockTop
    blockHRef.current    = blockH

    const [mPos,    setMPos]    = useState({ x:60, y:GROUND_LVL, facing:1 })
    const [coinKeys,setCoinKeys]= useState<Record<number,number>>({})
    const [revealed,setRevealed]= useState<number|null>(null)
    const [gameW,   setGameW]   = useState(900)
    const [showHint,setShowHint]= useState(true)
    const revealedRef = useRef<number|null>(null)
    revealedRef.current = revealed

    useEffect(()=>{
        if (revealed !== null && isInViewport(sectionRef.current)) {
            sfx(revealSoundRef.current, isMutedRef.current)
        }
    },[revealed])

    useEffect(()=>{
        if(!gameRef.current) return
        const obs = new ResizeObserver(e=>setGameW(e[0].contentRect.width))
        obs.observe(gameRef.current)
        setGameW(gameRef.current.clientWidth)
        return ()=>obs.disconnect()
    },[compact])

    useEffect(()=>{
        if(isCanvas || !sectionRef.current) return
        const obs = new IntersectionObserver(([entry])=>{ if(entry.isIntersecting) gameRef.current?.focus({ preventScroll:true }) }, { threshold: 0.35 })
        obs.observe(sectionRef.current)
        return ()=>obs.disconnect()
    },[isCanvas,compact])

    useEffect(()=>{ if (mRef.current.onGround) mRef.current.y = groundLvlRef.current },[MARIO_H, gameH])

    useEffect(()=>{
        if(isCanvas || compact) return
        const kd=(e:KeyboardEvent)=>{
            if((e.target as HTMLElement)?.closest("button,a,input,textarea,select"))return
            if(['ArrowLeft','ArrowRight','ArrowUp',' '].includes(e.key)) e.preventDefault()
            if(e.key==='ArrowLeft'){  if(revealedRef.current!==null) setRevealed(null); keysRef.current.left=true }
            if(e.key==='ArrowRight'){ if(revealedRef.current!==null) setRevealed(null); keysRef.current.right=true }
            if((e.key==='ArrowUp'||e.key===' ')&&!prevJump.current){ jumpQ.current=true; prevJump.current=true }
        }
        const ku=(e:KeyboardEvent)=>{
            if(e.key==='ArrowLeft')  keysRef.current.left=false
            if(e.key==='ArrowRight') keysRef.current.right=false
            if(e.key==='ArrowUp'||e.key===' ') prevJump.current=false
        }
        window.addEventListener('keydown',kd)
        window.addEventListener('keyup',ku)
        const m=mRef.current
        let raf:number
        const tick=()=>{
            const cW=gameRef.current?.clientWidth||900
            const mW=marioWRef.current, mH=marioHRef.current, gLvl=groundLvlRef.current
            const bTop=blockTopRef.current, bH=blockHRef.current
            const bW=Math.max(1,(cW-(nCards-1)*CGAP)/nCards)
            const goLeft  = keysRef.current.left  || touch.current.left
            const goRight = keysRef.current.right || touch.current.right
            if((goLeft || goRight) && revealedRef.current!==null){revealedRef.current=null;setRevealed(null)}
            if(goLeft)       { m.vx=-MOVE_SPD; m.facing=-1 }
            else if(goRight) { m.vx= MOVE_SPD; m.facing= 1 }
            else             { m.vx*=0.72 }
            const sectionVisible = isInViewport(sectionRef.current)
            if(jumpQ.current && m.onGround){
                m.vy=JUMP_FORCE; m.onGround=false
                if(sectionVisible) sfx(jumpSoundRef.current, isMutedRef.current)
            }
            jumpQ.current=false
            m.vy=Math.min(m.vy+GRAVITY,16)
            m.x+=m.vx; m.y+=m.vy
            if(m.x<0){m.x=0;m.vx=0}
            if(m.x>cW-mW){m.x=cW-mW;m.vx=0}
            if(m.y>=gLvl){m.y=gLvl;m.vy=0;m.onGround=true}
            if(m.vy<0){
                const mTop=m.y, mL=m.x+6, mR=m.x+mW-6, bBot=bTop+bH
                for(let i=0;i<nCards;i++){
                    const bx=i*(bW+CGAP)
                    if(mTop<=bBot && mTop>=bBot-18 && mR>bx+8 && mL<bx+bW-8){
                        m.vy=3; m.y=bBot+1; m.onGround=false
                        if(sectionVisible) sfx(hitSoundRef.current, isMutedRef.current)
                        setCoinKeys(prev=>({ ...prev,[i]:(prev[i]||0)+1 }))
                        setRevealed(i)
                        setShowHint(false)
                        break
                    }
                }
            }
            setMPos({ x:m.x, y:m.y, facing:m.facing })
            raf=requestAnimationFrame(tick)
        }
        raf=requestAnimationFrame(tick)
        return ()=>{ window.removeEventListener('keydown',kd); window.removeEventListener('keyup',ku); cancelAnimationFrame(raf) }
    },[isCanvas,nCards,compact])

    const blockW = Math.max(1,(gameW-(nCards-1)*CGAP)/nCards)

    return (
        <div ref={shellRef} style={{...props.style,width:"100%",position:"relative",...(compact ? {height:"auto",minHeight:0,marginBottom:0,paddingBottom:0} : {})}}>
            {compact ? <PortfolioFooter heading="Get in touch" body="Have a project in mind, or just want to say hello? I’d love to hear from you." email={cabinetEmail} accent="#2867d6" bg="#202127" designerName="Digvijay" copyrightYear={2026} location="India" showClock={false} xUrl="https://x.com/digvijayux" instagramUrl="https://www.instagram.com/digvijayux" linkedinUrl="https://www.linkedin.com/in/digvijayshelar/" githubUrl="https://github.com/shelar1423"/> : <>
            <style dangerouslySetInnerHTML={{ __html: `@keyframes coin-pop{0%{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}60%{opacity:1;transform:translateX(-50%) translateY(-42px) scale(1.2)}100%{opacity:0;transform:translateX(-50%) translateY(-60px) scale(0.85)}}` }} />
            <style dangerouslySetInnerHTML={{ __html: `
.bd-cabinet-screen {border-bottom-left-radius:0!important;border-bottom-right-radius:0!important;box-shadow:inset 0 2px 1px #ffffff30,inset 0 -2px 1px #0008!important}
@container(max-width:700px){.bd-cabinet-body .bd-coin-door{position:relative;right:auto;top:auto;margin:0 22px 12px auto;width:90px;height:130px}.bd-cabinet-body .bd-cabinet-vent{display:none}}
.bd-cabinet-body {container-type:inline-size}
.bd-cabinet-front { position:relative; box-sizing:border-box; margin-top:-1px; border-left:14px solid #26272e; border-right:14px solid #26272e; background:linear-gradient(105deg,#17181e,#24252c 45%,#111218); box-shadow:inset 2px 0 0 #656671,inset -2px 0 0 #07080c; padding:16px 22px 0; overflow:hidden; }
.bd-cabinet-seam {position:absolute;inset:12px 12px;border:1px solid #ffffff0c;border-radius:5px;pointer-events:none}
.bd-cabinet-contact {position:relative;z-index:1}
.bd-cabinet-contact [role="contentinfo"] > div {padding-bottom:24px!important}
.bd-cabinet-contact [role="contentinfo"] > div > p {max-width:460px}
.bd-coin-door {position:absolute;right:9%;top:130px;width:110px;height:156px;background:linear-gradient(135deg,#25262c,#101115);border:3px solid #0b0c10;border-radius:10px;box-shadow:inset 0 1px 2px #ffffff22,0 2px 0 #ffffff16;display:flex;align-items:center;flex-direction:column;gap:16px;padding-top:20px;box-sizing:border-box}
.bd-coin-door span {font:8px monospace;letter-spacing:1px;color:#bbbcc3}
.bd-coin-slot {width:50px;height:7px;background:#030406;border:4px solid #555964;border-radius:3px;box-shadow:0 1px 0 #ffffff44}
.bd-coin-return {width:48px;height:30px;background:#060709;border:3px solid #30323a;border-radius:4px;box-shadow:inset 0 4px 6px #000}
.bd-cabinet-vent {position:absolute;right:9%;bottom:110px;width:114px;height:25px;background:repeating-linear-gradient(#08090c 0px,#08090c 3px,transparent 3px,transparent 7px)}
.bd-cabinet-plinth {height:24px;margin:0 8px;background:linear-gradient(#08090d,#24252b);border-radius:0 0 8px 8px;box-shadow:0 12px 22px #0002}
@media(max-width:700px){.bd-cabinet-front{border-width:7px;padding:10px 0 0}.bd-coin-door{position:relative;right:auto;top:auto;margin:0 22px 12px auto;width:90px;height:130px}.bd-cabinet-vent{display:none}.bd-cabinet-contact [role="contentinfo"] > div {padding:24px 20px!important}}
.bd-arcade { width:100%; box-sizing:border-box; padding:14px 14px 0; border-radius:40px; background:linear-gradient(145deg,#45454b,#222227 38%,#121216); border:1px solid #53535a; box-shadow:inset 0 2px 1px #ffffff30,inset 0 -4px 3px #0008,0 14px 28px #17366e30; }
.bd-crt-bezel { padding:8px; border-radius:30px; background:linear-gradient(155deg,#111114,#45454a 48%,#19191d); box-shadow:inset 0 3px 9px #000c,0 1px 0 #ffffff25; }
.bd-crt-screen { border-radius:24px / 32px!important; background:linear-gradient(#588ffa,#74b2ff); box-shadow:0 0 18px #639cff28; isolation:isolate; }
.bd-crt-screen .bd-game-surface:focus-visible { outline:2px solid #a9c4ff!important; outline-offset:3px; }
.bd-arcade-speaker { width:74px; height:13px; opacity:.6; background:repeating-linear-gradient(to bottom,#09090c 0px,#09090c 2px,transparent 2px,transparent 4px); }
.bd-crt-glass,.bd-crt-scan,.bd-crt-phosphor { position:absolute; inset:0; border-radius:inherit; pointer-events:none; z-index:80; }
.bd-crt-glass { box-shadow:inset 0 0 12px 6px #080b1eaa,inset 0 0 55px 12px #0b102846; background:radial-gradient(ellipse at 50% 46%,transparent 50%,#0a0c2840 100%),radial-gradient(ellipse at 32% -50%,#ffffff30 0%,transparent 65%); border:1px solid #ffffff20; }
.bd-crt-scan { background:repeating-linear-gradient(to bottom,transparent 0px,transparent 2px,#07101e 3px,transparent 4px); opacity:var(--crt-texture,.28); }
.bd-crt-phosphor { background:repeating-linear-gradient(to right,#ff000020 0px,#ff000020 1px,#00ff0014 1px,#00ff0014 2px,#0000ff25 2px,#0000ff25 3px); opacity:var(--crt-texture,.28); mix-blend-mode:multiply; }
.bd-arcade-label { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:10px 12px 12px; font:500 9px 'DM Mono',monospace; color:#b2b2ba; letter-spacing:2px; }
.bd-arcade-led { display:inline-block; width:5px; height:5px; background:#75dc99; border-radius:50%; margin-right:7px; box-shadow:0 0 7px #75dc9970; }
.bd-arcade .bd-game-controls { border-radius:8px 8px 18px 18px!important; margin-top:12px; box-shadow:inset 0 1px 0 #ffffff0c; }
@media(max-width:600px) { .bd-arcade { padding:10px 10px 0;border-radius:20px; } .bd-crt-bezel { padding:7px;border-radius:16px; } .bd-crt-screen { border-radius:12px / 18px!important; } .bd-arcade-label { font-size:8px;letter-spacing:1px; } .bd-crt-glass { box-shadow:inset 0 0 7px 3px #080b1e88,inset 0 0 30px 5px #0b102830; } }
` }} />
            <div style={{width:cabinetMode?"96%":"100%",margin:"0 auto",height:retroScreen?tvHeight:undefined,position:"relative",zIndex:2}}>
            <div ref={tvRef} className={retroScreen ? (cabinetMode ? "bd-arcade bd-cabinet-screen" : "bd-arcade") : undefined} style={{width:"100%",flexShrink:0,transform:retroScreen?`scale(${tvScale})`:undefined,transformOrigin:"top center",boxSizing:"border-box","--crt-texture":screenTexture} as React.CSSProperties}>
            <div className={retroScreen ? "bd-crt-bezel" : undefined}>
            <section className={retroScreen ? "bd-crt-screen" : undefined} ref={sectionRef} style={{ width:"100%",background:"linear-gradient(to bottom, rgb(88,148,252) 0%, rgb(100,162,255) 60%, rgb(116,178,255) 100%)",padding:`${retroScreen ? Math.min(paddingTop,48) : paddingTop}px 0 ${retroScreen ? Math.min(paddingBottom,24) : paddingBottom}px`,boxSizing:"border-box",overflow:"hidden",position:"relative" }}>
                <div>
                {/* Mute / Unmute button */}
                {!isCanvas && <audio ref={musicRef} src={ARCADE_MUSIC} loop preload="none" aria-hidden="true" />}
                {!isCanvas && <MuteButton muted={isMuted} onToggle={toggleMute} />}
                <FloatingCloud left="7%"  top={22} xAmt={38} yAmt={9}  dur={13}/>
                <FloatingCloud left="36%" top={38} xAmt={28} yAmt={12} dur={17} scale={0.75}/>
                <FloatingCloud left="65%" top={16} xAmt={44} yAmt={8}  dur={11}/>
                <FloatingCloud left="85%" top={48} xAmt={22} yAmt={11} dur={15} scale={0.82}/>
                <div style={{ position:"relative", zIndex:1, width:"100%", padding:`0 ${effPadH}px`, boxSizing:"border-box" }}>
                    <div style={{ marginBottom:retroScreen?12:isMobile?24:32 }}>
                        <h2 style={{ margin:"0 0 12px",fontSize:retroScreen?(isMobile?30:42):isMobile?"clamp(30px,9vw,40px)":"clamp(40px,5vw,68px)",fontFamily:"'Clash Display', 'Inter', sans-serif",fontWeight:600,color:"#fff",lineHeight:1.0,letterSpacing:"-0.02em",WebkitTextStroke:"1.5px rgba(0,0,0,0.4)",textShadow:"3px 3px 0 rgba(0,0,0,0.3), 0 0 40px rgba(0,0,0,0.1)" }}>{title}</h2>
                        <p style={{ margin:0,fontSize:isMobile?13.5:15,fontFamily:"'Open Sans', sans-serif",fontWeight:400,color:"rgba(255,255,255,0.7)",lineHeight:1.68,maxWidth:460 }}>{subtitle}</p>
                    </div>
                    <div ref={gameRef} className="bd-game-surface" tabIndex={0} style={{ position:"relative",height:gameH,overflow:"hidden",borderRadius:"8px 8px 0 0",outline:"none",cursor:"default" }} onClick={()=>setRevealed(null)}>
                        {cardList.map((card,i)=>{
                            const bx=i*(blockW+CGAP), ck=coinKeys[i]||0
                            return (
                                <React.Fragment key={i}>
                                    <motion.div key={`blk-${i}-${ck}`} initial={{ y:ck>0?-16:0 }} animate={{ y:0 }} transition={{ duration:0.2, ease:"easeOut" }} style={{ position:"absolute",left:bx,top:blockTop,width:blockW,height:blockH,...MARIO_BRICK,overflow:"visible" }}>
                                        {ck>0&&<div key={ck} style={{ position:"absolute",top:-6,left:"50%",fontSize:22,animation:"coin-pop 0.58s ease-out forwards",pointerEvents:"none",zIndex:30 }}>🪙</div>}
                                    </motion.div>
                                    <AnimatePresence>
                                        {revealed===i&&(
                                            <div style={{ position:"absolute",bottom:GROUND_H+12,width:Math.min(218,Math.max(1,gameW-16)),left:Math.max(8,Math.min(bx+blockW/2-Math.min(218,gameW-16)/2,gameW-Math.min(218,gameW-16)-8)),zIndex:50,pointerEvents:"all" }} onClick={e=>e.stopPropagation()}>
                                                <CardReveal card={card} maxHeight={gameH-GROUND_H-24} onClose={()=>setRevealed(null)}/>
                                            </div>
                                        )}
                                    </AnimatePresence>
                                </React.Fragment>
                            )
                        })}
                        <Ground/>
                        {!isCanvas&&(
                            <div style={{ position:"absolute",left:mPos.x,top:mPos.y,width:MARIO_W,height:MARIO_H,transform:`scaleX(${mPos.facing})`,transformOrigin:"center center",zIndex:40,pointerEvents:"none" }}>
                                {marioSrc ? <img loading="lazy" decoding="async" src={marioSrc} alt="Mario" style={{ width:"100%",height:"100%",objectFit:"contain",imageRendering:"pixelated",display:"block" }}/> : <div style={{ fontSize:Math.round(38*effMarioScale),lineHeight:1,textAlign:"center",filter:"drop-shadow(2px 2px 0 rgba(0,0,0,0.4))" }}>🏃</div>}
                            </div>
                        )}
                        <AnimatePresence>
                            {showHint&&!isCanvas&&(
                                <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} style={{ position:"absolute",top:blockTop+blockH+14,left:"50%",transform:"translateX(-50%)",background:"rgba(0,0,0,0.48)",borderRadius:6,padding:"7px 16px",border:"1px solid rgba(255,255,255,0.1)",pointerEvents:"none",whiteSpace:isMobile?"normal":"nowrap",maxWidth:isMobile?"88%":undefined,textAlign:"center",zIndex:10 }}>
                                    <span style={{ fontSize:11,fontFamily:"'Open Sans', sans-serif",fontWeight:600,color:"rgba(255,255,255,0.65)",letterSpacing:"0.04em" }}>{cabinetMode?<><span style={{display:"block"}}>Keyboard: ← → move · ↑ jump</span><span style={{display:"block",marginTop:3}}>Joystick: ↑ jump · ← → move</span><span style={{display:"block",marginTop:3}}>Hit the bricks!</span></>:isMobile?"Move left or right. Tap Jump to hit the bricks!":"Use ← → to move  ↑ to jump  . Hit the bricks!"}</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    {!isCanvas&&!cabinetMode&&!compact&&(
                        <div className="bd-game-controls" style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:isMobile?"12px 14px 14px":"14px 32px 18px",background:"linear-gradient(to bottom, rgb(30,30,34), rgb(20,20,24))",borderRadius:"0 0 8px 8px",borderTop:"1px solid rgba(255,255,255,0.05)",marginBottom:4 }}>
                            <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:8 }}>
                                <DPad onLeft={()=>touch.current.left=true} onLeftUp={()=>touch.current.left=false} onRight={()=>touch.current.right=true} onRightUp={()=>touch.current.right=false}/>
                                <span style={{ fontSize:7,fontFamily:"'DM Mono', ui-monospace, Menlo, monospace",fontWeight:500,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.18)" }}>Move</span>
                            </div>
                            {!isMobile&&(
                                <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:14 }}>
                                    <div style={{ display:"flex",gap:16,alignItems:"flex-end" }}><PillBtn label="Select"/><PillBtn label="Start"/></div>
                                    <span style={{ fontSize:9,fontFamily:"'DM Mono', ui-monospace, Menlo, monospace",fontWeight:500,letterSpacing:"0.08em",textTransform:"uppercase",color:"rgba(255,255,255,0.14)" }}>Jump into bricks to reveal</span>
                                </div>
                            )}
                            <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:8 }}>
                                <FaceCluster onJump={()=>{ jumpQ.current=true }}/>
                                <span style={{ fontSize:7,fontFamily:"'DM Mono', ui-monospace, Menlo, monospace",fontWeight:500,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.18)" }}>Jump</span>
                            </div>
                        </div>
                    )}
                    <div style={{ display:"flex",flexWrap:isMobile?"wrap":"nowrap",gap:CGAP,alignItems:"flex-start",paddingTop:retroScreen?16:rowGap,marginTop:isCanvas?8:0 }}>
                        <motion.div style={{ flex:isMobile?"1 1 100%":"0 0 14%",minWidth:0 }} whileHover={isCanvas?{}:{ y:-10, scale:1.03 }} transition={{ duration:0.22, ease:[0.22,1,0.36,1] }}>
                            <div style={{ ...BRICK_PLAIN,overflow:"hidden" }}>
                                <div style={{ padding:"16px 14px 14px",display:"flex",flexDirection:"column",gap:6,minHeight:retroScreen?80:isMobile?90:140 }}>
                                    <span style={{ fontSize:16 }}>⭐</span>
                                    <p style={{ margin:0,fontSize:6.5,fontFamily:"'DM Mono', ui-monospace, Menlo, monospace",fontWeight:500,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,220,160,0.4)" }}>Achievements</p>
                                    <p style={{ margin:0,flex:1,fontSize:12,fontFamily:"'Clash Display', 'Inter', sans-serif",fontWeight:700,color:"rgba(255,220,160,0.9)",lineHeight:1.4,whiteSpace:"pre-line" }}>{achievementIntroQuote}</p>
                                </div>
                            </div>
                        </motion.div>
                        {achList.map((ach,i)=>{
                            const col=ach.accentColor||"rgb(18,18,18)", iconSrc=ach.icon?.src||""
                            return (
                                <motion.div key={i} style={{ flex:isMobile?"1 1 45%":1,minWidth:0 }} whileHover={isCanvas?{}:{ y:-10, scale:1.03 }} transition={{ duration:0.22, ease:[0.22,1,0.36,1] }}>
                                    <div style={{ ...ACH_BLOCK(col),overflow:"hidden" }}>
                                        <div style={{ padding:"14px 14px 10px",display:"flex",flexDirection:"column",gap:8,minHeight:retroScreen?90:140 }}>
                                            {iconSrc ? <div style={{ width:36,height:36,borderRadius:6,overflow:"hidden" }}><img loading="lazy" decoding="async" src={iconSrc} alt="" style={{ width:"100%",height:"100%",objectFit:"cover" }}/></div> : <div style={{ width:36,height:36,borderRadius:6,background:"rgba(255,255,255,0.12)",display:"flex",alignItems:"center",justifyContent:"center" }}><span style={{ fontSize:16,opacity:0.4 }}>★</span></div>}
                                            <p style={{ margin:0,flex:1,fontSize:14,fontFamily:"'Clash Display', 'Inter', sans-serif",fontWeight:700,color:"#fff",lineHeight:1.28,whiteSpace:"pre-line" }}>{ach.quote||"Achievement"}</p>
                                        </div>
                                        <div style={{ padding:"0 14px 10px",display:"flex",justifyContent:"flex-end" }}>
                                            <span style={{ fontSize:8,fontFamily:"'DM Mono', ui-monospace, Menlo, monospace",fontWeight:500,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.38)" }}>{ach.tag}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
                {retroScreen && <><div className="bd-crt-scan" aria-hidden="true"/><div className="bd-crt-phosphor" aria-hidden="true"/><div className="bd-crt-glass" aria-hidden="true"/></>}
                </div>
            </section>
            </div>
            {retroScreen && <div className="bd-arcade-label"><span>BEYOND DESIGN</span><span className="bd-arcade-speaker" aria-hidden="true"/><span><i className="bd-arcade-led"/>POWER</span></div>}
            </div>
            </div>
            {cabinetMode && <div className="bd-cabinet-body" style={{width:"100%",position:"relative",margin:"0 auto"}}>
                <ArcadeCabinetDeck topWidth={96*tvScale} deckScale={tvScale}
                    onLeft={()=>{setRevealed(null);touch.current.left=true;touch.current.right=false}}
                    onRight={()=>{setRevealed(null);touch.current.right=true;touch.current.left=false}}
                    onRelease={()=>{touch.current.left=false;touch.current.right=false}}
                    onUp={()=>{jumpQ.current=true;setShowHint(false)}}
                    onJump={()=>{jumpQ.current=true;setShowHint(false)}} onBack={()=>{jumpQ.current=true;setShowHint(false)}}/>
                <CabinetTouchMenu deckScale={tvScale} playSound={playSound} onBeyond={()=>{sectionRef.current?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});gameRef.current?.focus({preventScroll:true})}}/>
                <CabinetCoin deckScale={tvScale} targetRef={coinSlotRef} onInserted={acceptCoin}/>
                <div className="bd-cabinet-front">
                    <div className="bd-cabinet-contact">
                        <PortfolioFooter heading="Get in touch"
                            body="Whether you have a question, a project idea, or just want to say hello, I'd love to hear from you. Reach out and let's start a conversation."
                            email={cabinetEmail} accent="rgb(124, 107, 255)" bg="transparent"
                            designerName="Digvijay" copyrightYear={2026} location="India" showClock={true}
                            xUrl="https://x.com/digvijayux" instagramUrl="https://www.instagram.com/digvijayux"
                            linkedinUrl="https://www.linkedin.com/in/digvijayshelar/" githubUrl="https://github.com/shelar1423"/>
                    </div>
                    <div className="bd-payment-bay"><div ref={coinSlotRef} className={`bd-coin-door ${coinInserted?"bd-coin-accepted":""}`} aria-label="Ticket slot"><div className="bd-coin-slot"/><span aria-live="polite">{coinInserted?"THANK YOU!":"INSERT TICKET"}</span><div className="bd-coin-return"/></div>
                    <ArcadeTicket code={ticketCode} rewardIndex={ticketReward}/></div>
                    <div className="bd-cabinet-vent" aria-hidden="true"/>
                </div>
            </div>}

            </>}
        </div>
    )
}

BeyondDesignV2.defaultProps = {
    title:"Beyond Design", subtitle:"My Achievements and the things I do when I'm not pushing pixels",
    achievementIntroQuote:"Moments\nthat matter.",
    rowGap:36, paddingH:48, paddingTop:100, paddingBottom:100,
    marioLottieUrl:"", marioScale:1,
    cards:CARD_DEFAULTS, achievements:ACH_DEFAULTS,
}

addPropertyControls(BeyondDesignV2, {
    cabinetMode: {type:ControlType.Boolean,title:"Arcade Cabinet",defaultValue:false},
    cabinetEmail: {type:ControlType.String,title:"Contact Email",defaultValue:"digvijayux@gmail.com",hidden:(p:any)=>!p.cabinetMode},
    retroScreen: { type:ControlType.Boolean,title:"Retro Screen",defaultValue:false },
    screenTexture: { type:ControlType.Number,title:"Screen Texture",defaultValue:0.28,min:0,max:0.6,step:0.02,hidden:(p:any)=>!p.retroScreen },
    marioImage:     { type:ControlType.ResponsiveImage, title:"Mario Image 🍄" },
    marioLottieUrl: { type:ControlType.String, title:"Mario Lottie 🎞️", placeholder:"Paste .lottie or .json URL (overrides image)", defaultValue:"" },
    marioScale:     { type:ControlType.Number, title:"Mario Size 📐", defaultValue:1, min:0.25, max:4, step:0.25, displayStepper:true },
    jumpSound:    { type:ControlType.File, title:"Jump Sound 🔊",   allowedFileTypes:["mp3","wav","ogg","m4a"] },
    hitSound:     { type:ControlType.File, title:"Hit Sound 🔊",    allowedFileTypes:["mp3","wav","ogg","m4a"] },
    revealSound:  { type:ControlType.File, title:"Reveal Sound 🔊", allowedFileTypes:["mp3","wav","ogg","m4a"] },
    title:        { type:ControlType.String, title:"Title",    defaultValue:"Beyond Design" },
    subtitle:     { type:ControlType.String, title:"Subtitle", displayTextArea:true },
    achievementIntroQuote: { type:ControlType.String, title:"Ach. Label", displayTextArea:true, defaultValue:"Moments\nthat matter." },
    rowGap:        { type:ControlType.Number, title:"Row Gap",        defaultValue:36,  min:0,  max:100, step:4,  unit:"px", displayStepper:true },
    paddingTop:    { type:ControlType.Number, title:"Padding Top",    defaultValue:100,  min:0,  max:160, step:8,  unit:"px", displayStepper:true },
    paddingBottom: { type:ControlType.Number, title:"Padding Bottom", defaultValue:100, min:0,  max:160, step:8,  unit:"px", displayStepper:true },
    paddingH:      { type:ControlType.Number, title:"Padding H",      defaultValue:48,  min:0,  max:120, step:8,  unit:"px", displayStepper:true },
    cards: {
        type:ControlType.Array, title:"Personal Cards", maxCount:5,
        control:{ type:ControlType.Object, controls:{
            type:        { type:ControlType.Enum,            title:"Type",       options:["image","text"], optionTitles:["Image","Quote"], defaultValue:"image" },
            media:       { type:ControlType.ResponsiveImage, title:"Image",      hidden:(p:any)=>p.type!=="image" },
            quote:       { type:ControlType.String,          title:"Quote",      displayTextArea:true, hidden:(p:any)=>p.type!=="text" },
            accentColor: { type:ControlType.Color,           title:"Card Color", defaultValue:"rgb(18,18,18)", hidden:(p:any)=>p.type!=="text" },
            caption:     { type:ControlType.String,          title:"Caption",    hidden:(p:any)=>p.type==="text" },
            tag:         { type:ControlType.String,          title:"Tag",        defaultValue:"Photography" },
        }},
    },
    achievements: {
        type:ControlType.Array, title:"Achievements", maxCount:4,
        control:{ type:ControlType.Object, controls:{
            quote:       { type:ControlType.String,          title:"Achievement", displayTextArea:true, defaultValue:"Event\nName" },
            tag:         { type:ControlType.String,          title:"Tag",         defaultValue:"Speaker" },
            accentColor: { type:ControlType.Color,           title:"Card Color",  defaultValue:"rgb(18,18,18)" },
            icon:        { type:ControlType.ResponsiveImage, title:"Icon / Logo" },
        }},
    },
})






function ArcadeCabinetDeck({topWidth=86,deckScale=1,onLeft=()=>{},onRight=()=>{},onRelease=()=>{},onJump=()=>{},onUp=()=>{},onDown=()=>{},onBack=()=>{},menuMode=false}:any) {
 const host=useRef<HTMLDivElement>(null)
 const callbacks=useRef({onLeft,onRight,onRelease,onJump,onUp,onDown,onBack,menuMode})
 callbacks.current={onLeft,onRight,onRelease,onJump,onUp,onDown,onBack,menuMode}
 const [ready,setReady]=useState(false)
 useEffect(()=>{
  const el=host.current;if(!el)return
  let renderer:any
  try {renderer=new THREE.WebGLRenderer({alpha:true,antialias:true})} catch {return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.shadowMap.enabled=true
  renderer.shadowMap.type=THREE.PCFSoftShadowMap
  renderer.setClearColor(0x000000,0)
  el.appendChild(renderer.domElement)
  const scene=new THREE.Scene()
  const camera=new THREE.OrthographicCamera(-6,6,2,-2,.1,100)
  camera.position.set(0,7,10);camera.lookAt(0,.75,0)
  scene.add(new THREE.HemisphereLight(0xe6f1ff,0x22222e,2.5))
  const light=new THREE.DirectionalLight(0xffffff,4);light.position.set(-3,8,6);light.castShadow=true
  light.shadow.mapSize.set(1024,1024);light.shadow.camera.left=-7;light.shadow.camera.right=7
  light.shadow.camera.top=5;light.shadow.camera.bottom=-5;light.shadow.normalBias=.025;scene.add(light)
  const fill=new THREE.DirectionalLight(0x8cabff,2);fill.position.set(5,3,-3);scene.add(fill)
  const material=(color:number,metalness=.1,roughness=.3)=>new THREE.MeshStandardMaterial({color,metalness,roughness})
  const black=material(0x131419,.25,.33),chrome=material(0xb8c2cf,.9,.18)
  const add=(geo:any,mat:any,parent:any,x=0,y=0,z=0)=>{
   const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh
  }
  const shadow=add(new THREE.PlaneGeometry(20,7),new THREE.ShadowMaterial({opacity:.35}),scene,0,-.08,0);shadow.rotation.x=-Math.PI/2
  const buttonGroup=new THREE.Group();buttonGroup.position.z=-.75;buttonGroup.scale.setScalar(1.3);scene.add(buttonGroup)
  const joystickGroup=new THREE.Group();joystickGroup.scale.setScalar(1.2);scene.add(joystickGroup)
  const targets:any[]=[]
  const caps:any[]=[]
  ;[[-.6,-.45,0xe8b52e],[.6,-.6,0xe8544f],[-.6,.6,0x448ce4],[.6,.45,0x45b879]].forEach(([x,z,color])=>{
   add(new THREE.CylinderGeometry(.43,.47,.14,48),black,buttonGroup,x,.04,z)
   add(new THREE.CylinderGeometry(.36,.38,.19,48),material(color,.16,.26),buttonGroup,x,.18,z)
   const cap=add(new THREE.SphereGeometry(.36,40,20),material(color,.1,.21),buttonGroup,x,.29,z);cap.scale.y=.3;cap.userData.kind=color===0xe8b52e?"back":"jump";targets.push(cap);caps.push(cap)
  })
  add(new THREE.CylinderGeometry(.67,.73,.11,64),black,joystickGroup,0,.04,0)
  add(new THREE.CylinderGeometry(.43,.5,.08,48),material(0x3c3e47,.5,.33),joystickGroup,0,.13,0)
  const stick=new THREE.Group();stick.position.set(0,.16,0);joystickGroup.add(stick)
  add(new THREE.CylinderGeometry(.095,.11,.65,32),chrome,stick,0,.325,0)
  const ball=add(new THREE.SphereGeometry(.43,48,32),material(0xcc3938,.12,.19),stick,0,.78,0);ball.userData.kind="stick";targets.push(ball)
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2()
  let dragging=false,startX=0,startY=0,pressed=false,direction=""
  let repeat:ReturnType<typeof setInterval>|undefined
  const sendDirection=(next:string)=>{
   if(next===direction)return
   direction=next;if(repeat)clearInterval(repeat);callbacks.current.onRelease()
   const step=()=>{if(next==="left")callbacks.current.onLeft();if(next==="right")callbacks.current.onRight();if(next==="up")callbacks.current.onUp();if(next==="down")callbacks.current.onDown()}
   if(next){step();repeat=setInterval(()=>{if(callbacks.current.menuMode)step()},260)}
  }
  const render=()=>renderer.render(scene,camera)
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight;renderer.setSize(w,h);const halfH=Math.max(1.6,6*h/Math.max(1,w));camera.top=halfH;camera.bottom=-halfH;camera.left=-halfH*w/Math.max(1,h);camera.right=halfH*w/Math.max(1,h);camera.updateProjectionMatrix();buttonGroup.position.x=camera.left*.53;joystickGroup.position.x=camera.right*.53;render()}
  const down=(e:PointerEvent)=>{
   const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1)
   ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(targets)[0];if(!hit)return
   renderer.domElement.setPointerCapture(e.pointerId)
   if(hit.object.userData.kind==="stick"){dragging=true;startX=e.clientX;startY=e.clientY}
   else {pressed=true;caps.forEach(c=>c.position.y=.19);if(hit.object.userData.kind==="back")callbacks.current.onBack();else callbacks.current.onJump()}
   render()
  }
  const move=(e:PointerEvent)=>{if(!dragging)return;const dx=e.clientX-startX,dy=e.clientY-startY;stick.rotation.z=-Math.max(-.4,Math.min(.4,dx/70));stick.rotation.x=Math.max(-.4,Math.min(.4,dy/70));sendDirection(Math.max(Math.abs(dx),Math.abs(dy))<10?"":Math.abs(dx)>Math.abs(dy)?(dx<0?"left":"right"):(dy<0?"up":"down"));render()}
  const release=()=>{dragging=false;pressed=false;stick.rotation.z=0;stick.rotation.x=0;sendDirection("");caps.forEach(c=>c.position.y=.29);callbacks.current.onRelease();render()}
  const canvas=renderer.domElement;canvas.style.cssText="width:100%;height:100%;display:block;touch-action:none;cursor:grab"
  canvas.addEventListener("pointerdown",down);canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerup",release);canvas.addEventListener("pointercancel",release);canvas.addEventListener("lostpointercapture",release);window.addEventListener("blur",release)
  const observer=new ResizeObserver(resize);observer.observe(el);resize();setReady(true)
  return()=>{if(repeat)clearInterval(repeat);observer.disconnect();window.removeEventListener("blur",release);callbacks.current.onRelease();scene.traverse((o:any)=>{const m=o as any;if(m.geometry)m.geometry.dispose();if(m.material){(Array.isArray(m.material)?m.material:[m.material]).forEach((a:any)=>a.dispose())}});renderer.dispose();canvas.remove()}
 },[])
 const edge=(100-topWidth)/2
 return <div className="cabinet-deck" style={{position:"relative",width:"100%",height:`calc(clamp(170px,20vw,240px) * ${deckScale})`,marginTop:-12*deckScale}}>
 <svg viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
 <defs><linearGradient id="cabinet-deck-metal" x2="0" y2="1"><stop stopColor="#292a31"/><stop offset=".5" stopColor="#454750"/><stop offset="1" stopColor="#25262d"/></linearGradient></defs>
 <path d={`M ${edge*10} 0 L ${1000-edge*10} 0 L 1000 220 L 1000 240 L 0 240 L 0 220 Z`} fill="url(#cabinet-deck-metal)"/>
 <path d={`M ${edge*10} 0 L 2 220 L 998 220 L ${1000-edge*10} 0`} fill="none" stroke="#72747d" strokeWidth="3"/>
 <path d="M 0 225 H 1000" stroke="#08090d" strokeWidth="8"/>
 </svg>
 <div ref={host} style={{position:"absolute",inset:"0px 0 22px"}} aria-label="3D arcade buttons and joystick"/>
 {menuMode&&<div style={{position:"absolute",bottom:5,left:0,right:0,display:"flex",justifyContent:"space-around",pointerEvents:"none",color:"#f7efd8",font:"9px/1.5 monospace",letterSpacing:1}}><span>RED / SELECT · YELLOW / BACK</span><span>JOYSTICK / BROWSE</span></div>}
 
 <style dangerouslySetInnerHTML={{ __html: `.cabinet-key{border:1px solid #85879155;border-radius:5px;background:#202127;color:#e3e3e8;padding:6px 12px;font:10px monospace;letter-spacing:1px;cursor:pointer;box-shadow:0 3px 0 #101116}.cabinet-key:active{transform:translateY(2px);box-shadow:0 1px 0 #101116}.cabinet-key:focus-visible{outline:2px solid #ffd365;outline-offset:3px}` }} />
 </div>
}
addPropertyControls(ArcadeCabinetDeck,{
 topWidth:{type:ControlType.Number,title:"Screen width %",defaultValue:86,min:20,max:100},
 deckScale:{type:ControlType.Number,title:"Deck Scale",defaultValue:1,min:.1,max:1},
 onLeft:{type:ControlType.EventHandler},onRight:{type:ControlType.EventHandler},onRelease:{type:ControlType.EventHandler},onJump:{type:ControlType.EventHandler}
})






/**
 * PortfolioFooter — simple "Get in touch" contact footer. Heading in
 * Clash Display, body in Open Sans (matching the rest of the site),
 * an email row with a real copy-to-clipboard button, and a row of
 * nav links top-right that underline-slide on hover. Links with no real
 * URL (empty or "#") are hidden so there are never dead links.
 *
 * The copy button is folder-tab shaped (notch out of the top-right) to match
 * the FEATURED PROJECTS toggle. clip-path discards border-radius, so the pill
 * radius is gone; hover uses scale rather than shadow since box-shadow is
 * clipped away too.
 */

const BLUE = "#5AB9EC"
const YELLOW = "#E9A93C"
const PINK = "#D93E63"
const GREEN = "#2FB380"
const VIOLET = "#7C6BFF"

const HEADING_FONT = "'Clash Display', 'Inter', sans-serif"
const BODY_FONT = "'Open Sans', sans-serif"
const MONO = "'DM Mono', ui-monospace, Menlo, monospace"

// notch stepped out of the top-right corner
const FOLDER_CLIP =
    "polygon(0 0, calc(100% - 24px) 0, calc(100% - 16px) 8px, 100% 8px, 100% 100%, 0 100%)"

// a link only counts if it has a real destination
function isRealUrl(u?: string) {
    return !!u && u.trim() !== "" && u.trim() !== "#"
}

function useWindowWidth() {
    // Start from the server-rendered width so hydration matches, then measure.
    const [w, setW] = useState(1280)
    useEffect(() => {
        const handler = () => setW(window.innerWidth)
        handler()
        window.addEventListener("resize", handler)
        return () => window.removeEventListener("resize", handler)
    }, [])
    return w
}

function NavLink({ label, href, color }: { label: string; href: string; color: string }) {
    const [hov, setHov] = useState(false)
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none", position: "relative", display: "inline-block" }}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
        >
            <span style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 500, color: hov ? color : "rgba(245,243,234,0.75)", transition: "color .18s ease" }}>{label}</span>
            <motion.span
                style={{ position: "absolute", left: 0, right: 0, bottom: -3, height: 1.5, background: color, transformOrigin: "left" }}
                initial={false}
                animate={{ scaleX: hov ? 1 : 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            />
        </a>
    )
}

function CopyEmailButton({ email, accent }: { email: string; accent: string }) {
    const [copied, setCopied] = useState(false)
    const handleCopy = () => {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
            navigator.clipboard.writeText(email).catch(() => {})
        }
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
    }
    return (
        <motion.button
            onClick={handleCopy}
            style={{
                border: "none", cursor: "pointer",
                padding: "12px 36px 12px 24px",
                clipPath: FOLDER_CLIP,
                fontFamily: BODY_FONT, fontSize: 14, fontWeight: 600,
                display: "inline-flex", alignItems: "center", gap: 8,
                whiteSpace: "nowrap",
            }}
            animate={{ background: copied ? accent : "#F5F3EA", color: copied ? "#ffffff" : "#111111" }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.2 }}
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={copied ? "copied" : "copy"}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
                >
                    {copied ? "Copied ✓" : "Copy Email"}
                </motion.span>
            </AnimatePresence>
        </motion.button>
    )
}

function PortfolioFooter(rawProps: any) {
    const props = { ...(PortfolioFooter as any).defaultProps, ...rawProps }
    const {
        heading = "Get in touch",
        body = "Whether you have a question, a project idea, or just want to say hello, I'd love to hear from you. Reach out and let's start a conversation.",
        email = "hi@digvijay.design",
        copyrightYear = 2026, designerName = "Digvijay",
        xUrl = "#", instagramUrl = "#", linkedinUrl = "#", githubUrl = "#",
        bg = "#0D1117", accent = VIOLET,
        showClock = true, location = "India",
    } = props

    const windowWidth = useWindowWidth()
    const isMobile = windowWidth < 640
    const isCanvas = RenderTarget.current() === RenderTarget.canvas

    const [mounted, setMounted] = useState(false)
    useEffect(() => { setMounted(true) }, [])

    const [time, setTime] = useState("")
    useEffect(() => {
        if (isCanvas || !showClock) return
        const tick = () => setTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }))
        tick(); const id = setInterval(tick, 1000); return () => clearInterval(id)
    }, [isCanvas, showClock])

    // Only render social links that actually point somewhere real.
    const links = [
        { label: "X", href: xUrl, color: BLUE },
        { label: "Instagram", href: instagramUrl, color: YELLOW },
        { label: "LinkedIn", href: linkedinUrl, color: PINK },
        { label: "GitHub", href: githubUrl, color: GREEN },
    ].filter(l => isRealUrl(l.href))

    return (
        <div role="contentinfo" style={{ width: "100%", background: bg, position: "relative", boxSizing: "border-box" }}>
            <style dangerouslySetInnerHTML={{ __html: `
                
                
            ` }} />

            <div style={{ maxWidth: 1200, margin: "0 auto", padding: isMobile ? "28px 24px 40px" : "32px 40px 56px" }}>
                {/* nav row — hidden entirely if no real links */}
                {links.length > 0 && (
                    <div style={{ display: "flex", justifyContent: "flex-end", gap: isMobile ? 18 : 28, marginBottom: isMobile ? 28 : 40, flexWrap: "wrap" }}>
                        {links.map(l => (
                            <NavLink key={l.label} label={l.label} href={l.href} color={l.color} />
                        ))}
                    </div>
                )}

                {/* heading — simple fade-in on mount, always ends up visible */}
                <motion.div
                    initial={isCanvas ? false : { opacity: 0, y: 16 }}
                    animate={mounted || isCanvas ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    style={{ fontFamily: HEADING_FONT, fontWeight: 600, fontSize: "clamp(36px, 6vw, 64px)", letterSpacing: "-0.02em", color: "#F5F3EA", marginBottom: 16 }}
                >
                    {heading}
                </motion.div>

                <p style={{ fontFamily: BODY_FONT, fontSize: 17, lineHeight: 1.6, color: "rgba(245,243,234,0.55)", maxWidth: 460, marginBottom: isMobile ? 28 : 36 }}>
                    {body}
                </p>

                {/* email + copy */}
                <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: isMobile ? 32 : 48 }}>
                    <span style={{ fontFamily: BODY_FONT, fontSize: 17, color: "#F5F3EA" }}>{email}</span>
                    <CopyEmailButton email={email} accent={accent} />
                </div>

                {/* bottom bar */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, paddingTop: 20, borderTop: "1px solid rgba(245,243,234,0.1)" }}>
                    <span style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.05em", color: "rgba(245,243,234,0.32)" }}>© {copyrightYear} {designerName}</span>
                    {showClock && time && !isMobile && (
                        <span style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.05em", color: "rgba(245,243,234,0.32)", fontVariantNumeric: "tabular-nums" }}>{location} · {time}</span>
                    )}
                </div>
            </div>
        </div>
    )
}

PortfolioFooter.defaultProps = {
    heading: "Get in touch",
    body: "Whether you have a question, a project idea, or just want to say hello, I'd love to hear from you. Reach out and let's start a conversation.",
    email: "hi@digvijay.design",
    copyrightYear: 2026,
    designerName: "Digvijay",
    xUrl: "#", instagramUrl: "#", linkedinUrl: "#", githubUrl: "#",
    bg: "#0D1117", accent: VIOLET,
    showClock: true, location: "India",
}

addPropertyControls(PortfolioFooter, {
    heading: { type: ControlType.String, title: "Heading" },
    body: { type: ControlType.String, title: "Body", displayTextArea: true },
    email: { type: ControlType.String, title: "Email" },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: VIOLET },
    bg: { type: ControlType.Color, title: "Background", defaultValue: "#0D1117" },
    designerName: { type: ControlType.String, title: "Name", defaultValue: "Digvijay" },
    copyrightYear: { type: ControlType.Number, title: "© Year", defaultValue: 2026, min: 2020, max: 2035, step: 1, displayStepper: true },
    location: { type: ControlType.String, title: "Location", defaultValue: "India" },
    showClock: { type: ControlType.Boolean, title: "Live Clock", defaultValue: true },
    xUrl: { type: ControlType.String, title: "X URL (blank to hide)", defaultValue: "#" },
    instagramUrl: { type: ControlType.String, title: "Instagram URL (blank to hide)", defaultValue: "#" },
    linkedinUrl: { type: ControlType.String, title: "LinkedIn URL", defaultValue: "#" },
    githubUrl: { type: ControlType.String, title: "GitHub URL", defaultValue: "#" },
})

function CabinetCoin({targetRef,onInserted,deckScale=1}:any) {
 const coinRef=useRef<HTMLButtonElement>(null)
 const origin=useRef({x:0,y:0})
 const dragging=useRef(false)
 const moved=useRef(false)
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const [offset,setOffset]=useState({x:0,y:0})
 const [phase,setPhase]=useState("idle")
 const [hint,setHint]=useState(false)
 useEffect(()=>{
  const el=coinRef.current
  if(!el || phase!=="idle") {setHint(false);return}
  let delay:ReturnType<typeof setTimeout>|undefined
  const observer=new IntersectionObserver(([entry])=>{
   if(delay)clearTimeout(delay)
   if(entry.isIntersecting)delay=setTimeout(()=>setHint(true),3000)
   else setHint(false)
  },{threshold:.7})
  observer.observe(el)
  return()=>{observer.disconnect();if(delay)clearTimeout(delay)}
 },[phase])
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[])
 const reset=()=>{dragging.current=false;setOffset({x:0,y:0});setPhase("idle")}
 const insert=()=>{
  if(phase==="inserted")return
  setHint(false)
  const coin=coinRef.current?.getBoundingClientRect(),slot=targetRef.current?.getBoundingClientRect()
  if(!coin||!slot){reset();return}
  dragging.current=false
  setOffset(p=>({x:p.x+slot.left+slot.width/2-coin.left-coin.width/2,y:p.y+slot.top+30-coin.top-coin.height/2}))
  setPhase("inserted");onInserted(true)
  timer.current=setTimeout(()=>{reset();onInserted(false)},2600)
 }
 return <>
 <button ref={coinRef} type="button" className="bd-drag-coin" aria-label="Insert ticket into the footer ticket slot, or press Enter to insert" title="Insert ticket below"
 style={{top:`calc(clamp(170px,20vw,240px) * ${deckScale} - 66px)`,transform:`translate(calc(-50% + ${offset.x}px),${offset.y}px) scale(${phase==="inserted"?.12:1})`,opacity:phase==="inserted"?0:1,transition:phase==="dragging"?"none":"transform .35s ease,opacity .35s ease",cursor:phase==="dragging"?"grabbing":"grab",pointerEvents:phase==="inserted"?"none":"auto"}}
 onPointerDown={e=>{if(phase==="inserted")return;e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);origin.current={x:e.clientX,y:e.clientY};moved.current=false;dragging.current=true;setPhase("dragging")}}
 onPointerMove={e=>{if(dragging.current){if(Math.hypot(e.clientX-origin.current.x,e.clientY-origin.current.y)>5)moved.current=true;setOffset({x:e.clientX-origin.current.x,y:e.clientY-origin.current.y})}}}
 onPointerUp={e=>{if(!dragging.current)return;const r=targetRef.current?.getBoundingClientRect();if(r&&e.clientX>=r.left-24&&e.clientX<=r.right+24&&e.clientY>=r.top-24&&e.clientY<=r.bottom+24)insert();else reset()}}
 onKeyDown={e=>{if(e.key==="Enter" || e.key===" "){e.preventDefault();e.stopPropagation();insert()}}}
 onPointerCancel={reset}
 onLostPointerCapture={()=>{if(dragging.current)reset()}}
 onClick={e=>{if(phase!=="inserted" && (e.detail===0 || !moved.current))insert()}}>
 <span className={phase==="idle"?"bd-coin-face bd-coin-hint":"bd-coin-face"}><span className="bd-insert-ticket-stub">DS</span><span className="bd-insert-ticket-name">TICKET</span><span className="bd-insert-ticket-bars" aria-hidden="true"/></span>
 </button>
 {hint && phase==="idle" && <div className="bd-coin-prompt" style={{top:`calc(clamp(170px,20vw,240px) * ${deckScale} - 95px)`}} role="status">INSERT TICKET BELOW</div>}
 <style dangerouslySetInnerHTML={{ __html: `
 .bd-coin-prompt{position:absolute;left:86%;transform:translateX(-50%);z-index:30;color:#ddd8cb;font:9px/1.5 'DM Mono',monospace;letter-spacing:1.3px;white-space:nowrap;pointer-events:none;animation:bd-prompt-in .3s ease both}
 .bd-coin-prompt span{display:block;font:10px/1.6 monospace;margin-top:3px;color:#775e30}
 @keyframes bd-prompt-in{from{opacity:0;translate:0 6px}to{opacity:1;translate:0 0}}
 .bd-drag-coin{position:absolute;left:86%;top:clamp(96px,12cqw,142px);z-index:25;width:62px;height:40px;padding:0;background:none;border:none;touch-action:none;user-select:none}
 .bd-coin-face{position:relative;display:grid;grid-template-columns:18px 1fr;grid-template-rows:1fr 10px;align-items:center;width:62px;height:40px;padding:4px 6px;box-sizing:border-box;border-radius:3px;border:1px solid #cda85d;background:linear-gradient(140deg,#f7dfa6,#e4bc72);box-shadow:0 3px 0 #805f30,0 5px 8px #0005;color:#59401e;font:600 7px 'DM Mono',monospace;transform:rotate(-14deg)}
 .bd-coin-face:before,.bd-coin-face:after{content:"";position:absolute;top:50%;width:8px;height:8px;transform:translateY(-50%);border-radius:50%;background:#30323a}
 .bd-coin-face:before{left:-5px}.bd-coin-face:after{right:-5px}
 .bd-insert-ticket-stub{grid-row:1 / 3;align-self:stretch;display:grid;place-items:center;border-right:1px dashed #9b733c;font-size:9px;margin-right:4px}
 .bd-insert-ticket-name{letter-spacing:.5px;text-align:center}
 .bd-insert-ticket-bars{height:7px;margin:0 2px;background:repeating-linear-gradient(90deg,#59401e 0 1px,transparent 1px 3px,#59401e 3px 5px,transparent 5px 6px)}
 .bd-coin-hint{animation:bd-coin-nudge 6s ease-in-out infinite}
 .bd-drag-coin:focus-visible{outline:2px solid #ffe49c;outline-offset:6px;border-radius:4px}
 .bd-coin-accepted{box-shadow:0 0 22px #e9b73966,inset 0 0 12px #e9b73933!important}
 .bd-coin-accepted .bd-coin-slot{border-color:#f5ca63}
 @keyframes bd-coin-nudge{0%,78%,100%{transform:rotate(-14deg) translateY(0)}82%{transform:rotate(-24deg) translateY(-4px)}86%{transform:rotate(-4deg) translateY(-4px)}90%{transform:rotate(-20deg) translateY(-2px)}94%{transform:rotate(-10deg) translateY(0)}}
 @media(prefers-reduced-motion:reduce){.bd-coin-hint{animation:none}.bd-drag-coin{transition:none!important}}
 @media(max-width:600px){.bd-drag-coin{top:104px}.bd-coin-prompt{top:178px}}
 ` }} />
 </>
}


const TICKET_REWARDS = [
 {title:"CURIOSITY CLUB",message:"You looked a little closer. That’s where the good stuff usually hides.",footer:"STAY CURIOUS.",color:"#f3c16e"},
 {title:"SIDE QUEST COMPLETE",message:"You took the scenic route through my work. Thanks for sticking around.",footer:"EXPLORATION LOOKS GOOD ON YOU.",color:"#b9dbbe"},
 {title:"PLAYER TWO",message:"Every good game is better with company. Glad you stopped by mine.",footer:"THANKS FOR PLAYING ALONG.",color:"#b8d9ed"},
 {title:"IDEA STARTER",message:"That idea you’ve been sitting on? Make the first messy version.",footer:"YOUR NEXT MOVE IS YOURS.",color:"#e8c2d5"},
 {title:"DETAIL DETECTIVE",message:"You found the little thing I hoped someone would notice. This one’s for you.",footer:"GOOD EYE, EXPLORER.",color:"#d2c8ec"},
 {title:"ONE MORE TRY",message:"A small reminder from the arcade: you can always give it another go.",footer:"KEEP A LITTLE PLAY IN YOUR DAY.",color:"#f3cead"},
]
function ArcadeTicket({code,rewardIndex}:{code:string;rewardIndex:number}) {
 const reward=TICKET_REWARDS[Math.max(0,rewardIndex)]
 return <div className="bd-ticket-dispenser" aria-label="Arcade ticket dispenser">
  <div className="bd-ticket-mouth"/>
  <div className="bd-ticket-window">
   {code && <div key={code} className="bd-arcade-ticket" style={{background:reward.color}}><div className="bd-ticket-top">BEYOND DESIGN</div><div className="bd-ticket-star" aria-hidden="true">★</div><span className="bd-ticket-unlocked">YOU UNLOCKED</span><strong>{reward.title}</strong><p className="bd-ticket-message">{reward.message}</p><div className="bd-ticket-perf"/><span className="bd-ticket-label">COLLECTOR’S SERIAL</span><span className="bd-ticket-code">{code}</span><div className="bd-ticket-barcode" aria-hidden="true"/><small>{reward.footer}</small></div>}
  </div>
  <span className="bd-ticket-sr" role="status" aria-live="polite">{code ? `${reward.title}. ${reward.message} Your collector’s serial is ${code}` : ""}</span>
  <style dangerouslySetInnerHTML={{ __html: `
  .bd-ticket-dispenser{position:absolute;right:6%;top:325px;width:194px;z-index:5}
  .bd-ticket-mouth{position:relative;z-index:2;height:12px;border:3px solid #4f5059;border-radius:4px;background:#030406;box-shadow:0 2px 1px #ffffff22,inset 0 3px 3px #000}
  .bd-ticket-window{overflow:hidden;padding:0 10px 12px;margin-top:-5px;min-height:12px}
  .bd-arcade-ticket{position:relative;padding:17px 10px 15px;background:#f3c16e;color:#382614;text-align:center;font-family:'DM Mono',monospace;box-shadow:0 7px 12px #0005;animation:bd-ticket-feed 1.35s cubic-bezier(.22,.7,.25,1) both;transform-origin:top center;border-bottom:3px dotted #745126}
  .bd-arcade-ticket:before,.bd-arcade-ticket:after{content:"";position:absolute;top:0;bottom:0;width:5px;background:radial-gradient(circle,#1e1f25 2px,transparent 2.5px) center top/5px 12px repeat-y}
  .bd-arcade-ticket:before{left:-2px}.bd-arcade-ticket:after{right:-2px}
  .bd-ticket-top{font-size:8px;letter-spacing:1.3px;border-bottom:1px solid #896333;padding-bottom:10px}
  .bd-ticket-star{font-size:26px;margin:9px 0 5px}
  .bd-ticket-unlocked{display:block;font-size:8px;letter-spacing:1.6px;margin:8px 0}
  .bd-ticket-message{font:12px/1.65 "Open Sans",sans-serif;margin:12px 2px 0}
  .bd-arcade-ticket strong{font-size:17px;line-height:1.35;letter-spacing:1px;display:block}
  .bd-ticket-perf{margin:14px -10px 12px;border-top:1px dashed #9b733c}
  .bd-ticket-label{font-size:7px;letter-spacing:1px;display:block}
  .bd-ticket-code{font-size:10px;letter-spacing:.3px;display:block;font-weight:bold;margin:7px 0 10px;overflow-wrap:anywhere}
  .bd-ticket-barcode{height:22px;margin:0 5px 9px;background:repeating-linear-gradient(90deg,#382614 0 2px,transparent 2px 4px,#382614 4px 5px,transparent 5px 8px,#382614 8px 11px,transparent 11px 13px)}
  .bd-arcade-ticket small{font-size:6px;letter-spacing:.4px}
  .bd-ticket-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  @keyframes bd-ticket-feed{0%{transform:translateY(-102%)}30%{transform:translateY(-65%)}45%{transform:translateY(-65%)}70%{transform:translateY(-24%)}80%{transform:translateY(-24%)}100%{transform:translateY(0)}}
  .bd-cabinet-front{min-height:530px}
  .bd-payment-bay{position:absolute;right:5%;top:100px;width:210px;height:405px;z-index:5}
  .bd-payment-bay .bd-coin-door{top:0;right:50px;width:110px;height:105px;gap:9px;padding-top:12px}
  .bd-payment-bay .bd-ticket-dispenser{top:120px;right:8px;width:194px;height:280px}
  .bd-ticket-window{height:305px;box-sizing:border-box}
  .bd-arcade-ticket{padding:10px 10px 9px}
  .bd-ticket-top{padding-bottom:6px}.bd-ticket-star{font-size:20px;margin:5px 0 3px}.bd-ticket-unlocked{margin:5px 0}
  .bd-ticket-message{font-size:11px;line-height:1.5;margin-top:8px}.bd-arcade-ticket strong{font-size:15px}
  .bd-ticket-perf{margin:10px -10px 8px}.bd-ticket-barcode{height:16px;margin-bottom:6px}
  .bd-cabinet-vent{display:none}
  @container(min-width:701px){.bd-cabinet-contact [role="contentinfo"] > div > div:last-child{max-width:calc(100% - 200px)}}
  @container(max-width:700px){.bd-cabinet-front{min-height:0}.bd-payment-bay{position:relative;right:auto;top:auto;width:100%;height:320px;margin:10px 0 0}.bd-payment-bay .bd-coin-door{position:absolute;left:20px;right:auto;top:0;margin:0;width:90px;height:130px}.bd-payment-bay .bd-ticket-dispenser{position:absolute;right:15px;top:0;margin:0;width:180px}.bd-ticket-window{height:305px}}
  @media(prefers-reduced-motion:reduce){.bd-arcade-ticket,.bd-coin-prompt{animation:none}}
  ` }} />
 </div>
}

function CabinetTouchMenu({deckScale,onBeyond,playSound}:{deckScale:number;onBeyond:()=>void;playSound:(sound:string)=>void}) {
 return <nav className="bd-touch-console" aria-label="Arcade navigation" style={{top:`calc(clamp(170px,20vw,240px) * ${deckScale} * .12)`,transform:`translateX(-50%) perspective(700px) rotateX(55deg) scaleY(1.15) scale(${Math.max(.72,deckScale)})`}}>
  <div className="bd-touch-heading"><span>EXPLORE</span><span className="bd-touch-led" aria-hidden="true"/></div>
  <div className="bd-touch-grid">
   <button type="button" aria-pressed={true} onClick={()=>{playSound("select");onBeyond()}}><span>01</span>Beyond Design</button>
   <a href="/playground" onClick={()=>playSound("select")}><span>02</span>AI Experiments</a>
   <a href="/origin" onClick={()=>playSound("select")}><span>03</span>About Me</a>
   <button type="button" onClick={()=>{window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}><span>04</span>Back to Top</button>
  </div>
  <style dangerouslySetInnerHTML={{ __html: `
  .bd-touch-console{position:absolute;left:50%;transform:translateX(-50%) perspective(700px) rotateX(22deg);transform-origin:center top;width:clamp(250px,28cqw,340px);z-index:12;padding:9px 12px 12px;border:3px solid #13161c;border-radius:7px;background:radial-gradient(ellipse at 50% 0%,#294257,#101d2a 80%);box-shadow:inset 0 0 14px #000a,0 1px 0 #7c7f8655,0 -2px 4px #0008;color:#d5e7ef;isolation:isolate}
  .bd-touch-console:after{content:"";position:absolute;inset:0;z-index:2;border-radius:5px;pointer-events:none;background:repeating-linear-gradient(0deg,transparent 0 2px,#0003 2px 3px);opacity:.55}
  .bd-touch-heading{display:flex;align-items:center;justify-content:space-between;font:8px/1.5 'DM Mono',monospace;letter-spacing:1.8px;color:#8aa6b7;margin-bottom:7px;padding:0 4px}
  .bd-touch-led{width:4px;height:4px;border-radius:50%;background:#a0dcbe;box-shadow:0 0 5px #8acfa4}
  .bd-touch-grid{display:grid;grid-template-columns:1fr 1fr;gap:3px}
  .bd-touch-grid a,.bd-touch-grid button{appearance:none;display:flex;align-items:center;gap:9px;min-height:52px;text-align:left;padding:10px 8px;border:1px solid #7894aa25;border-radius:2px;background:#90b4d008;color:#d5e7ef;text-decoration:none;font:12px/1.4 'DM Mono',monospace;cursor:pointer;transition:background .2s,color .2s;text-shadow:0 0 5px #88aacc44}
  .bd-touch-grid span{font-size:8px;color:#6f8a9c}
  .bd-touch-grid [aria-pressed="true"]{background:#9bc8da20;border-color:#9bc8da55;color:#f0fafb}
  .bd-touch-grid a:hover,.bd-touch-grid button:hover{background:#9bc8da28;color:#fff}
  .bd-touch-grid :focus-visible{outline:2px solid #cee5f4;outline-offset:1px}
  @container(max-width:600px){.bd-touch-console{width:180px;padding:5px 6px 7px;transform:translateX(-50%) perspective(700px) rotateX(22deg)}.bd-touch-heading{font-size:6px;margin-bottom:3px}.bd-touch-grid{gap:2px}.bd-touch-grid a,.bd-touch-grid button{font-size:11px;min-height:46px;padding:6px;gap:4px}.bd-touch-grid span{display:none}}
  @media(prefers-reduced-motion:reduce){.bd-touch-grid a,.bd-touch-grid button{transition:none}}
  ` }} />
 </nav>
}

// Kenney Interface Sounds — CC0, https://kenney.nl/assets/interface-sounds
const ARCADE_AUDIO:Record<string,string>={"move": "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAAAwAAAowAhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLC////////////////////////////////////////////AAAAAExhdmM2Mi4yOAAAAAAAAAAAAAAAACQD4wAAAAAAAAKMz0moQAAAAAAAAAAAAAAAAAD/82DEABrJJqVmYJ5cAJIAVAbgfEd+9/zqvrqRvoxz/ycjZAMXpl+r1fHreROEECOAZAFgCAAngqwkYm49ZczrUb+ICDonBA4oEATB8HwfB8EAQBAEATB8HwfB8EAQBAEATB8HwfD4IBhRwu/u/SH3CCz/pD/d/8oqap8Azm15wCBIVCoBAIkRCSJEiRmZqqqqqqmZmZmZqqqqqqn/82LEIyABGtV2MkwDmZmZmaokSJEiVPVUSJEiQUCgoKCgw0KCgoFBQUFqCgoKCgUFBQW4UFBQUCgoKC+N4cFAoKCgrgrg3/74KaFNBXBXTeuy/c3nedibi6L4VwKxFYm4/C+XxXTcX5fCAKDxvExMwJxIJ4QTECgMQTUlLXr/ZqSrf5UnGgR58X/UlFllOzsWUWWU7OzlFllVVVV0//NixDMcKQXUFHsMAdNNNVV6q6bf9URb+0qu//S02/6qqfppo/6qqf7TRV/KqbfTRV/1U2/6KqqqqaXfRVr/76v/+itP/VVXbtNNTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==", "select": "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAADgAACUgAJCQkJCQkJDU1NTU1NTVGRkZGRkZGV1dXV1dXV2dnZ2dnZ2d4eHh4eHh4iYmJiYmJiZqampqampqaq6urq6urq7y8vLy8vLzNzc3Nzc3N3t7e3t7e3u/v7+/v7+//////////AAAAAExhdmM2Mi4yOAAAAAAAAAAAAAAAACQESQAAAAAAAAlIdu2J6wAAAAAAAAAAAAAAAAD/82DEABywfpAHWhgCJTpZMsmAQJgwphxJiQ4ODkgIzSQ4sU48M3bM1aMzZMxYMu2ut338fx/H8fyHIxSYdcOD58u/LghlATD9YPggGIIAmD58Tg+CAIQQBMH3yYIO0/BAEAQBMHwfB8HwQBAEAQLg+f/5cPggCAIf/WD7////oSAABBQEBADBUPDEcarKmryJDmBr6Hdz1Gb5um3/82LEHCS7Pog3nZgB7FZnYAhjDJBkWNhiaHhhOBi1RQC3qAAiBuWBoaceu4XyBuILCvxNoatDVo5X+KCFBENHNHN/8miLEWMSKl0y//yLEWMSKl0yLxsv//8ipqovJ0TiMxSS////0looqSSWiipJJaKP////+kkXkUTFJIyBSQVFJBQIBrAwDiAABEwBIAVMAWAEQuAxGBXgdxgq//NixBkecJJAFd8wAKD+GEVgVBhZIFAYDSPxGycEx5i/AamYTEDjmCeATJgDoBcYCqAoAYCWMAaAByIAXLLlAAiztyInDFWyFFF9zMpZ0sOGCvF2cLeD+oGfWz/t/6f+r/r/7nx8zf/X2LMfvjYjDUQtM8gM0cQjTJ9NKNA0/GTCIFuMNEIwz/TyjZt5wPHsiE34BgDXPNNNWJVw2v/zYsQvKGk6OCjnuCz3t8/6aAzDNPkMXwd0+BJzsZ6OSEQIjZoobGYSSYuIxgMdiMSGHRIYYAoQJhIQBAXRUWW7UCvI4b0Pi70Cve0x33/eCCY9Dsuoqekqctc/UzavXqepXuVa1LazvZ2LuXWGSB0yxnxC9osE6P6nfr/k//9dNyBgQAgEALSgYSMYATS0I2yXOB8jW+4yjlMp2DD/82DEHSFwxiwA3/pkEwDdMElB3jDpilM52BFaMUQCMzBDwMYRBEZnkkcHByYqBuFgIDgaUJMBQELcvLDjhtNjsCxqlfaxQztrkq7Wu9rT2JUaQxEpabjud+xT/w8v/+Q683q2yj/2RdHFxUaladib6rEfs1epTRiitw4ac5csvGtdLQwRI1So5dc5r86cswKAjjBcCyMvR5QzBuL/82LEJiOhOkAU17hocy3x7TJBHHMSYGMx0TSzRDIrLA5R8iRGrEoZ4GyNJgEHmNBoYqEhiALAoGQKw9QNQdl78WK8bt6pLFjKkpIYjEs+vbpKSksbzzz/////950lJSUlJY/6/Fv/9SV7PfyNn/+V9f/u/371IgQdEpCslWCMBCjFR4yMiMlJgERFmDRWY3nCMS0V4xZyGDPlXuNo//NixCclYSY8DN+2aPXgM5sgwyWTeDLiOPNQRx818P3jCwBYMpkT3rs6SpOiezXE0xsEccwAPMWEzDg0wYFDAGHFhlhV2wLyah6mrwzDT/S7dWUxmM2f3jS2ccbmX///vGlpcjwld/yUk5Z3+iT/t//+////2+5y26LJFQIgjJQEBzn63let7uUMkYWMAGGFGAqYCIC6AwwEwBTB4P/zYsQhG0D6PBz2jMgmjQw+NMSoCoNDhyAiRo+jxsFI04AEHWhAaaDkwNDMC35VRGYw1M88nt3dKiIiMg0z8oAMmz/O/77Kfy3//vxV9H2u36NLUqv+mjroAFlsSKymdSvKIDeBn6nSZQwBEIYECzClDJJwEGBVkFvw4RMw7g3DOvTGMvsLM1AJwzXKMygK4xxMUw+OALn4YJKCY/z/82DERCgZVlB417qgUHrFNGOiMmTI6G5yRmu5DGlADjzyGWIOmQQZGNIbmFASGCoSgAFiqB4jAguUiimckAj+qRNNVBkK7VdLpX8p5m7EGhtYeB249H4lZ////uXsqKnsVNzG+EfI5v0qEQrgf/6/tmVTUfij/tBUuBgNLRNdH7MQgA4FgKmh4uJADGgAaBYYDoMJhGCXGzPIkZH/82LEMhohdjwo16jgsJIYNYIoG0iAZlKBhDQIDAGJCg2CA0IhB3EVJojSmaOg7OjV62//1P1pf84/kdv///u////+uo2gVgNc///954YYYYUlJSUlPb7UdBlisAoAEGAIAUBkOA6MAwGEwzkdTHMAzAwK5h5WZWUmVkZmRUZUQGLCgIJTaYk3MtAg4YsGGFAgCC0F1jhgHBCgCKiY//NixFkcqXpMGPbFCIuhx5f8oAAAAnIICAAghzxARv//Qf////9NbckAExDDE5eq3a+997n3v8xpZVDTtNaZ05Swz/vCCQAAjxqrcZybnGS5sxqZAPgoZYUBA0xgfMyOzVGk3Mazh6qMWh4MAUTTmSGUCAIALTJhNeo4i7T/Q9LrWdLSy21f7jZs2RJexS1tW+iTOiIlyM2/vfZvwf/zYsR2HanyUBzfBSgyCBrDPDUiakJUNE8cwIkuIhUKiaSqJE1sYoUORQilCFQM0UTTFkqIRCAhdSOVgDBVk2YxWqWxWNKmJW/KhrBoGjwNA0/EoKqBk7BqWPQVyUGvEx5Z2JQ14d8FXLO//V/8kWPf//bJVZYO1UKJUsdOLoD5MKREMh4bEBGSMNRq6tJNVYqWOnF0DZpCRFTh0oj/82DEjxpIyiwCenZU0EN//KrLLHRzVrLHIjssuZrLLKn//1WWWOhsoYGCBgYh//0GJVREwNVUGK//////9t6ErTSJSlaaaP/9AxKoMHg1VQZ//+JWmkSlpphqN00qTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/82LEtB1ZyOQASkaVqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq", "back": "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABQAAA8UAWVlZWVlZWVlZWVlZWVlZWVlZWYODg4ODg4ODg4ODg4ODg4ODg4ODrKysrKysrKysrKysrKysrKysrKzW1tbW1tbW1tbW1tbW1tbW1tbW1v//////////////////////////AAAAAExhdmM2Mi4yOAAAAAAAAAAAAAAAACQDvwAAAAAAAAPFYdJB3AAAAAAAAAAAAAAAAAD/82DEABdQAtVXQRgCA4KpubA+D4PvLlHNE4IAgCAIAmD4Pg+D4IAgCAIAMHwf8EHf8oc0A/lwIGNAPv0FAQBAEAfB8HwfBwEAQBAEAfB8HwfQIAx8HwICAIAg6J3/g+D4Ph+oEP/hjp8EFQbAgAArUbhsMbM4L5hItJK+6vJKHS0JVQSCjDeHlhKnK0M7cuTfQakszszA/OBxVq7/82LEMSqKNsjlj3gBFY0nE2ultwZkQpFfFZX75TwVl0u2GOyM625QWuG8c4izCgd5Zxc5YTZJi0SJNbFL2cprxpc6vlzjwotJb3z733rO6f0pqa1K0+9b3ndPNeEBqsIMFfruu7g5yEyZfcO4BO1o9aJRpX6/Xd/tWchmr3uj8UgxsZTP7KocgRFCjwcsSRRIkAtQ9EkuoXNKlIIi//NixBYjKj7IAYZIAOVORUacsdwlRHjJKsjNkrkShphyMUGVhpNATHaIVINoFDqREyaVOoF1iWBo48riutMtNYvqGUm3KrJxQpMpPWmrFhucF7SuNXGTntXDyjHJ7FmsqaRUNEBUNhg0ZYaihEwIzQiKGROwwMGKQgUaxPT2lqV/sY5ViDgbEgAACEACKgflrbCQACFl5LACaCQFnP/zYsQZJStumiWTaADACdAAyDcVVwU0CiiCauDpAookgOlX8EJEsBTQKKJJV/hNQV0cATUFdHAFt1f/BbRwCSheSUE9C8lAdv//4jJYSIwpKk0cJKmI9SVWSP///+MLJEeqRiPUyOjhMkyRMnJH/////JI2HaSRsTSSJY6SRLGZkXkzIvHzIvGyTEFNRTMuMTAwqqqqqqqqqqqqqqr/82DEFAAAA0gBwAAAqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo="}
// Flowerbed Fields by Zane Little Music — CC0.
// https://opengameart.org/content/flowerbed-fields-loop
const ARCADE_MUSIC = "https://opengameart.org/sites/default/files/flowerbed_fields.ogg"
function useArcadeMusic(audioRef:any, gameRef:any, shellRef:any, enabled:boolean, muted:boolean){
 const armed=useRef(false)
 const visible=useRef(false)
 const state=useRef({enabled,muted});state.current={enabled,muted}
 const start=useCallback((unmuting=false)=>{
  if(unmuting)armed.current=true
  const a=audioRef.current
  if(!armed.current || !a || !state.current.enabled || (!unmuting && state.current.muted) || !visible.current || document.hidden)return
  a.volume=.16
  void a.play().catch(()=>{})
 },[])
 useEffect(()=>{
  const a=audioRef.current,game=gameRef.current,shell=shellRef.current
  if(!enabled || !a || !game || !shell)return
  const sync=()=>{if(armed.current && visible.current && !state.current.muted && !document.hidden)start();else a.pause()}
  const observer=new IntersectionObserver(([entry])=>{visible.current=entry.isIntersecting;sync()}, {threshold:0})
  observer.observe(game)
  const interact=()=>start()
  shell.addEventListener("pointerdown",interact)
  shell.addEventListener("keydown",interact)
  document.addEventListener("visibilitychange",sync)
  return()=>{a.pause();visible.current=false;observer.disconnect();shell.removeEventListener("pointerdown",interact);shell.removeEventListener("keydown",interact);document.removeEventListener("visibilitychange",sync)}
 },[enabled,start])
 useEffect(()=>{const a=audioRef.current;if(!a)return;if(muted || !enabled)a.pause();else if(armed.current)start()},[muted,enabled,start])
 return start
}
function useArcadeAudio(){
 // Each visit requires an explicit click on the unmute control.
 const [muted,setMuted]=useState(true)
 const audio=useRef<Record<string,HTMLAudioElement>>({})
 const last=useRef(0)
 const muteRef=useRef(muted);muteRef.current=muted
 useEffect(()=>()=>{Object.values(audio.current).forEach(a=>a.pause())},[])
 useEffect(()=>{if(muted)Object.values(audio.current).forEach(a=>a.pause())},[muted])
 const play=useCallback((kind:string)=>{if(muteRef.current||typeof Audio==="undefined")return;const now=Date.now();if(kind==="move"&&now-last.current<90)return;last.current=now;try{const a=audio.current[kind]||(audio.current[kind]=new Audio(ARCADE_AUDIO[kind as keyof typeof ARCADE_AUDIO]));a.volume=.24;a.currentTime=0;void a.play().catch(()=>{})}catch{}},[])
 return {play,muted,setMuted}
}

