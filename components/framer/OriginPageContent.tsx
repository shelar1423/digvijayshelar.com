"use client"
// Origin personal mode: photo composition, journey and audio-only movie cues.
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

const MODE_EVENT = "origin-page-mode-change"
export function setOriginPageMode(personal: boolean) {
    if (typeof document === "undefined") return
    const mode = personal ? "personal" : "professional"
    if (document.documentElement.getAttribute("data-origin-mode") === mode) return
    document.documentElement.setAttribute("data-origin-mode", mode)
    window.dispatchEvent(new Event(MODE_EVENT))
}
function modeSnapshot() {
    return typeof document !== "undefined" && document.documentElement.getAttribute("data-origin-mode") === "personal"
}
function subscribeMode(listener: () => void) {
    window.addEventListener(MODE_EVENT, listener)
    return () => window.removeEventListener(MODE_EVENT, listener)
}
export function useOriginPageMode() {
    return React.useSyncExternalStore(subscribeMode, modeSnapshot, () => false)
}

// Downloaded originals are retained in assets/. These URLs are the real poster artwork.
const MOVIES = [
    {title:"The Amazing Spider-Man 2",year:"2014",poster:"https://www.sonypictures.com/sites/default/files/title-key-art/theamazingspiderman2_onesheet_1400x2100_0.jpg",cue:"I’m Spider-Man"},
    {title:"Avengers: Endgame",year:"2019",poster:"https://media.vogue.mx/photos/5cc326b7224e5635d0ca74b9/2%3A3/w_2560%2Cc_limit/avengers-endgame.jpg",cue:"Portals"},
    {title:"Spider-Man: No Way Home",year:"2021",poster:"https://www.sonypictures.com/sites/default/files/title-key-art/spidermannowayhome_onesheet_1400x2100.jpg",cue:"Arachnoverture"},
]
function MoviePosters({sources,endgameStart=100}:{sources:[string|undefined,string|undefined,string|undefined];endgameStart:number}) {
 const audio=React.useRef<HTMLAudioElement>(null)
 const current=React.useRef(-1)
 const requestId=React.useRef(0)
 const fade=React.useRef(0)
 const [playing,setPlaying]=React.useState(-1)
 const [blocked,setBlocked]=React.useState<number|null>(null)
 const [failed,setFailed]=React.useState(false)
 const fadeVolume=(target:number,after?:()=>void)=>{
  cancelAnimationFrame(fade.current)
  const el=audio.current
  if(!el)return
  const from=el.volume,start=performance.now()
  const tick=(now:number)=>{
   const progress=Math.min(1,(now-start)/160)
   el.volume=from+(target-from)*progress
   if(progress<1)fade.current=requestAnimationFrame(tick)
   else after?.()
  }
  fade.current=requestAnimationFrame(tick)
 }
 const pause=()=>{
  requestId.current++
  current.current=-1
  fadeVolume(0,()=>{audio.current?.pause();setPlaying(-1)})
 }
 const start=(index:number)=>{
  const el=audio.current,file=sources[index]
  if(!el||!file)return
  if(current.current===index&&!el.paused)return
  cancelAnimationFrame(fade.current)
  const id=++requestId.current
  current.current=index
  el.pause();el.volume=0
  setFailed(false);setBlocked(null)
  el.src=file
  const seek=()=>{
   if(id!==requestId.current)return
   const offset=index===1?Math.max(0,endgameStart):0
   if(Number.isFinite(el.duration)&&offset>=el.duration){setFailed(true);current.current=-1;el.pause();return}
   el.currentTime=offset
  }
  el.onloadedmetadata=seek
  el.play().then(()=>{
   if(id!==requestId.current){if(current.current===-1)el.pause();return}
   seek();if(current.current===-1)return
   setPlaying(index);fadeVolume(.4)
  }).catch((error:DOMException)=>{
   if(id!==requestId.current)return
   if(error.name==="NotAllowedError")setBlocked(index)
   else if(error.name!=="AbortError")setFailed(true)
  })
 }
 React.useEffect(()=>{
  const mountedAudio=audio.current
  const stop=()=>{requestId.current++;current.current=-1;cancelAnimationFrame(fade.current);audio.current?.pause();setPlaying(-1);setBlocked(null)}
  const hidden=()=>{if(document.hidden)stop()}
  window.addEventListener("blur",stop)
  document.addEventListener("visibilitychange",hidden)
  return()=>{window.removeEventListener("blur",stop);document.removeEventListener("visibilitychange",hidden);requestId.current++;cancelAnimationFrame(fade.current);if(mountedAudio){mountedAudio.pause();mountedAudio.onloadedmetadata=null;mountedAudio.removeAttribute("src");mountedAudio.load()}}
 },[])
 return <>
  <ol className="origin-movie-list" aria-label="My three favourite Marvel movies">
   {MOVIES.map((item,i)=><li key={item.title}><figure>
    <button type="button" className="origin-movie-poster" disabled={!sources[i]} aria-label={sources[i]?`Play ${item.title} soundtrack`:item.title} aria-pressed={playing===i} style={{'--poster-tilt':[-3,2,-2][i]+"deg"} as React.CSSProperties}
     onPointerEnter={event=>{if(event.pointerType!=="touch")start(i)}} onPointerLeave={event=>{if(event.pointerType!=="touch")pause()}}
     onFocus={()=>{if(window.matchMedia("(hover: hover)").matches)start(i)}} onBlur={pause} onClick={()=>{if(current.current===i&&!audio.current?.paused&&window.matchMedia("(hover: none)").matches)pause();else start(i)}}>
     <img src={item.poster} alt={item.title+" official movie poster"} width="600" height="900" loading="lazy" decoding="async"/>
    </button><figcaption>{item.title}<small>{item.year}</small></figcaption>
   </figure></li>)}
  </ol>
  <audio ref={audio} preload="none" aria-hidden="true" onPause={()=>setPlaying(-1)} onEnded={()=>{current.current=-1;setPlaying(-1)}} onError={()=>{if(current.current!==-1)setFailed(true)}}/>
  {blocked!==null&&<button className="origin-movie-sound-unlock" type="button" onClick={()=>{const el=audio.current;if(!el)return;requestId.current++;current.current=-1;el.volume=0;setBlocked(null);el.play().then(()=>el.pause()).catch(()=>setFailed(true))}}>Enable sound, then hover a poster ↗</button>}
  {failed&&<p className="origin-movie-audio-message" role="status">That audio couldn’t play.</p>}
 </>
}

function JourneyIcon({kind}: {kind: "drawing" | "tech" | "design"}) {
    return <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {kind === "drawing" ? <><path d="m5 17 1-5L16 2l4 4L10 16ZM5 17l5-1M13 5l4 4M4 21h16"/></> : kind === "tech" ? <><rect x="3" y="4" width="18" height="14" rx="2"/><path d="m9 8-3 3 3 3m6-6 3 3-3 3M9 22h6m-3-4v4"/></> : <><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M9 9v11m4-7h3m-3 3h3"/></>}
    </svg>
}

// Raw HTML in the style tag below, so server rendering keeps the quotes in font names intact.
// Fonts are loaded once in the site <head>, so no per-component @import.
const CONTENT_CSS = `
        .origin-page-content{color:#171717;font-family:'Schibsted Grotesk',sans-serif;container-type:inline-size;background:transparent}
        .origin-page-content *{box-sizing:border-box}.origin-page-content h2{font:500 32px/1.15 'Bricolage Grotesque',sans-serif;letter-spacing:-.025em;margin:0 0 28px}
        .origin-page-content p{font-size:14px;line-height:1.6;color:#626262;margin:0}
        .origin-page-kicker{font-size:10px;line-height:1.5;letter-spacing:.08em;text-transform:uppercase;color:#777;margin:0 0 10px}
        .origin-journey{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;padding:0;margin:0 0 24px;position:relative;isolation:isolate}
        .origin-journey:before{content:'';position:absolute;left:calc(100% / 6);right:calc(100% / 6);height:1px;top:31px;background:#d9d9d5;z-index:-1}
        .origin-journey li{min-width:0;position:relative;text-align:center}
        .origin-journey-icon{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 14px;background:#fff;border:1px solid #d9d9d5;border-radius:50%;color:#333}
        .origin-journey li:last-child .origin-journey-icon{border-color:#e46643;color:#d64c29}
        .origin-journey-icon svg{width:27px;height:27px}
        .origin-journey-label{display:block;font-size:15px;font-weight:500;line-height:1.4}
        .origin-journey small{display:block;font-size:11px;line-height:1.5;color:#777;margin-top:5px}
        .origin-story-note{font-size:14px;line-height:1.65;color:#626262;max-width:450px;padding:0 0 0 16px;border-left:2px solid #e46643}
        .origin-movie-list{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;padding:3px 4px 0;margin:0}
        .origin-movie-list li{min-width:0}.origin-movie-list figure{margin:0}
        .origin-movie-poster{display:block;width:100%;cursor:pointer;padding:5px;background:#fff;border:1px solid #e0e0dc;box-shadow:0 5px 14px #17171712;transform:rotate(var(--poster-tilt));transition:transform .25s ease,box-shadow .25s ease;transform-origin:center}
        .origin-movie-poster img{display:block;width:100%;height:auto;aspect-ratio:2/3;object-fit:contain;background:#eee}
        .origin-movie-list figcaption{padding-top:18px;font-size:11px;font-weight:500;line-height:1.5;color:#333}
        .origin-movie-list figcaption small{display:block;font-size:10px;font-weight:400;color:#888;margin-top:4px}
        .origin-movie-poster:focus-visible{outline:2px solid #222;outline-offset:5px;transform:translateY(-5px) rotate(0deg)}
        .origin-movie-poster:disabled{cursor:default;opacity:1}
        .origin-movie-sound-unlock{display:block;margin:18px 0 0;padding:8px 12px;border:1px solid #e2e2df;border-radius:999px;background:#fff;color:#555;font:500 11px/1.4 'Schibsted Grotesk',sans-serif;cursor:pointer}
        .origin-movie-sound-unlock:focus-visible{outline:2px solid #222;outline-offset:3px}
        .origin-page-content .origin-movie-audio-message{font-size:11px;margin-top:10px}
        .origin-page-gallery,.origin-page-closing{text-align:center}.origin-page-gallery h2,.origin-page-closing h2{font:600 48px/1.2 'Clash Display',sans-serif;letter-spacing:normal;margin:0;max-width:900px;margin-inline:auto}
        .origin-page-story,.origin-page-movies{animation:origin-page-reveal .24s ease-out both}
        @keyframes origin-page-reveal{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
        @media(hover:hover){.origin-movie-list li:hover .origin-movie-poster{transform:translateY(-5px) rotate(0deg);box-shadow:0 10px 22px #17171718}}
        @media(prefers-reduced-motion:reduce){.origin-page-story,.origin-page-movies{animation:none}.origin-movie-poster{transition:none}}
        @container(max-width:480px){.origin-page-content h2{font-size:28px}.origin-page-gallery h2,.origin-page-closing h2{font-size:30px}.origin-movie-list{gap:11px}.origin-journey-icon{width:56px;height:56px}.origin-journey:before{top:27px}}
        @container(max-width:300px){.origin-journey-icon{width:48px;height:48px}.origin-journey:before{top:23px}.origin-journey small{font-size:10px}.origin-movie-list{gap:8px}.origin-movie-poster{padding:3px}.origin-movie-list figcaption{font-size:10px}}
        `

type ContentProps = {
    section?: "reset" | "story" | "movies" | "gallery" | "closing"
    spiderAudio?: string
    endgameAudio?: string
    noWayHomeAudio?: string
    endgameStart?: number
    professionalTitle?: string
    style?: React.CSSProperties
}
/**
 * @framerIntrinsicWidth 520
 * @framerIntrinsicHeight 420
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function OriginPageContent({section="story", professionalTitle="PHASES OF MY LIFE", spiderAudio, endgameAudio, noWayHomeAudio, endgameStart=100, style}: ContentProps) {
    const personal = useOriginPageMode()
    const journey = section === "story" || section === "reset"
    const personalSection = journey || section === "movies"
    const titleId = React.useId()
    if (!personal && personalSection) return null
    return <section className={`origin-page-content origin-page-${journey?"story":section}`} aria-labelledby={titleId} data-personal={personal} style={{...style,width:"100%",boxSizing:"border-box"}}>
        <style dangerouslySetInnerHTML={{__html: CONTENT_CSS}}/>
        {journey ? <>
            <div className="origin-page-kicker">Where it all started</div><h2 id={titleId}>A small full circle.</h2>
            <ol className="origin-journey" aria-label="My journey from drawing through technology to design">
                {([['drawing','Drawing','The beginning'],['tech','Tech','A new curiosity'],['design','Design','Both, together']] as const).map(([kind,label,note])=><li key={kind}><span className="origin-journey-icon"><JourneyIcon kind={kind}/></span><span className="origin-journey-label">{label}</span><small>{note}</small></li>)}
            </ol>
            <div className="origin-story-note">Drawing came first. Tech opened new doors. Design brought both together.</div>

        </> : section === "movies" ? <>
            <div className="origin-page-kicker">Movie night favourites</div><h2 id={titleId}>My Marvel top three.</h2>
            <MoviePosters sources={[spiderAudio,endgameAudio,noWayHomeAudio]} endgameStart={endgameStart}/>
        </> : <h2 id={titleId}>{professionalTitle}</h2>}
    </section>
}
addPropertyControls(OriginPageContent, {
    spiderAudio:{type:ControlType.File,title:"Spider-Man audio",allowedFileTypes:["mp3","m4a","wav","ogg"],hidden:p=>p.section!=="movies"},
    endgameAudio:{type:ControlType.File,title:"Endgame audio",allowedFileTypes:["mp3","m4a","wav","ogg"],hidden:p=>p.section!=="movies"},
    noWayHomeAudio:{type:ControlType.File,title:"No Way Home audio",allowedFileTypes:["mp3","m4a","wav","ogg"],hidden:p=>p.section!=="movies"},
    endgameStart:{type:ControlType.Number,title:"Endgame start",defaultValue:100,min:0,max:600,unit:"s",description:"100 seconds = 1:40. Set 0 for an already-trimmed clip.",hidden:p=>p.section!=="movies"},
    section:{type:ControlType.Enum,title:"Section",options:["story","movies","gallery","closing"],optionTitles:["Journey","Marvel favourites","Gallery title","Closing"],defaultValue:"gallery"},
    professionalTitle:{type:ControlType.String,title:"Title",defaultValue:"PHASES OF MY LIFE",hidden:p=>p.section==="story"||p.section==="movies"},
})
