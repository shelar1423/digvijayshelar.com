"use client"
// Race It Home: the research deep dive as ONE responsive component.
// Replaces the canvas-built page, whose phone breakpoint was a scaled copy of the desktop
// (6px body text below 1440px). Same 16 sections, same copy, same order; the layout reflows
// from phone to desktop with container queries.
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

const FU = "/media/images/"
const img = (id: string) => FU + id

const CSS = `

.rr{--ink:#17181c;--ink2:#26272c;--muted:#5d616b;--line:#e3e6eb;--green:#0c831f;--green-bg:#eef7ef;--green-line:#cfe7d2;--yellow-bg:#fdf8ea;--yellow-line:#f5e9c4;--bg:#f9fbfe;--card:#fff;--blue:#0b5fd0;
  container-type:inline-size;container-name:rr;width:100%;background:var(--bg);color:var(--ink);font-family:"Schibsted Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.rr *{box-sizing:border-box}
.rr-in{max-width:1160px;margin:0 auto;padding:28px 20px 96px}
@container rr (min-width:700px){.rr-in{padding:40px 40px 140px}}
@container rr (min-width:1100px){.rr-in{padding:48px 0 160px}}
.rr p{margin:0}
.rr a{color:inherit}
.rr-back{display:inline-flex;align-items:center;gap:6px;padding:6px 12px 6px 8px;border:1px solid var(--line);border-radius:999px;background:#fff;font:600 13px/1 "Schibsted Grotesk",sans-serif;text-decoration:none;color:var(--ink)}
.rr-back:hover{border-color:var(--green)}
.rr-kicker{font:700 12px/1.3 "Schibsted Grotesk",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--green)}
.rr-label{font:700 11px/1.35 "Schibsted Grotesk",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2)}
.rr-h1{font:800 clamp(30px,7cqi,52px)/1.08 "Bricolage Grotesque",sans-serif;letter-spacing:-.02em;margin:10px 0 0}
.rr-h2{font:700 clamp(26px,5.2cqi,40px)/1.12 "Bricolage Grotesque",sans-serif;letter-spacing:-.02em;margin:0}
.rr-lead{font:400 clamp(17px,2.4cqi,20px)/1.55 "Schibsted Grotesk",sans-serif;color:var(--ink2);max-width:720px}
.rr-body{font:400 16px/1.55 "Schibsted Grotesk",sans-serif;color:var(--ink2)}
.rr-small{font:400 14px/1.5 "Schibsted Grotesk",sans-serif;color:var(--muted)}
.rr-strong{font-weight:700;color:var(--ink)}
.rr-mast{display:flex;flex-direction:column;gap:18px;padding-bottom:12px}
.rr-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 20px;margin-top:8px;padding-top:18px;border-top:1px solid var(--line)}
@container rr (min-width:700px){.rr-meta{grid-template-columns:repeat(4,minmax(0,1fr))}}
.rr-meta dt{font:700 11px/1.3 "Schibsted Grotesk",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 6px}
.rr-meta dd{margin:0;font:500 15px/1.4 "Schibsted Grotesk",sans-serif;color:var(--ink)}
.rr-sec{display:flex;flex-direction:column;gap:22px;padding-top:72px}
@container rr (min-width:700px){.rr-sec{padding-top:110px;gap:26px}}
.rr-head{display:flex;flex-direction:column;gap:12px}
.rr-num{display:flex;align-items:center;gap:10px;font:700 13px/1 "Schibsted Grotesk",sans-serif;color:var(--green)}
.rr-num::before{content:"";width:22px;height:2px;background:var(--green)}
.rr-changed{padding:18px 20px;border:1px solid var(--green-line);border-radius:14px;background:var(--green-bg)}
.rr-changed p:last-child{font:600 17px/1.5 "Schibsted Grotesk",sans-serif;color:var(--ink);margin-top:6px}
.rr-tl{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.rr-tl>div{display:grid;grid-template-columns:72px minmax(0,1fr);gap:4px 16px;padding:14px 0;border-bottom:1px solid var(--line)}
.rr-tl b{font:700 22px/1.2 "Bricolage Grotesque",sans-serif;color:var(--green);grid-row:span 2}
.rr-tl span{font:700 16px/1.35 "Schibsted Grotesk",sans-serif}
.rr-tl small{font:400 15px/1.5 "Schibsted Grotesk",sans-serif;color:var(--ink2)}
@container rr (min-width:760px){.rr-tl>div{grid-template-columns:110px 220px minmax(0,1fr);align-items:baseline}.rr-tl b{grid-row:auto}}
.rr-stats{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
@container rr (min-width:600px){.rr-stats{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}}
.rr-stat{border-top:2px solid var(--green);padding-top:12px;display:flex;flex-direction:column;gap:6px}
.rr-stat b{font:800 clamp(30px,5cqi,40px)/1 "Bricolage Grotesque",sans-serif;color:var(--green)}
.rr-stat a{font:600 14px/1.3 "Schibsted Grotesk",sans-serif;color:var(--blue);text-decoration:none}
.rr-two{display:grid;grid-template-columns:minmax(0,1fr);gap:18px}
@container rr (min-width:700px){.rr-two{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}}
.rr-two>div{border-top:1px solid var(--ink);padding-top:12px;display:flex;flex-direction:column;gap:6px}
.rr-chart{display:flex;flex-direction:column;gap:10px}
.rr-bar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;align-items:center}
.rr-bar>span{font:500 15px/1.35 "Schibsted Grotesk",sans-serif;color:var(--ink2)}
.rr-bar>em{font:700 14px/1 "Schibsted Grotesk",sans-serif;font-style:normal;color:var(--ink);white-space:nowrap}
.rr-bar.is-top>em,.rr-bar.is-top>span{color:var(--green);font-weight:700}
.rr-track{grid-column:1/-1;height:10px;border-radius:99px;background:#e9ecf1;overflow:hidden}
.rr-fill{height:100%;border-radius:99px;background:var(--ink)}
.rr-bar.is-top .rr-fill{background:var(--green)}
@container rr (min-width:760px){.rr-bar{grid-template-columns:300px minmax(0,1fr) 110px}.rr-track{grid-column:auto}.rr-bar>em{text-align:right}}
.rr-flow{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;align-items:stretch}
.rr-flow>div{padding:16px 18px;border:1px solid var(--line);border-radius:14px;background:#fff;display:flex;flex-direction:column;gap:6px}
.rr-flow>i{font-style:normal;text-align:center;color:var(--green);font-weight:700;transform:rotate(90deg)}
.rr-flow>div.is-end{border-color:var(--green-line);background:var(--green-bg)}
.rr-flow b.big{font:800 30px/1 "Bricolage Grotesque",sans-serif;color:var(--green)}
@container rr (min-width:760px){.rr-flow{grid-template-columns:minmax(0,1fr) 24px minmax(0,1fr) 24px minmax(0,1fr);align-items:center}.rr-flow>i{transform:none}.rr-flow>div{height:100%}}
.rr-split{display:flex;height:44px;border-radius:10px;overflow:hidden}
.rr-split>span{display:flex;align-items:center;justify-content:center;font:700 14px/1 "Schibsted Grotesk",sans-serif;color:#fff;min-width:0;overflow:hidden}
.rr-legend{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.rr-legend>div{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:4px 10px;align-items:baseline;padding:12px 0;border-bottom:1px solid var(--line)}
.rr-legend i{width:12px;height:12px;border-radius:3px;display:block;transform:translateY(1px)}
.rr-legend b{font:700 15px/1.35 "Schibsted Grotesk",sans-serif}
.rr-legend em{font:600 14px/1.35 "Schibsted Grotesk",sans-serif;font-style:normal;text-align:right;white-space:nowrap}
.rr-legend small{grid-column:2/-1;font:400 14px/1.45 "Schibsted Grotesk",sans-serif;color:var(--muted)}
@container rr (min-width:760px){.rr-legend>div{grid-template-columns:14px 200px 140px minmax(0,1fr)}.rr-legend em{text-align:left}.rr-legend small{grid-column:auto}}
.rr-quotes{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
@container rr (min-width:700px){.rr-quotes{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}}
.rr-quote{padding:20px;border:1px solid var(--line);border-left:3px solid var(--green);border-radius:12px;background:#fff;display:flex;flex-direction:column;gap:10px}
.rr-quote blockquote{margin:0;font:700 18px/1.4 "Schibsted Grotesk",sans-serif;color:var(--ink)}
.rr-img{cursor:zoom-in;display:block;width:100%;height:auto;border-radius:14px;border:1px solid var(--line);background:#fff}
.rr-phones{display:grid;grid-template-columns:minmax(0,1fr);gap:28px}
@container rr (min-width:600px){.rr-phones{grid-template-columns:repeat(2,minmax(0,1fr))}}
.rr-phone{display:flex;flex-direction:column;gap:10px}
.rr-phone img{display:block;width:100%;max-width:240px;height:auto;border-radius:26px;border:6px solid #111;background:#111;align-self:center}
@container rr (min-width:600px){.rr-phone img{align-self:flex-start}}
.rr-chain{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
.rr-chain>div{border-top:2px solid var(--ink);padding-top:10px;font:700 14px/1.35 "Schibsted Grotesk",sans-serif;text-transform:uppercase;letter-spacing:.04em}
.rr-chain>div.is-end{border-color:var(--green);color:var(--green)}
.rr-chain>i{font-style:normal;color:var(--green);font-weight:700;transform:rotate(90deg);justify-self:start;margin-left:6px}
@container rr (min-width:700px){.rr-chain{grid-template-columns:minmax(0,1fr) 20px minmax(0,1fr) 20px minmax(0,1fr);align-items:start;gap:14px}.rr-chain>i{transform:none;margin:8px 0 0}}
.rr-sku{display:flex;flex-direction:column;gap:12px}
.rr-sku>div{display:grid;grid-template-columns:24px minmax(0,1fr) 44px;gap:6px 10px;align-items:center}
.rr-sku img{width:24px;height:24px;border-radius:6px;display:block}
.rr-sku span{font:600 15px/1.3 "Schibsted Grotesk",sans-serif}
.rr-sku em{font:700 15px/1 "Schibsted Grotesk",sans-serif;font-style:normal;text-align:right}
.rr-sku .rr-track{grid-column:2/-1;height:12px}
@container rr (min-width:760px){.rr-sku>div{grid-template-columns:24px 170px minmax(0,1fr) 50px}.rr-sku .rr-track{grid-column:auto}}
.rr-gaps{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.rr-gaps>div{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding:14px 0;border-bottom:1px solid var(--line)}
.rr-gaps b{font:700 16px/1.35 "Schibsted Grotesk",sans-serif}
@container rr (min-width:700px){.rr-gaps>div{grid-template-columns:320px minmax(0,1fr);gap:24px}}
.rr-box{padding:18px 20px;border:1px solid var(--line);border-radius:14px;background:#fff;display:flex;flex-direction:column;gap:8px}
.rr-box.is-dark{border-color:var(--ink)}
.rr-link{color:var(--blue)!important;text-decoration:none;font:500 14px/1.5 "Schibsted Grotesk",sans-serif}
.rr-link:hover{text-decoration:underline}
.rr-rows{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.rr-rows>div{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding:14px 0;border-bottom:1px solid var(--line)}
.rr-rows b{font:700 16px/1.35 "Schibsted Grotesk",sans-serif}
@container rr (min-width:700px){.rr-rows>div{grid-template-columns:300px minmax(0,1fr);gap:24px}}
.rr-tiers{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
@container rr (min-width:820px){.rr-tiers{grid-template-columns:repeat(3,minmax(0,1fr))}}
.rr-tier{padding:18px;border:1px solid var(--line);border-radius:16px;background:#fff;display:flex;flex-direction:column;gap:10px}
.rr-tier img{display:block;width:100%;max-width:200px;height:auto;border-radius:22px;border:5px solid #111;background:#111;margin:6px auto 0}
.rr-find{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.rr-find>div{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding:14px 0;border-bottom:1px solid var(--line)}
.rr-find b{font:700 15px/1.4 "Schibsted Grotesk",sans-serif}
.rr-find span{font:400 15px/1.45 "Schibsted Grotesk",sans-serif;color:var(--ink2)}
.rr-find span::before{content:"→ ";color:var(--green);font-weight:700}
@container rr (min-width:760px){.rr-find>div{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:32px}.rr-find span::before{content:"→  "}}
.rr-close{margin-top:8px;padding:22px 22px;border:1px solid var(--yellow-line);border-radius:16px;background:var(--yellow-bg)}
.rr-close p:first-child{font:500 17px/1.45 "Schibsted Grotesk",sans-serif;color:var(--green)}
.rr-close p:last-child{font:700 clamp(20px,3cqi,26px)/1.3 "Bricolage Grotesque",sans-serif;margin-top:4px}
`

type Bar = [string, number, string]

function Changed({ children }: { children: React.ReactNode }) {
    return (
        <div className="rr-changed">
            <p className="rr-kicker">What it changed</p>
            <p>{children}</p>
        </div>
    )
}

function Sec({ n, title, lead, children, changed }: { n: string; title: string; lead?: string; children?: React.ReactNode; changed?: string }) {
    return (
        <section className="rr-sec" aria-labelledby={"rr-" + n}>
            <div className="rr-head">
                <span className="rr-num">{n}</span>
                <h2 className="rr-h2" id={"rr-" + n}>{title}</h2>
                {lead && <p className="rr-lead">{lead}</p>}
            </div>
            {children}
            {changed && <Changed>{changed}</Changed>}
        </section>
    )
}

function Bars({ items, max = 100, top = 0, hi }: { items: Bar[]; max?: number; top?: number; hi?: number[] }) {
    return (
        <div className="rr-chart">
            {items.map(([label, v, value], i) => (
                <div className={"rr-bar" + ((hi ? hi.includes(i) : i < top) ? " is-top" : "")} key={label}>
                    <span>{label}</span>
                    <div className="rr-track" aria-hidden="true">
                        <div className="rr-fill" style={{ width: (v / max) * 100 + "%" }} />
                    </div>
                    <em>{value}</em>
                </div>
            ))}
        </div>
    )
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function RaceItHomeResearch(props: { backHref?: string; style?: React.CSSProperties }) {
    const back = props.backHref || "/hotwheels"
    return (
        <div className="rr" style={props.style}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div className="rr-in">
                <header className="rr-mast">
                    <a className="rr-back" href={back} style={{ alignSelf: "flex-start" }}>
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Back
                    </a>
                    <p className="rr-kicker">Race It Home · Deep dive 01</p>
                    <h1 className="rr-h1">The research behind the decisions.</h1>
                    <p className="rr-lead">Only the findings that changed something. Each one is followed by the decision it produced.</p>
                    <dl className="rr-meta">
                        {[["Method", "Online form, Google Forms"], ["Base", "37 collectors"], ["Reach", "17 Indian cities + 2 abroad"], ["Fielded", "12–17 Sep 2026"]].map(([k, v]) => (
                            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                        ))}
                    </dl>
                    <p className="rr-body rr-strong">Self-reported answers from a small, self-selected sample. Directional, not representative.</p>
                </header>

                <Sec n="01" title="Fifty-eight years of the same idea." lead="Hot Wheels has always been a physical toy that becomes an experience once there is a track. That is the thread we pulled on." changed="The track is what turned a small metal car into a thing you do. Race It Home is that same move, made digital.">
                    <div className="rr-tl">
                        {[
                            ["1968", "The beginning", "Mattel launches sixteen die-cast cars, built for speed on a track. A new kind of toy."],
                            ["1970s", "Play expands", "Tracks and playsets turn the cars into experiences. The car stops being the whole product."],
                            ["1980s", "Goes global", "More models, more themes, and an audience outside the United States."],
                            ["1990s", "Collecting takes off", "Limited editions create a collector culture that runs alongside the play culture."],
                            ["2000s", "Real meets miniature", "Licensed castings bring real automotive culture down to 1:64 scale."],
                            ["2010s", "Beyond the tracks", "Games, television and mobile extend the brand past the physical product."],
                            ["2020s", "Physical and digital", "Hot Wheels connects play, collecting and digital experience. This project sits here."],
                        ].map(([y, t, d]) => (
                            <div key={y}><b>{y}</b><span>{t}</span><small>{d}</small></div>
                        ))}
                    </div>
                </Sec>

                <Sec n="02" title="Who answered." lead="Adult collectors with real collections, concentrated in metros. Our sample skewed heavily toward adult enthusiasts, not children." changed="We stopped designing for “people who buy toys” and started designing for someone looking for one particular casting.">
                    <div className="rr-stats">
                        {[["81%", "are aged 18 to 34. 30 of 37."], ["51%", "started collecting in the last two years."], ["73%", "are based in metro areas. 27 of 37."]].map(([n, t]) => (
                            <div className="rr-stat" key={n}><b>{n}</b><p className="rr-small">{t}</p></div>
                        ))}
                    </div>
                    <div className="rr-two">
                        <div><p className="rr-kicker">Primary audience</p><p className="rr-body">Adult Hot Wheels enthusiasts and collectors looking for specific castings.</p></div>
                        <div><p className="rr-label">Secondary context</p><p className="rr-body">Casual buyers, gifting and younger users may encounter the experience, but they were not the primary research sample.</p></div>
                    </div>
                </Sec>

                <Sec n="03" title="Why they buy." lead="People buy the car they love, not the rarest one. So collectors needed a way to see it up close." changed="Only 22% picked rarity. 76% picked the real car. So we built View it: a 3D car collectors can explore without opening the pack.">
                    <p className="rr-label">What makes you buy a particular car? · Choose all that apply · n = 37</p>
                    <Bars top={1} items={[
                        ["I love the real car it is modelled on", 76, "76% · 28/37"],
                        ["It will look good on my shelf", 46, "46% · 17/37"],
                        ["Pure impulse: I saw it and picked it up", 38, "38% · 14/37"],
                        ["It completes a series or set", 30, "30% · 11/37"],
                        ["It is rare (Treasure Hunt, limited run)", 22, "22% · 8/37"],
                        ["The price feels right", 22, "22% · 8/37"],
                        ["Card and packaging in good condition", 19, "19% · 7/37"],
                    ]} />
                    <p className="rr-label">Why collectors get a 3D view</p>
                    <div className="rr-flow">
                        <div><b className="big">76%</b><p className="rr-body">buy a car because they love the real one it’s modelled on. 28 of 37.</p></div>
                        <i aria-hidden="true">→</i>
                        <div><p className="rr-label">Details matter</p><p className="rr-body">They’re buying the casting, so they need to see every detail.</p></div>
                        <i aria-hidden="true">→</i>
                        <div className="is-end"><p className="rr-kicker">View it</p><p className="rr-body">Place the car in your room, rotate it and zoom in. The pack stays sealed.</p></div>
                    </div>
                </Sec>

                <Sec n="04" title="Open it, or keep it sealed." lead="The disagreement the whole project started from, put to 37 people. Neither side won." changed="A single mode would have alienated a quarter of them. This is where View It and Play It came from: two ways in, one product.">
                    <p className="rr-label">What do you do with a car you buy? · Single choice · n = 37</p>
                    <div className="rr-split" role="img" aria-label="54% open it, 24% keep it sealed, 16% buy two, 5% it depends">
                        {[[54, "#0c831f"], [24, "#17181c"], [16, "#8a8f99"], [5, "#d5d9df"]].map(([w, c], i) => (
                            <span key={i} style={{ width: w + "%", background: c as string }}>{(w as number) >= 10 ? w + "%" : ""}</span>
                        ))}
                    </div>
                    <div className="rr-legend">
                        {[
                            ["#0c831f", "I open it", "54% · 20 of 37", "Cars are made to be played with."],
                            ["#17181c", "I keep it sealed", "24% · 9 of 37", "The card is part of the value."],
                            ["#8a8f99", "I buy two", "16% · 6 of 37", "One to open, one to keep mint."],
                            ["#d5d9df", "It depends", "5% · 2 of 37", "On how rare the car is."],
                        ].map(([c, t, v, d]) => (
                            <div key={t}><i style={{ background: c }} /><b>{t}</b><em>{v}</em><small>{d}</small></div>
                        ))}
                    </div>
                </Sec>

                <Sec n="05" title="What collecting feels like." lead="Six themes came out of the open answers. Together they explain why a product photograph was never going to be enough." changed="Collectors buy the casting because they love the real car, and they want to enjoy it without losing its value. That is the whole argument for View It and Play It.">
                    <div className="rr-quotes">
                        {[
                            ["Nostalgia & family", "“My father used to bring them for me on his way home from work.”", "Each car carries a memory. The emotional value is bigger than the price."],
                            ["Love of real cars", "“I just love cars. So I collect miniatures of them.”", "Collectors buy the car, not the toy. Seeing the car clearly matters."],
                            ["The thrill of the hunt", "“Saw a Batmobile, loved the hunt.”", "Searching is part of the fun. The goal is to keep the thrill, not the pain."],
                            ["A fair price, or nothing", "“I don’t like to overpay even a little bit now.”", "Collectors protect the hobby. Fair access at MRP builds trust."],
                            ["Play vs display", "“One I can store in mint condition and one I can enjoy my time with.”", "Collectors want to enjoy the car without losing its value."],
                            ["Timing & location", "“They go out of stock before I even see they are available.”", "Where you live and when you look decide who gets the car."],
                        ].map(([k, q, d]) => (
                            <figure className="rr-quote" key={k} style={{ margin: 0 }}>
                                <p className="rr-label">{k}</p>
                                <blockquote>{q}</blockquote>
                                <p className="rr-small">{d}</p>
                            </figure>
                        ))}
                    </div>
                    <p className="rr-small">Verbatim answers from the open-response questions, n = 37.</p>
                </Sec>

                <Sec n="06" title="Who has a stake in the drop." lead="Every group the drop touches, and how closely each one needs to be involved." changed="Adult collectors sit at the centre, and Blinkit product, tech and Mattel are the groups to decide with. That is why the concept had to work inside the existing app rather than beside it.">
                    <a href={img("zQ8MwRJxFYHl0H0OegvADfmvcc.webp")} target="_blank" rel="noopener" aria-label="Open the full-size image"><img className="rr-img" src={img("zQ8MwRJxFYHl0H0OegvADfmvcc.webp")} alt="Stakeholder map and an influence against interest matrix for the Hot Wheels drop" loading="lazy" /></a>
                    <p className="rr-small">Stakeholder map and an influence against interest matrix. Adult collectors are the primary user. Resellers sit in the map because they work against fair access, not because the concept addresses them.</p>
                </Sec>

                <Sec n="07" title="Where the hunt already happens." lead="We did not have to invent a destination. Quick commerce was already the second shop." changed="The experience did not need a new app. It needed to sit inside one collectors already open.">
                    <p className="rr-label">Where do you usually buy Hot Wheels? · Choose all that apply · n = 37</p>
                    <Bars items={[
                        ["Local toy shop", 76, "76% · 28/37"],
                        ["Quick commerce apps (Zepto, Blinkit, Instamart)", 70, "70% · 26/37"],
                        ["Amazon / Flipkart", 43, "43% · 16/37"],
                        ["Instagram / WhatsApp resellers", 32, "32% · 12/37"],
                        ["From abroad / friends travelling", 32, "32% · 12/37"],
                        ["Supermarket / hypermarket", 22, "22% · 8/37"],
                        ["Collector meets & toy fairs", 16, "16% · 6/37"],
                    ]} />
                    <p className="rr-body rr-strong">86% buy from two or more places. Quick commerce is the second shop, six points behind the local toy shop and ahead of Amazon.</p>
                </Sec>

                <Sec n="08" title="Why Blinkit became our canvas." lead="Quick commerce told us where the experience could live. Blinkit gave us a precedent for how interaction could behave inside commerce." changed="We stopped treating Race It Home as a separate Hot Wheels destination. The interaction had to feel like something that could naturally live inside Blinkit.">
                    <div className="rr-phones">
                        <figure className="rr-phone" style={{ margin: 0 }}>
                            <img src={img("6lRQqaRti0c1KWdaTcsLZdvA6y4.webp")} alt="Blinkit Scream for Ice-Cream" loading="lazy" />
                            <p className="rr-kicker">01 · Scream for ice cream</p>
                            <p className="rr-body">Interaction itself became part of the campaign. The user had to physically interact with the phone rather than simply tap a banner.</p>
                        </figure>
                        <figure className="rr-phone" style={{ margin: 0 }}>
                            <img src={img("vHZt9I7rkf1Nn9s0yUV2aSrec.webp")} alt="Blinkit doorbell sound preview on a product page" loading="lazy" />
                            <p className="rr-kicker">02 · Doorbell sound preview</p>
                            <p className="rr-body">The product page already uses interaction to help someone experience a product before deciding to buy.</p>
                        </figure>
                    </div>
                    <p className="rr-label">How the channel became the canvas</p>
                    <div className="rr-chain">
                        <div>Quick commerce is already used</div>
                        <i aria-hidden="true">→</i>
                        <div>Blinkit already experiments with interaction</div>
                        <i aria-hidden="true">→</i>
                        <div className="is-end">Race It Home lives inside Blinkit</div>
                    </div>
                    <p className="rr-body">Blinkit is not the only platform that could host this. It is the one with a visible precedent for interaction inside the shopping flow.</p>
                    <p className="rr-label">Hot Wheels products listed on quick commerce · National SKU count</p>
                    <div className="rr-sku">
                        {[
                            ["rBMwZxhAjKvcanoECKs6OVEhbo.webp", "Blinkit", 799],
                            ["B9TwCSIcuNvBAPwDfwfoldDiNE0.webp", "Swiggy Instamart", 457],
                            ["tFPeIvzGllAZN2twvyyR8oPrgA.webp", "Zepto", 383],
                            ["7eQtyIp5VTVCcU1Xt21Xf8GPgk.webp", "BigBasket", 240],
                            ["O4J23EEpJWhAtjsVLINd1DpzXY.webp", "Flipkart Minutes", 36],
                        ].map(([logo, name, v], i) => (
                            <div key={name as string}>
                                <img loading="lazy" decoding="async" src={img(logo as string)} alt="" />
                                <span>{name}</span>
                                <div className="rr-track" aria-hidden="true"><div className="rr-fill" style={{ width: ((v as number) / 799) * 100 + "%", background: i === 0 ? "#0c831f" : "#17181c" }} /></div>
                                <em>{v}</em>
                            </div>
                        ))}
                    </div>
                    <p className="rr-small">QuickCommerceData, 27 September 2026. Blinkit lists more Hot Wheels products than any other quick commerce platform in India, and 1,915 are listed across the five together.</p>
                </Sec>

                <Sec n="09" title="Quick commerce drops are already in the journey." lead="Collectors knew the drops existed. Discovery was fragmented: 30% found the drop by chance, while only 8% heard about it through an app notification." changed="Awareness was never the gap. The campaign needed a visible place inside the app rather than relying only on passive discovery.">
                    <div className="rr-stats">
                        {[["84%", "already knew the drops existed."], ["49%", "had tried a drop at least once."], ["1 in 3", "who tried a drop still missed out."]].map(([n, t]) => (
                            <div className="rr-stat" key={n}><b>{n}</b><p className="rr-small">{t}</p></div>
                        ))}
                    </div>
                    <p className="rr-label">How did you first hear about the drop? · Tick all that apply · n = 37</p>
                    <Bars max={100} top={1} items={[
                        ["Saw it in the app by chance", 30, "30% · 11/37"],
                        ["Official Zepto / Hot Wheels Instagram", 24, "24% · 9/37"],
                        ["A collector’s Instagram page", 19, "19% · 7/37"],
                        ["Banner on the app home screen", 16, "16% · 6/37"],
                        ["WhatsApp / Telegram group", 11, "11% · 4/37"],
                        ["Notification from the app", 8, "8% · 3/37"],
                    ]} />
                </Sec>

                <Sec n="10" title="What the earlier drop left open." lead="Zepto had already run Hot Wheels drops before we started. They created demand. They did not create an experience." changed="We did not try to fix allocation. We designed the experiential layer around the product.">
                    <div className="rr-box is-dark">
                        <p className="rr-label">What Race It Home does not solve</p>
                        <p className="rr-body">Bots, scalping, queueing, purchase limits, stock allocation and fair access. None of these are touched by this project. They are the context the drop happens in, not the problem we designed against.</p>
                    </div>
                    <p className="rr-label">The three gaps we could actually design for</p>
                    <div className="rr-gaps">
                        {[
                            ["Nothing happens before the drop", "No anticipation, so there is no reason to open the app early."],
                            ["The product is still a photo on white", "Nothing to explore, so the casting itself does no selling."],
                            ["A one-off moment, not a cadence", "Nothing to plan around, so it cannot build a habit."],
                        ].map(([t, d]) => (
                            <div key={t}><b>{t}</b><p className="rr-body">{d}</p></div>
                        ))}
                    </div>
                </Sec>

                <Sec n="11" title="The audience was already growing." lead="Search interest in Hot Wheels inside India has risen steadily for five years, and most of that rise happened in the last two." changed="Interest was already rising. The concept did not need to manufacture interest from zero.">
                    <div className="rr-box">
                        <p className="rr-label">Hot Wheels · Search interest in India · Sep 2021 – Sep 2026</p>
                        <img src={img("eAYwE9ZKhJ6LMitkAETXaZpGo.webp")} alt="Google Trends chart of Hot Wheels search interest in India, Sep 2021 to Sep 2026, rising sharply in the last two years" style={{ display: "block", width: "100%", height: "auto" }} loading="lazy" />
                        <a className="rr-link" href="https://trends.google.com/trends/explore?date=today%205-y&geo=IN&q=Hot%20Wheels" target="_blank" rel="noopener">Google Trends, web search, India, past five years. Values are indexed 0–100 against the period peak, not absolute volume. ↗</a>
                    </div>
                    <p className="rr-label">Weekly search interest in India · Indexed 0 to 100</p>
                    <Bars hi={[1]} items={[["Sep 2021 to Sep 2022", 17, "17"], ["Sep 2025 to Sep 2026", 78, "78"]]} />
                    <p className="rr-body">4.6 times the weekly index of the first year in the window. Indexed interest, not search volume.</p>
                    <div className="rr-box">
                        <p className="rr-label">Two more checks we ran</p>
                        <p className="rr-body rr-strong">Same window, measured as a topic rather than a search string.</p>
                        <a className="rr-link" href="https://trends.google.com/trends/explore?date=today%205-y&geo=IN&q=%2Fm%2F02hq_z" target="_blank" rel="noopener">Measured as a topic rather than a search string, the weekly index moves from 13 to 69, a 5.3× rise. A second directional check, not another measure of absolute volume. ↗</a>
                    </div>
                    <p className="rr-label">Where the interest is · Top 5 of 35 subregions</p>
                    <Bars top={1} items={[["Kerala", 100, "100"], ["Goa", 98, "98"], ["Karnataka", 63, "63"], ["Puducherry", 57, "57"], ["Maharashtra", 52, "52"]]} />
                    <p className="rr-small">Google Trends, web search, India, past five years. Indexed 0 to 100 against the leading subregion, not absolute volume.</p>
                </Sec>

                <Sec n="12" title="India adopted AR commerce a while ago." lead="Camera-mediated interaction is ordinary behaviour for the exact age group that collects die-cast." changed="Camera-based and virtual product interaction was already familiar enough to treat immersive interaction as a plausible behaviour, rather than something completely foreign to users.">
                    <div className="rr-stats">
                        <div className="rr-stat"><b>250M+</b><p className="rr-small">Monthly active Snapchat users in India, 2025. Around 80% of Indian users engage with Lenses daily.</p><a href="https://newsroom.snap.com/india-mau-250m" target="_blank" rel="noopener">Snap Inc. ↗</a></div>
                        <div className="rr-stat"><b>38.6M</b><p className="rr-small">Virtual try-ons on Lenskart in India during FY25. AR commerce at real scale, not concept scale.</p><a href="https://www.indianweb2.com/2025/08/lenskarts-ipo-journey-begins-drhp-filed.html" target="_blank" rel="noopener">Lenskart DRHP, FY25 ↗</a></div>
                        <div className="rr-stat"><b>1 in 3</b><p className="rr-small">Indian shoppers say they prefer virtual trials. About half of those raise their online spend.</p><a href="https://www.deloitte.com/in/en/about/press-room/indias-e-commerce-market-set-to-reach--250-billion-by-2030.html" target="_blank" rel="noopener">Google – Deloitte, 2026 ↗</a></div>
                    </div>
                </Sec>

                <Sec n="13" title="Could immersive interaction affect commerce?" lead="One retailer published what happened when product pages became explorable rather than photographed." changed="It gave us enough evidence to treat commerce impact as a hypothesis worth testing, not an outcome we could claim.">
                    <p className="rr-label">Reported likelihood vs photographs alone · Baseline indexed to 100</p>
                    <Bars max={165} items={[["Photographs only", 100, "100"], ["Interacted with a 3D model", 144, "144 · +44%"], ["Viewed the product in AR", 165, "165 · +65%"]]} />
                    <a className="rr-link" href="https://www.shopify.com/ca/case-studies/rebecca-minkoff" target="_blank" rel="noopener">Rebecca Minkoff / Shopify case study ↗</a>
                    <div className="rr-box is-dark">
                        <p className="rr-label">Important</p>
                        <p className="rr-body">These are category-specific results from another retailer. They show that richer product interaction can influence shopping behaviour in some contexts. They are not a predicted uplift for Hot Wheels or Blinkit.</p>
                    </div>
                </Sec>

                <Sec n="14" title="A lightweight production model could look like this." lead="How Lenskart’s 3D try-on appears to work from the outside, and the same model applied to a Hot Wheels drop." changed="We designed the experience around on-demand product assets rather than assuming every 3D model would ship inside the core app.">
                    <a href={img("7BTqC7bSWiMM24WrG221GEcvU.webp")} target="_blank" rel="noopener" aria-label="Open the full-size image"><img className="rr-img" src={img("7BTqC7bSWiMM24WrG221GEcvU.webp")} alt="How Lenskart’s 3D try-on flow works, step by step" loading="lazy" /></a>
                    <p className="rr-label">The technology behind it</p>
                    <a href={img("ovbI4xhmwGJCc7ag0EtFiGwsx4.webp")} target="_blank" rel="noopener" aria-label="Open the full-size image"><img className="rr-img" src={img("ovbI4xhmwGJCc7ag0EtFiGwsx4.webp")} alt="Tech stack: ARCore, RealityKit, Cloudflare Workers, Three.js, React 18 with TypeScript, WebXR" loading="lazy" /></a>
                    <p className="rr-small">This is a design hypothesis for how the experience could be delivered efficiently, not a reconstruction of Lenskart’s internal architecture.</p>
                    <div className="rr-rows">
                        {[
                            ["The model is fetched, not shipped", "Campaign 3D assets stay outside the core app, load only when needed, and are removed after the campaign."],
                            ["The cloud sends an optimised asset", "One compressed model per product, GLB for Android and USDZ for iPhone, sized for a phone rather than a workstation."],
                            ["It is cached after the first view", "The second look is instant, which is what makes browsing feel normal."],
                            ["AR entry stays inside the product page", "No separate app and no separate mode. It is one tap from the price."],
                        ].map(([t, d]) => (
                            <div key={t}><b>{t}</b><p className="rr-body">{d}</p></div>
                        ))}
                    </div>
                </Sec>

                <Sec n="15" title="Could we actually build it?" lead="The last check before committing. AR on the web is not one capability, so we planned for three outcomes instead of one." changed="AR became an enhancement rather than a requirement. Every device gets the race. Only the best ones get the room.">
                    <div className="rr-tiers">
                        {[
                            ["Full AR · Android", "Android Chrome runs WebXR on Google’s ARCore. The track locks to your floor and stays put as you walk around.", "LMVWxYeFe8kiO6ZYTtUr4PMokZI.webp"],
                            ["Camera mode · iPhone", "iPhone Safari has no WebXR AR, so the track floats over the camera view. A native app would use ARKit.", "rzRqIUHFXVQPVXrsOHEZil2Vfk.webp"],
                            ["Plain 3D · Any device", "No camera, or camera access declined? The same race opens in 3D straight away.", "KfzzjAvD4jXjCudOAOVrCe7EmrM.webp"],
                        ].map(([t, d, s]) => (
                            <div className="rr-tier" key={t}>
                                <p className="rr-label">{t}</p>
                                <p className="rr-body">{d}</p>
                                <img src={img(s)} alt={t + " in the prototype"} loading="lazy" />
                            </div>
                        ))}
                    </div>
                    <p className="rr-small">Captured from the built prototype on real devices. The tier is detected at runtime, not chosen by the player. Inside Blinkit’s own app it would run natively: ARCore on Android, ARKit and RealityKit on iPhone, with Scene Viewer (GLB) and AR Quick Look (USDZ) for simply viewing a car.</p>
                </Sec>

                <Sec n="16" title="Every finding, and what it became." lead="Nothing here sits on its own. Each row is a number on the left and a decision on the right.">
                    <div className="rr-find">
                        {[
                            ["76% buy for the real car behind the model", "View it: a 3D car to place, rotate and zoom, with the pack sealed"],
                            ["54% open it · 24% keep it sealed", "View It and Play It, so neither side has to give anything up"],
                            ["70% already buy through quick commerce", "Blinkit as the canvas instead of a standalone app"],
                            ["Blinkit already builds interaction into commerce", "Interaction integrated into shopping, not a separate destination"],
                            ["84% knew about earlier drops, 30% found them by chance", "A visible campaign presence inside the app, not passive discovery"],
                            ["The product was still a photo on white", "The casting becomes the thing you explore, then the thing you race"],
                            ["250M+ Snapchat users, 38.6M Lenskart try-ons", "AR as an enhancement, not the entire proposition"],
                            ["+44% add to cart, +65% purchase at another retailer", "Commerce impact treated as a testable hypothesis, not a claim"],
                            ["Device support split three ways on real hardware", "AR, camera-led fallback and plain 3D, detected at runtime"],
                        ].map(([a, b]) => (
                            <div key={a}><b>{a}</b><span>{b}</span></div>
                        ))}
                    </div>
                    <div className="rr-close">
                        <p>The survey did not tell us which side was right.</p>
                        <p>It told us the experience had to respect both.</p>
                    </div>
                </Sec>
            </div>
        </div>
    )
}

addPropertyControls(RaceItHomeResearch, {
    backHref: { type: ControlType.String, title: "Back link", defaultValue: "/hotwheels" },
})
