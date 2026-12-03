"use client"
// Race It Home: the order-screen entry, drawn in code.
// Two phone screens rebuilt from the coded prototype (OrderSuccess.tsx), with its own icons, map
// pins, type sizes and card stack: the takeover Blinkit sells at the top of the order screen, and
// the static card it sells inside the card list. Everything is sized in units of a 375px-wide
// phone (--u), so the screens scale with the frame. WaitSection is the whole block in chapter 08,
// so its copy can change here without touching RaceItHomeV3.tsx.
import * as React from "react"
import { Sub, Take } from "@/components/framer/RaceItHomeV3Parts"

const FU = "/media/images/"
const CAR = FU + "BPDEkD87FyEWbOLKLYxj4mCghA.webp"
const HW_LOGO = FU + "N6uVW38b1GZyVn5yZBcxzD24M.webp"
const MAP = FU + "SV6S21GVz40xzoZzUVL44gnejXY.svg"
const RIDER = FU + "caqU3OQaqd2OYDUvhLA9MRhpnQ.webp"
const STORE_PIN = FU + "7FIcllYQXrhbaYJPTbzLtiVs9gI.svg"
const HOME_PIN = FU + "9Pp87OQKNsTBEq3aaDVdlTIWwM.svg"
// A transparent 750 x 1624 spacer, so the frame sizes exactly like the screenshots beside it.
const SPACER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 750 1624'/>"
const u = (n: number) => `calc(var(--u)*${n})`

/* The prototype's icons (src/design/elements/Icons.tsx), unchanged. */
const IconArrowLeft = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 12H4.5M10.5 5.5 4 12l6.5 6.5" />
    </svg>
)
const IconChevronLeft = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m14.5 5-7 7 7 7" />
    </svg>
)
const IconChevronRight = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m9.5 5 7 7-7 7" />
    </svg>
)
const IconChevronDown = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m5 9.5 7 7 7-7" />
    </svg>
)
const IconExpand = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9.4 3.6H3.6v5.8M14.6 20.4h5.8v-5.8M20.4 9.4V3.6h-5.8M3.6 14.6v5.8h5.8" />
    </svg>
)
const IconMicSolid = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
      d="M24 33C28.962 33 33 28.962 33 24V12C33 7.038 28.962 3 24 3C19.038 3 15 7.038 15 12V24C15 28.962 19.038 33 24 33ZM18 12C18 8.691 20.691 6 24 6C27.309 6 30 8.691 30 12V24C30 27.309 27.309 30 24 30C20.691 30 18 27.309 18 24V12ZM39 22.5V24C39 31.755 33.06 38.082 25.5 38.844V43.5C25.5 43.8978 25.342 44.2794 25.0607 44.5607C24.7794 44.842 24.3978 45 24 45C23.6022 45 23.2206 44.842 22.9393 44.5607C22.658 44.2794 22.5 43.8978 22.5 43.5V38.85C14.94 38.079 9 31.752 9 23.994V22.494C9 22.0962 9.15804 21.7146 9.43934 21.4333C9.72064 21.152 10.1022 20.994 10.5 20.994C10.8978 20.994 11.2794 21.152 11.5607 21.4333C11.842 21.7146 12 22.0962 12 22.494V24C12 30.621 17.382 36 24 36C30.618 36 36 30.621 36 24V22.5C36 22.1022 36.158 21.7206 36.4393 21.4393C36.7206 21.158 37.1022 21 37.5 21C37.8978 21 38.2794 21.158 38.5607 21.4393C38.842 21.7206 39 22.1022 39 22.5Z"
      fill="currentColor"
    />
    </svg>
)
const IconMotorcycle = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
      d="M27 10.5H36C36.7956 10.5 37.5587 10.8161 38.1213 11.3787C38.6839 11.9413 39 12.7044 39 13.5C39 14.2956 38.6839 15.0587 38.1213 15.6213C37.5587 16.1839 36.7956 16.5 36 16.5H30M31.5 16.5L33 27L28.5 34.5H4.5V31.5C4.5 29.9087 5.13214 28.3826 6.25736 27.2574C7.38258 26.1321 8.9087 25.5 10.5 25.5H19.5M22.5 34.5L18 16.5H9M16.5 36C16.5 37.1935 16.0259 38.3381 15.182 39.182C14.3381 40.0259 13.1935 40.5 12 40.5C10.8065 40.5 9.66193 40.0259 8.81802 39.182C7.97411 38.3381 7.5 37.1935 7.5 36M43.5 36C43.5 37.1935 43.0259 38.3381 42.182 39.182C41.3381 40.0259 40.1935 40.5 39 40.5C37.8065 40.5 36.6619 40.0259 35.818 39.182C34.9741 38.3381 34.5 37.1935 34.5 36C34.5 34.8065 34.9741 33.6619 35.818 32.818C36.6619 31.9741 37.8065 31.5 39 31.5C40.1935 31.5 41.3381 31.9741 42.182 32.818C43.0259 33.6619 43.5 34.8065 43.5 36Z"
      stroke="currentColor"
      strokeWidth="3"
    />
    </svg>
)
const IconShieldCheck = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
      d="M40.84 12.22L24.9 4.22C24.34 3.94 23.66 3.94 23.1 4.22L7.16 12.22C6.54 12.52 6.14 13.12 6.06 13.8C6.04 14.02 4.14 35.34 23.16 43.82C23.4171 43.9384 23.6969 43.9998 23.98 43.9998C24.2631 43.9998 24.5429 43.9384 24.8 43.82C43.82 35.32 41.94 14 41.9 13.8C41.8681 13.4643 41.7501 13.1424 41.5574 12.8656C41.3647 12.5888 41.1038 12.3665 40.8 12.22H40.84ZM22 30.84L16.58 25.42L19.4 22.6L21.98 25.18L28.56 18.6L31.38 21.42L21.96 30.84H22Z"
      fill="currentColor"
    />
    </svg>
)
const IconPhoneCall = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M40 21.998H44C44 11.738 36.254 4 25.98 4V8C34.104 8 40 13.886 40 21.998Z" fill="currentColor" />
    <path
      d="M26 16C30.206 16 32 17.794 32 22H36C36 15.55 32.45 12 26 12V16ZM32.844 26.886C32.4599 26.5362 31.9548 26.3496 31.4356 26.3657C30.9164 26.3817 30.4237 26.5992 30.062 26.972L25.276 31.894C24.124 31.674 21.808 30.952 19.424 28.574C17.04 26.188 16.318 23.866 16.104 22.722L21.022 17.934C21.3948 17.5723 21.6123 17.0796 21.6283 16.5604C21.6444 16.0412 21.4578 15.5361 21.108 15.152L13.718 7.026C13.3681 6.64071 12.8818 6.40701 12.3623 6.37452C11.8429 6.34203 11.3312 6.51332 10.936 6.852L6.596 10.574C6.25022 10.921 6.04384 11.3829 6.016 11.872C5.986 12.372 5.414 24.216 14.598 33.404C22.61 41.414 32.646 42 35.41 42C35.814 42 36.062 41.988 36.128 41.984C36.6167 41.9551 37.0778 41.7481 37.424 41.402L41.144 37.06C41.4829 36.6651 41.6546 36.1535 41.6224 35.6341C41.5903 35.1147 41.357 34.6282 40.972 34.278L32.844 26.886Z"
      fill="currentColor"
    />
    </svg>
)
const IconShareUp = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
      d="M25.06 4.44C24.7787 4.1591 24.3975 4.00132 24 4.00132C23.6025 4.00132 23.2213 4.1591 22.94 4.44L12.44 14.94C12.175 15.2243 12.0308 15.6004 12.0377 15.989C12.0445 16.3776 12.2019 16.7484 12.4768 17.0232C12.7516 17.2981 13.1224 17.4555 13.511 17.4624C13.8996 17.4692 14.2757 17.325 14.56 17.06L22.5 9.12V30.5C22.5 30.8978 22.658 31.2794 22.9393 31.5607C23.2206 31.842 23.6022 32 24 32C24.3978 32 24.7794 31.842 25.0607 31.5607C25.342 31.2794 25.5 30.8978 25.5 30.5V9.12L33.44 17.06C33.5773 17.2074 33.7429 17.3256 33.9269 17.4076C34.1109 17.4895 34.3096 17.5336 34.511 17.5372C34.7124 17.5407 34.9124 17.5037 35.0992 17.4282C35.286 17.3528 35.4556 17.2405 35.5981 17.0981C35.7405 16.9556 35.8528 16.786 35.9282 16.5992C36.0037 16.4124 36.0407 16.2124 36.0372 16.011C36.0336 15.8096 35.9895 15.6109 35.9076 15.4269C35.8256 15.2429 35.7074 15.0773 35.56 14.94L25.06 4.44ZM7.5 22C7.89782 22 8.27936 22.158 8.56066 22.4393C8.84196 22.7206 9 23.1022 9 23.5V35.5C9 37.432 10.568 39 12.5 39H35.5C36.4283 39 37.3185 38.6312 37.9749 37.9749C38.6312 37.3185 39 36.4283 39 35.5V23.5C39 23.1022 39.158 22.7206 39.4393 22.4393C39.7206 22.158 40.1022 22 40.5 22C40.8978 22 41.2794 22.158 41.5607 22.4393C41.842 22.7206 42 23.1022 42 23.5V35.5C42 37.2239 41.3152 38.8772 40.0962 40.0962C38.8772 41.3152 37.2239 42 35.5 42H12.5C10.7761 42 9.12279 41.3152 7.90381 40.0962C6.68482 38.8772 6 37.2239 6 35.5V23.5C6 23.1022 6.15804 22.7206 6.43934 22.4393C6.72064 22.158 7.10218 22 7.5 22Z"
      fill="currentColor"
    />
    </svg>
)
const IconShrinkDiagonal = ({ s }: { s: string }) => (
    <svg style={{ width: s, height: s, display: "block" }} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
      d="M13 35L21.4615 26.5385M21.4615 33.3077V26.5385H14.6923M35 13L26.5385 21.4615M26.5385 14.6923V21.4615H33.3077"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    </svg>
)

const CSS = `

.rw-screen{position:absolute;inset:0;container-type:inline-size;overflow:hidden;background:#F5F8FA;font-family:Figtree,system-ui,sans-serif;color:#1F1F1F;text-align:left}
.rw-in{--u:calc(100cqw / 375);position:absolute;inset:0}
.rw-in *{box-sizing:border-box;margin:0}
.rw-top{background:#328617;color:#fff;text-align:center;padding:calc(var(--u)*16) calc(var(--u)*56) calc(var(--u)*14);position:relative}
.rw-back{position:absolute;left:calc(var(--u)*12);top:calc(var(--u)*12);width:calc(var(--u)*40);height:calc(var(--u)*40);border-radius:50%;background:#F1F6EE;display:grid;place-items:center;color:#1F1F1F}
.rw-k{font-size:calc(var(--u)*14);font-weight:700;color:rgba(255,255,255,.92)}
.rw-eta{font-size:calc(var(--u)*24);font-weight:800;letter-spacing:-.4px;margin-top:calc(var(--u)*3)}
.rw-map{position:relative;margin:calc(var(--u)*10) calc(var(--u)*12) 0;border-radius:calc(var(--u)*18);overflow:hidden;aspect-ratio:740/414;background:#E3E4EC;box-shadow:0 1px 4px rgba(16,20,24,.08)}
.rw-map svg.rw-mapsvg,.rw-mini svg.rw-mapsvg{position:absolute;inset:0;width:100%;height:100%}
.rw-zoom{position:absolute;top:calc(var(--u)*10);right:calc(var(--u)*10);width:calc(var(--u)*34);height:calc(var(--u)*34);border-radius:50%;display:grid;place-items:center;background:#fff;color:#1F1F1F;box-shadow:0 2px 8px rgba(16,20,24,.18)}
.rw-share{position:absolute;right:calc(var(--u)*10);bottom:calc(var(--u)*10);display:inline-flex;align-items:center;gap:calc(var(--u)*7);background:#fff;color:#328617;border-radius:999px;padding:calc(var(--u)*8) calc(var(--u)*14);font-size:calc(var(--u)*12);font-weight:700;box-shadow:0 2px 10px rgba(16,20,24,.18)}
.rw-body{padding:calc(var(--u)*12) calc(var(--u)*12) 0;display:grid;gap:calc(var(--u)*12)}
.rw-c{background:#fff;border-radius:calc(var(--u)*16);overflow:hidden}
.rw-hd{display:flex;align-items:center;gap:calc(var(--u)*14);padding:calc(var(--u)*16)}
.rw-hd.rw-top-align{align-items:flex-start}
.rw-ic{flex:0 0 calc(var(--u)*46);width:calc(var(--u)*46);height:calc(var(--u)*46);border-radius:50%;display:grid;place-items:center;background:#F0F1F5;color:#1F1F1F}
.rw-logo{background:#fff;border:1px solid #E8E8E8;overflow:hidden}
.rw-logo img{width:calc(var(--u)*34);display:block}
.rw-t{flex:1;min-width:0}
.rw-t b{display:block;font-size:calc(var(--u)*17);font-weight:700;line-height:1.28;letter-spacing:-.2px}
.rw-t small{display:block;font-size:calc(var(--u)*15);color:#666;line-height:1.35;margin-top:calc(var(--u)*2)}
.rw-go{display:inline-flex;align-items:center;gap:2px;margin-top:calc(var(--u)*6);font-size:calc(var(--u)*13);font-weight:700;color:#328617}
.rw-who{display:flex;align-items:center;gap:calc(var(--u)*12);padding:calc(var(--u)*16) calc(var(--u)*16) calc(var(--u)*12)}
.rw-face{flex:0 0 calc(var(--u)*46);width:calc(var(--u)*46);height:calc(var(--u)*46);border-radius:50%;object-fit:cover}
.rw-name{flex:1;font-size:calc(var(--u)*21);font-weight:700;letter-spacing:-.3px;line-height:1.22}
.rw-call{flex:none;width:calc(var(--u)*42);height:calc(var(--u)*42);border-radius:50%;display:grid;place-items:center;background:#ECFFEC;color:#328617}
.rw-said{position:relative;margin:0 calc(var(--u)*16) calc(var(--u)*14);padding:calc(var(--u)*11) calc(var(--u)*14);border-radius:calc(var(--u)*12);background:#ECFFEC;color:#1B7A2C;font-size:calc(var(--u)*15);font-weight:500;line-height:1.35}
.rw-said:before{content:"";position:absolute;left:calc(var(--u)*12);top:calc(var(--u)*-6);width:calc(var(--u)*15);height:calc(var(--u)*7);background:#ECFFEC;clip-path:polygon(0 100%,100% 100%,12% 0)}
.rw-row{display:flex;align-items:center;gap:calc(var(--u)*14);padding:calc(var(--u)*16);border-top:1px solid #E8E8E8;font-size:calc(var(--u)*15);color:#666;line-height:1.35}
.rw-row b{color:#1F1F1F;font-weight:400}
.rw-shield{flex:none;color:#328617;display:grid;place-items:center}
.rw-row .rw-grow{flex:1}
.rw-hero{background:linear-gradient(180deg,#FFFFFF 0%,#FFFFFF 40%,#E9ECF1 100%);text-align:center;padding:calc(var(--u)*60) calc(var(--u)*24) calc(var(--u)*56);position:relative;display:flex;flex-direction:column;align-items:center}
.rw-hero .rw-back{background:none;color:#1F1F1F}
.rw-brand{position:absolute;right:calc(var(--u)*12);top:calc(var(--u)*18);height:calc(var(--u)*26)}
.rw-h{font-size:calc(var(--u)*30);font-weight:800;letter-spacing:-.5px;line-height:1.1}
.rw-sub{font-size:calc(var(--u)*15);font-weight:600;color:#363636;margin-top:calc(var(--u)*4)}
.rw-car{width:78%;max-width:calc(var(--u)*300);aspect-ratio:496/400;object-fit:cover;object-position:center 35%;margin:calc(var(--u)*4) 0 calc(var(--u)*6)}
.rw-v{font-size:calc(var(--u)*13);font-weight:700}
.rw-tc{font-size:calc(var(--u)*10);color:#666;margin-top:calc(var(--u)*2)}
.rw-cta{margin-top:calc(var(--u)*10);background:#1F1F1F;color:#fff;font-size:calc(var(--u)*13);font-weight:700;padding:calc(var(--u)*9) calc(var(--u)*20);border-radius:calc(var(--u)*8)}
.rw-dots{display:flex;gap:calc(var(--u)*4);margin-top:calc(var(--u)*12)}
.rw-dots i{width:calc(var(--u)*6);height:calc(var(--u)*3);border-radius:2px;background:rgba(31,31,31,.25)}
.rw-dots i:first-child{width:calc(var(--u)*18);background:#1F1F1F}
.rw-eta-card{position:relative;z-index:3;display:flex;align-items:center;gap:calc(var(--u)*12);margin:calc(var(--u)*-40) calc(var(--u)*12) 0;padding:calc(var(--u)*14) calc(var(--u)*12) calc(var(--u)*14) calc(var(--u)*16);background:#fff;border-radius:calc(var(--u)*16);box-shadow:0 1px 4px rgba(16,20,24,.08)}
.rw-eta-card small{display:block;font-size:calc(var(--u)*13);color:#666}
.rw-eta-card b{display:block;margin-top:calc(var(--u)*2);font-size:calc(var(--u)*18);font-weight:800;line-height:1.2;color:#328617;letter-spacing:-.3px}
.rw-mini{position:relative;flex:0 0 calc(var(--u)*116);aspect-ratio:740/414;border-radius:calc(var(--u)*10);overflow:hidden;background:#E3E4EC}
.rw-expand{position:absolute;top:calc(var(--u)*5);right:calc(var(--u)*5);width:calc(var(--u)*22);height:calc(var(--u)*22);border-radius:50%;display:grid;place-items:center;background:#fff;color:#1F1F1F;box-shadow:0 1px 4px rgba(16,20,24,.2)}
`

/* The live map's drawing (DeliveryMap.tsx): the base, the store pin and the home pin. */
function MapArt() {
    return (
        <svg className="rw-mapsvg" viewBox="0 0 740 414" aria-hidden="true">
            <image href={MAP} x="0" y="0" width="740" height="414" />
            <image href={STORE_PIN} x="551.21" y="43.72" width="62" height="64.48" />
            <image href={HOME_PIN} x="141.26" y="283.06" width="29" height="40" />
        </svg>
    )
}

function Frame(p: { children: React.ReactNode; label: string }) {
    return (
        <div className="rh-phone">
            <div className="rh-phone-screen" style={{ position: "relative" }}>
                <img loading="lazy" decoding="async" src={SPACER} alt={p.label} />
                <div className="rw-screen" aria-hidden="true">
                    <div className="rw-in">{p.children}</div>
                </div>
            </div>
        </div>
    )
}

function Partner() {
    return (
        <div className="rw-c">
            <div className="rw-who">
                <img loading="lazy" decoding="async" className="rw-face" src={RIDER} alt="" />
                <p className="rw-name">I’m Sangram, your delivery partner</p>
                <span className="rw-call">
                    <IconPhoneCall s={u(24)} />
                </span>
            </div>
            <p className="rw-said">I have picked up your order, and I am on the way</p>
            <div className="rw-row">
                <span className="rw-shield">
                    <IconShieldCheck s={u(20)} />
                </span>
                <span className="rw-grow">
                    <b>Your Blinkit store is 1.6 km away.</b>
                    <br />
                    Learn about delivery partner safety
                </span>
                <IconChevronRight s={u(18)} />
            </div>
        </div>
    )
}

function Instructions() {
    return (
        <div className="rw-c">
            <div className="rw-hd">
                <span className="rw-ic">
                    <IconMicSolid s={u(21)} />
                </span>
                <span className="rw-t">
                    <b>Add delivery instructions</b>
                    <small>Help your delivery partner reach you faster</small>
                </span>
                <IconChevronDown s={u(20)} />
            </div>
        </div>
    )
}

function Details() {
    return (
        <div className="rw-c">
            <div className="rw-hd">
                <span className="rw-ic">
                    <IconMotorcycle s={u(21)} />
                </span>
                <span className="rw-t">
                    <b>Your delivery details</b>
                    <small>Details of your current order</small>
                </span>
            </div>
        </div>
    )
}

export function TakeoverScreen() {
    return (
        <Frame label="Order screen with the Race It Home takeover at the top">
            <div className="rw-hero">
                <span className="rw-back">
                    <IconArrowLeft s={u(22)} />
                </span>
                <img loading="lazy" decoding="async" className="rw-brand" src={HW_LOGO} alt="" />
                <p className="rw-h">Race It Home</p>
                <p className="rw-sub">Race while your order arrives</p>
                <img loading="lazy" decoding="async" className="rw-car" src={CAR} alt="" />
                <p className="rw-v">Win up to 20% off on Hot Wheels*</p>
                <p className="rw-tc">*Valid for 24 hours after your race. T&C apply</p>
                <span className="rw-cta">Race now</span>
                <span className="rw-dots">
                    <i />
                    <i />
                    <i />
                    <i />
                </span>
            </div>
            <div className="rw-eta-card">
                <span style={{ flex: 1 }}>
                    <small>Order is on the way</small>
                    <b>Arriving in 8 minutes</b>
                </span>
                <span className="rw-mini">
                    <MapArt />
                    <span className="rw-expand">
                        <IconExpand s={u(13)} />
                    </span>
                </span>
            </div>
            <div className="rw-body">
                <Partner />
                <Instructions />
                <Details />
            </div>
        </Frame>
    )
}

export function CardScreen() {
    return (
        <Frame label="Order screen with the Race It Home card under the map">
            <div className="rw-top">
                <span className="rw-back">
                    <IconChevronLeft s={u(22)} />
                </span>
                <p className="rw-k">Order is on the way</p>
                <p className="rw-eta">Arriving in 8 minutes</p>
            </div>
            <div className="rw-map">
                <MapArt />
                <span className="rw-zoom">
                    <IconShrinkDiagonal s={u(20)} />
                </span>
                <span className="rw-share">
                    <IconShareUp s={u(15)} />
                    Share current location
                </span>
            </div>
            <div className="rw-body">
                <div className="rw-c">
                    <div className="rw-hd rw-top-align">
                        <span className="rw-ic rw-logo">
                            <img loading="lazy" decoding="async" src={HW_LOGO} alt="" />
                        </span>
                        <span className="rw-t">
                            <b>Waiting for your order?</b>
                            <small>Race a Hot Wheels car and win up to 20% off</small>
                            <span className="rw-go">
                                Race now <IconChevronRight s={u(13)} />
                            </span>
                        </span>
                    </div>
                </div>
                <Partner />
                <Instructions />
                <Details />
            </div>
        </Frame>
    )
}

export function WaitStyles() {
    return <style>{CSS}</style>
}

/* Chapter 08, second half: the two order-screen slots the race can use while people wait. */
export function WaitSection() {
    return (
        <>
            <Sub label="A second way in" title="Race while the order is on its way.">
                <p className="t-body">
                    The home banner reaches people while they browse. After they order, they wait about 10 minutes with nothing to do.
                </p>
            </Sub>
            <WaitStyles />
            <div className="rh-phones" style={{ ["--n" as any]: 2, ["--m" as any]: 2, ["--pw" as any]: "240px" }}>
                <figure className="rh-fig rv">
                    <TakeoverScreen />
                    <figcaption>
                        <span className="t-label c-green">Takeover</span>
                        <span className="t-small">Full width at the top. The arrival time stays above it, and the map is one tap away.</span>
                    </figcaption>
                </figure>
                <figure className="rh-fig rv">
                    <CardScreen />
                    <figcaption>
                        <span className="t-label c-green">Card</span>
                        <span className="t-small">One card in the order list, shaped like the cards around it.</span>
                    </figcaption>
                </figure>
            </div>
        </>
    )
}
