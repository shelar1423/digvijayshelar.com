"use client"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"

/**
 * FinLitCaseStudy
 *
 * Emotional Drivers of Financial Learning Among Young Adults (UCDR II).
 * A research case study, not a product case study — the deliverable is a model
 * of why financial knowledge fails to become behaviour. Four chapters, built to
 * be read in about four minutes and talked through in ninety seconds.
 *
 * Typographic system mirrors MyCardsCaseStudy: Inter throughout, ink #141414,
 * muted #5B5F66, faint #8A8F98, hairline rules at 10% ink, chapter numeral in
 * the Head left column, body measure capped at 680.
 * Inter 400–700 is loaded once in the site <head>, so no per-component @import.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 3200
 * @framerDisableUnlink
 */

const HEAD = "'Inter', sans-serif"
const BODY = "'Inter', sans-serif"
const MONO = "'Inter', sans-serif"

const INK = "#141414"
const MUTED = "#5B5F66"
const FAINT = "#8A8F98"
const LINE = "rgba(20,20,20,0.10)"
const LINE2 = "rgba(20,20,20,0.14)"
const PAPER = "#FFFFFF"
const TINT = "#F6F8FB"

const CSS = `
.flcs-chapter{padding:88px 0}
.flcs-head{display:grid;grid-template-columns:minmax(0,120px) minmax(0,1fr);align-items:start;margin-bottom:48px}
.flcs-secbody{padding-left:44px}
.flcs-hero{padding:110px 0 56px}
.flcs-close{padding:80px 0 88px}
@media (max-width:860px){
  .flcs-head{grid-template-columns:1fr;gap:12px;margin-bottom:36px}
  .flcs-secbody{padding-left:0}
}
@media (max-width:640px){
  .flcs-chapter{padding:60px 0}
  .flcs-hero{padding:72px 0 44px}
  .flcs-close{padding:60px 0 68px}
}
`

/* ---------------------------------------------------------------- shell -- */

function Wrap({ children, max = 1080 }: any) {
    return (
        <div
            style={{
                width: "100%",
                maxWidth: max,
                margin: "0 auto",
                padding: "0 clamp(20px,5vw,32px)",
                boxSizing: "border-box",
            }}
        >
            {children}
        </div>
    )
}

function Eyebrow({ children, color = FAINT }: any) {
    return (
        <span
            style={{
                fontFamily: MONO,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color,
                display: "block",
            }}
        >
            {children}
        </span>
    )
}

function Head({ n, kicker, title, body, accent }: any) {
    return (
        <div className="flcs-head">
            <div
                style={{
                    fontFamily: HEAD,
                    fontSize: "clamp(40px,5vw,64px)",
                    fontWeight: 700,
                    lineHeight: 0.82,
                    letterSpacing: "-0.05em",
                    color: "rgba(20,20,20,0.13)",
                }}
            >
                {n}
            </div>
            <div style={{ maxWidth: 820 }}>
                {kicker ? <Eyebrow color={accent}>{kicker}</Eyebrow> : null}
                <h2
                    style={{
                        fontFamily: HEAD,
                        fontSize: "clamp(30px,4.4vw,42px)",
                        fontWeight: 600,
                        letterSpacing: "-0.02em",
                        lineHeight: 1.2,
                        color: INK,
                        margin: kicker ? "14px 0 0" : 0,
                    }}
                >
                    {title}
                </h2>
                {body ? (
                    <p
                        style={{
                            fontFamily: BODY,
                            fontSize: 17,
                            lineHeight: 1.6,
                            color: MUTED,
                            maxWidth: 620,
                            margin: "20px 0 0",
                        }}
                    >
                        {body}
                    </p>
                ) : null}
            </div>
        </div>
    )
}

function Sec({ n, title, children, accent }: any) {
    return (
        <section style={{ marginBottom: 48 }}>
            <div
                style={{
                    display: "flex",
                    gap: 16,
                    alignItems: "baseline",
                    marginBottom: 16,
                }}
            >
                <span
                    style={{
                        fontFamily: MONO,
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: "0.03em",
                        color: accent,
                        flexShrink: 0,
                    }}
                >
                    {n}
                </span>
                <h3
                    style={{
                        fontFamily: HEAD,
                        fontSize: "clamp(19px,2.4vw,24px)",
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                        lineHeight: 1.3,
                        color: INK,
                        margin: 0,
                    }}
                >
                    {title}
                </h3>
            </div>
            <div className="flcs-secbody">{children}</div>
        </section>
    )
}

function P({ children, lead = false }: any) {
    return (
        <p
            style={{
                fontFamily: BODY,
                fontSize: lead ? "clamp(18px,2.2vw,20px)" : 16.5,
                fontWeight: lead ? 500 : 400,
                lineHeight: lead ? 1.55 : 1.75,
                color: lead ? INK : MUTED,
                maxWidth: 680,
                margin: "0 0 18px",
                letterSpacing: lead ? "-0.01em" : "0",
            }}
        >
            {children}
        </p>
    )
}

function B({ children }: any) {
    return <strong style={{ color: INK, fontWeight: 600 }}>{children}</strong>
}

function Chapter({ children, first = false }: any) {
    return (
        <section
            className="flcs-chapter"
            style={{ borderTop: first ? "none" : `1px solid ${LINE}` }}
        >
            <Wrap>{children}</Wrap>
        </section>
    )
}

/* ----------------------------------------------------------- components -- */

function StatStrip({ items, accent }: any) {
    return (
        <div
            style={{
                borderTop: `1px solid ${LINE}`,
                borderBottom: `1px solid ${LINE}`,
                padding: "44px 0",
            }}
        >
            <Wrap>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(170px, 1fr))",
                        gap: 32,
                    }}
                >
                    {items.map((s: any, i: number) => (
                        <div key={i}>
                            <div
                                style={{
                                    fontFamily: HEAD,
                                    fontSize: "clamp(34px,4.6vw,48px)",
                                    fontWeight: 700,
                                    letterSpacing: "-0.04em",
                                    lineHeight: 1,
                                    color: accent,
                                }}
                            >
                                {s.n}
                            </div>
                            <div
                                style={{
                                    fontFamily: BODY,
                                    fontSize: 14,
                                    lineHeight: 1.5,
                                    color: MUTED,
                                    marginTop: 12,
                                    maxWidth: 210,
                                }}
                            >
                                {s.l}
                            </div>
                        </div>
                    ))}
                </div>
            </Wrap>
        </div>
    )
}

function Bars({ rows, accent }: any) {
    return (
        <div style={{ margin: "28px 0", maxWidth: 680 }}>
            {rows.map((r: any, i: number) => (
                <div key={i} style={{ marginBottom: 20 }}>
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "baseline",
                            gap: 20,
                            marginBottom: 8,
                        }}
                    >
                        <span
                            style={{
                                fontFamily: BODY,
                                fontSize: 14.5,
                                color: INK,
                                lineHeight: 1.4,
                            }}
                        >
                            {r.l}
                        </span>
                        <span
                            style={{
                                fontFamily: MONO,
                                fontSize: 13,
                                fontWeight: 600,
                                color: r.mut ? FAINT : accent,
                                flexShrink: 0,
                                letterSpacing: "0.03em",
                            }}
                        >
                            {r.v}
                        </span>
                    </div>
                    <div
                        style={{
                            height: 3,
                            background: "rgba(20,20,20,0.07)",
                            borderRadius: 2,
                        }}
                    >
                        <div
                            style={{
                                height: "100%",
                                width: `${r.w}%`,
                                background: r.mut ? "#C6D0DB" : accent,
                                borderRadius: 2,
                            }}
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}

function Quote({ children, cite, accent }: any) {
    return (
        <blockquote
            style={{
                borderLeft: `2px solid ${accent}`,
                padding: "4px 0 4px 24px",
                margin: "32px 0",
                maxWidth: 680,
            }}
        >
            <p
                style={{
                    fontFamily: HEAD,
                    fontSize: "clamp(20px,2.8vw,26px)",
                    fontWeight: 500,
                    lineHeight: 1.35,
                    letterSpacing: "-0.02em",
                    color: INK,
                    margin: 0,
                }}
            >
                “{children}”
            </p>
            {cite ? (
                <footer style={{ marginTop: 14 }}>
                    <Eyebrow>{cite}</Eyebrow>
                </footer>
            ) : null}
        </blockquote>
    )
}

function Table({ head, rows, accent }: any) {
    return (
        <div
            style={{
                border: `1px solid ${LINE}`,
                borderRadius: 12,
                overflow: "hidden",
                margin: "32px 0",
                maxWidth: 900,
            }}
        >
            <div style={{ overflowX: "auto" }}>
                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        minWidth: 600,
                    }}
                >
                    <thead>
                        <tr>
                            {head.map((h: string, i: number) => (
                                <th
                                    key={i}
                                    style={{
                                        fontFamily: MONO,
                                        fontSize: 10,
                                        fontWeight: 600,
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                        color: FAINT,
                                        textAlign: "left",
                                        padding: "14px 18px",
                                        background: TINT,
                                        borderBottom: `1px solid ${LINE2}`,
                                    }}
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((r: any[], i: number) => (
                            <tr key={i}>
                                {r.map((c: any, j: number) => (
                                    <td
                                        key={j}
                                        style={{
                                            fontFamily: BODY,
                                            fontSize: 14,
                                            lineHeight: 1.55,
                                            color: j === 0 ? INK : MUTED,
                                            fontWeight: j === 0 ? 500 : 400,
                                            padding: "16px 18px",
                                            borderBottom:
                                                i === rows.length - 1
                                                    ? "none"
                                                    : `1px solid ${LINE}`,
                                            verticalAlign: "top",
                                            whiteSpace:
                                                j === 0 ? "nowrap" : "normal",
                                        }}
                                    >
                                        {typeof c === "object" && c?.em ? (
                                            <span
                                                style={{
                                                    color: accent,
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {c.em}
                                            </span>
                                        ) : (
                                            c
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

function Barriers({ items, accent }: any) {
    return (
        <div
            style={{
                margin: "32px 0",
                borderTop: `1px solid ${LINE}`,
                maxWidth: 760,
            }}
        >
            {items.map((b: any, i: number) => (
                <div
                    key={i}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "44px 1fr",
                        gap: 20,
                        padding: "24px 0",
                        borderBottom: `1px solid ${LINE}`,
                        alignItems: "start",
                    }}
                >
                    <span
                        style={{
                            fontFamily: MONO,
                            fontSize: 11,
                            fontWeight: 600,
                            letterSpacing: "0.08em",
                            color: FAINT,
                            paddingTop: 5,
                        }}
                    >
                        {b.i}
                    </span>
                    <div>
                        <h4
                            style={{
                                fontFamily: HEAD,
                                fontSize: 18,
                                fontWeight: 600,
                                letterSpacing: "-0.01em",
                                color: INK,
                                margin: "0 0 6px",
                            }}
                        >
                            {b.h}
                        </h4>
                        {b.m ? (
                            <div
                                style={{
                                    fontFamily: MONO,
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: accent,
                                    marginBottom: 10,
                                    letterSpacing: "0.01em",
                                }}
                            >
                                {b.m}
                            </div>
                        ) : null}
                        <p
                            style={{
                                fontFamily: BODY,
                                fontSize: 14.5,
                                lineHeight: 1.65,
                                color: MUTED,
                                margin: 0,
                            }}
                        >
                            {b.p}
                        </p>
                        {b.e ? (
                            <div
                                style={{
                                    fontFamily: MONO,
                                    fontSize: 11.5,
                                    color: FAINT,
                                    marginTop: 8,
                                    letterSpacing: "0.02em",
                                }}
                            >
                                {b.e}
                            </div>
                        ) : null}
                    </div>
                </div>
            ))}
        </div>
    )
}

function Steps({ items, accent }: any) {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                border: `1px solid ${LINE}`,
                borderRadius: 12,
                overflow: "hidden",
                margin: "32px 0",
                maxWidth: 900,
            }}
        >
            {items.map((s: any, i: number) => (
                <div
                    key={i}
                    style={{
                        padding: "22px 20px",
                        borderRight:
                            i === items.length - 1
                                ? "none"
                                : `1px solid ${LINE}`,
                        borderBottom: `1px solid ${LINE}`,
                    }}
                >
                    <Eyebrow color={accent}>{s.n}</Eyebrow>
                    <h5
                        style={{
                            fontFamily: HEAD,
                            fontSize: 15,
                            fontWeight: 600,
                            letterSpacing: "-0.01em",
                            color: INK,
                            margin: "12px 0 6px",
                        }}
                    >
                        {s.h}
                    </h5>
                    <p
                        style={{
                            fontFamily: BODY,
                            fontSize: 13,
                            lineHeight: 1.55,
                            color: MUTED,
                            margin: 0,
                        }}
                    >
                        {s.p}
                    </p>
                </div>
            ))}
        </div>
    )
}

function Loop({ items, accent }: any) {
    return (
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                alignItems: "center",
                margin: "28px 0",
                maxWidth: 760,
            }}
        >
            {items.map((s: any, i: number) => (
                <React.Fragment key={i}>
                    <span
                        style={{
                            fontFamily: MONO,
                            fontSize: 12,
                            fontWeight: 500,
                            letterSpacing: "0.02em",
                            border: `1px solid ${s.hot ? accent : LINE2}`,
                            color: s.hot ? accent : MUTED,
                            background: s.hot ? `${accent}0D` : "transparent",
                            padding: "9px 14px",
                            borderRadius: 999,
                        }}
                    >
                        {s.t}
                    </span>
                    {i < items.length - 1 ? (
                        <span style={{ color: FAINT, fontSize: 13 }}>
                            {i === items.length - 2 ? "↺" : "→"}
                        </span>
                    ) : null}
                </React.Fragment>
            ))}
        </div>
    )
}

/* ------------------------------------------------------------------ page -- */

export default function FinLitCaseStudy(props: any) {
    const {
        accent = "#16624A",
        eyebrow = "UCDR II · UX Research",
        title = "Knowing, but not doing.",
        subtitle = "77 young adults told us they want to be responsible with money. Almost none of them had started. We ran a mixed-methods study to find out what was actually in the way.",
        role = "UX Researcher & Designer",
        duration = "UCDR II · Academic research",
        teamLabel = "Nidhi Patil, Rashmi Gore, Khushna Kazi, Digvijay Shelar",
        platform = "Research findings + behavioural model",
        toolsLabel = "Google Forms, Figma, Miro",
        status = "This is a research project. The output is a model of why financial knowledge fails to become behaviour — not a shipped product.",
        maxWidth = 1080,
    } = props

    const meta = [
        { k: "Role", v: role },
        { k: "Context", v: duration },
        { k: "Team", v: teamLabel },
        { k: "Output", v: platform },
        { k: "Tools", v: toolsLabel },
    ]

    return (
        <div
            style={{
                width: "100%",
                background: PAPER,
                fontFamily: BODY,
                color: INK,
                WebkitFontSmoothing: "antialiased",
            }}
        >
            <style dangerouslySetInnerHTML={{ __html: CSS }} />

            {/* ---------------------------------------------------- hero -- */}
            <div className="flcs-hero">
                <Wrap max={maxWidth}>
                    <Eyebrow color={accent}>{eyebrow}</Eyebrow>
                    <h1
                        style={{
                            fontFamily: HEAD,
                            fontSize: "clamp(40px,6.5vw,76px)",
                            fontWeight: 700,
                            letterSpacing: "-0.045em",
                            lineHeight: 1.02,
                            color: INK,
                            margin: "26px 0 0",
                            maxWidth: 820,
                        }}
                    >
                        {title}
                    </h1>
                    <p
                        style={{
                            fontFamily: BODY,
                            fontSize: "clamp(17px,2vw,19px)",
                            lineHeight: 1.65,
                            color: MUTED,
                            maxWidth: 640,
                            margin: "26px 0 0",
                        }}
                    >
                        {subtitle}
                    </p>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit, minmax(155px, 1fr))",
                            gap: 1,
                            background: LINE,
                            border: `1px solid ${LINE}`,
                            borderRadius: 12,
                            overflow: "hidden",
                            marginTop: 56,
                        }}
                    >
                        {meta.map((m, i) => (
                            <div
                                key={i}
                                style={{
                                    background: PAPER,
                                    padding: "20px 18px",
                                }}
                            >
                                <Eyebrow>{m.k}</Eyebrow>
                                <div
                                    style={{
                                        fontFamily: BODY,
                                        fontSize: 14.5,
                                        lineHeight: 1.45,
                                        color: INK,
                                        marginTop: 9,
                                    }}
                                >
                                    {m.v}
                                </div>
                            </div>
                        ))}
                    </div>

                    {status ? (
                        <div
                            style={{
                                marginTop: 20,
                                padding: "16px 20px",
                                background: TINT,
                                border: `1px solid ${LINE}`,
                                borderRadius: 12,
                                fontFamily: BODY,
                                fontSize: 13.5,
                                lineHeight: 1.6,
                                color: MUTED,
                                maxWidth: 720,
                            }}
                        >
                            {status}
                        </div>
                    ) : null}
                </Wrap>
            </div>

            <StatStrip
                accent={accent}
                items={[
                    { n: "83.3%", l: "intend to manage money responsibly" },
                    {
                        n: "57.1%",
                        l: "watch financial content and take no action",
                    },
                    {
                        n: "46×",
                        l: "“I don't know where to start” appeared in open responses",
                    },
                ]}
            />

            {/* ------------------------------------------------ chapter 1 -- */}
            <Chapter first>
                <Head
                    n="01"
                    kicker="Chapter One"
                    title="The question"
                    accent={accent}
                />
                <div className="flcs-secbody" style={{ paddingLeft: 0 }}>
                    <P lead>
                        If young adults already know they should save and invest
                        — and say they want to — what is actually stopping them?
                    </P>
                    <P>
                        Financial literacy is taught as a knowledge problem.
                        Every intervention that follows from that assumption
                        looks the same: more explainers, more courses, more
                        content. We suspected the barrier was somewhere else.
                    </P>
                    <P>
                        We chose young adults deliberately. They sit at the exact
                        moment lifelong financial habits form, and they're the
                        group most saturated with financial content and least
                        likely to act on it. The study set out to understand two
                        things: <B>how they feel</B> about learning money, and{" "}
                        <B>what they actually do</B> when they try.
                    </P>
                </div>
            </Chapter>

            {/* ------------------------------------------------ chapter 2 -- */}
            <Chapter>
                <Head
                    n="02"
                    kicker="Chapter Two"
                    title="How we researched"
                    body="Money is a topic people misreport on. That shaped every method choice."
                    accent={accent}
                />
                <div className="flcs-secbody" style={{ paddingLeft: 0 }}>
                    <P>
                        Surveys give you base rates, but people answer them
                        aspirationally. Interviews give you the truth underneath,
                        but not scale. Situational judgment tests sit between the
                        two — they force a choice inside a concrete scenario,
                        which is much harder to perform than an attitude
                        statement.
                    </P>
                    <Steps
                        accent={accent}
                        items={[
                            {
                                n: "Method 01",
                                h: "Survey · n = 77",
                                p: "Split into two cohorts — recently started earning, and not yet earning — to compare anticipated behaviour against lived behaviour.",
                            },
                            {
                                n: "Method 02",
                                h: "Interviews · n = 8",
                                p: "Not “do you invest” but “tell me about the last time you almost invested.” That reframing surfaced the emotional vocabulary.",
                            },
                            {
                                n: "Method 03",
                                h: "SJTs · 6 scenarios",
                                p: "Options written so no answer is obviously correct — each maps to an emotional posture, not a competence level.",
                            },
                        ]}
                    />
                    <P>
                        Analysis was thematic (Braun & Clarke) with affinity
                        mapping, read back through Kolb's Experiential Learning
                        Theory. Participation was voluntary and all data
                        de-identified — participants were disclosing financial
                        failure, so that mattered.
                    </P>
                    <P>
                        Triangulating the three instruments is what made the
                        finding visible:{" "}
                        <B>
                            the same person answers differently depending on how
                            you ask.
                        </B>{" "}
                        In the SJTs, <B>78%</B> said they'd stay calm facing an
                        unexpected expense. In interviews, the same population
                        described real financial stress. That gap is the study.
                    </P>
                </div>
            </Chapter>

            {/* ------------------------------------------------ chapter 3 -- */}
            <Chapter>
                <Head
                    n="03"
                    kicker="Chapter Three"
                    title="What we found"
                    body="Knowledge was almost never the missing variable."
                    accent={accent}
                />

                <Sec n="3.1" title="Confusion blocks action, not disinterest" accent={accent}>
                    <Bars
                        accent={accent}
                        rows={[
                            {
                                l: "Curious about investing but don't know where to start",
                                v: "66.7%",
                                w: 66.7,
                            },
                            {
                                l: "Watch financial content but take no action",
                                v: "57.1%",
                                w: 57.1,
                            },
                            {
                                l: "Avoid investing because it feels risky",
                                v: "28.6%",
                                w: 28.6,
                                mut: true,
                            },
                            {
                                l: "Blindly follow what others are doing",
                                v: "0%",
                                w: 1,
                                mut: true,
                            },
                        ]}
                    />
                    <P>
                        The most-mentioned barrier across open responses was{" "}
                        <B>“not knowing where to start” — 46 mentions</B>. Not
                        cost, not interest, not access. An entry-point problem.
                    </P>
                    <P>
                        And <B>nobody</B> reported blindly following others.
                        Combined with the 28.6% avoiding investing on risk
                        grounds, that reframes the whole population: they aren't
                        reckless, they're emotionally cautious.
                    </P>
                </Sec>

                <Sec n="3.2" title="Knowledge doesn't produce confidence" accent={accent}>
                    <P>
                        Placing each participant's stated knowledge next to their
                        emotional reality produced the clearest artefact of the
                        study.
                    </P>
                    <Table
                        accent={accent}
                        head={["Participant", "What they know", "What actually happens"]}
                        rows={[
                            [
                                "Veeda",
                                "Holds a degree in Finance & Accounting",
                                {
                                    em: "Still not confident investing — it means risking her own money",
                                },
                            ],
                            [
                                "Qausain",
                                "Studied quantitative finance",
                                "Never applied it; felt “scary” and seemed to need a huge lump sum",
                            ],
                            [
                                "Sakshi",
                                "Knows she should invest",
                                "Feels “lost and scared”; money stays in a basic savings account",
                            ],
                            [
                                "Anonymous",
                                "Understands the math of investing early",
                                "Procrastinated for months because it didn't feel “urgent”",
                            ],
                            [
                                "Shreyas",
                                "Knows decisions now compound later",
                                "Curiosity becomes a “burdensome task” under heavy jargon",
                            ],
                        ]}
                    />
                    <Quote accent={accent} cite="The finding, in one line">
                        A person with a finance degree can still be too afraid to
                        invest. That is not an information problem.
                    </Quote>
                </Sec>

                <Sec n="3.3" title="Five psychological barriers" accent={accent}>
                    <P>
                        Thematic analysis converged on five variables that
                        consistently intercept knowledge before it becomes
                        action. This model is the deliverable of the study.
                    </P>
                    <Barriers
                        accent={accent}
                        items={[
                            {
                                i: "B1",
                                h: "Analysis paralysis",
                                m: "Too many digital options → “zoning out”",
                                p: "Five of eight interviewees named the volume of financial content as their primary barrier. More explainers make this worse, not better.",
                            },
                            {
                                i: "B2",
                                h: "Present bias",
                                m: "No urgency → today outranks the future",
                                p: "Nothing bad happens today if you don't start today. The absence of a deadline is itself the problem.",
                            },
                            {
                                i: "B3",
                                h: "Loss aversion",
                                m: "Fear of risking one's own money, regardless of skill",
                                p: "Survives formal financial education intact. “Fear of making financial mistakes” appeared 21 times.",
                            },
                            {
                                i: "B4",
                                h: "Cognitive friction",
                                m: "Jargon read as a gate → “burdensome”",
                                p: "Terminology signals this isn't for you before any concept is even evaluated.",
                            },
                            {
                                i: "B5",
                                h: "Social comparison",
                                m: "Interest triggered by peer success",
                                p: "The only reliable ignition source we found. 71.4% said they'd ask questions and learn in a social setting.",
                            },
                        ]}
                    />
                </Sec>

                <Sec n="3.4" title="The passive learning loop" accent={accent}>
                    <P>
                        Read through Kolb's cycle, the breakdown is precise.
                        Experiential learning needs a concrete experience to
                        reflect on. Our participants never generate one — they
                        substitute consumption for experience, and the loop
                        closes on itself.
                    </P>
                    <Loop
                        accent={accent}
                        items={[
                            { t: "Trigger — peer or reel" },
                            { t: "Curiosity" },
                            { t: "Search for information", hot: true },
                            { t: "Overload", hot: true },
                            { t: "Save for later", hot: true },
                        ]}
                    />
                    <P>
                        Without experience there is nothing to reflect on, so
                        nothing consolidates — and the next trigger restarts the
                        same loop from zero.
                    </P>
                </Sec>
            </Chapter>

            {/* ------------------------------------------------ chapter 4 -- */}
            <Chapter>
                <Head
                    n="04"
                    kicker="Chapter Four"
                    title="So what"
                    body="What this changes about designing financial education — and where the study falls short."
                    accent={accent}
                />

                <Sec n="4.1" title="The design implication" accent={accent}>
                    <P>
                        The participants who <B>did</B> apply what they knew all
                        had one thing in common: they started with something
                        trivially small — a manual tracker, a low-risk
                        instrument, a tiny amount.
                    </P>
                    <P lead>
                        Reducing the emotional stakes of a financial decision
                        does more than increasing the amount of financial
                        information.
                    </P>
                    <P>
                        Which means the brief for financial education isn't
                        “explain it better.” It's{" "}
                        <B>
                            manufacture a first concrete experience small enough
                            that fear can't block it
                        </B>{" "}
                        — and design the entry point, not the curriculum.
                        Everything downstream in Kolb's cycle is waiting on that
                        one event.
                    </P>
                </Sec>

                <Sec n="4.2" title="Where it falls short" accent={accent}>
                    <P>
                        <B>The SJT sample was too small to report as
                        percentages.</B> At n = 9, a single response moves a
                        figure by 11 points. I'd report those as counts and treat
                        the survey as the only source of generalisable numbers.
                    </P>
                    <P>
                        <B>Recruitment skewed educated and urban.</B> The
                        literature flags that low-income and
                        immigrant-background individuals face steeper barriers,
                        and we captured none of that variance.
                    </P>
                    <P>
                        <B>Nothing was measured over time.</B> We identified the
                        barriers but never tested whether anything moves them —
                        which is the longitudinal gap we'd criticised in the
                        literature ourselves. That's the honest next study.
                    </P>
                </Sec>
            </Chapter>

            {/* ----------------------------------------------------- close -- */}
            <div
                className="flcs-close"
                style={{ borderTop: `1px solid ${LINE}`, background: TINT }}
            >
                <Wrap max={maxWidth}>
                    <p
                        style={{
                            fontFamily: HEAD,
                            fontSize: "clamp(28px,4vw,44px)",
                            fontWeight: 700,
                            letterSpacing: "-0.04em",
                            lineHeight: 1.12,
                            color: INK,
                            margin: 0,
                            maxWidth: 720,
                        }}
                    >
                        Make the first step small enough that{" "}
                        <span style={{ color: accent }}>
                            fear can't reach it.
                        </span>
                    </p>
                    <div style={{ marginTop: 28 }}>
                        <Eyebrow>
                            Emotional Drivers of Financial Learning Among Young
                            Adults · UCDR II
                        </Eyebrow>
                    </div>
                </Wrap>
            </div>
        </div>
    )
}

addPropertyControls(FinLitCaseStudy, {
    accent: {
        type: ControlType.Color,
        title: "Accent",
        defaultValue: "#16624A",
    },
    eyebrow: {
        type: ControlType.String,
        title: "Eyebrow",
        defaultValue: "UCDR II · UX Research",
    },
    title: {
        type: ControlType.String,
        title: "Title",
        defaultValue: "Knowing, but not doing.",
        displayTextArea: true,
    },
    subtitle: {
        type: ControlType.String,
        title: "Subtitle",
        displayTextArea: true,
        defaultValue:
            "77 young adults told us they want to be responsible with money. Almost none of them had started. We ran a mixed-methods study to find out what was actually in the way.",
    },
    role: {
        type: ControlType.String,
        title: "Role",
        defaultValue: "UX Researcher & Designer",
    },
    duration: {
        type: ControlType.String,
        title: "Context",
        defaultValue: "UCDR II · Academic research",
    },
    teamLabel: {
        type: ControlType.String,
        title: "Team",
        defaultValue: "Nidhi Patil, Rashmi Gore, Khushna Kazi, Digvijay Shelar",
    },
    platform: {
        type: ControlType.String,
        title: "Output",
        defaultValue: "Research findings + behavioural model",
    },
    toolsLabel: {
        type: ControlType.String,
        title: "Tools",
        defaultValue: "Google Forms, Figma, Miro",
    },
    status: {
        type: ControlType.String,
        title: "Status note",
        displayTextArea: true,
        defaultValue:
            "This is a research project. The output is a model of why financial knowledge fails to become behaviour — not a shipped product.",
    },
    maxWidth: {
        type: ControlType.Number,
        title: "Max width",
        defaultValue: 1080,
        min: 720,
        max: 1440,
        step: 20,
    },
})
