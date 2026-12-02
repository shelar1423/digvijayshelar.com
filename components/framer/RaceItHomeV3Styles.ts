// Race It Home v3: page styles (split out of RaceItHomeV3.tsx so each file stays small).
export const CSS=`

.rh-shell{container-type:inline-size;container-name:rh;width:100%}

/* =====================================================================================
   ONE SYSTEM. Every element below uses these tokens and nothing else.
   Type roles  t1 display \xb7 t2 chapter \xb7 t3 sub-section \xb7 t4 lead/callout \xb7 t5 body/card title
               t6 caption/card copy \xb7 label 12px caps \xb7 tn big number
   Spacing     s-sec each side of a chapter rule \xb7 s-head chapter head to content
               s-block between blocks \xb7 s-group above a sub-section \xb7 s-tight heading to its content
   Surfaces    card (white, 1px rule) for sets of items \xb7 panel (grey) for grouped content
               callout (green rule, no box) for every insight and decision
   ===================================================================================== */
.rh{
--ink:#0f1111;--body:#3b4148;--muted:#697079;--line:#e6e8eb;--surf:#f5f6f7;
--green:#0C831F;--greenD:#096617;--greenT:#eef7f0;--greenL:#cfe7d4;--yellow:#F8CB46;--yellowT:#fff6d8;
--t1:36px;--t2:30px;--t3:21px;--t4:19px;--t5:16px;--t6:15px;--tn:36px;
--s-sec:48px;--s-head:28px;--s-block:28px;--s-group:64px;--s-tight:20px;
--r:16px;--r-sm:10px;--pad:20px;--g:20px;--measure:680px;
position:relative;background:#fff;color:var(--ink);font-family:'Schibsted Grotesk',system-ui,sans-serif;
-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;padding-bottom:64px
}
.rh *,.rh *::before,.rh *::after{box-sizing:border-box}
.rh :where(h1,h2,h3,p,figure,dl,dd,ul,ol,blockquote){margin:0;padding:0}
.rh img,.rh video{display:block;max-width:100%}
.rh a{color:inherit}
.rh a:focus-visible,.rh button:focus-visible{outline:3px solid var(--green);outline-offset:3px;border-radius:10px}

/* ---------- type roles ---------- */
.t-display,.rh-closing-line{font:700 var(--t1)/1.08 'Bricolage Grotesque',sans-serif;letter-spacing:-.035em;color:var(--ink)}
.t-h2{font:700 var(--t2)/1.15 'Bricolage Grotesque',sans-serif;letter-spacing:-.03em;color:var(--ink);text-wrap:balance}
.rh-sub > .t-h3,.rh-lab-copy > .t-h3,.rh-mode-head .t-h3,.rh-ai-copy > .t-h3,.rh-try-intro .t-h3,.rh-deep-title,.rh-commerce-bridge-copy .t-h2,.rh-hmw .t-take,.rh-quote blockquote{font:600 var(--t3)/1.3 'Schibsted Grotesk',sans-serif;letter-spacing:-.015em;color:var(--ink);text-wrap:balance}
.t-lead{font:400 var(--t4)/1.55 'Schibsted Grotesk',sans-serif;color:var(--body);text-wrap:pretty}
.t-take{font:500 var(--t4)/1.5 'Schibsted Grotesk',sans-serif;color:var(--ink);text-wrap:pretty}
.t-body{font:400 var(--t5)/1.65 'Schibsted Grotesk',sans-serif;color:var(--body);text-wrap:pretty}
.t-h3{font:600 var(--t5)/1.35 'Schibsted Grotesk',sans-serif;letter-spacing:-.01em;color:var(--ink)}
.t-small{font:400 var(--t6)/1.55 'Schibsted Grotesk',sans-serif;color:var(--muted)}
.t-label{font:600 var(--t6)/1.4 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.rh-kicker,.rh-take-kicker{font:700 13px/1.3 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--green)}
.rh-meta dt,.rh-research-method dt,.rh-tile-tag,.rh-measure span{font:700 13px/1.3 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.rh-index,.rh-outcome-number,.rh-lesson-n{font:700 13px/1 'Schibsted Grotesk',sans-serif;letter-spacing:.04em;color:var(--green);font-variant-numeric:tabular-nums}
.t-num{font:700 var(--tn)/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.03em;font-variant-numeric:tabular-nums;display:block;color:var(--ink)}
.t-strong{font-weight:600;color:var(--ink)}
.c-green,.c-blue{color:var(--green)}.c-muted{color:var(--muted)}.c-ink{color:var(--ink)}
.rh-src{font:600 var(--t6)/1.4 'Schibsted Grotesk',sans-serif;color:var(--green);text-decoration:none;align-self:flex-start}
.rh-src:hover{text-decoration:underline;text-underline-offset:3px}
.rh-note{font:400 14px/1.5 'Schibsted Grotesk',sans-serif;color:var(--muted)}

/* ---------- page rhythm ---------- */
.rh-layout{max-width:1200px;margin:0 auto;padding:0 var(--g)}
.rh-main{min-width:0;width:100%}
.rh-ch{margin-top:var(--s-sec);padding-top:var(--s-sec);border-top:1px solid var(--line);scroll-margin-top:80px}
.rh-ch-head{display:flex;flex-direction:column;gap:14px;margin-bottom:var(--s-head);max-width:900px}
.rh-ch-head .t-lead{max-width:var(--measure)}
.rh-eyebrow{display:flex;align-items:center;gap:12px;font:700 12px/1 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.rh-eyebrow b{color:var(--green);font-variant-numeric:tabular-nums}
.rh-eyebrow i{display:block;width:28px;height:1px;background:var(--line)}
.rh-flow{display:flex;flex-direction:column;gap:var(--s-block);min-width:0}
.rh-flow > .t-body,.rh-flow > .t-lead{max-width:var(--measure)}
.rh-sub{display:flex;flex-direction:column;gap:10px;margin-top:calc(var(--s-group) - var(--s-block));max-width:var(--measure)}
.rh-flow > .rh-sub:first-child{margin-top:0}
.rh-flow > .rh-sub + *{margin-top:calc(var(--s-tight) - var(--s-block))}
.rh-sub .t-body + .t-body{margin-top:2px}
.rh-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}

/* ---------- surfaces: card and panel ---------- */
.rh-card,.rh-person,.rh-mode,.rh-lane,.rh-ai,.rh-lesson,.rh-pattern,.rh-lab{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:var(--pad);min-width:0}
.rh-research-method,.rh-lacking,.rh-bloat,.rh-try,.rh-blinkit-card,.rh-home .rh-tile,.rh-commerce-bridge,.rh-deep{background:var(--surf);border:0;border-radius:var(--r);padding:var(--pad);min-width:0}
.rh-card .t-body,.rh-person .t-body,.rh-lesson .t-body{font-size:var(--t6);line-height:1.55}
@media (hover:hover){.rh-card,.rh-person,.rh-mode,.rh-lane,.rh-ai,.rh-lesson,.rh-pattern,.rh-lab,.rh-home .rh-tile,.rh-deep{transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}.rh-card:hover,.rh-person:hover,.rh-mode:hover,.rh-lane:hover,.rh-ai:hover,.rh-lesson:hover,.rh-pattern:hover,.rh-lab:hover,.rh-home .rh-tile:hover,.rh-deep:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(15,17,17,.08);border-color:#d4d9dc}}
.rh-reveal{opacity:0;transform:translateY(18px);transition:opacity .65s ease,transform .65s cubic-bezier(.2,.7,.2,1)}
.rh-reveal.rh-in{opacity:1;transform:none}
.rh-q.rh-reveal:nth-child(2){transition-delay:100ms}
.rh-q.rh-reveal:nth-child(3){transition-delay:200ms}
.rh-still .rh-reveal{opacity:1;transform:none;transition:none}

/* ---------- callout: one style for every insight, decision and key line ---------- */
.rh-take{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:24px;padding:4px 0}
.rh-take-copy{display:flex;flex-direction:column;gap:8px;min-width:0;max-width:var(--measure)}
.rh-ch[data-ch="03"] .rh-take-copy,.rh-ch[data-ch="09"] .rh-take-copy{max-width:none}
.rh-ch[data-ch="04"] .rh-take-copy{max-width:none}
.rh-take .rh-take-art{display:block;width:auto;height:96px;max-width:140px;object-fit:contain}
@container rh (min-width:900px){.rh-take .rh-take-art{height:132px;max-width:180px}}
.rh-ch[data-ch="12"] .rh-take .rh-take-art{height:144px;max-width:200px}
@container rh (min-width:900px){.rh-ch[data-ch="12"] .rh-take .rh-take-art{height:210px;max-width:280px}}
.rh-decision,.rh-research-conclusion{display:flex;flex-direction:column;gap:8px;border-left:3px solid var(--green);padding:4px 0 4px 20px}
.rh-decision p.t-lead,.rh-research-question{font:500 var(--t4)/1.5 'Schibsted Grotesk',sans-serif;color:var(--ink);max-width:var(--measure)}
.rh-decision p.t-lead strong{font-weight:600}
.rh-decision p.t-lead span{color:var(--body)}
.rh-research-pair{display:grid;grid-template-columns:1fr;gap:16px}
.rh-research-pair > div{padding:20px 24px;border-radius:var(--r);background:var(--surf);display:flex;flex-direction:column;gap:8px}
.rh-research-pair > div:last-child{background:var(--yellowT)}
.rh-research-pair .rh-kicker{color:var(--ink)}
.rh-research-pair p:last-child{font:500 var(--t4)/1.45 'Schibsted Grotesk',sans-serif;color:var(--ink)}
@container rh (min-width:700px){.rh-research-pair{grid-template-columns:1fr 1.3fr}}
.rh-research-finding{font:400 var(--t5)/1.6 'Schibsted Grotesk',sans-serif;color:var(--body)}
.rh-hmw{border-radius:var(--r);padding:var(--pad);background:var(--yellowT);display:flex;flex-direction:column;gap:10px}
.rh-hmw .rh-kicker{color:var(--ink)}
.hl-y,.hl-g{-webkit-box-decoration-break:clone;box-decoration-break:clone}
.hl-y{color:#8a6500}
.hl-g{color:var(--greenD)}
.rh-play-real{font:700 clamp(24px,2.6vw,32px)/1.3 'Bricolage Grotesque',sans-serif !important;letter-spacing:-.025em;color:var(--ink) !important;max-width:none}
.rh-end-line{font:600 var(--t4)/1.45 'Schibsted Grotesk',sans-serif;color:var(--ink)}

/* ---------- pills: one style ---------- */
.rh-tag,.rh-pill,.rh-chain span,.rh-cycle span,.rh-chip,.rh-match-tag,.rh-converge{display:inline-flex;align-items:center;gap:6px;font:600 14px/18px 'Schibsted Grotesk',sans-serif;color:var(--body);background:var(--surf);border-radius:99px;padding:6px 12px;white-space:nowrap}
.rh-chip-after,.rh-match-ours .rh-match-tag{background:var(--green);color:#fff}
.rh-pill i{width:7px;height:7px;border-radius:99px;flex:none}
.rh-tags,.rh-pills,.rh-chain,.rh-cycle{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.rh-chain em,.rh-cycle em{font-style:normal;color:var(--muted);font-size:13px}

/* ---------- buttons ---------- */
.rh-actions{display:flex;flex-wrap:wrap;gap:12px}
.rh-btn{display:inline-flex;align-items:center;gap:8px;font:600 15px/20px 'Schibsted Grotesk',sans-serif;border-radius:12px;padding:12px 20px;text-decoration:none;cursor:pointer;border:0;transition:background .2s ease,box-shadow .2s ease}
.rh-btn-solid{background:var(--green);color:#fff !important}
.rh-btn-solid:hover,.rh-deep:hover .rh-btn-solid{background:var(--greenD)}
.rh-btn-line{background:#fff;color:var(--ink) !important;box-shadow:inset 0 0 0 1.5px var(--line)}
.rh-btn-line:hover{box-shadow:inset 0 0 0 1.5px var(--ink)}

/* ---------- hero ---------- */
.rh-hero{max-width:1200px;margin:0 auto;padding:16px var(--g) 0}
.rh-hero-grid{display:flex;flex-direction:column;gap:32px;padding-top:32px}
.rh-hero-main{display:flex;flex-direction:column;gap:20px;min-width:0}
.rh-hero-kicker{display:inline-flex;align-items:center;gap:10px}
.rh-hero-kicker::before{content:"";width:8px;height:8px;border-radius:99px;background:var(--green)}
.rh-hero .t-display{max-width:1100px}
.rh-hero .t-lead{max-width:720px}
.rh-hero-meta{display:flex;flex-direction:column;gap:16px;border-top:1px solid var(--line);padding-top:24px}
.rh-meta{display:grid;grid-template-columns:1fr 1fr;gap:20px 16px}
.rh-meta dd{font:500 var(--t6)/1.45 'Schibsted Grotesk',sans-serif;color:var(--ink);margin-top:6px}

/* ---------- illustration beside copy ---------- */
.rh-beat{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;align-items:center}
.rh-beat-copy{display:flex;flex-direction:column;gap:12px;min-width:0;max-width:var(--measure)}
.rh-beat-copy .t-lead{font-weight:600;color:var(--ink)}
.rh-beat-art{width:100%;height:auto;max-height:260px;object-fit:contain}

/* ---------- phones ---------- */
.rh-phone{position:relative;width:100%;aspect-ratio:393/852;border-radius:10%/4.6%;overflow:hidden;background:#101010;box-shadow:0 0 0 4px #151515,0 12px 28px rgba(16,17,20,.12)}
.rh-phone-screen{position:relative;width:100%;height:100%;border-radius:inherit;overflow:hidden;background:#101010}
.rh-phone-screen > img,.rh-phone-screen > video{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:fill;transition:opacity .18s ease}
.rh-phones{display:grid;grid-template-columns:repeat(var(--m),minmax(0,1fr));gap:28px 16px;align-items:start}
.rh-fig{display:flex;flex-direction:column;align-items:center;min-width:0}
.rh-fig .rh-phone{width:min(100%,var(--pw,150px))}
.rh-fig figcaption{display:flex;flex-direction:column;gap:4px;margin-top:14px;width:min(100%,var(--pw,150px))}
.rh-fig figcaption .t-label{color:var(--ink) !important}
.rh-step-badge{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:99px;background:var(--green);color:#fff;font:700 12px/1 'Schibsted Grotesk',sans-serif;margin-bottom:14px;position:relative;z-index:1;box-shadow:0 0 0 6px #fff}
.rh-timeline{position:relative}
.rh-timeline::before{content:"";position:absolute;left:12%;right:12%;top:13px;height:2px;background:repeating-linear-gradient(90deg,var(--greenL) 0 6px,transparent 6px 12px)}

/* ---------- 01 the spark and research ---------- */
.rh-spark-scene{position:relative;justify-self:center;width:min(100%,540px);height:320px;margin:0}
.rh-spark-frame{position:absolute;left:0;top:30px;width:77%;padding:12px 12px 10px;background:#fff8e9;border:2px solid #e9bd49;border-radius:18px;box-shadow:12px 14px 0 #f8d980,0 18px 32px rgba(34,31,18,.12);transform:rotate(-2deg)}
.rh-spark-frame::after{content:"";position:absolute;inset:6px;border:1px solid rgba(150,106,20,.35);border-radius:12px;pointer-events:none}
.rh-spark-frame img{width:100%;height:auto;border-radius:9px}
.rh-spark-frame figcaption{font:500 13px/1.4 'Schibsted Grotesk',sans-serif;color:#665329;padding:9px 3px 1px}
.rh-spark-vibha{position:absolute;right:-5%;bottom:-4px;width:56%;height:100%;object-fit:contain;object-position:right bottom;filter:drop-shadow(0 10px 12px rgba(24,18,15,.12))}
@container rh (min-width:700px){.rh-spark-scene{height:410px}.rh-spark-frame{top:46px}.rh-spark-vibha{width:58%}}
@container rh (min-width:900px){.rh-spark-scene{justify-self:end;height:420px}}
.rh-disagreement{display:block;width:min(100%,560px);height:auto;margin-inline:auto;transform-origin:center;transition:filter .2s ease;cursor:default}
.rh-disagreement:hover{animation:rh-rift .5s ease-in-out 2;filter:drop-shadow(-4px 0 0 rgba(12,128,43,.23)) drop-shadow(4px 0 0 rgba(240,151,0,.28))}
@keyframes rh-rift{0%,100%{transform:translateX(0) rotate(0)}20%{transform:translateX(-4px) rotate(-.6deg)}40%{transform:translateX(4px) rotate(.6deg)}60%{transform:translateX(-3px) rotate(-.35deg)}80%{transform:translateX(3px) rotate(.35deg)}}
@media (prefers-reduced-motion:reduce){.rh-disagreement:hover{animation:none}}
.rh-vs{position:relative;display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.rh-person{display:flex;flex-direction:column;gap:12px}
.rh-person-head{display:flex;align-items:center;gap:14px}
.rh-person-head img{width:48px;height:48px;border-radius:99px;object-fit:cover;flex:none;background:var(--surf)}
.rh-person-head div{display:flex;flex-direction:column;gap:4px}
.rh-vs-badge{display:none}
.rh-research-method{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.rh-research-method dt{margin-bottom:6px}
.rh-research-method dd{font:600 var(--t5)/1.45 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.rh-survey{display:flex;flex-direction:column;gap:24px}
.rh-sbar{display:flex;height:44px;border-radius:12px;overflow:hidden;gap:3px}
.rh-seg{flex:0 0 auto;width:var(--w);display:flex;align-items:center;padding:0 12px;color:var(--si,#fff);font:700 15px/1 'Schibsted Grotesk',sans-serif;white-space:nowrap;overflow:hidden}
.rh-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.rh-stat{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;min-width:0}
.rh-stat img{width:100%;height:110px;object-fit:contain;object-position:center bottom}
.rh-stat p{font:400 var(--t6)/1.45 'Schibsted Grotesk',sans-serif;color:var(--body)}
.rh-key{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
.rh-principle{display:flex;flex-direction:column;gap:8px}
.rh-principle-art{display:flex;align-items:center;justify-content:center;width:100%;height:112px;border-radius:12px;margin-bottom:12px;overflow:hidden}
.rh-principle-art svg{display:block;width:min(100%,210px);height:100%}
.rh-principle-art--see{background:#eef7f0}
.rh-principle-art--keep{background:#fff6d8}
.rh-principle-art--play{background:#fff0df}
@container rh (max-width:699px){.rh-principle-art{height:104px}}
.rh-evi{display:flex;flex-direction:column;overflow:hidden;padding:0}
.rh-evi > img{width:100%;height:auto;background:var(--surf)}
.rh-evi-body{display:flex;flex-direction:column;gap:8px;padding:var(--pad);flex:1}
.rh-evi-body .rh-src{margin-top:auto;padding-top:6px}

/* deep dive: a panel that clearly leads out to the separate page */
.rh-deep{display:flex;flex-direction:column;align-items:flex-start;gap:20px;text-decoration:none;color:var(--ink)}
.rh-deep-copy{display:flex;flex-direction:column;gap:8px;max-width:var(--measure)}

/* ---------- 03 first prototype ---------- */
.rh-proto{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:center}
.rh-lacking{display:flex;flex-direction:column;gap:10px}
.rh-lack{display:flex;align-items:center;gap:12px;font:500 var(--t5)/1.4 'Schibsted Grotesk',sans-serif;color:var(--ink);padding:12px 14px;background:#fff;border-radius:var(--r-sm)}
.rh-lack::before{content:"\xd7";flex:none;display:grid;place-items:center;width:22px;height:22px;border-radius:99px;background:var(--surf);color:var(--muted);font:700 14px/1 'Schibsted Grotesk',sans-serif}

/* ---------- 04 control lab ---------- */
.rh-tabs-meta{display:flex;align-items:center;justify-content:space-between;margin:0 0 10px;font:500 13px/1 'Schibsted Grotesk',sans-serif;color:var(--muted)}
.rh-tabs-nav{display:flex;align-items:center;gap:10px;color:var(--ink)}
.rh-tabs-nav b{font-variant-numeric:tabular-nums}
.rh-tabs-nav button{appearance:none;width:32px;height:32px;border-radius:99px;border:1px solid var(--line);background:#fff;cursor:pointer;font:600 14px/1 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.rh-tabs-nav button:hover{border-color:var(--ink)}
.rh-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:6px;background:var(--surf);border-radius:14px}
.rh-tab{appearance:none;border:0;background:transparent;border-radius:10px;padding:10px;display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;color:var(--muted);font:600 15px/20px 'Schibsted Grotesk',sans-serif;text-align:left;transition:background .2s ease,color .2s ease}
.rh-tab:hover{color:var(--ink)}
.rh-tab i{font-style:normal;display:grid;place-items:center;width:24px;height:24px;border-radius:99px;background:#fff;color:var(--muted);font:700 11px/1 'Schibsted Grotesk',sans-serif;flex:none}
.rh-tab small{display:none}
.rh-tab[aria-selected="true"]{background:#fff;color:var(--ink);box-shadow:0 1px 4px rgba(16,17,20,.08)}
.rh-tab[aria-selected="true"] i{background:var(--green);color:#fff}
.rh-control-play{display:flex;align-items:center;gap:12px;margin:10px 0 16px;color:var(--muted);font:500 13px/1.3 'Schibsted Grotesk',sans-serif}
.rh-control-progress{height:4px;flex:1;border-radius:99px;background:var(--surf);overflow:hidden}
.rh-control-progress i{display:block;width:100%;height:100%;background:var(--green);transform:scaleX(0);transform-origin:left;animation:rh-control-timer 8s linear forwards}
.rh-control-play button{border:0;background:transparent;color:var(--green);font:700 13px/1 'Schibsted Grotesk',sans-serif;cursor:pointer;padding:4px}
@keyframes rh-control-timer{to{transform:scaleX(1)}}
.rh-lab{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;margin-top:12px;animation:rh-fade .25s ease-out}
@keyframes rh-fade{from{opacity:0}to{opacity:1}}
.rh-ba{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.rh-ba figure{display:flex;flex-direction:column;align-items:center;gap:10px;min-width:0}
.rh-ba .rh-phone{width:min(100%,220px)}
.rh-lab-copy{display:flex;flex-direction:column;gap:12px;min-width:0}
.rh-lab-copy > img{width:96px;height:auto}
.rh-lab-steps{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.rh-lab-row{display:grid;grid-template-columns:52px minmax(0,1fr);gap:12px;align-items:baseline;padding:12px 14px;border-radius:var(--r-sm);background:var(--surf)}
.rh-lab-row.now{background:var(--greenT)}
.rh-lab-row > span:first-child{font:700 11px/1.3 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase}
.rh-lab-row .t-body{font-size:var(--t6);line-height:1.5}
.rh-tab-next{grid-column:1/-1;justify-self:end;appearance:none;border:1px solid var(--line);border-radius:99px;background:#fff;color:var(--ink);padding:9px 16px;cursor:pointer;font:600 13px/1.2 'Schibsted Grotesk',sans-serif}
.rh-tab-next:hover{border-color:var(--ink)}

/* ---------- 05 two modes ---------- */
.rh-mode{display:flex;flex-direction:column;padding:0;overflow:hidden}
.rh-mode-head{display:flex;flex-direction:column;gap:10px;padding:var(--pad);border-bottom:1px solid var(--line)}
.rh-mode-body{display:flex;flex-direction:column;gap:20px;padding:var(--pad)}

/* ---------- 06 where it belongs ---------- */
.rh-seventy{display:grid;grid-template-columns:96px minmax(0,1fr);gap:20px;align-items:center}
.rh-seventy-img{width:100%;height:auto}
.rh-seventy-copy{gap:10px !important}
.rh-logos{display:flex;gap:8px;flex-wrap:wrap}
.rh-logos img{width:32px;height:32px;border-radius:8px;object-fit:cover}
.rh-collage{display:grid;grid-template-columns:1fr 1.8fr 1fr;gap:10px;align-items:center;max-width:980px}
.rh-collage img{width:100%;height:auto}
.rh-blinkit-mark{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center}
.rh-blinkit-mark strong{font:700 clamp(40px,6vw,70px)/1 'Schibsted Grotesk',sans-serif;letter-spacing:-.07em;color:var(--ink)}
.rh-blinkit-mark strong span{color:var(--green)}
.rh-blinkit-mark small{font:600 13px/1.4 'Schibsted Grotesk',sans-serif;color:var(--muted)}
.rh-sku{display:grid;grid-template-columns:minmax(0,1fr);gap:24px}
.rh-bars{display:flex;flex-direction:column;gap:12px}
.rh-bar-row{display:grid;grid-template-columns:30px minmax(0,1fr) 44px;gap:12px;align-items:center}
.rh-bar-row img{width:30px;height:30px;border-radius:8px;object-fit:cover}
.rh-bar-row b{font:700 14px/1 'Schibsted Grotesk',sans-serif;text-align:right;font-variant-numeric:tabular-nums;color:var(--muted)}
.rh-track-bar{display:block;height:14px;background:var(--surf);border-radius:99px;overflow:hidden}
.rh-bar{display:block;height:100%;border-radius:99px}
.rh-blinkit{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:center}
.rh-blinkit-card{display:flex;flex-direction:column;gap:14px}
.rh-wordmark{font:700 28px/1 'Schibsted Grotesk',sans-serif;letter-spacing:-.06em;color:var(--ink)}
.rh-wordmark span{color:var(--green)}
.rh-checks{display:flex;flex-direction:column;gap:10px}
.rh-check{display:flex;gap:10px;font:500 var(--t6)/1.5 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.rh-check::before{content:"✓";flex:none;display:grid;place-items:center;width:20px;height:20px;border-radius:99px;background:var(--greenT);color:var(--green);font:700 11px/1 'Schibsted Grotesk',sans-serif}

/* ---------- 07 overdesign and subtraction ---------- */
.rh-bloat{display:flex;flex-direction:column;gap:20px}
.rh-bloat-head{display:flex;flex-direction:column;gap:6px}
.rh-quote{display:grid;grid-template-columns:100px minmax(0,1fr);gap:20px;align-items:center;max-width:1000px}
.rh-quote img{width:100%;height:auto}
.rh-quote blockquote{font-size:clamp(24px,2.4vw,31px);line-height:1.28}
.rh-diffs{display:grid;grid-template-columns:minmax(0,1fr);border:1px solid var(--line);border-radius:var(--r);overflow:hidden}
.rh-diff{display:flex;flex-direction:column;gap:10px;padding:var(--pad)}
.rh-diff-removed{background:var(--surf)}
.rh-diff-added{background:var(--greenT)}
.rh-diff-head{display:flex;align-items:center;gap:10px;margin-bottom:2px}
.rh-diff-head i{display:grid;place-items:center;width:24px;height:24px;border-radius:99px;color:#fff;font:700 15px/1 'Schibsted Grotesk',sans-serif;font-style:normal}
.rh-diff-removed .rh-diff-head i{background:#9aa1a8}
.rh-diff-added .rh-diff-head i{background:var(--green)}
.rh-diff p{background:#fff;border-radius:var(--r-sm);padding:12px 14px;font:500 var(--t6)/1.5 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.rh-diff-removed p{color:var(--muted)}
.rh-diff s{text-decoration-color:#9aa1a8}

/* ---------- 08 home screen entry ---------- */
.rh-entry{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:center}
.rh-entry-phone{display:flex;flex-direction:column;align-items:center;gap:14px}
.rh-entry-phone .rh-phone{width:min(100%,220px)}
.rh-entry-phone figcaption{font:600 var(--t6)/1.4 'Schibsted Grotesk',sans-serif;color:var(--ink);text-align:center}
.rh-entry-side{display:flex;flex-direction:column;gap:16px;min-width:0}
.rh-home{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.rh-home .rh-tile{display:flex;flex-direction:column;gap:10px}
.rh-home .rh-decision{grid-column:1 / -1;margin-top:12px}
.rh-discovery-art{width:100%;height:190px;border-radius:12px;display:block;object-fit:contain;object-position:center;background:#f6f7f9;padding:8px}
.rh-home .rh-tile:nth-child(2) .rh-discovery-art{background:#f6f7f9}

.rh-discovery-meter{display:block;height:6px;width:100%;border-radius:99px;background:rgba(17,17,17,.08);overflow:hidden}
.rh-discovery-meter::before{content:"";display:block;height:100%;width:var(--meter);border-radius:inherit;background:#5066a2}
.rh-discovery-number .t-num{color:#304a8b}


/* ---------- 09 feel like Blinkit ---------- */
.rh-match{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start}
.rh-match figure{display:flex;flex-direction:column;align-items:center;gap:12px;min-width:0}
.rh-match-tag{white-space:normal;text-align:center;justify-content:center}
.rh-match-phone{position:relative;width:min(100%,240px)}
.rh-match-phone .rh-phone{width:100%}
.rh-match-region{position:absolute;border:2px solid var(--yellow);border-radius:6px;pointer-events:none;z-index:2;box-shadow:0 0 0 1px rgba(17,17,17,.35)}
.rh-match-region b{position:absolute;left:-10px;top:-11px;width:22px;height:22px;display:grid;place-items:center;background:var(--yellow);color:var(--ink);border-radius:50%;font:700 12px/1 'Schibsted Grotesk',sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.25)}
.rh-patterns{list-style:none;display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.rh-pattern{display:grid;grid-template-columns:28px minmax(0,1fr);gap:6px 12px;align-items:start}
.rh-pattern > i{grid-row:span 3;font-style:normal;display:grid;place-items:center;width:28px;height:28px;border-radius:99px;background:var(--yellow);color:var(--ink);font:700 13px/1 'Schibsted Grotesk',sans-serif}
.rh-ours{font:500 var(--t6)/1.5 'Schibsted Grotesk',sans-serif;color:var(--ink);margin-top:6px;padding-top:12px;border-top:1px solid var(--line)}
.rh-ours b{color:var(--green);font-weight:700}

/* ---------- 10 final campaign ---------- */
.rh-campaign-img{width:100%;height:auto;border-radius:var(--r)}
.rh-moments{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start}
.rh-arrow{display:none}
.rh-return{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:20px;font:500 var(--t6)/1.5 'Schibsted Grotesk',sans-serif;color:var(--muted);text-align:center}
.rh-return span{color:var(--green)}
.rh-commerce-bridge{display:grid;grid-template-columns:minmax(0,1fr);align-items:center;gap:16px}
.rh-commerce-bridge-copy{display:flex;flex-direction:column;gap:4px}
.rh-commerce-bridge-copy .t-lead{color:var(--green);font-weight:600}
.rh-commerce-bridge img{display:block;width:min(100%,220px);height:auto}

/* ---------- 11 business hypothesis ---------- */
.rh-outcomes{align-items:stretch}
.rh-outcome{display:flex;flex-direction:column;gap:8px}
.rh-outcome-art{display:block;width:100%;height:160px;object-fit:contain;object-position:center bottom}
.rh-outcome-rule{display:block;width:84%;height:3px;margin:4px 0 10px;background:linear-gradient(90deg,#111 0 94%,transparent 94% 96%,#111 96% 98%,transparent 98%)}
.rh-measure{margin-top:auto;padding-top:12px;border-top:1px solid var(--line);font:500 var(--t6)/1.45 'Schibsted Grotesk',sans-serif;color:var(--ink);display:flex;flex-direction:column;gap:4px}
.rh-outcomes-note{display:flex;flex-direction:column;gap:10px;max-width:var(--measure)}
.rh-outcomes-note p{font:400 var(--t5)/1.6 'Schibsted Grotesk',sans-serif;color:var(--body)}
.rh-outcomes-note a{width:max-content;max-width:100%;font:600 var(--t6)/1.4 'Schibsted Grotesk',sans-serif;color:var(--green);text-decoration:none}
.rh-outcomes-note a:hover{text-decoration:underline;text-underline-offset:3px}

/* ---------- 12 the build ---------- */
.rh-lanes{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.rh-lane{display:flex;flex-direction:column;gap:10px}
.rh-lane-head{display:flex;align-items:center;gap:10px}
.rh-lane-head .t-label{color:var(--muted)}
.rh-lane-img{width:100%;height:auto;object-fit:cover;border-radius:var(--r-sm);margin-top:auto}
.rh-lane-img.rh-plain{border-radius:0;object-fit:contain}
.rh-converge{align-self:flex-start;padding:8px 14px}
.rh-converge img{width:18px;height:18px}
.rh-converge b{display:grid;place-items:center;width:18px;height:18px;border-radius:99px;background:var(--green);color:#fff;font-size:11px}
.rh-ai{display:grid;grid-template-columns:minmax(0,1fr);gap:24px}
.rh-ai-copy{display:flex;flex-direction:column;gap:12px;min-width:0}
.rh-ai-fig{display:flex;flex-direction:column;gap:10px}
.rh-ai-img{width:100%;height:auto;object-fit:cover;border-radius:var(--r-sm)}

/* ---------- 13 prototype feedback ---------- */
.rh-test{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:start}
.rh-test-photos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;min-width:0}
.rh-test-photo{margin:0;min-width:0;border-radius:var(--r);overflow:hidden;background:var(--surf)}
.rh-test-photo img{width:100%;height:100%;max-height:360px;aspect-ratio:3/4;object-fit:cover}
.rh-quotes{display:flex;flex-direction:column;gap:12px}
.rh-q{position:relative;max-width:94%;margin:0;display:flex;flex-direction:column;gap:8px;border-radius:20px 20px 20px 5px;padding:22px 26px 20px 42px;background:#fff8e9;border:1px solid #ecd9a9;box-shadow:0 8px 24px rgba(15,17,17,.05)}
.rh-q::before{content:"“";position:absolute;left:15px;top:9px;font:700 42px/1 'Bricolage Grotesque',sans-serif;color:#c99116}
.rh-q::after{content:"";position:absolute;left:16px;bottom:-11px;width:18px;height:18px;background:inherit;border-left:1px solid #ecd9a9;border-bottom:1px solid #ecd9a9;transform:skewY(-35deg)}
.rh-q:nth-child(2)::after{left:auto;right:16px;transform:skewY(35deg)}
.rh-q.rh-reveal{transform:translateX(22px)}
.rh-q.rh-reveal:nth-child(2){transform:translateX(-22px)}
.rh-q.rh-reveal.rh-in{transform:none}
@media (prefers-reduced-motion:reduce){.rh-q.rh-reveal{transform:none}}
.rh-q:nth-child(2){align-self:flex-end;border-radius:var(--r) var(--r) 4px var(--r);background:#fff}
.rh-q p{font:400 var(--t5)/1.55 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.rh-q cite{font:600 13px/1.4 'Schibsted Grotesk',sans-serif;font-style:normal;color:var(--muted)}

/* ---------- 14 try it ---------- */
.rh-try{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;justify-items:center;background:#fff;border:1px solid var(--line)}
.rh-try-copy{display:flex;flex-direction:column;gap:16px;width:100%}
.rh-try-intro{display:flex;flex-direction:column;gap:8px}
.rh-scan{display:flex;align-items:center;gap:16px;background:#fff;border-radius:var(--r-sm);padding:14px}
.rh-scan > div{display:flex;flex-direction:column;gap:4px}
.rh-qr{width:84px;height:auto;border-radius:6px;flex:none}
.rh-where{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
.rh-where > div{background:var(--surf);border-radius:var(--r-sm);padding:14px 16px;display:flex;flex-direction:column;gap:4px}
.rh-try .rh-actions{padding-top:12px;border-top:1px solid var(--line)}

/* ---------- 15 in the end, 16 learnings, closing ---------- */
.rh-end{display:flex;flex-direction:column;gap:24px}
.rh-reflection-intro{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:center}
.rh-reflection-intro .t-body{max-width:var(--measure)}
.rh-reflection-art{display:block;width:100%;max-width:620px;height:auto;max-height:300px;object-fit:contain;justify-self:center}
@container rh (min-width:800px){.rh-reflection-intro{grid-template-columns:minmax(0,.8fr) minmax(0,1fr);gap:36px}}
.rh-end-steps{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.rh-end-steps li{position:relative;display:flex;flex-direction:column;gap:6px;border-radius:var(--r-sm);padding:18px;background:color-mix(in srgb,var(--green) calc(5% + var(--ei) * 7%),#fff)}
.rh-end-steps li:first-child{background:var(--surf)}
.rh-end-steps b{font:600 var(--t5)/1.3 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.rh-end-steps span{font:400 var(--t6)/1.45 'Schibsted Grotesk',sans-serif;color:var(--body)}
.rh-end-steps li:last-child{background:var(--green)}
.rh-end-steps li:last-child b,.rh-end-steps li:last-child span{color:#fff}
.rh-learn{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.rh-lesson{display:flex;flex-direction:column;gap:10px;position:relative;padding-top:24px}
.rh-closing{display:flex;flex-direction:column;gap:32px;margin-top:var(--s-sec);padding-top:var(--s-sec);border-top:1px solid var(--line)}
.rh-closing-main{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,290px);gap:40px;align-items:center}
.rh-closing-art{display:block;width:100%;max-height:320px;object-fit:contain;object-position:right bottom}
@container rh (max-width:699px){.rh-closing-main{grid-template-columns:1fr;gap:20px}.rh-closing-art{width:min(72%,260px);justify-self:end;max-height:230px}}
.rh-closing-line{max-width:23ch;text-wrap:balance}
.rh-closing-line .g{color:var(--green)}
.rh-closing-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding-top:24px;border-top:1px solid var(--line)}
.rh-totop{appearance:none;border:0;background:none;cursor:pointer;display:inline-flex;align-items:center;gap:10px;font:600 15px/20px 'Schibsted Grotesk',sans-serif;color:var(--ink);padding:0}
.rh-totop i{display:grid;place-items:center;width:36px;height:36px;border-radius:99px;background:var(--greenT);color:var(--green);font-style:normal;transition:background .2s ease,color .2s ease}
.rh-totop:hover i{background:var(--green);color:#fff}

/* iPhone 15 mockup for the live build (unchanged geometry) */
.hm-live-phone{--pw:250px;--bz:calc(var(--pw) * .028);position:relative;flex:none;width:var(--pw);padding:var(--bz);
background:#111;border-radius:calc((var(--pw) - 2 * var(--bz)) * .14 + var(--bz));
box-shadow:0 0 0 1.5px #111,0 0 0 3px #111,0 20px 40px rgba(20,20,20,.18)}
.hm-live-phone::before,.hm-live-phone::after{content:"";position:absolute;width:3px;border-radius:2px;background:#111}
.hm-live-phone::before{left:-6px;top:19%;height:6%;box-shadow:0 calc(var(--pw) * .16) 0 #111,0 calc(var(--pw) * .32) 0 #111}
.hm-live-phone::after{right:-6px;top:28%;height:11%}
.hm-live-screen{position:relative;width:100%;aspect-ratio:393/852;border-radius:14%/6.46%;overflow:hidden;background:#fff;isolation:isolate}
.hm-live-vp{position:absolute;top:0;left:0;width:393px;height:852px;transform-origin:0 0}
.hm-sb{position:absolute;top:0;left:0;right:0;height:54px;display:flex;align-items:center;justify-content:space-between;padding:4px 30px 0 52px;
font:600 17px/22px -apple-system,'SF Pro Text','Schibsted Grotesk',sans-serif;letter-spacing:-.2px;z-index:1}
.hm-sb-time{width:54px;text-align:center}
.hm-sb-icons{display:flex;align-items:center;gap:6px}
.hm-sb-icons svg{fill:currentColor;display:block}
.hm-sb-batt{position:relative;width:26px;height:13px;border:1.2px solid currentColor;border-radius:4px;opacity:.95;padding:1.5px;margin-left:1px}
.hm-sb-batt::after{content:"";position:absolute;right:-3.5px;top:4px;width:1.6px;height:4px;border-radius:0 1px 1px 0;background:currentColor;opacity:.5}
.hm-sb-batt i{display:block;width:78%;height:100%;border-radius:1.5px;background:currentColor}
.hm-live-page{position:absolute;top:54px;left:0;width:393px;height:798px;background:#fff}
.hm-live-page iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff}
.hm-live-loading{position:absolute;inset:0;display:grid;place-items:center;font:500 16px/22px 'Schibsted Grotesk',sans-serif;color:var(--muted)}
.hm-live-island{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:125px;height:37px;border-radius:20px;background:#000;z-index:2;pointer-events:none}
.hm-live-home{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:139px;height:5px;border-radius:3px;opacity:.85;z-index:2;pointer-events:none}

/* ---------- tablet (700px) ---------- */
@container rh (min-width:700px){
.rh{--t1:46px;--t2:34px;--t3:22px;--t4:20px;--t5:17px;--t6:16px;--tn:40px;--s-sec:64px;--s-head:36px;--s-block:32px;--s-group:72px;--s-tight:24px;--pad:24px;--g:32px}
.rh-g2{grid-template-columns:repeat(2,minmax(0,1fr))}
.rh-g3{grid-template-columns:repeat(3,minmax(0,1fr))}
.rh-grid,.rh-lanes,.rh-learn,.rh-patterns{gap:20px}
.rh-phones{grid-template-columns:repeat(var(--n),minmax(0,1fr))}
.rh-meta{grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
.rh-vs{grid-template-columns:1fr 1fr;gap:20px}
.rh-vs-badge{display:grid;place-items:center;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:99px;background:var(--green);color:#fff;font:700 14px/1 'Schibsted Grotesk',sans-serif;box-shadow:0 0 0 6px #fff;z-index:1}
.rh-research-method{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.rh-stat img{height:180px}
.rh-diffs{grid-template-columns:1fr 1fr}
.rh-where{grid-template-columns:1fr 1fr}
.rh-lanes{grid-template-columns:repeat(3,minmax(0,1fr))}
.rh-learn{grid-template-columns:repeat(2,minmax(0,1fr))}
.rh-patterns{grid-template-columns:repeat(3,minmax(0,1fr))}
.rh-commerce-bridge{grid-template-columns:minmax(0,1fr) 220px}
.rh-end-steps{grid-template-columns:repeat(4,minmax(0,1fr))}
.rh-end-steps li:not(:last-child)::after{content:"→";position:absolute;right:-9px;top:50%;transform:translateY(-50%);font:700 13px/1 sans-serif;color:var(--green);z-index:1}
.rh-deep{flex-direction:row;align-items:center;justify-content:space-between;gap:32px}
.rh-deep .rh-btn{flex:none}
}

/* ---------- desktop (900px) ---------- */
@container rh (min-width:900px){
.rh{--t1:56px;--t2:40px;--t3:24px;--t4:21px;--t5:18px;--t6:16px;--tn:48px;--s-sec:72px;--s-head:40px;--s-block:32px;--s-group:80px;--s-tight:24px;--pad:28px;--g:40px;padding-bottom:96px}
.rh-hero{padding-top:24px}
.rh-hero .hb{border-radius:24px}
.rh-hero-grid{gap:40px;padding-top:48px}
.rh-hero-main{gap:24px}
.rh-beat{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px}
.rh-beat-art{max-height:320px}
.rh-beat-flip .rh-beat-art{order:-1}
.rh-phones{gap:36px 24px}
.rh-fig .rh-phone,.rh-fig figcaption{width:min(100%,var(--pw,210px))}
.rh-proto{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:56px}
.rh-tab{padding:12px 16px;justify-content:flex-start}
.rh-tab small{display:block;font:400 13px/18px 'Schibsted Grotesk',sans-serif;color:var(--muted)}
.rh-tab span{display:flex;flex-direction:column}
.rh-lab{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center;padding:36px}
.rh-lab-copy > img{width:120px}
.rh-seventy{grid-template-columns:160px minmax(0,1fr);gap:40px}
.rh-logos img{width:40px;height:40px}
.rh-sku{grid-template-columns:260px minmax(0,1fr);gap:48px;align-items:center}
.rh-bar-row{grid-template-columns:36px minmax(0,1fr) 52px;gap:16px}
.rh-bar-row img{width:36px;height:36px}
.rh-blinkit{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px}
.rh-quote{grid-template-columns:170px minmax(0,1fr);gap:32px}
.rh-entry{grid-template-columns:260px minmax(0,1fr);gap:56px}
.rh-entry-phone .rh-phone{width:100%}
.rh-match{gap:32px;padding:0 16px}
.rh-moments{grid-template-columns:minmax(0,1fr) 32px minmax(0,1fr) 32px minmax(0,1fr);gap:8px}
.rh-arrow{display:grid;place-items:center;height:100%;padding-bottom:48px;color:var(--greenL);font-size:24px}
.rh-ai{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center;padding:36px}
.rh-ai-flip .rh-ai-fig{order:-1}
.rh-test{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:40px}
.rh-test-photo img{max-height:420px}
.rh-quotes{justify-content:center}
.rh-try{grid-template-columns:minmax(0,1fr) auto;gap:36px;padding:28px 32px;align-items:center}
.rh-qr{width:108px}
.hm-live-phone{--pw:290px}
.rh-closing{gap:40px}
}
@container rh (max-width:499px){.rh-match{grid-template-columns:1fr;gap:28px}.rh-match-phone{width:min(100%,240px)}}
@media (prefers-reduced-motion:reduce){.rh *{transition:none !important;animation:none !important}.rh-reveal{opacity:1 !important;transform:none !important}}

/* Shared surfaces, 28 September (rev 2): fewer boxes, more kinds of element, no red anywhere.
   Motion rule: the finished state is the base CSS. .rh-reveal:not(.rh-in) holds the "before" state,
   so the canvas, thumbnails and reduced motion always show the finished page. */
.rh{--blue:#213F76;--blueT:#EFF3FB;--yellowT:#FFF8DF;--greenT:#EFF8F0;--amber:#8A6500;--surf:#F4F5F7;--warm:#F6F4EF}
.rh .rh-reveal:not(.rh-in){opacity:0;transform:translateY(14px)}

/* insight: a statement with a highlighter pass, no box */
.rh .rh-take{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:28px;background:none;border:0;border-radius:0;padding:4px 0}
.rh .rh-take-copy{max-width:860px;gap:12px}
.rh .rh-take-kicker{display:inline-flex;align-items:center;gap:8px;font:700 12px/1 'Schibsted Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--amber)}
.rh .rh-take-kicker::before{content:"";width:16px;height:16px;flex:none;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M8 0l1.9 6.1L16 8l-6.1 1.9L8 16l-1.9-6.1L0 8l6.1-1.9z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M8 0l1.9 6.1L16 8l-6.1 1.9L8 16l-1.9-6.1L0 8l6.1-1.9z'/%3E%3C/svg%3E") center/contain no-repeat}
.rh .rh-take .t-take{font:600 var(--t3)/1.4 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;color:var(--ink);text-wrap:balance}
.rh-mk{--ul:#E0A800;background:linear-gradient(var(--ul),var(--ul)) no-repeat 0 100%/100% 2.5px;padding-bottom:3px;-webkit-box-decoration-break:clone;box-decoration-break:clone;transition:background-size 1.1s cubic-bezier(.6,.1,.2,1) .25s}
.rh-take.rh-reveal:not(.rh-in) .rh-mk{background-size:0% 2.5px}
.rh .rh-take.rh-reveal:not(.rh-in){opacity:1;transform:none}
.rh .rh-take .rh-take-art{height:72px;max-width:96px}
@container rh (min-width:900px){.rh .rh-take .rh-take-art{height:88px;max-width:120px}}
/* decision: green rule and a green highlighter */
.rh .rh-take-decision{border-left:3px solid var(--green);padding:6px 0 6px 24px}
.rh .rh-take-decision .rh-take-kicker{color:var(--green)}
.rh .rh-take-decision .rh-mk{--ul:var(--green)}

/* how might we: pill + a big question between two hairlines */
.rh .rh-hmw{background:none;border-radius:0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:var(--s-block) 0;gap:16px;align-items:flex-start}
.rh .rh-hmw .rh-kicker{display:inline-flex;align-items:center;gap:8px;background:var(--yellowT);color:var(--ink);box-shadow:inset 0 0 0 1px #efd78a;border-radius:99px;padding:8px 14px;font-size:12px}
.rh .rh-hmw .rh-kicker::before{content:"?";display:grid;place-items:center;width:16px;height:16px;border-radius:99px;background:var(--yellow);color:var(--ink);font-size:11px}
.rh .rh-hmw .t-take{font:600 var(--t3)/1.45 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;color:var(--ink);max-width:860px}
.rh .hl-y,.rh .hl-g{background:linear-gradient(currentColor,currentColor) no-repeat 0 100%/100% 2.5px;padding-bottom:2px;border-radius:0;transition:background-size .9s cubic-bezier(.6,.1,.2,1) .3s}
.rh .hl-y{transition-delay:.9s}
.rh-hmw.rh-reveal:not(.rh-in) .hl-y,.rh-hmw.rh-reveal:not(.rh-in) .hl-g{background-size:0% 2.5px}
.rh .rh-hmw.rh-reveal:not(.rh-in){opacity:1;transform:none}

/* research method: a spec strip, not a box */
.rh .rh-research-method{background:none;border-radius:0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:18px 0}
@container rh (min-width:700px){.rh .rh-research-method > div + div{border-left:1px solid var(--line);padding-left:20px}}

/* known → unknown bridge */
.rh .rh-research-pair{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;align-items:stretch}
.rh .rh-research-pair > div{position:relative;background:#fff;border:1px solid var(--line);padding:var(--pad) var(--pad) var(--pad) calc(var(--pad) + 40px)}
.rh .rh-research-pair > div::before{content:"✓";position:absolute;left:var(--pad);top:var(--pad);display:grid;place-items:center;width:28px;height:28px;border-radius:99px;background:var(--green);color:#fff;font:700 13px/1 'Schibsted Grotesk',sans-serif}
.rh .rh-research-pair > div:last-child{background:#fff;border:1.5px dashed #d9b030}
.rh .rh-research-pair > div:last-child::before{content:"?";background:var(--yellow);color:var(--ink)}
.rh .rh-research-pair .rh-rp-arrow{display:grid;place-items:center;padding:0;border:0;background:none;color:var(--muted);font:600 20px/1 'Schibsted Grotesk',sans-serif;transform:rotate(90deg)}
.rh .rh-research-pair .rh-rp-arrow::before{display:none}
@container rh (min-width:700px){.rh .rh-research-pair{grid-template-columns:minmax(0,1fr) 40px minmax(0,1.25fr)}.rh .rh-research-pair .rh-rp-arrow{transform:none}}

/* survey: a stacked split, then three rings that fill to their share */
.rh .rh-survey{display:flex;flex-direction:column;gap:14px;background:none;border:0;padding:0}
.rh-split-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font:700 14px/1.3 'Schibsted Grotesk',sans-serif;color:var(--ink)}
.rh-split-head span{font-weight:500;color:var(--muted)}
.rh-split{display:flex;gap:3px;height:40px;border-radius:var(--r-sm);overflow:hidden;background:#eef0f2}
.rh-split span{flex:0 0 calc(var(--w) * 1% - 3px);background:var(--c);display:flex;align-items:center;padding-left:12px;font:700 13px/1 'Schibsted Grotesk',sans-serif;color:#fff;white-space:nowrap;overflow:hidden;transform-origin:0 50%;transition:transform .9s cubic-bezier(.2,.7,.2,1) var(--d)}
.rh-split span:last-child{color:transparent}
.rh-survey.rh-reveal:not(.rh-in) .rh-split span{transform:scaleX(0)}
.rh .rh-survey.rh-reveal:not(.rh-in){opacity:1;transform:none}
.rh .rh-stats{gap:var(--g-card,16px);margin-top:4px}
.rh-survey-person{display:flex;flex-direction:column;align-items:center;text-align:center;padding:var(--pad);border:1px solid rgba(15,17,17,.06);border-radius:var(--r);gap:8px;background:var(--greenT);min-width:0;color:var(--arc)}
.rh-survey-person-1{background:var(--blueT)}
.rh-survey-person-2{background:var(--yellowT)}
.rh-survey-portrait{position:relative;width:min(100%,168px);aspect-ratio:1;margin-bottom:8px}
.rh-survey-portrait svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.rh-survey-portrait img{position:absolute;inset:9% 9% 7%;width:82%;height:84%;object-fit:contain;object-position:center bottom}
.rh-survey-number{font:700 var(--tn)/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.rh-survey-person h4{font:600 var(--t5)/1.35 'Schibsted Grotesk',sans-serif}
.rh-survey-person p{font:400 var(--t6)/1.5 'Schibsted Grotesk',sans-serif;color:var(--body)}

/* first prototype: the missing pieces, as empty slots */
.rh .rh-lacking{background:#fff;border:1.5px dashed #c9ced4}
.rh .rh-lack{background:var(--surf);transition:opacity .45s ease calc(var(--i) * 140ms + .2s),transform .45s cubic-bezier(.2,.7,.2,1) calc(var(--i) * 140ms + .2s)}
.rh .rh-lack::before{background:#fff;box-shadow:inset 0 0 0 1.5px #c9ced4}
.rh-lacking.rh-reveal:not(.rh-in) .rh-lack{opacity:0;transform:translateX(-10px)}
.rh .rh-lacking.rh-reveal:not(.rh-in){opacity:1;transform:none}
.rh .rh-bloat{background:var(--warm)}

/* control lab rows */
.rh .rh-lab{align-items:start}
.rh .rh-ba figure{gap:14px}
.rh .rh-ba figcaption{width:100%;max-width:230px;text-align:left;color:var(--body);line-height:1.55}
.rh .rh-lab-row{grid-template-columns:76px minmax(0,1fr);background:var(--surf);padding:16px 18px;gap:14px}
.rh .rh-lab-row.now{background:var(--blueT)}
.rh .rh-lab-row.now > span:first-child{color:var(--blue)}
.rh .rh-lab-row.rh-why{display:flex;flex-direction:column;gap:10px;background:var(--greenT);border-left:4px solid var(--green);padding:22px}
.rh .rh-lab-row.rh-why > span:first-child{color:var(--green);font-size:14px;text-transform:none;letter-spacing:0}
.rh .rh-lab-row.rh-why .t-body{font-weight:600;color:var(--ink);font-size:17px}
.rh .rh-fig figcaption{gap:8px}

/* modes, lanes */
.rh .rh-mode:nth-child(1){background:var(--blueT)}
.rh .rh-mode:nth-child(2){background:var(--greenT)}
.rh .rh-lane{position:relative;overflow:hidden;padding-top:calc(var(--pad) + 8px)}
.rh .rh-lane::before{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:var(--lc)}

/* lessons: an editorial list, not four more cards */
.rh .rh-learn{gap:0 40px}
.rh .rh-lesson{display:grid;grid-template-columns:36px minmax(0,1fr);gap:8px 12px;align-content:start;background:none;border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--pad) 0 8px}
.rh .rh-lesson:hover{transform:none;box-shadow:none;border-color:var(--line)}
.rh .rh-lesson .rh-lesson-n{grid-row:span 2;padding-top:4px}



/* tinted section bands: the three survey tints, used on a few chapters only */
.rh-band{border-top:0;border-radius:28px;padding:var(--s-sec) var(--pad-x,20px);margin-inline:calc(var(--pad-x,20px) * -1)}
.rh-band-blue{background:var(--blueT)}.rh-band-green{background:var(--greenT)}.rh-band-yellow{background:var(--yellowT)}
.rh-band + .rh-ch{border-top:0}
.rh-band .rh-research-pair > div,.rh-band .rh-home .rh-tile{background:#fff}
@container rh (min-width:700px){.rh-band{--pad-x:32px}}
@container rh (min-width:900px){.rh-band{--pad-x:40px}}
/* anatomy: the full screens, numbered boxes on the shared layers, one short key */
.rh .rh-match{margin-top:4px}
.rh .rh-match-tag{font-size:13px;padding:5px 10px}
.rh .rh-match-region{border-radius:8px;transition:opacity .5s ease calc(var(--k) * 180ms + .2s),transform .5s cubic-bezier(.2,.7,.2,1) calc(var(--k) * 180ms + .2s)}
.rh-match.rh-reveal:not(.rh-in) .rh-match-region{opacity:0;transform:scale(1.06)}
.rh .rh-match.rh-reveal:not(.rh-in){opacity:1;transform:none}


@container rh (max-width:600px){
 .rh .rh-stats{grid-template-columns:1fr}
 .rh-survey-person{display:grid;grid-template-columns:110px minmax(0,1fr);column-gap:18px;text-align:left;align-items:center;padding:20px}
 .rh-survey-portrait{grid-row:1 / 4;width:110px;margin:0}
 .rh-survey-person p{font-size:15px}
 .rh .rh-take{grid-template-columns:1fr!important}
 .rh .rh-take .rh-take-art{display:none}
}

/* audit fixes, 28 September */
/* 1.4.3: green kickers on tinted surfaces use the darker green (6.5:1 instead of 4.4:1) */
.rh-band .rh-kicker,.rh-band .rh-eyebrow b,.rh .rh-mode .rh-kicker,.rh .rh-bloat .rh-kicker{color:var(--greenD)}
/* pills on tinted cards: white chip + hairline so they separate from the tint */
.rh .rh-mode .rh-chain span,.rh-band .rh-tag,.rh-band .rh-pill{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(15,17,17,.12)}
/* 2.5.8: standalone text links get a 24px+ target */
.rh-src,.rh-outcomes-note a{display:inline-block;padding:3px 0}
/* phones: the three anatomy screens sit side by side instead of stacking to 1,700px */
@container rh (max-width:499px){
 .rh-match{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
 .rh-match-phone{width:100%}
 .rh .rh-match-tag{font-size:11px;line-height:1.3;padding:4px 6px;white-space:normal}
 .rh-match-region b{width:16px;height:16px;left:-7px;top:-8px;font-size:10px}
}

`;
