"use client"
// Origin personal mode: photo composition, journey and audio-only movie cues.
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { setOriginPageMode, useOriginPageMode } from "@/components/framer/OriginPageContent"

const TEMPORARY_TRACK = "https://open.spotify.com/track/3KkXRkHbMCARz0aVfEt68P"
function spotifyTrackUrl(value:string) {
 try {
  const url=new URL(value)
  const match=url.pathname.match(/(?:^|\/)track\/([a-zA-Z0-9]{22})(?:\/|$)/)
  return url.hostname==="open.spotify.com"&&match?`https://open.spotify.com/track/${match[1]}`:TEMPORARY_TRACK
 } catch {return TEMPORARY_TRACK}
}
function ListeningSticker({track,temporary}:{track:string;temporary:boolean}) {
 const url=spotifyTrackUrl(track)
 return <div className="origin-listening-sticker" aria-label="Currently listening">
  <svg className="origin-headphone-doodle" width="111" height="98" viewBox="0 0 130 115" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
   <path d="M26 65c-9-35 6-53 31-53 27-2 49 17 45 52M31 56c-4-23 6-38 28-39 20-1 36 12 36 38M27 54c-8-2-13 4-12 14l2 14c1 8 7 11 14 8l6-3-6-32-4-1Zm70 1c8-2 14 3 13 14l-2 15c-1 9-8 11-14 8l-5-3 5-33 3-1ZM24 60l4 24M101 62l-4 24M104 93c4 22-35 4-42 16"/>
   <path d="m112 24 6-3m-4 14 9-1M9 37l-5-5M62 2l1-1"/>
  </svg>
  <div className="origin-listening-player">
   <iframe src={url.replace("/track/","/embed/track/")+"?utm_source=generator&theme=0"} title="Spotify — currently listening" width="100%" height="80" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin"/>
   <div className="origin-listening-footer"><span>On my headphones{temporary?" · temporary pick":""}</span><a href={url} target="_blank" rel="noopener noreferrer">Spotify ↗</a></div>
  </div>
 </div>
}
type FramePhoto = {src:string;srcSet?:string;alt?:string}
function FrameVideo({src,poster,fit}:{src:string;poster?:string;fit:"cover"|"contain"}) {
 const video=React.useRef<HTMLVideoElement>(null)
 const [playing,setPlaying]=React.useState(false)
 const [userPaused,setUserPaused]=React.useState(false)
 const [requestedPlayback,setRequestedPlayback]=React.useState(false)
 const [failed,setFailed]=React.useState(false)
 const [reduceMotion,setReduceMotion]=React.useState(true)
 const [inView,setInView]=React.useState(false)
 React.useEffect(()=>{setFailed(false);setUserPaused(false);setRequestedPlayback(false)},[src])
 React.useEffect(()=>{
  const media=window.matchMedia("(prefers-reduced-motion: reduce)")
  const update=()=>setReduceMotion(media.matches)
  update();media.addEventListener("change",update)
  const observer=new IntersectionObserver(entries=>setInView(entries[0].isIntersecting),{threshold:.1})
  if(video.current)observer.observe(video.current)
  return()=>{media.removeEventListener("change",update);observer.disconnect()}
 },[])
 React.useEffect(()=>{
  const el=video.current
  if(!el)return
  el.muted=true;el.volume=0
  if(inView&&!userPaused&&(!reduceMotion||requestedPlayback))el.play().catch(()=>setUserPaused(true))
  else el.pause()
 },[src,inView,userPaused,reduceMotion,requestedPlayback])
 const toggle=()=>{
  const el=video.current
  if(!el)return
  el.muted=true;el.volume=0
  if(el.paused){setRequestedPlayback(true);setUserPaused(false);el.play().catch(()=>setUserPaused(true))}
  else {setUserPaused(true);el.pause()}
 }
 return <div className="origin-frame-film">
 <video ref={video} src={src} poster={poster} muted loop playsInline preload="metadata" style={{objectFit:fit}} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onVolumeChange={()=>{if(video.current){video.current.muted=true;video.current.volume=0}}} onError={()=>setFailed(true)}/>
 {!failed&&<button className="origin-frame-film-toggle" aria-label={playing?"Pause frame video":"Play frame video"} onClick={toggle}>{!playing&&<span aria-hidden="true">▷</span>}</button>}
 {failed&&<span className="origin-frame-film-error" role="status">Video couldn’t load.</span>}
 </div>
}
const SKILLS = [
 {label:"UX research",tone:"#faf6ee",tilt:"-1deg",icon:"M13 13l4 4M14 8.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Z"},
 {label:"Interaction design",tone:"#f0edff",tilt:"1deg",icon:"m5 3 10 7-5 1-2 5-3-13ZM12 13l3 4"},
 {label:"Systems thinking",tone:"#f7f7f7",tilt:"-.6deg",icon:"M7 5h6M5 7v6M15 7v6M7 15h6M3 3h4v4H3ZM13 3h4v4h-4ZM3 13h4v4H3ZM13 13h4v4h-4Z"},
 {label:"AI workflows",tone:"#fff0ed",tilt:"1.2deg",icon:"M3 4h5v5H3ZM12 11h5v5h-5ZM8 6h5v5M4 13v3h4M6 11l-2 2-2-2"},
 {label:"Prototyping",tone:"#f5effc",tilt:"-.8deg",icon:"M4 3h12v14H4ZM4 7h12M9 10l4 2-4 2Z"},
 {label:"Design systems",tone:"#faf6ee",tilt:".8deg",icon:"M3 3h6v6H3ZM12 3h5v6h-5ZM3 12h6v5H3ZM12 12h5v5h-5Z"},
]
const INTERESTS = [
 {label:"Chess",tone:"#eef5e9",tilt:"-1deg",icon:"M4 17h12M5 14h10l-1 3H6ZM7 14V9l-3-1 4-5 5 1 2 5-2 5M9 3V1M9 6h.01"},
 {label:"Marvel movies",tone:"#fff0ed",tilt:"1deg",icon:"M4 3h12v14H4ZM7 3v14M13 3v14M4 7h3M4 13h3M13 7h3M13 13h3"},
 {label:"Arcade resets",tone:"#f0edff",tilt:"-.8deg",icon:"M5 4h10l2 13H3ZM6 7h8v5H6ZM7 14h.01M12 14h2M9 8l2 2-2 1"},
 {label:"Trekking",tone:"#eef5e9",tilt:".8deg",icon:"m2 16 6-11 4 7 2-4 4 8H2ZM5.5 9.5 2.5 1.5 1.7-1M14 3V1M16 4l1-1"},
]
function SkillsPills({personal=false,onChess}:{personal?:boolean;onChess?:(event:React.MouseEvent<HTMLButtonElement>)=>void}) {
 const hintId=React.useId()
 return <section className="origin-skills" aria-label={personal?"My interests":"My skills"}>
  <div className="origin-skills-label">{personal?"My kind of downtime":"What I bring"}</div>
  <ul className="origin-skills-pills">{(personal?INTERESTS:SKILLS).map(skill=>{
   const appearance={"--pill-tone":skill.tone,"--pill-tilt":skill.tilt} as React.CSSProperties
   const label=<><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={skill.icon}/></svg>{skill.label}</>
   return personal&&skill.label==="Chess"?<li key={skill.label} className="origin-chess-pill-wrap"><button type="button" className="origin-skill-pill origin-chess-pill" style={appearance} aria-label="Challenge Digvijay on Chess.com" aria-haspopup="dialog" aria-describedby={hintId} onClick={onChess}>{label}</button><span id={hintId} className="origin-chess-hint" role="tooltip">Click for a match ↗</span></li>:<li key={skill.label} className="origin-skill-pill" style={appearance}>{label}</li>
  })}</ul>
 </section>
}
const PERSONAL_HEADING="Hi, I’m Digvijay.\nGames, trails\n& good stories."
const PERSONAL_STORY="Away from the screen, I’m usually chasing a chess win, a Marvel movie or a new trail. Arcade games are my favourite way to break a creative block."
// Rendered as raw HTML so server rendering keeps the quotes in font names intact.
// Fonts are loaded once in the site <head>, so no per-component @import.
const INTRO_CSS=`
 .origin-intro{width:100%;box-sizing:border-box;color:#171717;background:transparent;container-type:inline-size;font-family:'Schibsted Grotesk',sans-serif;position:relative;isolation:isolate}
 .origin-intro *{box-sizing:border-box}.origin-intro-inner{width:100%;max-width:1120px;margin:0 auto;padding:72px 40px 24px;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.15fr);gap:40px;align-items:center}
 .origin-mode-control{position:absolute;z-index:3;top:16px;left:50%;transform:translateX(-50%);width:100%;max-width:1120px;padding:0 40px;display:flex;justify-content:flex-end;pointer-events:none}
 .origin-mode-switch{display:inline-flex;align-items:center;gap:10px;min-height:40px;padding:4px 0 4px 8px;border:0;background:transparent;color:#3e3e3e;font:500 12px/1.4 'Schibsted Grotesk',sans-serif;cursor:pointer;pointer-events:auto}
 .origin-mode-switch:focus-visible{outline:2px solid #514276;outline-offset:5px;border-radius:6px}.origin-mode-switch[aria-disabled="true"]{cursor:wait}
 .origin-mode-track{display:block;width:42px;height:24px;padding:3px;border:1px solid #d5d5d5;border-radius:999px;background:#ededed;transition:background .25s,border-color .25s}
 .origin-mode-thumb{display:block;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0002;transition:transform .25s cubic-bezier(.22,1,.36,1)}
 .origin-mode-switch[aria-checked="true"] .origin-mode-track{background:#385d38;border-color:#385d38}.origin-mode-switch[aria-checked="true"] .origin-mode-thumb{transform:translateX(18px)}
 .origin-copy-grid{display:grid;align-self:stretch;align-items:center}.origin-copy-view{grid-area:1/1;visibility:hidden;opacity:0}.origin-copy-view[data-active="true"]{visibility:visible;opacity:1}
 .origin-mode-status{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 .origin-intro[data-transition="out"] .origin-copy-grid{animation:origin-mode-out .16s ease-in both}
 .origin-intro[data-transition="in"] .origin-copy-grid{animation:origin-mode-in .24s cubic-bezier(.22,1,.36,1) both}
 .origin-intro[data-transition="out"] .origin-intro-art{animation:origin-frame-out .16s ease-in both}
 .origin-intro[data-transition="in"] .origin-intro-art{animation:origin-frame-in .24s ease-out both}
 @keyframes origin-mode-out{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-7px)}}
 @keyframes origin-mode-in{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}
 @keyframes origin-frame-out{from{opacity:1}to{opacity:0}}
 @keyframes origin-frame-in{from{opacity:0}to{opacity:1}}
 .origin-intro-label{margin:0 0 20px;font-size:13px;line-height:1.5;letter-spacing:.08em;text-transform:uppercase;color:#666}
 .origin-intro h1{font-family:'Bricolage Grotesque',sans-serif;font-size:56px;line-height:1.08;letter-spacing:-.035em;font-weight:500;margin:0 0 24px;white-space:pre-line}
 .origin-intro h1>span{display:block}.origin-intro-name{font-family:'Schibsted Grotesk',sans-serif;font-size:26px;line-height:1.4;letter-spacing:-.02em;margin-bottom:16px}.origin-intro-create{font:inherit;color:inherit}
 .origin-intro-story{max-width:550px;margin:0;font-size:19px;line-height:1.6;color:#363636}
 .origin-intro-art{margin:0;width:100%;max-width:480px;aspect-ratio:1.25;justify-self:end;transform:translate(40px,-34px);position:relative;isolation:isolate;perspective:850px}
 .origin-photo-frame{position:absolute;top:15%;left:7%;right:1%;padding:8px;border:1px solid #d6d6d6;border-radius:3px;background:#fff;box-shadow:0 6px 18px #0000000d}
 .origin-frame-mount{position:relative;width:100%;aspect-ratio:4/3;overflow:hidden;background:#fff}
  .origin-frame-media{position:relative;width:100%;height:100%;overflow:hidden;background:#fafafa}
 .origin-frame-media>img{width:100%;height:100%;display:block}.origin-frame-empty{height:100%;display:grid;place-items:center;color:#dedede;font:500 68px/1 'Bricolage Grotesque',sans-serif}
 .origin-listening-sticker{position:absolute;width:300px;max-width:84%;left:-6%;bottom:-44px;z-index:2;transform:rotate(-5deg)}
 .origin-headphone-doodle{position:absolute;left:-27px;top:-94px;width:111px;height:98px;color:#333;transform:rotate(-15deg);pointer-events:none}
 .origin-listening-player{background:#fff;border:1px solid #e2e2df;border-radius:13px;box-shadow:0 8px 20px #00000012;overflow:hidden;padding:5px}
 .origin-listening-player iframe{display:block;width:100%;height:80px;border:0;border-radius:9px;background:#222}
 .origin-listening-footer{display:flex;align-items:center;justify-content:space-between;padding:6px 7px 2px;color:#888;font-size:9px;line-height:1.5}
 .origin-listening-footer a{color:#666;text-underline-offset:3px}.origin-listening-footer a:focus-visible{outline:2px solid #222;outline-offset:3px}
 .origin-intro[data-beyond="true"] .origin-intro-art{margin-bottom:32px}

  .origin-frame-film,.origin-frame-film video{width:100%;height:100%;display:block}.origin-frame-film-toggle{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;cursor:pointer;display:grid;place-items:center}.origin-frame-film-toggle span{display:grid;place-items:center;width:44px;height:44px;background:#fff9;border:1px solid #fff8;border-radius:50%;color:#302e2b;font-size:26px}.origin-frame-film-toggle:focus-visible{outline:2px solid #9d382c;outline-offset:-4px}.origin-frame-film-error{position:absolute;inset:0;display:grid;place-items:center;padding:16px;font-size:12px;color:#65536e;background:#fafafa}
 .origin-skills{margin-top:26px;max-width:520px}
 .origin-skills-label{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:13px;color:#555;font-size:11px;font-weight:500;line-height:1.5;letter-spacing:.07em;text-transform:uppercase}
 .origin-skills-pills{display:flex;flex-wrap:wrap;gap:10px 9px;margin:0;padding:2px;list-style:none}
 .origin-skill-pill{display:inline-flex;align-items:center;gap:8px;max-width:100%;min-height:40px;padding:10px 13px;border:1px solid #ded9d5;border-radius:999px;background:var(--pill-tone,#fff);color:#292929;font:500 13px/1.25 'Schibsted Grotesk',sans-serif;white-space:nowrap;cursor:default;transform:rotate(var(--pill-tilt,0deg));transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s,border-color .2s}
 .origin-skill-pill svg{width:17px;height:17px;flex:none}
 .origin-chess-pill-wrap{position:relative;display:flex;list-style:none}
 .origin-chess-pill{cursor:pointer}.origin-chess-pill:focus-visible{outline:2px solid #4b7131;outline-offset:4px;border-color:#2b2b2b;box-shadow:0 2px 0 #2b2b2b}
 .origin-chess-hint{position:absolute;bottom:calc(100% + 10px);left:0;z-index:4;width:max-content;max-width:220px;padding:9px 12px;border:1px solid #d6dfcf;border-radius:9px;background:#fff;color:#263120;font:500 12px/1.4 'Schibsted Grotesk',sans-serif;box-shadow:0 5px 16px #0000000d;pointer-events:none;opacity:0;visibility:hidden;transform:translateY(4px);transition:opacity .16s,transform .16s,visibility .16s}
 .origin-chess-hint:after{content:'';position:absolute;bottom:-5px;left:22px;width:8px;height:8px;background:#fff;border-right:1px solid #d6dfcf;border-bottom:1px solid #d6dfcf;transform:rotate(45deg)}
 .origin-chess-pill:focus-visible + .origin-chess-hint{opacity:1;visibility:visible;transform:translateY(0)}
 @media(hover:hover){.origin-chess-pill-wrap:hover .origin-chess-hint{opacity:1;visibility:visible;transform:translateY(0)}}
 .origin-chess-dialog{position:fixed;inset:0;margin:auto;width:calc(100vw - 40px);max-width:390px;max-height:calc(100dvh - 40px);padding:32px;border:1px solid #494a46;border-radius:16px;background:#292b27;color:#fff;box-shadow:0 24px 80px #0005;overflow:auto;font-family:'Schibsted Grotesk',sans-serif}
 .origin-chess-dialog:not([open]){display:none}
 .origin-chess-dialog::backdrop{background:#17171765;backdrop-filter:blur(4px)}
 .origin-chess-dialog h2{font:500 36px/1.1 'Bricolage Grotesque',sans-serif;letter-spacing:-.025em;margin:12px 0 14px;color:#fff}
 .origin-chess-dialog p{font-size:16px;line-height:1.55;margin:0 0 24px;color:#dcdfd8}
 .origin-chess-eyebrow{font-size:11px;letter-spacing:.05em;color:#a5d575;display:flex;align-items:center;gap:9px;padding-right:20px}
 .origin-chess-mark{font-size:25px;line-height:1;letter-spacing:0}
 .origin-chess-close{position:absolute;top:10px;right:10px;width:36px;height:36px;border:0;background:transparent;color:#dcdfd8;font-size:24px;cursor:pointer;border-radius:50%}
 .origin-chess-close:hover{background:#ffffff0d}.origin-chess-close:focus-visible{outline:2px solid #a5d575}
 .origin-chess-cta{display:block;text-align:center;padding:14px 20px;border-radius:8px;background:#81b64c;color:#18230e;font-size:15px;font-weight:500;text-decoration:none;box-shadow:0 3px 0 #537832;transition:background .15s}
 .origin-chess-cta:hover{background:#95c760}.origin-chess-cta:focus-visible,.origin-chess-profile:focus-visible{outline:2px solid #a5d575;outline-offset:4px}
 .origin-chess-profile{display:block;text-align:center;margin-top:18px;color:#dcdfd8;font-size:13px;text-underline-offset:4px}
 @media(hover:hover){.origin-skill-pill:hover{transform:translateY(-3px) rotate(0deg);border-color:#2b2b2b;box-shadow:0 2px 0 #2b2b2b}}
 @media(prefers-reduced-motion:reduce){.origin-skill-pill,.origin-mode-track,.origin-mode-thumb,.origin-chess-hint{transition:none}.origin-intro[data-transition] .origin-copy-grid,.origin-intro[data-transition] .origin-intro-art{animation:none}}

 @container(max-width:900px){.origin-intro-art{transform:translate(20px,-30px)}.origin-intro-inner{padding:72px 32px 28px;gap:28px}.origin-mode-control{padding:0 32px}.origin-intro h1{font-size:46px}.origin-intro-story{font-size:18px}}
 @container(max-width:650px){.origin-intro-inner{grid-template-columns:1fr;padding:76px 24px 20px;gap:22px}.origin-mode-control{top:14px;padding:0 24px}.origin-mode-switch{font-size:11px}.origin-intro-label{font-size:12px;margin-bottom:16px}.origin-intro-name{font-size:22px;margin-bottom:12px}.origin-intro h1{font-size:40px;margin-bottom:20px}.origin-intro-story{font-size:17px}.origin-intro-art{max-width:360px;justify-self:center;margin:12px 0 28px;transform:none}.origin-photo-frame{left:3%;right:3%}.origin-listening-sticker{width:280px;left:5%;bottom:-48px;transform:rotate(-3deg)}.origin-headphone-doodle{width:92px;height:82px;left:-16px;top:-80px}.origin-intro[data-beyond="true"] .origin-intro-art{margin-bottom:65px}}
 `
type IntroProps={frameType?:"photo"|"video";framePhoto?:FramePhoto;frameVideo?:string;frameFit?:"cover"|"contain";showSkills?:boolean;heading?:string;story?:string;personalHeading?:string;personalStory?:string;personalFrameType?:"photo"|"video";personalFramePhoto?:FramePhoto;personalFrameVideo?:string;chessUsername?:string;spotifyTrack?:string;temporaryTrack?:boolean;style?:React.CSSProperties}
/**
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 440
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function OriginIntro({heading="Hi, I’m Digvijay.\nStill curious.\nStill creating.",story="I started with drawing, found my way into tech, and came full circle through design. Today, I get to bring that same childhood curiosity to everything I make.",frameType="photo",framePhoto,frameVideo,frameFit="cover",showSkills=true,personalHeading=PERSONAL_HEADING,personalStory=PERSONAL_STORY,personalFrameType="photo",personalFramePhoto,personalFrameVideo,chessUsername="spidershelar",spotifyTrack=TEMPORARY_TRACK,temporaryTrack=true,style}:IntroProps){
 const beyond=useOriginPageMode()
 const setBeyond=setOriginPageMode
 const [requested,setRequested]=React.useState(false)
 const [phase,setPhase]=React.useState<"out"|"in"|null>(null)
 React.useEffect(()=>{setRequested(beyond)},[beyond])
 const contentId=React.useId()
 const chessDialog=React.useRef<HTMLDialogElement>(null)
 const chessTrigger=React.useRef<HTMLButtonElement|null>(null)
 const chessTitleId=React.useId()
 const chessDescriptionId=React.useId()
 const username=/^[a-zA-Z0-9_-]{1,32}$/.test(chessUsername)?chessUsername:"spidershelar"
 const openChess=(event:React.MouseEvent<HTMLButtonElement>)=>{chessTrigger.current=event.currentTarget;if(!chessDialog.current?.open)chessDialog.current?.showModal()}
 const closeChess=()=>chessDialog.current?.close()
 const finishPhase=React.useCallback(()=>{
  if(phase==="out"){setBeyond(requested);setPhase("in")}
  else if(phase==="in")setPhase(null)
 },[phase,requested])
 React.useEffect(()=>{
  if(!phase)return
  // Keep the switch usable if the tab pauses an animation or its event is lost.
  const fallback=window.setTimeout(finishPhase,phase==="out"?500:600)
  return()=>window.clearTimeout(fallback)
 },[phase,finishPhase])
 React.useEffect(()=>{
  const media=window.matchMedia("(prefers-reduced-motion: reduce)")
  const update=()=>{if(media.matches){setBeyond(requested);setPhase(null)}}
  media.addEventListener("change",update)
  return()=>media.removeEventListener("change",update)
 },[requested])
 const toggle=()=>{
  if(phase)return
  const next=!beyond
  setRequested(next)
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setBeyond(next);setPhase(null)}
  else setPhase("out")
 }
 const usePersonalMedia=beyond&&(personalFrameType==="video"?!!personalFrameVideo:!!personalFramePhoto?.src)
 const activeType=usePersonalMedia?personalFrameType:frameType
 const activePhoto=usePersonalMedia?personalFramePhoto:framePhoto
 const activeVideo=usePersonalMedia?personalFrameVideo:frameVideo
 return <header className="origin-intro" data-beyond={beyond} data-transition={phase||undefined} style={style}>
 <style dangerouslySetInnerHTML={{__html:INTRO_CSS}}/>
 <div className="origin-mode-control"><button type="button" className="origin-mode-switch" role="switch" aria-checked={requested} aria-disabled={!!phase} aria-controls={contentId} onClick={toggle}><span>Beyond the Screen</span><span className="origin-mode-track" aria-hidden="true"><span className="origin-mode-thumb"/></span></button></div>
 <div id={contentId} className="origin-intro-inner" aria-busy={!!phase}>
 <div className="origin-copy-grid" onAnimationEnd={event=>{if(event.target===event.currentTarget)finishPhase()}}>{[false,true].map(personal=><div key={String(personal)} className="origin-copy-view" data-active={personal===beyond} aria-hidden={personal!==beyond}><p className="origin-intro-label">{personal?"A little more me":"A little about me"}</p><h1>{(personal?personalHeading:heading).split("\n").map((line,i)=><span key={i} className={i===0?"origin-intro-name":i===2?"origin-intro-create":"origin-intro-curious"}>{line}</span>)}</h1><p className="origin-intro-story">{personal?personalStory:story}</p>{showSkills&&<SkillsPills personal={personal} onChess={openChess}/>}</div>)}</div>
 <figure className="origin-intro-art" aria-label="A personal photo or video frame">

 <div className="origin-photo-frame"><div className="origin-frame-mount"><div className="origin-frame-media">
  {activeType==="video"&&activeVideo?<FrameVideo key={activeVideo} src={activeVideo} poster={activePhoto?.src} fit={frameFit}/>:activeType==="photo"&&activePhoto?.src?<img src={activePhoto.src} srcSet={activePhoto.srcSet} sizes="(max-width: 650px) 90vw, 480px" alt={activePhoto.alt||"A moment from my life"} fetchPriority="high" decoding="async" style={{objectFit:frameFit}}/>:<div className="origin-frame-empty" aria-hidden="true">D</div>}
 </div></div>{beyond&&<ListeningSticker track={spotifyTrack} temporary={temporaryTrack}/>}</div>
 </figure></div>
 <span className="origin-mode-status" role="status">{beyond?"Personal page shown. My journey replaces experience and certifications.":"Professional page shown. Experience and certifications restored."}</span>
 <dialog ref={chessDialog} className="origin-chess-dialog" aria-labelledby={chessTitleId} aria-describedby={chessDescriptionId} onClose={()=>chessTrigger.current?.focus({preventScroll:true})} onClick={event=>{if(event.target===event.currentTarget){const rect=event.currentTarget.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeChess()}}}>
  <button type="button" className="origin-chess-close" aria-label="Close chess card" onClick={closeChess}>×</button>
  <span className="origin-chess-eyebrow"><span className="origin-chess-mark" aria-hidden="true">♟</span>Chess.com · @{username}</span>
  <h2 id={chessTitleId}>Your move.</h2><p id={chessDescriptionId}>Up for a match? Find me on Chess.com and send me a challenge.</p>
  <a className="origin-chess-cta" href={`https://www.chess.com/play/${encodeURIComponent(username)}`} target="_blank" rel="noopener noreferrer">Challenge me ↗</a>
  <a className="origin-chess-profile" href={`https://www.chess.com/member/${encodeURIComponent(username)}`} target="_blank" rel="noopener noreferrer">View my profile</a>
 </dialog>
 </header>
}
addPropertyControls(OriginIntro,{
 spotifyTrack:{type:ControlType.String,title:"Spotify track",defaultValue:TEMPORARY_TRACK,description:"Personal mode. Paste a Spotify track link."},
 temporaryTrack:{type:ControlType.Boolean,title:"Temporary pick",defaultValue:true},
 chessUsername:{type:ControlType.String,title:"Chess.com ID",defaultValue:"spidershelar"},
 showSkills:{type:ControlType.Boolean,title:"Skills",defaultValue:true},
 frameType:{type:ControlType.Enum,title:"Frame Type",options:["photo","video"],optionTitles:["Photo","Video"],defaultValue:"photo",displaySegmentedControl:true},
 framePhoto:{type:ControlType.ResponsiveImage,title:"Photo",description:"Photo, or a poster when using video."},
 frameVideo:{type:ControlType.File,title:"Video",allowedFileTypes:["mp4","webm","mov"],hidden:props=>props.frameType!=="video"},
 frameFit:{type:ControlType.Enum,title:"Media Fit",options:["cover","contain"],optionTitles:["Fill","Fit"],defaultValue:"cover"},
 heading:{type:ControlType.String,title:"Heading",displayTextArea:true,defaultValue:"Hi, I’m Digvijay.\nStill curious.\nStill creating."},story:{type:ControlType.String,title:"Story",displayTextArea:true,defaultValue:"I started with drawing, found my way into tech, and came full circle through design. Today, I get to bring that same childhood curiosity to everything I make."},
 personalHeading:{type:ControlType.String,title:"Personal Title",displayTextArea:true,defaultValue:PERSONAL_HEADING},
 personalStory:{type:ControlType.String,title:"Personal Story",displayTextArea:true,defaultValue:PERSONAL_STORY},
 personalFrameType:{type:ControlType.Enum,title:"Personal Type",options:["photo","video"],optionTitles:["Photo","Video"],defaultValue:"photo",displaySegmentedControl:true},
 personalFramePhoto:{type:ControlType.ResponsiveImage,title:"Personal Photo",description:"Optional. Leave empty to keep the main frame media; also used as the personal video poster."},
 personalFrameVideo:{type:ControlType.File,title:"Personal Video",allowedFileTypes:["mp4","webm","mov"],hidden:props=>props.personalFrameType!=="video"},
})
