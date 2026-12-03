"use client"
import { sized } from "@/lib/media"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
// @ts-ignore Framer code component module
import CaseStudyBackToTop from "@/components/framer/CaseStudyBackToTop"

/* The whole HDFC MyCards case study (/hdfc) as one component, responsive through container
   queries on .hc-shell (Desktop, Tablet and Phone share one instance).
   Every coded wireframe uses the same rough, lo-fi language as the Figma journey frames, and every
   figure carries a tag (Today, Exploration, Proposed, Empty state, Partial state, Edge case) so the
   story reads at a glance. Nothing here is presented as the final UI; no usability-test claims.
   The team asked for less scrolling; tabs were Digvijay's proposal, discussed with seniors and leads. */

const HEAD = "'Bricolage Grotesque', sans-serif"
const BODY = "'Schibsted Grotesk', sans-serif"
const UI = "'Inter', sans-serif"
const FONTS = ``

const FU = "/media/images/"
type Img = { src: string; w: number; h: number }
const im = (id: string, w: number, h: number): Img => ({ src: FU + id, w, h })

const IMG: Record<string, Img> = {
    heroGrid: im("m3qr72m2ikVNBervkO1x8XFXjvY.webp", 4080, 1576),
    heroBuilding: im("zuUfA5o4KA36l4dgcJKsrvUkg.webp", 3000, 2336),
    ia: im("SYqG7uLNnVkMjJb75CsWfr3QRg.webp", 1254, 1254),
    competitors: im("ITsd2Sxe9K0HHQrs5h6cL19WrP8.webp", 1194, 200),
    audit: im("SpHOCi357nktaA3A2Lng2XNn8s.webp", 1568, 988),
    inside: im("IHcv3yIkyjYitVWrHrGjYEKi2gk.webp", 2888, 1262),
    reddit: im("WVHHr42pRUffvpPi121HMKqAvE.webp", 608, 224),
    postCancel: im("22GbIp3QcIL8vNaayDsmOWq7qY.webp", 2196, 432),
    postRecurring: im("kUz2wON4NQIsgqIZslBEb87nMAc.webp", 1610, 539),
    postTransactions: im("uwtZKutrdcuMfooHVHZumqki1vc.webp", 1610, 901),
    beforeSpend: im("zqlwYcA7jIgRVKyQdxOgFIFgMsg.webp", 1692, 930),
    beforeEmi: im("gGv5pOoYZmxLSMEsaZOmnPtz4.webp", 2688, 1396),
    beforeSub: im("NHXsTiBs3aB0Jy0Ubu4EsywI0.webp", 1536, 843),
    realEmi: im("4JSUEo0ati5XlPGT99MfGEH8mI0.webp", 1560, 516),
    afterSpend: im("FrDQxT9VTfYvWeMHbBorfUq9HY.webp", 1586, 992),
    afterEmi: im("JYP3UeJwr4orA26zrRIJNoDkc.webp", 2688, 1580),
    afterSub: im("dLnpxUhDSLUHO6ZzQhHT3uRLYE.webp", 1536, 961),
    coinMan: im("kfz3GkaGzZCMAjA4qC3NdsEhQ.webp", 1024, 1024),
    cardholder: im("WGeOBMyJ2isPhVbTTkkxroglG6k.webp", 960, 1280),
}

const LOGO_SVG = `<svg viewBox="0 0 434 85" xmlns="http://www.w3.org/2000/svg"><g transform="translate(-0.41 -0.00)"><path d="M433.173 0H0V85H433.173V0Z" fill="white"/></g><g transform="translate(76.52 7.00)"><path d="M349.333 0H0V70.8333H349.333V0Z" fill="#004B8D"/></g><g transform="translate(98.50 25.50)"><path d="M0 33.4333V0H10.8992V11.3333H21.2394V0H32.1386V33.4333H21.2394V20.6833H10.8992V33.4333H0Z" fill="white"/></g><g transform="translate(137.15 25.78)"><path d="M10.8992 8.21667H13.6939C15.6501 8.21667 17.3269 8.5 18.1653 8.78333C19.0037 9.06667 19.5627 9.63333 19.8421 10.2C20.4011 10.7667 20.6805 11.6167 20.96 12.75C21.2394 13.8833 21.2395 15.0167 21.2395 16.15C21.2395 18.1333 20.96 19.8333 20.4011 20.9667C19.8421 22.3833 19.0037 23.2333 17.8859 23.8C17.3269 24.65 15.6501 24.9333 13.6939 24.9333H10.8992V8.21667ZM15.0912 33.15C17.6064 33.15 19.8421 32.8667 21.5189 32.5833C23.1957 32.0167 24.593 31.45 25.7109 30.8833C26.8288 30.0333 27.9467 29.1833 28.7851 28.05C29.6235 26.6333 30.4618 25.2167 31.0208 23.2333C31.5797 21.25 31.8592 18.9833 31.8592 16.4333C31.8592 12.75 31.3002 9.63333 29.9029 7.08333C28.5056 4.53333 26.5493 2.83333 24.0341 1.7C21.5189 0.566668 18.7243 0 15.0912 0H0V33.4333H15.0912V33.15Z" fill="white"/></g><g transform="translate(174.24 25.50)"><path d="M0 33.4333V0H25.7109V8.21667H10.8992V13.6H22.9162V21.8167H10.8992V33.4333H0Z" fill="white"/></g><g transform="translate(202.94 24.64)"><path d="M33.536 13.6H23.1957C22.9163 11.9 22.3573 10.4833 21.5189 9.63333C20.4011 8.78333 19.2832 8.21667 17.6064 8.21667C15.6501 8.21667 14.2528 9.06667 12.8555 10.4833C11.7376 11.9 10.8992 14.45 10.8992 17.85C10.8992 20.1167 11.1787 22.1 11.7376 23.2333C12.2965 24.3667 12.8555 25.5 13.9733 26.0667C14.8117 26.6333 15.9296 26.9167 17.3269 26.9167C19.0037 26.9167 20.4011 26.6333 21.2395 25.5C22.3573 24.65 22.9163 23.2333 22.9163 21.25H33.2565C32.977 23.2333 32.6976 24.9333 32.1386 26.6333C31.5797 28.05 30.4618 29.4667 29.0645 30.8833C27.6672 32.3 25.9904 33.4333 24.0341 34.2833C22.0779 35.1333 19.8421 35.4167 17.3269 35.4167C14.8117 35.4167 12.576 35.1333 10.3403 34.2833C8.10454 33.4333 6.42774 32.3 5.0304 31.1667C3.63307 29.75 2.51522 28.05 1.67682 26.35C0.55895 23.8 0 20.9667 0 17.85C0 15.3 0.279471 12.75 1.11787 10.4833C1.95627 8.21667 3.07415 6.23333 4.47148 4.81667C5.86881 3.4 7.5456 2.26667 9.2224 1.41667C12.0171 0.566667 14.5323 0 17.3269 0C19.8421 0 22.0779 0.283332 24.0341 1.13333C26.2699 1.98333 27.9466 2.83333 29.344 4.25C30.7413 5.66667 31.8592 7.36667 32.4181 9.06667C32.9771 10.4833 33.2565 11.9 33.536 13.6Z" fill="white"/></g><g transform="translate(257.12 25.50)"><path d="M13.9733 7.65C15.3707 7.65 16.4885 7.65 17.0474 7.93333C17.6064 8.21666 18.1653 8.5 18.7243 9.06667C19.0037 9.63333 19.2832 10.2 19.2832 10.7667C19.2832 11.6167 19.0037 12.4667 18.4448 12.75C17.8858 13.3167 16.4885 13.6 14.8117 13.6H10.6197V7.65H13.9733ZM16.768 33.4333C19.2832 33.4333 21.2395 33.4333 22.0779 33.15C23.1957 32.8667 24.3136 32.5833 25.4314 32.0167C26.5493 31.45 27.3877 30.8833 27.9466 30.3167C28.785 29.4667 29.344 28.6167 29.9029 27.4833C30.4619 26.35 30.4618 24.9333 30.4618 23.5167C30.4618 21.5333 29.9029 19.8333 29.0645 18.4167C27.9466 17 26.8288 16.15 25.152 15.5833C27.9466 13.8833 29.344 11.3333 29.344 8.5C29.344 5.38333 27.9466 3.11666 25.4314 1.7C23.4752 0.566665 20.4011 0 16.4885 0H0V33.4333H16.768ZM15.0912 19.55C17.3269 19.55 18.7243 19.8333 19.2832 20.4C19.8421 20.9667 20.4011 21.8167 20.4011 22.6667C20.4011 23.8 20.1216 24.3667 19.2832 24.9333C18.7243 25.5 17.3269 25.7833 15.0912 25.7833H10.6197V19.55H15.0912Z" fill="white"/></g><g transform="translate(291.03 25.50)"><path d="M20.6805 22.3833H13.6939L17.0475 10.2L20.6805 22.3833ZM10.3403 33.4333L11.4581 28.9H22.3573L23.7546 33.4333H34.6538L22.9163 0H11.7376L0 33.4333H10.3403Z" fill="white"/></g><g transform="translate(330.26 25.50)"><path d="M0 33.4333V0H10.0608L21.5189 18.1333V0H31.8592V33.4333H21.5189L10.3403 16.15V33.4333H0Z" fill="white"/></g><g transform="translate(369.28 25.50)"><path d="M0 33.4333V0H10.6197V11.05L20.4011 0H33.2565L21.2395 12.75L34.6539 33.4333H21.5189L13.4144 20.1167L10.6197 23.2333V33.4333H0Z" fill="white"/></g><g transform="translate(45.06 46.05)"><path d="M19.2832 19.55H0V31.7333H31.5797V0H19.2832V19.55Z" fill="#EC1C24"/></g><g transform="translate(6.64 6.59)"><path d="M12.2965 12.4667H31.3002V0H0V32.0167H12.2965V12.4667Z" fill="#EC1C24"/></g><g transform="translate(6.64 46.05)"><path d="M12.2965 19.55V0H0V31.7333H31.3002V19.55H12.2965Z" fill="#EC1C24"/></g><g transform="translate(45.06 6.59)"><path d="M0 0V12.4667H19.2832V32.0167H31.5797V0H0Z" fill="#EC1C24"/></g><g transform="translate(31.28 31.64)"><path d="M20.96 0H0V21.25H20.96V0Z" fill="#004B8D"/></g></svg>`

/* puzzle outlines lifted from the original layers: [viewBox, path] */
const PUZZLE: Record<string, [string, string]> = {
    transactions: ["0 0 226 226", "M107.535 214.62C93.9962 216.373 81.5993 206.819 79.8459 193.281C79.6808 192.006 79.6162 190.741 79.6458 189.494C79.7343 185.771 76.75 182.05 73.0566 182.528L26.0681 188.614C23.3604 188.965 20.881 187.054 20.5303 184.346L14.4449 137.358C13.9666 133.665 17.6874 130.68 21.4105 130.769C22.6572 130.798 23.922 130.733 25.197 130.568C38.7357 128.815 48.2896 116.418 46.5362 102.879C44.7828 89.3407 32.3861 79.7868 18.8474 81.5402C17.5724 81.7053 16.3328 81.965 15.1347 82.3113C11.5569 83.3452 7.19867 81.4072 6.72034 77.7139L0.634726 30.7245C0.284044 28.0168 2.19482 25.5374 4.90256 25.1867L51.8917 19.1011C55.5851 18.6228 58.5693 22.3436 58.4805 26.0668C58.4507 27.3139 58.5153 28.579 58.6805 29.8544C60.434 43.3929 72.8309 52.9467 86.3693 51.1936C99.908 49.4402 109.462 37.0434 107.709 23.5048C107.543 22.2295 107.284 20.9896 106.937 19.7913C105.903 16.2135 107.841 11.8551 111.535 11.3767L158.524 5.29113C161.232 4.94045 163.711 6.85122 164.062 9.55896L170.147 56.5486C170.626 60.2419 174.984 62.1798 178.562 61.1458C179.76 60.7995 180.999 60.5398 182.274 60.3746C195.813 58.6213 208.21 68.1754 209.963 81.7138C211.717 95.2525 202.163 107.649 188.624 109.403C187.349 109.568 186.084 109.633 184.837 109.603C181.114 109.515 177.394 112.499 177.872 116.193L183.957 163.18C184.308 165.888 182.397 168.368 179.69 168.718L132.701 174.804C129.008 175.282 127.069 179.64 128.103 183.218C128.449 184.416 128.709 185.656 128.874 186.931C130.627 200.47 121.073 212.866 107.535 214.62Z"],
    emis: ["0 0 244 221", "M217.008 142.585C212.63 155.526 198.589 162.468 185.648 158.09C184.429 157.678 183.263 157.179 182.156 156.604C178.848 154.888 174.191 155.934 172.996 159.464L157.801 204.38C156.925 206.968 154.117 208.356 151.529 207.481L106.614 192.285C103.084 191.091 102.037 186.434 103.754 183.126C104.329 182.018 104.827 180.852 105.239 179.633C109.617 166.692 102.676 152.653 89.7349 148.275C76.7936 143.896 62.7533 150.837 58.375 163.779C57.9626 164.997 57.6509 166.226 57.4352 167.455C56.7911 171.126 53.1322 174.192 49.6018 172.997L4.68647 157.802C2.0982 156.926 0.709851 154.118 1.5855 151.53L16.7807 106.615C17.9751 103.085 22.6324 102.038 25.9405 103.755C27.0483 104.33 28.2138 104.828 29.4326 105.24C42.3738 109.618 56.4141 102.677 60.7925 89.7361C65.1707 76.7948 58.2287 62.7541 45.2874 58.3759C44.0686 57.9636 42.8401 57.6518 41.6108 57.4359C37.94 56.7915 34.8748 53.1323 36.0691 49.6019L51.2646 4.68646C52.1403 2.0982 54.9483 0.709851 57.5366 1.5855L204.379 51.2643C206.967 52.14 208.356 54.948 207.48 57.5363L192.284 102.452C191.09 105.982 194.155 109.641 197.826 110.285C199.056 110.501 200.284 110.812 201.503 111.225C214.444 115.603 221.386 129.644 217.008 142.585Z"],
    subscriptions: ["0 0 219 180", "M218.697 89.6299C218.697 104.48 206.659 116.518 191.808 116.519C190.41 116.519 189.036 116.412 187.695 116.206C183.691 115.59 179.26 118.29 179.26 122.341L179.26 173.882C179.26 176.852 176.852 179.26 173.882 179.26L122.342 179.26C118.291 179.26 115.59 174.829 116.206 170.825C116.412 169.483 116.518 168.11 116.518 166.711C116.518 151.861 104.48 139.822 89.6297 139.822C74.7796 139.822 62.7413 151.861 62.741 166.711C62.741 168.11 62.848 169.484 63.0541 170.825C63.6695 174.829 60.9697 179.26 56.9185 179.26L5.37762 179.26C2.40755 179.26 -0.000167741 176.852 -0.000167612 173.882L-0.000165359 122.341C-0.000165182 118.29 4.43071 115.59 8.43489 116.206C9.7757 116.412 11.1492 116.519 12.5477 116.519C27.3981 116.519 39.4373 104.48 39.4373 89.6299C39.4373 74.7796 27.398 62.7412 12.5477 62.7412C11.1492 62.7412 9.77567 62.8482 8.43487 63.0542C4.4307 63.6696 -0.000162676 60.9699 -0.000162499 56.9187L-0.000160246 5.3778C-0.000160116 2.40772 2.40755 1.05237e-07 5.37763 2.35063e-07L56.9185 2.48798e-06C60.9697 2.66507e-06 63.6695 4.43092 63.0541 8.43509C62.848 9.77622 62.7411 11.15 62.7411 12.5488C62.7413 27.3989 74.7796 39.4374 89.6297 39.4375C104.48 39.4375 116.518 27.399 116.518 12.5488C116.518 11.1501 116.412 9.77632 116.206 8.4352C115.59 4.431 118.291 5.17065e-06 122.342 5.34773e-06L173.882 7.60061e-06C176.852 7.73044e-06 179.26 2.40773 179.26 5.3778L179.26 56.9186C179.26 60.9698 183.691 63.6697 187.695 63.0543C189.036 62.8482 190.41 62.7412 191.808 62.7412C206.659 62.7415 218.697 74.7797 218.697 89.6299Z"],
    overview: ["0 0 212 306", "M105.933 0C123.484 0.000228488 137.712 14.229 137.712 31.7803C137.712 33.4332 137.585 35.0565 137.342 36.6412C136.615 41.3736 139.805 46.6104 144.593 46.6104L205.508 46.6104C209.019 46.6104 211.864 49.456 211.864 52.9663L211.864 113.881C211.864 118.669 206.628 121.86 201.895 121.133C200.31 120.889 198.687 120.763 197.034 120.763C179.483 120.763 165.254 134.992 165.254 152.543C165.254 170.094 179.483 184.322 197.034 184.322C198.687 184.322 200.31 184.196 201.895 183.952C206.628 183.224 211.864 186.415 211.864 191.203V252.119C211.864 255.629 209.019 258.475 205.508 258.475L144.593 258.475C139.805 258.475 136.615 263.711 137.342 268.444C137.585 270.029 137.712 271.652 137.712 273.306C137.712 290.857 123.484 305.085 105.933 305.085C88.3813 305.085 74.1526 290.857 74.1523 273.306C74.1523 271.652 74.2788 270.029 74.5224 268.444C75.2497 263.711 72.0588 258.475 67.2708 258.475H6.35594C2.84565 258.475 0 255.629 0 252.119L0 191.203C0 186.415 5.23668 183.224 9.96911 183.952C11.5538 184.196 13.1771 184.322 14.8301 184.322C32.3814 184.322 46.6101 170.094 46.6104 152.543C46.6104 134.992 32.3815 120.763 14.8301 120.763C13.1772 120.763 11.5539 120.889 9.96914 121.133C5.23671 121.86 0 118.669 0 113.881L0 52.9663C0 49.456 2.84565 46.6104 6.35593 46.6104L67.2709 46.6104C72.0588 46.6104 75.2496 41.3736 74.5223 36.6412C74.2788 35.0565 74.1524 33.4332 74.1523 31.7803C74.1523 14.2289 88.3812 3.486e-07 105.933 0Z"],
}

/* ---------- content ---------- */

const META = [
    { k: "Role", v: "Product Designer", s: "Intern" },
    { k: "Duration", v: "2 months", s: "May–July" },
    { k: "Platform", v: "MyCards", s: "Mobile web app" },
    { k: "Year", v: "2026", s: "" },
]

const GLANCE = [
    { k: "The problem", v: "What did I spend, what’s due, what renews? No quick answers." },
    { k: "My part", v: "Researched and designed a tabbed Overview for the home screen." },
]

const BEFORE = [
    { t: "See a recent spend", img: "beforeSpend", alt: "3 wireframe steps: home, Manage Card, then Transactions", d: "2 taps from the home screen." },
    { t: "See your EMIs", img: "beforeEmi", alt: "4 wireframe steps: home, Manage Card, Linked EMI, then EMI list", d: "3 taps deep, split across three places." },
    { t: "Check a subscription", img: "beforeSub", alt: "A 404 Tab not found screen where a subscriptions tab would be", d: "Not in MyCards at all." },
]

const AFTER = [
    { t: "See a recent spend", img: "afterSpend", alt: "2 wireframe steps: home, then the Overview with the Transactions tab open", d: <><strong>2 taps → 0.</strong> Recent spends are on the home screen.</> },
    { t: "See your EMIs", img: "afterEmi", alt: "2 wireframe steps: home, then the Overview with the EMIs tab open", d: <><strong>3 taps → 1.</strong> One tab, one list.</> },
    { t: "Check a subscription", img: "afterSub", alt: "2 wireframe steps: home, then the Overview with the Subscriptions tab open", d: <><strong>New.</strong> See every subscription and when it renews.</> },
]

const ROW_VS_DETAIL = [
    { tab: "Transactions", row: "Merchant, date, amount", detail: "Reference ID, category, card used, status" },
    { tab: "EMIs", row: "Monthly amount, instalments left, next due date", detail: "EMI reference, interest rate, tenure, closing amount" },
    { tab: "Subscriptions", row: "Service, renewal date, amount, status", detail: "Mandate ID, maximum limit, cancel or pause" },
]

const TAB_REASONS = [
    { g: "Navigation", t: "Fewer steps to each list", d: "Recent transactions appear first. EMIs and subscriptions are one tab away." },
    { g: "Navigation", t: "A stable section height", d: "Switching lists keeps the content below in place." },
    { g: "Discoverability", t: "Subscriptions are visible", d: "A named tab makes subscriptions easier to spot." },
    { g: "Comprehension", t: "Clear payment types", d: "Separate lists distinguish purchases, instalments and recurring payments." },
]

const LESSONS = [
    { t: "Use feedback to guide exploration.", d: "The request for less scrolling led me to compare layouts and propose tabs." },
    { t: "Design with real records.", d: "Bank references challenged my assumption that every EMI could use a product name." },
    { t: "Design beyond full lists.", d: "Empty and partial states need as much thought as populated screens." },
    { t: "Keep offers relevant.", d: "I limited Smart EMI prompts to eligible transactions." },
]

/* ---------- building blocks ---------- */

function srcSet(i: Img) {
    const long = Math.max(i.w, i.h)
    return [512, 1024, 2048]
        .filter((s) => s < long)
        .map((s) => `${sized(i.src, Math.round((i.w * s) / long))} ${Math.round((i.w * s) / long)}w`)
        .concat(`${i.src} ${i.w}w`)
        .join(", ")
}

function Picture(p: { k: string; alt: string; className?: string; sizes?: string; eager?: boolean }) {
    const i = IMG[p.k]
    return <img className={p.className} src={i.src} srcSet={srcSet(i)} sizes={p.sizes || "(max-width: 700px) 100vw, 1000px"} width={i.w} height={i.h} alt={p.alt} loading={p.eager ? "eager" : "lazy"} decoding="async" />
}

function Sec(p: { n: string; id: string; title: string; children: React.ReactNode }) {
    return (
        <section className="hc-sec" id={p.id} aria-labelledby={p.id + "-h"}>
            <p className="hc-num" aria-hidden="true">({p.n})</p>
            <div className="hc-col">
                <h2 id={p.id + "-h"} className="hc-h2">
                    {p.title}
                    <span className="hc-dot">.</span>
                </h2>
                {p.children}
            </div>
        </section>
    )
}

function Puzzle(p: { k: keyof typeof PUZZLE; label: string; rot: number; filled?: boolean; className?: string }) {
    const [vb, d] = PUZZLE[p.k]
    return (
        <div className={"hc-pz " + (p.className || "")}>
            <svg viewBox={vb} style={{ transform: `rotate(${p.rot}deg)` }} aria-hidden="true">
                <path d={d} fill={p.filled ? "var(--accent)" : "#fff"} stroke={p.filled ? "var(--accent)" : "rgb(44,99,214)"} strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className={p.filled ? "is-filled" : ""}>{p.label}</span>
        </div>
    )
}

/* ---------- rough wireframes ----------
   Drawn in the same lo-fi language as the Figma journey wireframes: light grey frame, grey
   circles and bars, real words only where the word is the point (tab names, statuses, titles). */

type Kind = "today" | "first" | "explore" | "chosen" | "empty" | "partial" | "edge"
const KIND_LABEL: Record<Kind, string> = {
    today: "Today",
    first: "First iteration",
    explore: "Exploration",
    chosen: "Proposed",
    empty: "Empty state",
    partial: "Partial state",
    edge: "Edge case",
}

/** A labelled wireframe: tag on top, the frame, then a short title and one line of why. */
function Fig(p: { kind: Kind; title: string; note?: string; children: React.ReactNode }) {
    return (
        <figure className={"lf-fig is-" + p.kind}>
            <span className="lf-tag">{KIND_LABEL[p.kind]}</span>
            {p.children}
            <figcaption>
                <strong>{p.title}</strong>
                {p.note && <span>{p.note}</span>}
            </figcaption>
        </figure>
    )
}

function Frame(p: { label: string; children: React.ReactNode; tall?: boolean }) {
    return (
        <div className={"lf" + (p.tall ? " is-tall" : "")} role="img" aria-label={p.label}>
            <div className="lf-in" aria-hidden="true">{p.children}</div>
        </div>
    )
}

function Bar(p: { w: string; t?: "d" | "l" }) {
    return <i className={"lf-bar is-" + (p.t || "l")} style={{ width: p.w }} />
}

type Tone = "fail" | "wait" | "tag"
function Row(p: { chip?: string; tone?: Tone; hint?: string; w?: string }) {
    return (
        <li className="lf-row">
            <i className="lf-dot" />
            <span className="lf-main">
                <Bar w={p.w || "64%"} t="d" />
                <Bar w="40%" />
                {p.hint && <em className="lf-hint">{p.hint}</em>}
            </span>
            <span className="lf-end">
                <Bar w="40px" t="d" />
                {p.chip ? <b className={"lf-chip is-" + (p.tone || "tag")}>{p.chip}</b> : <Bar w="26px" />}
            </span>
        </li>
    )
}

function Rows(p: { n?: number; rows?: React.ReactNode }) {
    const widths = ["64%", "52%", "70%", "58%"]
    return <ul className="lf-list">{p.rows || Array.from({ length: p.n || 3 }).map((_, i) => <Row key={i} w={widths[i % 4]} />)}</ul>
}

function Tabs(p: { on: 0 | 1 | 2; marks?: boolean }) {
    return (
        <div className="lf-tabs">
            {["Transactions", "EMIs", "Subscriptions"].map((t, i) => (
                <span key={t} className={i === p.on ? "is-on" : ""}>
                    {t}
                    {p.marks && i === 0 && <i className="hc-mark">1</i>}
                </span>
            ))}
            {p.marks && <i className="hc-mark hc-mark-r">2</i>}
        </div>
    )
}

function Head(p: { t: string }) {
    return <p className="lf-head">{p.t}</p>
}

function Sum(p: { count: string; total: string }) {
    return <p className="lf-sum"><span>{p.count}</span><span>{p.total}</span></p>
}

function All(p: { t?: string }) {
    return <p className="lf-all">{p.t || "View all"} ›</p>
}

function Empty(p: { title: string; cta?: string; slim?: boolean }) {
    return (
        <div className={"lf-empty" + (p.slim ? " is-slim" : "")}>
            {!p.slim && <i className="lf-sq" />}
            <strong>{p.title}</strong>
            <Bar w="70%" />
            {p.cta && <em className="lf-btn">{p.cta}</em>}
        </div>
    )
}

function Banner(p: { cta?: string; mark?: boolean }) {
    return (
        <div className="lf-banner">
            <span><b>Smart EMI</b><Bar w="90%" /><Bar w="60%" /></span>
            <em>{p.cta || "Convert to EMI"} ›</em>
            {p.mark && <i className="hc-mark">3</i>}
        </div>
    )
}

function Alert(p: { tone: "fail" | "wait"; title: string; cta?: string; link?: string }) {
    return (
        <div className={"lf-alert is-" + p.tone}>
            <i className="lf-alert-ico">{p.tone === "fail" ? "!" : "↻"}</i>
            <span>
                <strong>{p.title}</strong>
                <Bar w="88%" />
                <span className="lf-acts">
                    {p.cta && <em className="lf-btn is-solid">{p.cta}</em>}
                    {p.link && <em className="lf-link">{p.link}</em>}
                </span>
            </span>
        </div>
    )
}

function Strip() {
    return (
        <div className="lf-block">
            <Head t="Smart EMI" />
            <div className="lf-strip"><span><Bar w="70%" t="d" /><Bar w="45%" /><em className="lf-btn">Convert to EMI</em></span><span><Bar w="60%" t="d" /><Bar w="40%" /></span></div>
        </div>
    )
}

/** Same slot, different counts: the tab keeps one height whether it holds 0, 1, 3 or 9 items. */
function HeightSlots() {
    const cases: { cap: string; rows: number; note?: "empty" | "slim" | "more" }[] = [
        { cap: "0 items", rows: 0, note: "empty" },
        { cap: "1 item", rows: 1, note: "slim" },
        { cap: "3 items", rows: 3 },
        { cap: "9 items", rows: 5, note: "more" },
    ]
    return (
        <div className="hc-slots" role="img" aria-label="Four tab states at the same height: zero items filled by an empty state, one item with a short note, three items, and nine items showing the first five rows and View all 9">
            {cases.map((c) => (
                <figure key={c.cap} aria-hidden="true">
                    <div className="hc-slot">
                        <span className="hc-slot-tabs"><b /><s /><s /></span>
                        {Array.from({ length: c.rows }).map((_, i) => <i key={i} />)}
                        {c.note === "empty" && <span className="hc-slot-empty"><u /><s /><s /></span>}
                        {c.note === "slim" && <span className="hc-slot-slim"><s /><s /></span>}
                        <span className="hc-slot-all">{c.note === "more" ? "View all 9" : "View all"}</span>
                    </div>
                    <figcaption>{c.cap}</figcaption>
                </figure>
            ))}
        </div>
    )
}

const STAKES = [
    { n: "90M+", t: "cards on one platform", d: "Every layout choice reaches more people than most apps ever will." },
    { n: "~90,000", t: "cards in every 0.1%", d: "A state that hits just 0.1% of cards still reaches a small city’s worth of people." },
    { n: "₹", t: "money on every screen", d: "Here, a confusing screen can mean a missed payment, a double conversion or a support call." },
]

const VALIDATION = [
    "Test stacked and tabbed layouts with cardholders. Compare how easily they find and complete everyday tasks.",
    "Use real HDFC customer behaviour and research to decide what belongs in each Overview row and what can sit deeper. For example, is a merchant ID useful upfront, or only in transaction details?",
    "Test fixed-height cards with no transactions, one transaction and sparse data in other tabs. Check whether the empty space feels intentional or whether the card should resize.",
]

/* ---------- component ---------- */

interface HdfcCaseProps {
    accent?: string
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function HdfcCase(props: HdfcCaseProps) {
    const topRootRef = React.useRef<HTMLElement>(null)
    const { accent = "rgb(10, 92, 224)" } = props

    return (
        <div className="hc-shell">
            <style>{FONTS}</style>
            <style>{css(accent)}</style>
            <CaseStudyBackToTop rootRef={topRootRef} accent={accent} />
            <article ref={topRootRef} className="hc" aria-label="HDFC MyCards case study">
                {/* hero */}
                <header className="hc-hero">
                    <div className="hc-hero-card">
                        <div className="hc-hero-text">
                            <h1 className="hc-hero-title">HDFC<br />MyCards</h1>
                            <p className="hc-hero-date">May – July 2026</p>
                        </div>
                        <div className="hc-hero-logo" role="img" aria-label="HDFC Bank" dangerouslySetInnerHTML={{ __html: LOGO_SVG }} />
                        <div className="hc-hero-art" aria-hidden="true">
                            <Picture k="heroGrid" className="hc-hero-grid" alt="" eager />
                            <Picture k="heroBuilding" className="hc-hero-building" alt="" eager sizes="(max-width: 700px) 90vw, 760px" />
                        </div>
                    </div>
                    <dl className="hc-meta">
                        {META.map((m) => (
                            <div key={m.k}>
                                <dt>{m.k}</dt>
                                <dd><strong>{m.v}</strong>{m.s && <span>{m.s}</span>}</dd>
                            </div>
                        ))}
                    </dl>
                </header>

                <Sec n="NOTE" id="hc-note" title="Confidentiality">
                    <p className="hc-lead">
                        I can’t share the final designs under NDA.{" "}
                        <strong className="hc-accent">This case study shows exploratory wireframes. Final decisions, detailed research and business metrics are confidential.</strong>
                    </p>
                </Sec>

                <Sec n="01" id="hc-overview" title="The Brief: Make MyCards Easier to Use">
                    <p className="hc-lead">The redesign covered product offers and user experience. I focused on helping cardholders find everyday information.</p>
                    <dl className="hc-glance">
                        {GLANCE.map((g) => (
                            <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>
                        ))}
                    </dl>
                    <div className="hc-worked">
                        <p className="hc-kicker">How I worked</p>
                        <ol className="hc-flow" aria-label="How the work moved: my proposals, design reviews, then business and engineering reviews, which this work didn’t reach during my internship">
                            <li><b>My proposals</b><span>Research, layouts, states</span></li>
                            <li><b>Design reviews</b><span>Fellow designers, my senior designer, team leads</span></li>
                            <li className="is-next"><b>Business and engineering</b><span>Not reached during my internship; technical assumptions still needed review.</span></li>
                        </ol>
                    </div>
                </Sec>

                <Sec n="02" id="hc-about" title="About MyCards">
                    <p className="hc-body">MyCards is the mobile web app HDFC customers use to manage their cards. HDFC Bank has <strong>90M+ credit and debit cards</strong> in circulation.</p>
                    <ul className="hc-facts">
                        <li>Runs in the phone browser</li>
                        <li>No install, no desktop</li>
                        <li>No push notifications</li>
                    </ul>
                    <p className="hc-src">Card count: 27.1M credit and 64.7M debit cards, Reserve Bank of India (RBI) bank-wise card statistics, August 2026.</p>
                </Sec>

                <Sec n="03" id="hc-approach" title="Research: Audit, Competitors and Reddit">
                    <p className="hc-body">I reviewed MyCards navigation, competitor apps and public posts from cardholders.</p>
                    <figure className="hc-ia">
                        <Picture k="ia" alt="Three research directions around the IA audit: competitor study and public community research" sizes="(max-width: 700px) 90vw, 528px" />
                    </figure>

                    <h3 className="hc-h3 hc-sub">Competitor apps</h3>
                    <Picture k="competitors" className="hc-logos" alt="Apps studied: CRED, Axis, Kotak, IND Money, AU Small Finance Bank and ICICI" />
                    <figure className="hc-fig">
                        <Picture k="audit" className="hc-shot" alt="Audit board of competitor card apps: MyCards, Axis Bank credit card app, CRED payment journey, Managing Kotak card, IND Money, AU Small Finance" />
                    </figure>
                    <ul className="hc-notes">
                        <li><strong>Transactions</strong> were upfront in almost every app.</li>
                        <li><strong>Recurring payments</strong> existed, but sat in settings under names like e-mandate.</li>
                    </ul>

                    <h3 className="hc-h3 hc-sub">MyCards audit</h3>
                    <figure className="hc-fig">
                        <Picture k="inside" className="hc-shot" alt="Information architecture audit of the existing MyCards navigation" />
                    </figure>
                    {BEFORE.map((b) => (
                        <div className="hc-journey" key={b.t}>
                            <p className="hc-journey-h"><span className="lf-tag is-inline">Today</span>{b.t}</p>
                            <div className="hc-journey-row">
                                {b.img === "beforeSub" ? (
                                    <div className="hc-sub404-crop">
                                        <Picture k={b.img} className="hc-journey-img" alt={b.alt} />
                                    </div>
                                ) : <Picture k={b.img} className="hc-journey-img" alt={b.alt} />}
                                <p className="hc-journey-d">{b.d}</p>
                            </div>
                        </div>
                    ))}

                    <h3 className="hc-h3 hc-sub">Reddit posts</h3>
                    <p className="hc-body">These posts describe problems HDFC cardholders faced. They don’t show how common those problems are.</p>
                    <div className="hc-reddit">
                        <div className="hc-reddit-head">
                            <Picture k="reddit" className="hc-reddit-logo" alt="Reddit" sizes="160px" />
                            <div>
                                <p className="hc-reddit-name">r/CreditCardsIndia</p>
                                <p className="hc-reddit-desc">A community for discussing credit cards in India: rewards, benefits and bank policies.</p>
                                <p className="hc-reddit-stats">306K weekly visitors · 12K weekly contributions</p>
                            </div>
                        </div>
                        <div className="hc-reddit-posts">
                            <div className="hc-reddit-left">
                                <Picture k="postCancel" alt="Reddit post: HDFC Bank's subscription cancellation: An unnecessarily complex process!" sizes="(max-width: 700px) 90vw, 560px" />
                                <Picture k="postRecurring" alt="Reddit post: How do I check recurring payments on my HDFC cc?" sizes="(max-width: 700px) 90vw, 520px" />
                            </div>
                            <Picture k="postTransactions" alt="Reddit post: Can't see list of all transactions on HDFC card" sizes="(max-width: 700px) 90vw, 460px" />
                        </div>
                    </div>
                    <div className="hc-insight">
                        <p className="hc-insight-label">Key insight</p>
                        <p className="hc-insight-head">Cardholders came with simple questions and couldn’t find the answers.</p>
                        <p className="hc-insight-body">People needed a quick way to check recent spending, upcoming payments and renewals.</p>
                    </div>
                </Sec>

                <Sec n="04" id="hc-concept" title="The Idea: One Overview on the Home Screen">
                    <p className="hc-body">I proposed an Overview with transactions, EMIs and subscriptions together on the home screen.</p>
                    <div className="hc-puzzle" role="img" aria-label="Three puzzle pieces, Transactions, EMIs and Subscriptions, beside the missing piece: the Overview">
                        <div className="hc-puzzle-loose" aria-hidden="true">
                            <Puzzle k="transactions" label="Transactions" rot={174} className="hc-pz-t" />
                            <Puzzle k="emis" label="EMIs" rot={0} className="hc-pz-e" />
                            <Puzzle k="subscriptions" label="Subscriptions" rot={0} className="hc-pz-s" />
                        </div>
                        <div className="hc-puzzle-missing" aria-hidden="true">
                            <div className="hc-puzzle-slot"><Puzzle k="overview" label="Overview" rot={0} filled /></div>
                            <p>The missing piece</p>
                        </div>
                    </div>

                    <h3 className="hc-h3 hc-sub">Layouts I tried</h3>
                    <div className="lf-grid is-3">
                        <Fig kind="first" title="A · Stacked lists" note="Everything visible, but the section grew with every list.">
                            <Frame label="Option A: Smart EMI, recent transactions and subscriptions stacked as three blocks" tall>
                                <Strip />
                                <div className="lf-block"><Head t="Recent transactions" /><Rows n={2} /></div>
                                <div className="lf-block"><Head t="My subscriptions" /><Rows n={2} /></div>
                            </Frame>
                        </Fig>
                        <Fig kind="explore" title="B · One merged list" note="Shorter, but spends and renewals get mixed together.">
                            <Frame label="Option B: transactions and subscriptions merged into one list, Smart EMI below" tall>
                                <div className="lf-block"><Head t="Transactions & subscriptions" /><Rows n={3} /></div>
                                <Strip />
                            </Frame>
                        </Fig>
                        <Fig kind="chosen" title="C · Tabs (my proposal)" note="The section keeps a fixed height, and people choose which list to see.">
                            <Frame label="Option C: one card with Transactions, EMIs and Subscriptions tabs" tall>
                                <Tabs on={0} />
                                <Rows n={3} />
                                <All />
                            </Frame>
                        </Fig>
                    </div>
                    <div className="hc-dc">
                        <p className="hc-kicker">Feedback on v1</p>
                        <p className="hc-dc-t">People don’t open MyCards to spend time.</p>
                        <p className="hc-dc-s">The feedback on version A was to reduce scrolling and show the most useful information first.</p>
                    </div>
                </Sec>

                <Sec n="05" id="hc-tabs" title="Why I Proposed Tabs">
                    <p className="hc-lead">I proposed tabs to make information easier to reach, find and understand. These were the expected benefits.</p>
                    <p className="hc-kicker">Why tabs fit the brief</p>
                    <ol className="hc-reasons">
                        {TAB_REASONS.map((r) => (
                            <li key={r.t}><em>{r.g}</em><strong>{r.t}</strong><p>{r.d}</p></li>
                        ))}
                    </ol>
                    <div className="hc-vs" role="img" aria-label="The same overview stacked as three lists, about three times the height, next to the tabbed version with one list and a fixed height">
                        <figure aria-hidden="true">
                            <figcaption>Stacked: grows with every list</figcaption>
                            <div className="hc-vs-stack"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
                        </figure>
                        <figure aria-hidden="true">
                            <figcaption>Tabbed: one slot, fixed height</figcaption>
                            <div className="hc-vs-tabs"><span><b /><s /><s /></span><i /><i /><i /></div>
                        </figure>
                    </div>
                </Sec>

                <Sec n="06" id="hc-structure" title="How the Overview Works">
                    <p className="hc-body">Each tab shows a short summary, with more details available when needed.</p>
                    <div className="hc-annot">
                        <ol className="hc-annot-notes hc-annot-left">
                            <li data-n="1">Recent spends, 0 taps</li>
                            <li data-n="3">Smart EMI, only next to eligible spends</li>
                        </ol>
                        <Fig kind="chosen" title="Transactions tab">
                            <Frame label="Proposed structure: Transactions tab open, two rows tagged Smart EMI eligible, a Smart EMI banner and View all">
                                <Tabs on={0} marks />
                                <Rows rows={<><Row chip="EMI eligible" /><Row w="52%" /><Row w="70%" chip="EMI eligible" /></>} />
                                <Banner mark />
                                <All />
                            </Frame>
                        </Fig>
                        <ol className="hc-annot-notes hc-annot-right">
                            <li data-n="2">Three lists, one slot</li>
                        </ol>
                        <ol className="hc-annot-notes hc-annot-all">
                            <li data-n="1">Recent spends, 0 taps</li>
                            <li data-n="2">Three lists, one slot</li>
                            <li data-n="3">Smart EMI, only next to eligible spends</li>
                        </ol>
                    </div>
                    <div className="lf-grid is-2">
                        <Fig kind="chosen" title="EMIs tab" note="Each row shows instalments left. A count and monthly total sit below.">
                            <Frame label="Proposed structure: EMIs tab with three EMI rows showing instalments remaining, and the line 4 active EMIs, 46,427 rupees a month">
                                <Tabs on={1} />
                                <Rows rows={<><Row chip="4 of 8 left" /><Row w="52%" chip="4 of 8 left" /><Row w="70%" chip="5 of 10 left" /></>} />
                                <Sum count="4 active EMIs" total="₹46,427/mo" />
                                <All />
                            </Frame>
                        </Fig>
                        <Fig kind="chosen" title="Subscriptions tab" note="Each row shows the status of a recurring payment.">
                            <Frame label="Proposed structure: Subscriptions tab with one line saying these renew automatically on this card, three rows with statuses such as renews tomorrow and needs approval, and the line 4 active subscriptions, 2,698 rupees a month">
                                <Tabs on={2} />
                                <p className="lf-scope">↻ These renew automatically on this card</p>
                                <Rows rows={<><Row chip="Renews tomorrow" tone="wait" /><Row w="52%" chip="Active" /><Row w="70%" chip="Needs approval" tone="wait" /></>} />
                                <Sum count="4 active subscriptions" total="₹2,698/mo" />
                                <All />
                            </Frame>
                        </Fig>
                    </div>
                    <div className="hc-dc">
                        <p className="hc-kicker">Naming the tab</p>
                        <p className="hc-dc-t">Subscriptions</p>
                        <div className="hc-dc-p">
                            <p className="hc-dc-pl">Words cardholders used</p>
                            <div className="hc-dc-chips"><span className="is-ok">Subscription</span><span className="is-ok">Recurring payments</span></div>
                        </div>
                    </div>
                    <div className="hc-dc">
                        <p className="hc-kicker">Dropping autopay tags</p>
                        <p className="hc-dc-t">No “Autopay” tag on each row</p>
                        <p className="hc-dc-s">Everything in this tab is already on autopay, so the tag adds nothing.</p>
                        <div className="hc-dc-g">
                            <div className="hc-dc-p">
                                <p className="hc-dc-pl">Before: tag on some rows</p>
                                <div className="hc-dc-row"><span>Streaming</span><span className="hc-dc-chip">Autopay</span></div>
                                <div className="hc-dc-row"><span>Cloud storage</span><span className="hc-dc-chip">Autopay</span></div>
                                <div className="hc-dc-row"><span>Music app</span><span className="hc-dc-q">No tag = ?</span></div>
                            </div>
                            <div className="hc-dc-p">
                                <p className="hc-dc-pl">After: chip shows status</p>
                                <div className="hc-dc-row"><span>Streaming</span><span className="hc-dc-chip is-ok">Renews tomorrow</span></div>
                                <div className="hc-dc-row"><span>Cloud storage</span><span className="hc-dc-chip is-warn">Needs approval</span></div>
                                <div className="hc-dc-row"><span>Music app</span><span className="hc-dc-chip is-ok">Active</span></div>
                            </div>
                        </div>
                    </div>
                </Sec>

                <Sec n="07" id="hc-real-data" title="Designing Around Banking Data">
                    <p className="hc-lead">Placeholder data looked simple. Real records raised a question: how do people recognise an EMI?</p>
                    <p className="hc-body">My first version named the product. The bank’s records use a reference instead, like OFFUS EMI.</p>
                    <div className="hc-compare">
                        <div className="hc-compare-row">
                            <figure>
                                <figcaption>My first version</figcaption>
                                <div className="hc-compare-initial" role="img" aria-label="EMI row labelled iPhone 16, 10,500 rupees a month">
                                    <i className="lf-dot" aria-hidden="true" />
                                    <span aria-hidden="true">iPhone 16</span>
                                    <b aria-hidden="true">₹10,500<small>/mo</small></b>
                                </div>
                            </figure>
                            <figure>
                                <figcaption>Reference from an existing banking screen</figcaption>
                                <Picture k="realEmi" className="hc-compare-real" alt="EMI record example showing OFFUS EMI, a long reference number, 37,903.18 rupees, Active" sizes="(max-width: 700px) 90vw, 360px" />
                            </figure>
                        </div>
                    </div>
                    <p className="hc-body">I proposed showing key amounts and dates in each row, with reference details one tap deeper.</p>

                    <h3 className="hc-h3 hc-sub">What belongs in the row</h3>
                    <p className="hc-body">Each tab would show up to five items, then View all. The table shows my proposed split between rows and details.</p>
                    <div className="hc-rvd" role="table" aria-label="What each tab shows in the row, and what waits on the detail page">
                        <div className="hc-rvd-r is-head" role="row"><span role="columnheader">Tab</span><span role="columnheader">In the row</span><span role="columnheader">One tap deeper</span></div>
                        {ROW_VS_DETAIL.map((r) => (
                            <div className="hc-rvd-r" role="row" key={r.tab}><b role="cell">{r.tab}</b><span role="cell">{r.row}</span><span role="cell">{r.detail}</span></div>
                        ))}
                    </div>
                </Sec>

                <Sec n="08" id="hc-states" title="Empty and Low-Data States">
                    <p className="hc-lead">I explored what each tab should show when a card has no activity or only a few items.</p>

                    <h3 className="hc-h3 hc-sub">Empty states</h3>
                    <div className="lf-grid is-3 is-states">
                        <Fig kind="empty" title="Day one, no spends yet" note="Explains the empty list without showing a Smart EMI offer.">
                            <Frame label="Empty state: a new cardholder's Transactions tab saying no transactions yet">
                                <Tabs on={0} />
                                <Empty title="No transactions yet" />
                                <All />
                            </Frame>
                        </Fig>
                        <Fig kind="empty" title="No EMIs" note="Offers a way to explore HDFC’s EMI options.">
                            <Frame label="Empty state: EMIs tab saying no active EMIs, with an Explore EMI offers button">
                                <Tabs on={1} />
                                <Empty title="No active EMIs" cta="Explore EMI offers" />
                                <All />
                            </Frame>
                        </Fig>
                        <Fig kind="empty" title="No subscriptions" note="Explains the empty list without promoting other services.">
                            <Frame label="Empty state: Subscriptions tab saying no active subscriptions, with no button">
                                <Tabs on={2} />
                                <Empty title="No active subscriptions" />
                                <All />
                            </Frame>
                        </Fig>
                    </div>

                    <h3 className="hc-h3 hc-sub">Partial states</h3>
                    <div className="lf-grid is-3 is-states">
                        <Fig kind="partial" title="Only one EMI" note="A short note confirms that the list is complete.">
                            <Frame label="Partial state: EMIs tab with one EMI and the note: that's your only active EMI">
                                <Tabs on={1} />
                                <Rows rows={<Row chip="4 of 8 left" />} />
                                <Empty slim title="That’s your only active EMI" />
                                <All />
                            </Frame>
                        </Fig>
                        <Fig kind="partial" title="Nothing eligible for Smart EMI" note="Hides the offer when no transactions qualify.">
                            <Frame label="Partial state: Transactions tab with three rows and no Smart EMI banner">
                                <Tabs on={0} />
                                <Rows n={3} />
                                <All />
                            </Frame>
                        </Fig>
                        <Fig kind="partial" title="Same height, any count" note="Keeps one height across empty, short and longer lists.">
                            <HeightSlots />
                        </Fig>
                    </div>

                </Sec>

                <Sec n="09" id="hc-result" title="Before and After">
                    <p className="hc-body">The same three journeys, with the proposed structure.</p>
                    {AFTER.map((a) => (
                        <div className="hc-journey" key={a.t}>
                            <p className="hc-journey-h"><span className="lf-tag is-inline is-chosen">Proposed</span>{a.t}</p>
                            <div className="hc-journey-row">
                                {a.img === "afterSub" ? (
                                    <div className="hc-subscription-crop">
                                        <Picture k={a.img} className="hc-journey-img" alt={a.alt} />
                                    </div>
                                ) : <Picture k={a.img} className="hc-journey-img" alt={a.alt} />}
                                <p className="hc-journey-d">{a.d}</p>
                            </div>
                        </div>
                    ))}
                </Sec>

                <Sec n="10" id="hc-lessons" title="What I Learned">
                    <p className="hc-lead">The team leads liked the tab direction.</p>
                    <div className="hc-lessons">
                        <ol>
                            {LESSONS.map((l, i) => (
                                <li key={l.t} className="hc-lesson">
                                    <span className="hc-lesson-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                                    <h3 className="hc-lesson-t">{l.t}</h3>
                                    <p>{l.d}</p>
                                </li>
                            ))}
                        </ol>
                        <Picture k="coinMan" className="hc-lessons-art" alt="" sizes="320px" />
                    </div>
                    <p className="hc-kicker">What I could validate with more time</p>
                    <ol className="hc-differently">
                        {VALIDATION.map((d) => <li key={d}>{d}</li>)}
                    </ol>
                </Sec>
            </article>
        </div>
    )
}

function css(accent: string) {
    return `
.hc-shell{position:relative;width:100%;container-type:inline-size;container-name:hc}
.hc{--accent:${accent};--hdfc:rgb(0,76,143);--ink:rgb(23,24,28);--ink-2:rgb(43,44,49);--muted:rgb(91,95,102);--line:rgb(226,232,242);--tint:rgb(234,241,255);
  --type-display:40px;--type-section:28px;--type-subhead:20px;--type-lead:17px;--type-body:16px;--type-caption:14px;
  --copy-width:720px;--space-block:20px;--space-chapter:36px;--gutter:20px;
  width:100%;display:flex;flex-direction:column;color:var(--ink);font-family:${BODY};box-sizing:border-box;padding-bottom:var(--space-chapter)}
@container hc (min-width:700px){.hc{--type-display:56px;--type-section:36px;--type-subhead:24px;--type-lead:20px;--type-body:18px;--type-caption:15px;--space-block:24px;--space-chapter:52px;--gutter:32px}}
@container hc (min-width:1000px){.hc{--type-section:44px;--type-subhead:28px;--type-lead:21px;--type-body:19px;--space-chapter:64px;--gutter:40px}}
.hc *,.hc *::before,.hc *::after{box-sizing:border-box}
.hc :where(h1,h2,h3,h4,p,ol,ul,li,dl,dd,dt,figure,figcaption){margin:0;padding:0}
.hc :where(ol,ul){list-style:none}
.hc img{display:block;max-width:100%;height:auto}
.hc strong{font-weight:700;color:var(--ink)}
.hc-accent{color:var(--accent)!important}

/* grid */
.hc-hero{width:100%;max-width:1160px;margin:0 auto;padding:0 var(--gutter);display:flex;flex-direction:column;gap:28px}
.hc-sec{width:100%;max-width:1160px;margin:0 auto;padding:var(--space-chapter) var(--gutter) 0;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;scroll-margin-top:90px}
.hc-sec::before{content:"";height:1px;background:var(--line);margin-bottom:calc(var(--space-chapter) - 8px)}
@container hc (min-width:1000px){
  .hc-sec{grid-template-columns:84px minmax(0,1fr);gap:0 16px}
  .hc-sec::before{grid-column:1/-1;margin-bottom:var(--space-chapter)}
  .hc-num{padding-top:14px}
}
.hc-num{font-weight:600;font-size:13px;line-height:1.4;letter-spacing:.04em;color:var(--accent)}
.hc-col{min-width:0;display:flex;flex-direction:column;gap:var(--space-block)}
.hc-col>*{min-width:0;max-width:100%}

/* type */
.hc-h2{font-family:${HEAD};font-weight:700;font-size:var(--type-section);line-height:1.12;letter-spacing:-.03em;color:var(--ink);max-width:900px}
.hc-dot{color:var(--accent)}
.hc-h3{font-family:${BODY};font-weight:600;font-size:var(--type-subhead);line-height:1.3;letter-spacing:-.015em;color:var(--ink)}
.hc-sub{margin-top:calc(var(--space-block) * .75)}
.hc-lead{font-weight:500;font-size:var(--type-lead);line-height:1.55;max-width:var(--copy-width);color:var(--ink)}
.hc-body{font-size:var(--type-body);line-height:1.6;max-width:var(--copy-width);color:var(--ink-2)}
.hc :where(p,h1,h2,h3,span,li,dd){overflow-wrap:break-word}

/* hero */
.hc-hero-card{position:relative;overflow:hidden;border-radius:16px;background:rgb(241,247,252);display:flex;flex-direction:column}
.hc-hero-text{padding:28px 22px 0;display:flex;flex-direction:column;gap:14px;position:relative;z-index:2}
.hc-hero-title{font-family:${HEAD};font-weight:700;font-size:var(--type-display);line-height:1.06;letter-spacing:-.04em;color:rgb(0,81,204)}
.hc-hero-date{font-size:16px;line-height:1.4;color:rgb(26,34,51);font-weight:500}
.hc-hero-logo{position:absolute;z-index:3;top:28px;right:22px;width:clamp(120px,34cqi,200px)}
.hc-hero-logo svg{display:block;width:100%;height:auto}
.hc-hero-art{position:relative;margin-top:0;aspect-ratio:1.5}
.hc-hero-grid{position:absolute;left:-10%;bottom:0;width:130%!important;max-width:none!important}
.hc-hero-building{position:absolute;left:12%;bottom:0;width:96%!important;max-width:none!important}
@container hc (min-width:700px){
  .hc-hero-card{display:block;aspect-ratio:1162/705;border-radius:20px;container-type:inline-size}
  .hc-hero-text{display:contents}
  .hc-hero-title{position:absolute;z-index:2;left:3.8%;top:16.5%;font-size:4.82cqi}
  .hc-hero-date{position:absolute;z-index:2;left:4.7%;top:47.2%;font-size:1.9cqi;white-space:nowrap}
  .hc-hero-logo{top:10.4%;left:58%;right:auto;width:37.3%}
  .hc-hero-art{position:absolute;inset:0;margin:0;aspect-ratio:auto}
  .hc-hero-grid{left:.1%;top:61.1%;bottom:auto;width:87.8%!important}
  .hc-hero-building{left:38.9%;top:17.9%;bottom:auto;width:64.5%!important}
}
.hc-hero-date{z-index:2}

/* meta */
.hc-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 16px;padding:4px 0}
@container hc (min-width:700px){.hc-meta{grid-template-columns:repeat(4,minmax(0,1fr));padding:12px 0 0}}
.hc-meta div{display:flex;flex-direction:column;gap:8px}
.hc-meta div::before{content:"";height:2px;background:rgb(215,227,245)}
.hc-meta dt{font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.hc-meta dd{display:flex;flex-direction:column;gap:2px;font-size:var(--type-caption);line-height:1.45;color:var(--muted)}
.hc-meta dd strong{font-weight:600;font-size:16px;color:var(--ink)}

/* figures */
.hc-fig{display:flex;flex-direction:column;gap:10px}
.hc-shot{width:100%;border-radius:10px}
.hc-ia{align-self:center;width:min(100%,528px)}
.hc-logos{width:100%;max-width:760px}

/* reddit collage */
.hc-reddit{display:flex;flex-direction:column;gap:18px;padding:18px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.hc-reddit-head{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}
.hc-reddit-logo{width:110px;flex:none}
.hc-reddit-head>div{flex:1 1 240px;display:flex;flex-direction:column;gap:4px;min-width:0}
.hc-reddit-name{font-weight:700;font-size:14px;color:rgb(255,69,0)}
.hc-reddit-desc{font-size:14px;line-height:1.5;color:var(--ink-2)}
.hc-reddit-stats{font-size:13px;color:var(--muted);font-weight:600}
.hc-reddit-posts{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;align-items:center}
.hc-reddit-left{display:flex;flex-direction:column;gap:14px}
.hc-reddit-posts img{width:100%;border-radius:6px}
@container hc (min-width:700px){.hc-reddit{padding:24px}.hc-reddit-posts{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:20px}.hc-reddit-logo{width:150px}}

/* friction table */
.hc-table{border-radius:12px;overflow:hidden;border:1px solid rgb(214,224,240);background:#fff}
.hc-tr{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;padding:16px 18px;border-top:1px solid rgb(229,233,240);font-size:15px;line-height:1.55;color:var(--ink-2)}
.hc-tr:first-child{border-top:0}
.hc-th{background:rgb(2,86,182);color:#fff;font-weight:600}
.hc-th span:last-child{display:none}
.hc-td-area{font-weight:700;color:var(--ink)}
@container hc (min-width:700px){
  .hc-tr{grid-template-columns:200px minmax(0,1fr);gap:24px;padding:20px 24px;font-size:16px}
  .hc-th span:last-child{display:block}
  .hc-td-area{font-weight:500}
}

/* before / after journeys */
.hc-journey{display:flex;flex-direction:column;gap:14px;margin-top:8px}
.hc-journey-row{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;align-items:center}
.hc-journey-img{width:100%;border-radius:10px}
/* Trim only the source export's black bars and blue selection outline. */
.hc-subscription-crop{position:relative;width:100%;aspect-ratio:1528/889;overflow:hidden;border-radius:10px}
.hc .hc-subscription-crop img{position:absolute;width:100.5235602%;max-width:none;height:auto;left:-.2617801%;top:-4.0494938%;border-radius:0}
@container hc (min-width:700px){.hc-journey-row{grid-template-columns:minmax(0,2.2fr) minmax(0,1fr);gap:28px}}

/* insight */
.hc-insight{display:flex;flex-direction:column;gap:12px;padding:24px;border-radius:12px;background:rgb(2,86,182);color:#fff;margin-top:8px}
.hc-insight-label{font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:rgb(206,222,255)}
.hc-insight-head{font-family:${HEAD};font-weight:700;font-size:clamp(20px,3.2cqi,30px);line-height:1.25;letter-spacing:-.02em;color:#fff}
.hc-insight-body{font-size:16px;line-height:1.6;color:rgb(228,236,252)}
@container hc (min-width:700px){.hc-insight{padding:32px 36px}}

/* cardholder thought bubble */
.hc-think{position:relative;display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:start;margin-top:8px}
.hc-think-person{order:2;justify-self:center;width:min(240px,70%);margin:0}
.hc-think-person img{width:100%;mix-blend-mode:multiply}
.hc-think-bubble{position:relative;display:flex;flex-direction:column;gap:12px;padding:22px 24px;border-radius:28px;background:#fff;border:1.5px solid var(--line);box-shadow:0 8px 24px rgba(20,40,90,.08)}
.hc-think-bubble .hc-kicker{margin:0}
.hc-think-bubble .hc-src{margin-top:2px}
.hc-think-bubble ul{display:flex;flex-direction:column;gap:10px}
.hc-think-bubble li{font-family:${HEAD};font-weight:600;font-size:clamp(18px,2.4cqi,22px);line-height:1.3;letter-spacing:-.01em;color:var(--ink)}
.hc-think-dot{position:absolute;border-radius:50%;background:#fff;border:1.5px solid var(--line)}
.hc-think-dot.is-1{width:22px;height:22px;left:46%;bottom:-18px}
.hc-think-dot.is-2{width:12px;height:12px;left:42%;bottom:-36px}
@container hc (min-width:700px){
  .hc-think{grid-template-columns:minmax(0,280px) minmax(0,1fr);gap:0 24px}
  .hc-think-person{order:0;width:100%}
  .hc-think-bubble{margin-top:36px;max-width:520px}
  .hc-think-dot.is-1{left:-20px;bottom:auto;top:96px}
  .hc-think-dot.is-2{left:-42px;bottom:auto;top:124px}
}

/* puzzle */
.hc-puzzle{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:center;padding:8px 0}
.hc-puzzle-loose{position:relative;aspect-ratio:1.15;width:min(100%,560px);margin:0 auto}
.hc-pz{position:absolute;display:flex;align-items:center;justify-content:center}
.hc-pz svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.hc-pz span{position:relative;font-weight:500;font-size:clamp(12px,2.1cqi,17px);color:var(--ink)}
.hc-pz span.is-filled{color:#fff;text-align:center;width:60%;line-height:1.4}
.hc-pz-t{left:2%;top:4%;width:40%;aspect-ratio:1;transform:rotate(-8deg)}
.hc-pz-e{left:54%;top:0;width:42%;aspect-ratio:244/221;transform:rotate(18deg)}
.hc-pz-s{left:28%;top:52%;width:40%;aspect-ratio:219/180}
.hc-puzzle-missing{display:flex;flex-direction:column;align-items:center;gap:16px}
.hc-puzzle-missing p{font-weight:500;font-size:17px;color:var(--ink)}
.hc-puzzle-slot{width:min(200px,60%);aspect-ratio:212/250;border-radius:10px;background:rgb(240,243,248);box-shadow:inset 0 2px 8px rgba(12,18,36,.12);display:flex;align-items:center;justify-content:center;overflow:hidden}
.hc-puzzle-slot .hc-pz{position:relative;width:82%;aspect-ratio:212/306}
@container hc (min-width:700px){.hc-puzzle{grid-template-columns:minmax(0,1.8fr) minmax(0,1fr)}}

/* compare */
.hc-compare{display:flex;flex-direction:column;gap:20px;padding:22px;border-radius:16px;border:1.5px solid rgb(126,160,228);background:#fff}
.hc-compare .hc-h3{text-align:center}
.hc-compare-row{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;align-items:center}
.hc-compare figure{display:flex;flex-direction:column;gap:8px;align-items:center}
.hc-compare figcaption{font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.hc-compare-initial{font-family:${UI};display:flex;align-items:center;gap:12px;width:100%;max-width:330px;padding:14px;border:1px solid rgb(60,64,72);border-radius:8px;font-size:14px}
.hc-compare-initial span:nth-child(2){flex:1}
.hc-compare-initial b{font-weight:600;font-size:16px}
.hc-compare-initial small{font-size:12px;font-weight:500}
.hc-compare-real{width:100%;max-width:360px}
@container hc (min-width:700px){
  .hc-compare{padding:32px 40px}
  .hc-compare-row{grid-template-columns:minmax(0,1fr) 1px minmax(0,1fr);gap:28px}
  .hc-compare-row::before{content:"";grid-column:2;grid-row:1;align-self:stretch;background:var(--line)}
  .hc-compare-row figure:first-child{grid-column:1;grid-row:1}
  .hc-compare-row figure:last-child{grid-column:3;grid-row:1}
}


.hc-ui-gallery{display:grid;grid-template-columns:minmax(0,1fr);gap:28px}
.hc-ui-gallery figure{margin:0;min-width:0;display:flex;flex-direction:column;gap:14px}
.hc-ui-gallery a{display:block;border:1px solid var(--line);border-radius:16px;background:#fff;overflow:hidden}
.hc-ui-gallery a:focus-visible{outline:3px solid var(--accent);outline-offset:4px}
.hc-ui-gallery img{display:block;width:100%;height:auto}
.hc-ui-gallery figcaption{display:flex;flex-direction:column;gap:6px;font-size:14px;line-height:1.5;color:var(--ink-2)}
.hc-ui-gallery figcaption strong{font-size:17px;color:var(--ink)}
@container hc (min-width:650px){.hc-ui-gallery{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container hc (min-width:1000px){.hc-ui-gallery{grid-template-columns:repeat(3,minmax(0,1fr))}}

/* lessons */
.hc-lessons{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;align-items:end}
.hc-lessons ol{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;counter-reset:l}
.hc-lesson{display:flex;flex-direction:column;gap:8px;padding:0 0 18px;border-radius:12px;background:#fff;border:1px solid rgb(214,224,248);box-shadow:0 6px 18px rgba(30,60,140,.08);overflow:hidden}
.hc-lesson-n{display:block;padding:10px 18px;background:rgb(214,225,255);font-weight:700;font-size:12px;letter-spacing:.06em;color:var(--accent);margin-bottom:6px}
.hc-lesson-t{padding:0 18px;font-family:${BODY};font-weight:700;font-size:18px;line-height:1.3;color:var(--ink)}
.hc-lesson p{padding:0 18px;font-size:15px;line-height:1.6;color:var(--ink-2)}
.hc-lessons-art{width:min(220px,60%);justify-self:center}
@container hc (min-width:700px){
  .hc-lessons{grid-template-columns:minmax(0,1fr) 240px}
  .hc-lessons ol{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hc-lessons-art{width:100%}
}

/* scannable blocks */
.hc-src{font-size:13px;line-height:1.5;color:var(--muted)}
.hc-kicker{font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-bottom:-8px}
.hc-glance{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container hc (min-width:700px){.hc-glance{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}}
.hc-glance div{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.hc-glance dt{font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.hc-glance dd{margin:0;font-size:16px;line-height:1.5;color:var(--ink)}
.hc-facts{display:flex;flex-wrap:wrap;gap:8px}
.hc-facts li{padding:7px 12px;border-radius:999px;background:var(--tint);color:var(--ink-2);font-size:14px;font-weight:500}
.hc-notes{display:flex;flex-direction:column;gap:10px;max-width:var(--copy-width)}
.hc-notes li{position:relative;padding-left:18px;font-size:var(--type-body);line-height:1.55;color:var(--ink-2)}
.hc-notes li::before{content:"";position:absolute;left:2px;top:.68em;width:7px;height:7px;border-radius:2px;background:var(--accent)}
.hc-did{display:flex;flex-direction:column;gap:12px;padding:18px 20px;border-radius:14px;background:var(--tint)}
.hc-did .hc-kicker{margin:0}
.hc-did ul{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
@container hc (min-width:700px){.hc-did ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 24px}}
.hc-did li{position:relative;padding-left:24px;font-size:15.5px;line-height:1.45;color:var(--ink)}
.hc-did li::before{content:"✓";position:absolute;left:0;top:0;font-weight:700;color:var(--accent)}
.hc-reasons{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container hc (min-width:700px){.hc-reasons{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}}
.hc-reasons li{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.hc-reasons em{font-style:normal;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.hc-reasons strong{font-family:${HEAD};font-weight:700;font-size:18px;line-height:1.25;letter-spacing:-.01em;color:var(--ink)}
.hc-reasons p{font-size:15px;line-height:1.5;color:var(--ink-2)}
.hc-vs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:end;padding:20px;border-radius:14px;background:rgb(244,247,252);border:1px solid var(--line)}
.hc-vs figure{display:flex;flex-direction:column-reverse;align-items:center;gap:10px}
.hc-vs figcaption{font-weight:600;font-size:13px;color:var(--ink-2);text-align:center}
.hc-vs-stack,.hc-vs-tabs{width:min(150px,100%);display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:12px;background:#fff;border:1.5px solid var(--lf-line)}
.hc-vs-stack i,.hc-vs-tabs i{display:block;height:14px;border-radius:5px;background:var(--lf-l)}
.hc-vs-stack i:nth-child(3n+1){background:var(--lf-d);margin-top:6px}
.hc-vs-stack i:first-child{margin-top:0}
.hc-vs-tabs span{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:3px;border-radius:999px;background:var(--lf-bg)}
.hc-vs-tabs b,.hc-vs-tabs s{display:block;height:10px;border-radius:999px;background:var(--lf-l)}
.hc-vs-tabs b{background:var(--lf-d)}

/* journeys */
.hc-journey{display:flex;flex-direction:column;gap:12px;margin-top:4px}
.hc-journey-h{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-weight:600;font-size:var(--type-subhead);line-height:1.3;color:var(--ink)}
.hc-journey-row{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-items:center}
.hc-journey-img{width:100%;border-radius:10px}
.hc-journey-d{font-size:var(--type-body);line-height:1.5;color:var(--ink-2)}
.hc-subscription-crop{position:relative;width:100%;aspect-ratio:1528/889;overflow:hidden;border-radius:10px}
.hc .hc-subscription-crop img{position:absolute;width:100.5235602%;max-width:none;height:auto;left:-.2617801%;top:-4.0494938%;border-radius:0}
@container hc (min-width:700px){.hc-journey-row{grid-template-columns:minmax(0,2.4fr) minmax(0,1fr);gap:28px}}
/* The 404 export is a phone screen (x 449–1078 of 1536) on a transparent canvas, with its "Subscriptions"
   header cut in half at the top. Crop to the screen, trim that strip (50 of 843px), and frame it with the
   same rounded grey outline as the other wireframes so it reads as one screen instead of floating text. */
.hc-sub404-crop{position:relative;width:min(100%,280px);margin-inline:auto;aspect-ratio:629/793;overflow:hidden;border-radius:16px;border:1.5px solid rgb(214,217,222);background:#fff}
.hc .hc-sub404-crop img{position:absolute;left:-71.383%;top:-6.3052%;width:244.197%;max-width:none;height:auto;border-radius:0}

/* annotated structure */
.hc-mark{position:absolute;top:-8px;right:-6px;width:20px;height:20px;border-radius:50%;background:var(--accent);color:#fff;font-style:normal;font-weight:700;font-size:11px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px #fff;z-index:2}
.hc-mark-r{top:50%;right:-10px;transform:translateY(-50%)}
.hc-annot{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:center}
.hc-annot-notes{display:flex;flex-direction:column;gap:12px}
.hc-annot .hc-annot-left,.hc-annot .hc-annot-right{display:none}
.hc-annot-notes li{position:relative;display:flex;align-items:center;gap:12px;font-weight:600;font-size:16px;line-height:1.35;color:var(--ink)}
.hc-annot-notes li::before{content:attr(data-n);width:26px;height:26px;border-radius:50%;background:var(--accent);color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}
@container hc (min-width:860px){
  .hc-annot{grid-template-columns:minmax(0,1fr) minmax(0,320px) minmax(0,1fr);gap:28px}
  .hc-annot .hc-annot-left,.hc-annot .hc-annot-right{display:flex}
  .hc-annot-left{gap:150px;align-items:flex-end;text-align:right}
  .hc-annot-left li{flex-direction:row-reverse}
  .hc-annot .hc-annot-all{display:none}
}

/* rough wireframes: same lo-fi language as the Figma journey frames */
.hc{--lf-line:rgb(214,217,222);--lf-d:rgb(196,199,205);--lf-l:rgb(228,230,233);--lf-bg:rgb(242,243,245);--lf-ink:rgb(88,92,100)}
.lf-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:28px 20px;align-items:start}
@container hc (min-width:560px){.lf-grid.is-2,.lf-grid.is-3{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container hc (min-width:900px){.lf-grid.is-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lf-grid.is-2{max-width:720px}}
.lf-grid.is-states{align-items:stretch}
.lf-grid.is-states .lf{min-height:250px}
.lf-fig{display:flex;flex-direction:column;align-items:center;gap:10px;min-width:0;margin:0}
.lf-fig figcaption{display:flex;flex-direction:column;gap:3px;text-align:center;max-width:300px}
.lf-fig figcaption strong{font-weight:600;font-size:15.5px;line-height:1.35;color:var(--ink)}
.lf-fig figcaption span{font-size:14px;line-height:1.45;color:var(--muted)}
.lf-tag{align-self:center;display:inline-block;padding:4px 10px;border-radius:999px;font-weight:700;font-size:11px;letter-spacing:.08em;text-transform:uppercase;line-height:1.2;background:var(--lf-bg);color:var(--lf-ink);border:1px solid var(--lf-line)}
.lf-tag.is-inline{font-size:10.5px;padding:3px 9px}
.is-chosen>.lf-tag,.lf-tag.is-chosen{background:var(--accent);border-color:var(--accent);color:#fff}
.is-empty>.lf-tag,.is-partial>.lf-tag{background:#fff;color:var(--ink-2);border-color:var(--ink-2)}
.is-edge>.lf-tag{background:rgb(255,241,236);border-color:rgb(232,170,150);color:rgb(160,52,24)}
.lf{font-family:${UI};width:100%;max-width:300px;border-radius:16px;border:1.5px solid var(--lf-line);background:#fff;padding:12px;color:var(--lf-ink)}
.lf.is-tall{min-height:330px}
.lf-in{display:flex;flex-direction:column;gap:10px;height:100%}
.lf-bar{display:block;height:6px;border-radius:3px;background:var(--lf-l);max-width:100%}
.lf-bar.is-d{background:var(--lf-d)}
.lf-dot{display:block;width:22px;height:22px;border-radius:50%;background:var(--lf-l);flex:none}
.lf-sq{display:block;width:34px;height:34px;border-radius:9px;background:var(--lf-l)}
.lf-tabs{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:3px;padding:3px;border-radius:999px;background:var(--lf-bg);font-size:10px;font-weight:500;text-align:center}
.lf-tabs span{position:relative;padding:6px 2px;border-radius:999px;color:var(--lf-ink);white-space:nowrap}
.lf-tabs span.is-on{background:var(--lf-l);color:rgb(40,42,48);font-weight:600}
.lf-list{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}
.lf-row{display:flex;align-items:center;gap:10px;padding:9px 2px;border-top:1px solid var(--lf-bg)}
.lf-row:first-child{border-top:0}
.lf-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.lf-end{display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex:none}
.lf-hint{font-style:normal;font-size:9.5px;line-height:1.3;color:var(--accent);font-weight:600}
.lf-chip{font-size:9px;font-weight:600;line-height:1.2;padding:2px 6px;border-radius:5px;white-space:nowrap;background:var(--lf-bg);color:var(--lf-ink);border:1px solid var(--lf-line)}
.lf-chip.is-fail{background:rgb(255,241,236);border-color:rgb(232,170,150);color:rgb(160,52,24)}
.lf-chip.is-wait{background:rgb(255,248,226);border-color:rgb(232,208,140);color:rgb(120,86,0)}
.lf-scope{font-size:9.5px;font-weight:600;color:var(--lf-ink);padding:0 2px}
.lf-head{font-size:11px;font-weight:600;color:rgb(60,63,70)}
.lf-block{display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:10px;border:1px solid var(--lf-bg)}
.lf-strip{display:grid;grid-template-columns:1fr .5fr;gap:6px}
.lf-strip>span{display:flex;flex-direction:column;gap:5px;padding:8px;border-radius:8px;border:1px solid var(--lf-line)}
.lf-sum{display:flex;justify-content:space-between;gap:10px;font-size:10.5px;font-weight:600;color:rgb(60,63,70);padding:2px}
.lf-all{margin-top:auto;text-align:center;font-size:10.5px;font-weight:600;color:rgb(60,63,70);padding:2px 0}
.lf-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:7px;padding:14px 8px}
.lf-empty.is-slim{flex:0;padding:6px 8px}
.lf-empty strong{font-size:11.5px;font-weight:600;color:rgb(40,42,48)}
.lf-empty.is-slim strong{font-weight:500;color:var(--lf-ink)}
.lf-btn{font-style:normal;font-size:9.5px;font-weight:600;padding:5px 9px;border-radius:7px;border:1.2px solid rgb(120,124,132);color:rgb(40,42,48);white-space:nowrap;align-self:center}
.lf-btn.is-solid{background:rgb(60,63,70);border-color:rgb(60,63,70);color:#fff}
.lf-link{font-style:normal;font-size:9.5px;font-weight:600;color:rgb(40,42,48);text-decoration:underline;text-underline-offset:2px}
.lf-banner{position:relative;display:flex;align-items:center;gap:8px;padding:10px;border-radius:10px;border:1.5px dashed var(--lf-d)}
.lf-banner>span{flex:1;display:flex;flex-direction:column;gap:5px}
.lf-banner b{font-size:10.5px;font-weight:700;color:rgb(40,42,48)}
.lf-banner em{font-style:normal;font-size:10px;font-weight:700;color:rgb(40,42,48);white-space:nowrap}
.lf-offer{display:flex;align-items:center;gap:8px;padding:8px;margin:0 0 4px 32px;border-radius:8px;border:1.5px dashed var(--lf-d)}
.lf-offer>span{flex:1;display:flex;flex-direction:column;gap:5px}
.lf-offer b{font-size:9.5px;font-weight:600;color:rgb(40,42,48)}
.lf-alert{display:flex;gap:8px;align-items:flex-start;padding:9px;border-radius:10px;border:1.5px solid}
.lf-alert.is-fail{border-color:rgb(232,170,150);background:rgb(255,247,244)}
.lf-alert.is-wait{border-color:rgb(232,208,140);background:rgb(255,252,240)}
.lf-alert-ico{flex:none;width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:700;font-size:11px;color:#fff;background:rgb(176,72,40)}
.lf-alert.is-wait .lf-alert-ico{background:rgb(150,112,20)}
.lf-alert>span{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.lf-alert strong{font-size:10.5px;font-weight:700;line-height:1.35;color:rgb(40,42,48)}
.lf-acts{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.lf-acts .lf-btn{align-self:auto}

/* height slots */
.hc-slots{width:100%;max-width:300px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:14px;border-radius:16px;background:#fff;border:1.5px solid var(--lf-line)}
.hc-slots figure{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0;margin:0}
.hc-slots figcaption{font-weight:600;font-size:11px;color:var(--ink-2)}
.hc-slot{width:100%;height:140px;display:flex;flex-direction:column;gap:5px;padding:7px;border-radius:9px;background:#fff;border:1.2px solid var(--lf-line)}
.hc-slot-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;padding:2px;border-radius:999px;background:var(--lf-bg)}
.hc-slot-tabs b,.hc-slot-tabs s{display:block;height:6px;border-radius:999px;background:var(--lf-l)}
.hc-slot-tabs b{background:var(--lf-d)}
.hc-slot i{display:block;height:14px;border-radius:4px;background:var(--lf-l)}
.hc-slot-empty,.hc-slot-slim{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.hc-slot-empty u{display:block;width:18px;height:18px;border-radius:6px;background:var(--lf-l)}
.hc-slot-empty s,.hc-slot-slim s{display:block;width:70%;height:4px;border-radius:2px;background:var(--lf-l)}
.hc-slot-empty s+s,.hc-slot-slim s+s{width:50%}
.hc-slot-all{margin-top:auto;text-align:center;font-family:${UI};font-size:8.5px;font-weight:600;color:var(--lf-ink)}

/* stakes */
.hc-stakes{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container hc (min-width:700px){.hc-stakes{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}}
.hc-stakes div{display:flex;flex-direction:column;gap:4px;padding:18px;border-radius:14px;background:rgb(2,86,182);color:#fff}
.hc-stakes b{font-family:${HEAD};font-weight:700;font-size:clamp(28px,4cqi,38px);line-height:1.05;letter-spacing:-.02em}
.hc-stakes strong{color:#fff;font-weight:600;font-size:15px}
.hc-stakes span{font-size:14px;line-height:1.5;color:rgb(222,232,252)}

/* naming decision */
.hc-dc{display:flex;flex-direction:column;gap:10px;padding:20px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.hc-dc .hc-kicker{margin:0}
.hc-dc-t{font-family:${HEAD};font-weight:700;font-size:20px;line-height:1.25;color:var(--ink)}
.hc-dc-s{font-size:15px;line-height:1.5;color:var(--muted);margin-bottom:4px}
.hc-dc-g{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
@container hc (min-width:700px){.hc-dc-g{grid-template-columns:repeat(2,minmax(0,1fr))}}
.hc-dc-p{padding:14px;border-radius:10px;background:rgb(246,248,252)}
.hc-dc-pl{font-weight:600;font-size:12px;letter-spacing:.04em;color:var(--muted);margin-bottom:10px}
.hc-dc-chips{display:flex;flex-wrap:wrap;gap:6px}
.hc-dc-chips span,.hc-dc-chip{display:inline-block;padding:4px 10px;border-radius:999px;background:#fff;border:1px solid var(--line);font-size:13px;line-height:1.3;color:var(--ink-2);white-space:nowrap}
.hc-dc-chips span.is-ok,.hc-dc-chip.is-ok{background:rgb(225,245,233);border-color:transparent;color:rgb(22,112,60)}
.hc-dc-chip.is-warn{background:rgb(253,240,214);border-color:transparent;color:rgb(146,84,0)}
.hc-dc-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line);font-size:14px;color:var(--ink)}
.hc-dc-q{padding:4px 0;border:1px solid transparent;font-size:13px;line-height:1.3;font-weight:600;color:rgb(196,42,42)}
.hc-dc-r{font-size:15px;line-height:1.5;color:var(--ink-2);padding-top:10px;border-top:1px solid var(--line)}
.hc-dc-r b{color:var(--ink)}

.hc-src a{color:inherit;text-decoration:underline;text-underline-offset:2px}
/* reflection */
.hc-differently{display:flex;flex-direction:column;gap:10px;counter-reset:dd}
.hc-differently li{position:relative;padding:14px 18px 14px 52px;border-radius:12px;background:var(--tint);font-size:15.5px;line-height:1.5;color:var(--ink);counter-increment:dd}
.hc-differently li::before{content:counter(dd);position:absolute;left:16px;top:13px;width:24px;height:24px;border-radius:50%;background:var(--accent);color:#fff;font-weight:700;font-size:12px;display:flex;align-items:center;justify-content:center}

/* how I worked */
.hc-worked{display:flex;flex-direction:column;gap:14px;padding:18px 20px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.hc-worked .hc-kicker{margin:0}
.hc-flow{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
@container hc (min-width:700px){.hc-flow{grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}}
.hc-flow li{position:relative;display:flex;flex-direction:column;gap:3px;padding:12px 14px;border-radius:10px;background:var(--tint)}
.hc-flow li b{font-weight:600;font-size:15px;color:var(--ink)}
.hc-flow li span{font-size:13.5px;line-height:1.45;color:var(--ink-2)}
.hc-flow li.is-next{background:#fff;border:1.5px dashed var(--lf-d)}
.hc-flow li.is-next b{color:var(--muted)}
@container hc (min-width:700px){.hc-flow li+li::before{content:"→";position:absolute;left:-21px;top:50%;transform:translateY(-50%);font-weight:700;color:var(--accent)}}

/* row vs detail */
.hc-rvd{border-radius:12px;overflow:hidden;border:1px solid var(--line);background:#fff}
.hc-rvd-r{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;padding:14px 18px;border-top:1px solid var(--line);font-size:15px;line-height:1.5;color:var(--ink-2)}
.hc-rvd-r:first-child{border-top:0}
.hc-rvd-r b{color:var(--ink);font-weight:600}
.hc-rvd-r.is-head{display:none;background:var(--tint);font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
@container hc (max-width:699px){.hc-rvd-r span:nth-of-type(2)::before{content:"Detail · ";font-weight:600;color:var(--muted)}}
@container hc (min-width:700px){.hc-rvd-r{grid-template-columns:150px minmax(0,1fr) minmax(0,1fr);gap:20px}.hc-rvd-r.is-head{display:grid}}
`
}

addPropertyControls(HdfcCase, {
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "rgb(10, 92, 224)" },
})
