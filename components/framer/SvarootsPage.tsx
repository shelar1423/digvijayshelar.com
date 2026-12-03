"use client"
import { sized } from "@/lib/media"
import * as React from "react"
import { addPropertyControls, ControlType } from "@/lib/framer-compat"
// @ts-ignore Framer code component module
import CaseStudyBackToTop from "@/components/framer/CaseStudyBackToTop"
// @ts-ignore Framer code component module
import CaseStudyDetails from "@/components/framer/CaseStudyDetails"
// @ts-ignore Framer code component module
import LiveEmbed from "@/components/framer/LiveEmbed"

/* The whole Svaroots case study (/svaroots) as one component.
   Replaces the old layer build: hero, the short version, chapters 01–11. Copy is taken
   verbatim from the published page. Same system as Sync, Breezy, Hot Wheels and HDFC:
   1160px column, 84px number gutter, a hairline between chapters, Bricolage headings and
   Schibsted text. Responsive through container queries on .sv-shell, so one instance serves
   Desktop, Tablet and Phone. Screens and tables stay as the original exports; the cards,
   flows, the bundle maths and the IA tree that were hand-placed layers are rebuilt in HTML
   so they reflow instead of scaling down. */

const HEAD = "'Bricolage Grotesque', sans-serif"
const BODY = "'Schibsted Grotesk', sans-serif"
const MONO = "'JetBrains Mono', monospace"
const FONTS = ``
const LIVE = "https://svarootsdashboard.vercel.app"

const FU = "/media/images/"
type Img = { src: string; w: number; h: number }
const im = (id: string, w: number, h: number): Img => ({ src: FU + id + ".webp", w, h })

const IMG: Record<string, Img> = {
    band: im("PaXDFdDtRXEaHuQqOYnyF2CtdMU", 96, 708),
    heroLaptop: im("nXuQQ8D2n0bJsshPIuOa6tyqQeY", 1502, 1118),
    heroLegs: im("wuKyu79VyHJcYLJrXoREKJXzLxg", 1356, 1684),
    potw: im("pIOM286ZqNFYO4NvRLcflGiDew", 784, 224),
    exploded: im("KhyxO3TpLiAPbPIvtmQSFxqc", 2044, 1150),
    baseSneaker: im("RCvt3c0XlJ72NZ0Gopii9xTeFE", 1120, 652),
    laces: im("yJqiq4jTXTY5FtlNXTJPcR60I", 1254, 1254),
    gamusa: im("452kfCxMfJhVstyUgaUrORKcfSE", 808, 720),
    assembled: im("soewycMCcZDO6yFddQuRD7207bk", 1924, 1044),
    box1: im("TYbYgQ0azpHnZbB2IdKXoaPC00", 1371, 1024),
    box2: im("lpLkZ2phimxGz7ws2U7h4FVSSc", 1024, 902),
    shelf: im("lFyGKPlMnhM5nHMGysmSmfCC5nQ", 2118, 1380),
    rahulText: im("PSLA15op8bFkqOIVqSKbtiipqFQ", 1024, 1261),
    rahul: im("EQ2ziXSLpyQKHP8RFhGK8l0XSM", 1024, 1536),
    soldSneaker: im("xWCiuAU192mMBllgq6aIG76GRI", 968, 560),
    soldPatch: im("9eOlINv7QSRGzI9MUIWc2mS0ghM", 628, 560),
    bundleShoe: im("coI0OOMsvtBx5hFTXf4zBCESw", 912, 496),
    bundlePatch: im("Xa6jxozKPjvdhAMwPSg5fOkprzo", 700, 628),
    library: im("jweXOzA5pZEUJDQFjSLGQB2zkbs", 2892, 1672),
    searchBundle: im("GYMKcjb3Lw88392KtU6QO4pFA4", 2940, 1672),
    searchAttach: im("RTzd8hsu5lqgYQ8TO1Awf2IpeQ", 2868, 1628),
    ratioKpis: im("yhqYGTfMj377IraMp5yxQt8hoAA", 2608, 352),
    opInsights: im("SA3hlJ3R9XZU9FOlGl4Ga5SxzA", 1410, 612),
    readiness: im("wAJunH5fFtHe7PPuWClfylFvOLc", 2608, 1246),
    stockChart: im("XzYSP8SBKwxHmnKFr5cpv5CQ", 1074, 750),
    deadTabs: im("pkqV1lEryNoiM5YqPxSPqTCh50", 2608, 622),
    sellThrough: im("f1NSjSJAdpYLJgPRmcDTiv3Sj30", 2940, 1670),
    deadTable: im("8qhfXYdYyIbHN08dHLhY8f6alLM", 2608, 1254),
    tabsSku: im("52N9Amv4b79mhagYZcWkGKbc", 2608, 1040),
    actionsBefore: im("MrFjQTVHx1qe5BIGL1qfIANADfU", 1100, 529),
    actionsAfter: im("I5wsKG28xOoAmVCx6a0P0ZEMVA", 2608, 1254),
    greeting: im("k50HvZ5XiVuZt8cKdQXPLE3cHI", 2608, 738),
}

const LOGO = (
    <svg viewBox="0 0 72 81" aria-hidden="true">
        <path d="M34.9098 0.175985C48.4846 -0.988127 55.3176 3.64626 64.8484 13.3895C74.2524 23.0058 73.3779 31.0857 67.996 43.8744C62.9616 55.8382 73.6151 64.776 62.7602 74.3344C53.9742 81.3466 49.1053 80.9577 37.958 80.7287C27.1665 80.508 19.0094 78.0722 10.5379 71.38C1.16429 63.9705 -0.242581 58.4368 0.0305165 46.484C0.300855 34.7132 4.2456 29.974 11.9861 21.1107C20.6121 11.2295 21.848 1.29596 34.9098 0.175985Z" fill="#A42100" />
        <path d="M41.2517 6.8684C41.305 6.8684 41.3592 6.86748 41.4144 6.86564C45.2626 6.81323 48.8598 8.07389 51.8666 10.4959C51.9071 10.5272 51.9475 10.5594 51.988 10.5925C54.9507 12.9483 56.9368 16.3523 58.1368 19.8998C58.214 20.1316 58.2968 20.3605 58.3823 20.5867C59.552 23.6736 60.4044 27.3259 60.4181 30.6362C60.4181 30.7079 60.4181 30.7824 60.4181 30.8569C60.4181 31.0886 60.4181 31.323 60.4181 31.5548C60.4181 31.6338 60.4181 31.7138 60.4181 31.7948C60.4181 32.9561 60.3795 34.0816 60.1782 35.2292C60.1533 35.3837 60.1285 35.5381 60.1037 35.6926C59.7699 37.7008 59.1216 39.7615 57.8941 41.4111C57.8481 41.4736 57.8021 41.5371 57.7561 41.6014C56.0872 43.7973 53.4362 44.5862 50.8349 45.0497C50.6915 45.0745 50.5453 45.1021 50.4018 45.1297C49.8915 45.2207 49.4004 45.2621 48.8818 45.2648C48.8046 45.2648 48.7246 45.2648 48.6446 45.2648C48.3908 45.2648 48.137 45.2648 47.8832 45.2648C47.795 45.2648 47.7095 45.2648 47.6184 45.2648C46.4102 45.2648 45.2157 45.2152 44.013 45.0717C43.9523 45.0644 43.8907 45.057 43.8282 45.0497C41.9689 44.8234 40.1234 44.4593 38.2917 44.0786C38.2007 44.0593 38.1097 44.04 38.0131 44.0207C36.3828 43.6814 34.769 43.3062 33.1608 42.8787C33.0836 42.8594 33.0063 42.8373 32.9263 42.8152C32.4877 42.6966 32.0519 42.5697 31.616 42.4373C31.5277 42.4097 31.4395 42.3821 31.3484 42.3545C31.0946 42.2773 30.8436 42.1973 30.5926 42.1173C30.4933 42.087 30.394 42.0539 30.2947 42.0235C29.6298 41.8139 29.0036 41.5656 28.3802 41.2594C28.3223 41.2318 28.2671 41.2042 28.2092 41.1766C26.4189 40.3215 24.9072 39.2098 24.1569 37.3146C23.4976 35.3092 24.0217 33.0527 24.9237 31.2072C25.0203 31.0168 25.1196 30.8265 25.2217 30.6362C25.3182 30.4569 25.4037 30.272 25.492 30.0872C26.0382 28.9948 26.714 27.9686 27.423 26.9783C27.4561 26.9314 27.492 26.8818 27.5251 26.8349C28.1071 26.0239 28.7305 25.2515 29.3816 24.4956C29.4202 24.4515 29.4588 24.4046 29.5002 24.3577C29.7402 24.0791 29.9912 23.817 30.2533 23.5605C30.3397 23.474 30.4372 23.3618 30.5457 23.2239C30.736 23.0032 30.9346 22.8212 31.1553 22.6336C31.3401 22.4736 31.5195 22.3053 31.7015 22.1398C32.1291 21.7481 32.5815 21.3922 33.0394 21.0391C33.1525 20.9509 33.2656 20.8626 33.3787 20.7743C35.5387 19.0971 38.2531 17.8144 41.0392 18.0737C42.9371 18.3164 44.7109 18.9757 46.1922 20.2088C46.2612 20.2667 46.3302 20.3219 46.3991 20.3798C47.4777 21.3122 48.1839 22.4957 48.6943 23.8142C48.7163 23.8667 48.7384 23.9218 48.7632 23.977C48.9508 24.4239 49.0805 24.8653 49.188 25.337C49.2046 25.4032 49.2184 25.4694 49.2349 25.5383C49.7646 27.8142 49.4998 30.6444 48.3329 32.6941C48.2612 32.8016 48.1839 32.9092 48.1067 33.0168C48.0644 33.0775 48.0212 33.14 47.977 33.2044C47.0308 34.4816 45.3123 35.1437 43.7813 35.3837C41.3703 35.7009 38.5455 35.4333 36.5207 33.9713C36.2918 33.792 36.0849 33.6016 35.8863 33.3865C35.8449 33.3451 35.8035 33.3037 35.7621 33.2623C35.4008 32.8816 35.1911 32.4789 35.0035 31.9879C34.9759 31.9244 34.9483 31.8582 34.9208 31.7948C34.827 31.4389 34.8297 31.0941 34.8325 30.7272C34.8325 30.65 34.8325 30.5755 34.8325 30.4982C34.8408 29.9603 34.8877 29.4776 35.0752 28.97C35.0973 28.901 35.1221 28.8321 35.147 28.7631C35.6876 27.3259 36.6366 26.1094 38.0379 25.4473C38.6724 25.188 39.3262 24.948 40.0075 25.1439C40.3606 25.3204 40.5675 25.5246 40.7441 25.8804C40.813 26.2721 40.7441 26.5783 40.5234 26.9121C40.2613 27.1935 40.0682 27.2955 39.6958 27.3866C39.0365 27.5466 38.4655 27.8804 38.0959 28.4597C37.6048 29.3314 37.1966 30.25 37.4779 31.2762C37.8255 31.9658 38.6779 32.2775 39.3593 32.5203C41.2186 33.1023 43.3757 33.1134 45.1467 32.261C45.8336 31.8886 46.0929 31.4693 46.3384 30.7438C46.3633 30.6693 46.3909 30.5948 46.4157 30.5175C46.9371 28.9286 47.0529 26.8928 46.4846 25.2956C46.4653 25.2377 46.4433 25.177 46.424 25.1163C45.7757 23.257 44.6971 22.0819 42.9261 21.2157C41.373 20.5426 39.5413 20.4929 37.9662 21.1053C37.911 21.1274 37.8559 21.1495 37.8007 21.1715C37.7474 21.1918 37.694 21.2129 37.6407 21.235C36.4104 21.726 35.2683 22.5205 34.267 23.3812C34.1897 23.4446 34.1125 23.508 34.038 23.5743C33.0422 24.4073 32.0712 25.2597 31.2629 26.2776C31.1112 26.4652 30.9512 26.639 30.7857 26.8128C30.3222 27.3231 29.9443 27.8914 29.5581 28.4597C29.5167 28.5203 29.4754 28.581 29.4312 28.6417C28.017 30.6831 27.0423 32.8899 26.5071 35.2623C26.5071 35.3368 26.5071 35.4112 26.5071 35.4857C26.5265 36.3519 26.7002 36.9395 27.3182 37.5684C27.3761 37.6236 27.434 37.676 27.4947 37.7339C27.5407 37.7781 27.5876 37.8231 27.6354 37.8691C30.5209 40.338 35.9497 41.1159 39.6103 41.6787C39.9662 41.7339 40.311 41.8001 40.6586 41.8911C41.1524 42.018 41.6489 42.1063 42.1537 42.189C42.2006 42.1973 42.2503 42.2056 42.2999 42.2139C43.2268 42.3628 44.1564 42.4566 45.0943 42.5283C45.1467 42.5311 45.1964 42.5366 45.2488 42.5394C45.3867 42.5504 45.5274 42.5614 45.6654 42.5697C45.8217 42.5844 45.9587 42.6046 46.0764 42.6304C46.3578 42.6828 46.6364 42.6801 46.9233 42.6828C46.9876 42.6828 47.052 42.6828 47.1164 42.6828C47.3233 42.6828 47.5274 42.6856 47.7343 42.6856C47.8032 42.6856 47.875 42.6856 47.9467 42.6856C49.0115 42.6856 50.0184 42.6194 51.0556 42.3683C51.1714 42.3435 51.2845 42.3187 51.4004 42.2939C51.7038 42.2276 52.0045 42.1532 52.3052 42.0732C52.388 42.0511 52.468 42.0318 52.5535 42.0097C54.0266 41.5987 55.3176 40.7546 56.1479 39.447C57.8858 36.3326 58.1478 32.3741 57.6789 28.8983C57.6697 28.8339 57.6605 28.7686 57.6513 28.7024C57.5686 28.0928 57.472 27.4859 57.3479 26.8818C57.3092 26.6859 57.2706 26.4873 57.2348 26.2914C56.8293 24.1342 56.2334 21.9522 55.3948 19.9192C55.3534 19.8171 55.3148 19.715 55.2734 19.6157C54.5148 17.7206 53.5107 15.8641 52.1563 14.3248C52.0928 14.2531 52.0294 14.1813 51.9632 14.1041C50.5066 12.4655 48.7025 11.3042 46.7081 10.4214C46.6603 10.3994 46.6125 10.3773 46.5647 10.3552C45.7564 9.9911 44.9233 9.78972 44.0571 9.61041C43.9716 9.5911 43.8833 9.57455 43.7951 9.55524C39.4034 8.78285 34.9511 11.0918 31.4119 13.4393C31.3595 13.4724 31.3098 13.5083 31.2574 13.5414C30.5402 14.0158 29.8588 14.5179 29.1912 15.0586C29.1167 15.1165 29.045 15.1772 28.9705 15.2379C28.7747 15.3979 28.5788 15.5606 28.383 15.7206C28.3112 15.7813 28.2368 15.842 28.1623 15.9027C27.2713 16.642 26.4382 17.4392 25.6189 18.2557C25.5711 18.3036 25.5233 18.3514 25.4754 18.3992C25.1996 18.6778 24.9375 18.9619 24.681 19.2599C24.4879 19.4805 24.2865 19.6902 24.0879 19.9054C23.6851 20.3357 23.3072 20.7826 22.9376 21.2433C22.8658 21.3315 22.7941 21.4198 22.7196 21.5053C21.2273 23.3094 19.9142 25.2542 18.7418 27.279C18.7032 27.3424 18.6673 27.4059 18.6287 27.4721C18.1708 28.2555 17.7349 29.0445 17.3377 29.8638C17.2687 30.0017 17.1998 30.1396 17.128 30.2776C16.237 32.0099 15.5115 33.8223 14.9957 35.7036C14.9764 35.7754 14.9543 35.8499 14.935 35.9243C14.6481 37.0112 14.5074 38.076 14.5157 39.1987C14.5157 39.3808 14.5157 39.5601 14.5157 39.7422C14.5157 41.2566 14.9957 42.6056 16.0439 43.7255C17.3211 44.9559 18.8963 45.8276 20.5845 46.3434C20.6976 46.382 20.8107 46.4207 20.9238 46.4593C21.0314 46.4951 21.139 46.531 21.2466 46.5641C21.3109 46.5862 21.3762 46.6082 21.4424 46.6303C22.2231 46.8841 23.0203 47.0551 23.8231 47.2262C23.881 47.24 23.9417 47.251 24.0024 47.2648C24.8741 47.4524 25.7568 47.5765 26.6396 47.6924C26.7002 47.7006 26.7609 47.7089 26.8216 47.7172C28.165 47.8937 29.5085 48.0455 30.8546 48.1944C31.0477 48.2165 31.2408 48.2358 31.4339 48.2579C33.5084 48.4868 35.5856 48.702 37.6655 48.9061C43.3518 49.4634 47.155 49.8845 49.0749 50.1695C49.1329 50.1778 49.1908 50.1861 49.2515 50.1944C50.0956 50.3185 50.9039 50.5116 51.7204 50.7571C51.7894 50.7764 51.8583 50.7985 51.9301 50.8206C53.7976 51.3943 55.6541 52.244 56.6858 54.0012C57.5244 55.5929 57.8747 57.1156 57.8637 58.9114C57.8637 58.9804 57.8637 59.0521 57.8637 59.1238C57.8554 61.2066 57.6596 63.3389 57.1106 65.3527C57.0913 65.4244 57.072 65.4933 57.0527 65.5651C56.9948 65.783 56.9341 65.9982 56.8762 66.2161C56.8568 66.2878 56.8375 66.3568 56.8182 66.4285C56.6196 67.1706 56.4182 67.885 56.0651 68.5719C56.021 68.6657 55.9741 68.7595 55.93 68.8533C54.8762 71.0298 53.1438 72.3787 50.8763 73.2035C50.7163 73.2559 50.5563 73.3056 50.399 73.3553C50.3273 73.3801 50.2584 73.4077 50.1866 73.4352C49.3784 73.7221 48.5232 73.7801 47.6764 73.8711C47.6295 73.8766 47.5826 73.8821 47.5357 73.8904C47.0529 73.9511 46.5729 73.9566 46.0847 73.9566C45.9964 73.9566 45.9054 73.9566 45.8143 73.9566C45.6267 73.9566 45.4364 73.9566 45.2488 73.9566C44.9674 73.9566 44.6861 73.9566 44.4047 73.9594C42.6558 73.9649 40.9317 73.849 39.202 73.5925C39.1358 73.5833 39.0696 73.5741 39.0034 73.5649C36.3552 73.1787 33.5415 72.5001 31.8367 70.2408C31.3236 69.4767 31.1002 68.6547 30.8657 67.7774C30.8298 67.6478 30.7857 67.5209 30.7415 67.3968C29.8588 64.4975 30.2947 60.1886 31.7208 57.5073C32.0105 56.9832 32.3332 56.5032 32.736 56.0563C32.7774 56.0094 32.8187 55.9625 32.8601 55.9156C33.9801 54.7267 35.6683 54.1695 37.2711 54.1226C37.58 54.117 37.8917 54.1143 38.2007 54.117C38.2669 54.117 38.3331 54.117 38.3993 54.117C39.671 54.117 40.9013 54.2301 42.1565 54.4398C42.2309 54.4508 42.3054 54.4646 42.3799 54.4757C43.8888 54.7322 45.3095 55.1018 46.4267 56.2053C46.4929 56.266 46.5591 56.3267 46.6281 56.3901C48.0625 57.9845 48.2998 60.4204 48.1922 62.4645C48.1039 63.8161 47.6101 65.0492 46.7191 66.0727C46.6805 66.1168 46.6419 66.1637 46.6033 66.2106C45.8888 66.9913 44.8571 67.3581 43.8171 67.4243C43.5385 67.4354 43.2627 67.4354 42.9868 67.4326C42.8185 67.4326 42.6503 67.4326 42.482 67.4326C41.5303 67.4326 40.5344 67.3664 39.6848 66.8975C39.6351 66.8717 39.5855 66.845 39.5358 66.8175C39.1938 66.6326 38.8821 66.4395 38.6227 66.1471C38.5841 66.1058 38.5455 66.0644 38.5069 66.0202C37.7538 65.1044 37.6573 64.0424 37.7373 62.9086C37.7814 62.5196 37.8393 62.1362 37.9028 61.75C37.9166 61.6562 37.9331 61.5596 37.9497 61.4631C38.0628 60.8066 38.2035 60.1831 38.7496 59.7473C39.18 59.5431 39.6986 59.6066 40.1344 59.7611C40.4848 60.0121 40.6337 60.1914 40.7413 60.6052C40.7744 60.9997 40.6641 61.3914 40.5758 61.772C40.3625 62.6051 40.3101 63.4336 40.4186 64.2575C40.8434 64.7044 41.3979 64.8092 41.9937 64.8313C42.2392 64.8368 42.482 64.8368 42.7275 64.8368C42.8102 64.8368 42.893 64.8368 42.9785 64.8368C43.5597 64.8423 44.116 64.743 44.6474 64.5389C44.8102 64.3679 44.9426 64.1996 45.0695 64.001C45.1109 63.9375 45.1523 63.8741 45.1964 63.8079C45.5329 63.1486 45.5743 62.5307 45.566 61.7969C45.566 61.7031 45.566 61.6093 45.566 61.51C45.5467 60.3321 45.4612 58.8563 44.584 57.9735C43.6516 57.1322 42.1647 57.0384 40.9758 56.8701C40.9179 56.8618 40.8599 56.8535 40.7993 56.8425C39.9689 56.7184 39.1386 56.7046 38.3028 56.6991C38.2503 56.6991 38.1952 56.6991 38.1428 56.6991C36.9042 56.6853 35.6738 56.8287 34.7442 57.7197C33.1911 59.3831 33.0836 61.99 33.078 64.1472C33.078 64.2106 33.078 64.2741 33.078 64.3403C33.078 65.3609 33.1442 66.3347 33.3953 67.3278C33.4063 67.3774 33.4201 67.4271 33.4311 67.4795C33.6822 68.4864 34.1566 69.1374 35.0311 69.6919C36.8407 70.7594 39.0062 71.0546 41.0751 71.2118C41.2875 71.2284 41.4972 71.2477 41.7096 71.2698C43.7564 71.4518 45.9302 71.5401 47.9688 71.2284C48.0313 71.2192 48.0938 71.21 48.1563 71.2008C49.5329 71.0022 50.799 70.5553 51.9438 69.7553C51.9852 69.7277 52.0266 69.7002 52.068 69.6698C52.9949 69.0353 53.4197 68.285 53.8004 67.2506C53.839 67.1457 53.8804 67.0437 53.9245 66.9416C55.1548 64.012 56.0375 59.1542 54.8321 56.0977C54.2776 54.7819 53.3948 54.1226 52.1038 53.5957C47.7039 51.9019 42.3413 51.9874 37.6904 51.535C29.6924 50.7553 24.3775 50.0482 21.7459 49.4137C21.5804 49.3751 21.4121 49.3337 21.2466 49.2978C19.859 48.9585 18.4384 48.4648 17.197 47.7475C17.1473 47.7199 17.1005 47.6924 17.0508 47.662C14.9267 46.4151 13.2826 44.8234 12.3392 42.5201C12.3116 42.4594 12.2868 42.3987 12.2592 42.338C12.1709 42.0897 12.124 41.8387 12.0771 41.5821C12.0688 41.5325 12.0578 41.4856 12.0495 41.4332C11.6082 39.0305 11.9282 36.3602 12.7888 34.0844C12.8661 33.8802 12.9268 33.6761 12.9874 33.4665C13.2716 32.5341 13.6109 31.6155 14.0357 30.7382C14.1157 30.5727 14.1957 30.4044 14.2729 30.2362C15.0371 28.6086 15.8398 27.0004 16.7915 25.4749C16.9074 25.2873 17.0232 25.097 17.1391 24.9066C17.608 24.1342 18.1018 23.3867 18.6315 22.6529C18.7446 22.4929 18.8577 22.3329 18.9708 22.1729C19.3873 21.5743 19.8176 20.9978 20.2894 20.4378C20.3859 20.3191 20.4797 20.1978 20.5735 20.0792C21.1473 19.3619 21.7459 18.675 22.3693 18.0047C22.5293 17.8309 22.6865 17.6544 22.841 17.4751C23.0783 17.202 23.332 16.9509 23.5886 16.6972C23.7348 16.5482 23.8672 16.3965 23.9996 16.2365C24.0631 16.1648 24.1238 16.093 24.1872 16.0213H24.3334V15.8751C24.4014 15.8071 24.4842 15.7335 24.5817 15.6544C24.8272 15.4475 25.0534 15.2296 25.2768 15.0006C25.5858 14.6862 25.9113 14.4076 26.2561 14.1317C26.4409 13.9827 26.623 13.8283 26.8023 13.6738C28.6257 12.1069 30.6284 10.7828 32.7249 9.61593C32.7746 9.58835 32.8243 9.56076 32.8767 9.53041C34.027 8.88767 35.2352 8.35251 36.4793 7.92217C36.5456 7.89826 36.6127 7.87528 36.6807 7.85321C38.14 7.34839 39.6931 6.89599 41.2489 6.87116L41.2517 6.8684Z" fill="#F5F2EB" />
        <path d="M26.25 60.11C27.39 61.85 27.24 64.57 26.84 66.51C26.42 68.3 25.72 69.69 24.63 70.78C23.3 72.06 21.51 72.67 19.91 72.66C17.4 72.57 15.2 71.21 13.44 69.53C12.62 68.76 11.67 67.7 11.58 66.8C11.59 66.66 11.63 66.54 11.68 66.46C12.76 65.75 14.82 65.94 16.04 66.15C17.95 66.56 19.63 67.63 21.06 68.93C21.35 69.19 21.48 69.34 21.61 69.53C21.59 67.68 21.66 66.47 21.83 65.7C22.28 63.78 23.14 62.32 24.34 61.14C25.26 60.27 25.84 59.98 26.25 60.11Z" fill="#F5F2EB" />
        <path d="M19.4 57.63C20.2 58.27 20.82 59.01 20.95 60.06C21.03 61.01 20.77 61.88 20.17 62.61C19.55 63.27 18.79 63.59 17.89 63.63C17.24 63.64 16.74 63.55 16.16 63.22C15.22 62.66 14.74 61.96 14.48 61.11C14.29 60.25 14.38 59.41 14.82 58.64C15.34 57.84 16.04 57.35 16.98 57.15C17.8 57.02 18.7 57.15 19.4 57.63Z" fill="#F5F2EB" />
    </svg>
)

/* ---------- content ---------- */

const COVERS = ["Competitive audit", "Metric design", "Information architecture", "Data visualisation", "Design → shipped code"]

const SETUP = [
    { icon: "store", t: "One online store", d: "No physical retail" },
    { icon: "warehouse", t: "One warehouse", d: "Everything ships from here" },
    { icon: "team", t: "Small team", d: "No analyst, no ops team" },
    { icon: "person", t: "One operator", d: "Runs the whole system alone", on: true },
]

const LOOP = ["Check the business", "Spot an issue", "Understand why", "Take action"]

const QUESTIONS = [
    { q: "Are customers actually using the customization system?", a: "Answered by Customization Rate." },
    { q: "How many patches are being sold per sneaker?", a: "Answered by Patch-to-Sneaker Ratio." },
    { q: "How many complete bundles can we fulfil?", a: "Answered by Bundle Readiness." },
    { q: "Which inventory is becoming dead stock?", a: "Answered by standard reports." },
]

const AUDIT = [
    { t: "Patch-to-sneaker ratio", s: "Not reported", tone: "red", d: "No default report expresses a ratio between two product categories." },
    { t: "Customisation rate", s: "Not reported", tone: "red", d: "No default report on attach rate. Custom exploration only." },
    { t: "Bundle readiness", s: "Calculated, never shown", tone: "amber", d: "Shopify computes it to gate the storefront. No inventory report shows it." },
    { t: "Dead stock", s: "Measured, not managed", tone: "amber", d: "Shopify reports slow stock well. It has no reason, no status and no threshold alert." },
]

const CONCEPTS = ["Customer Lifetime Value", "VIP & Dormant Customers", "Inventory Runway", "Return Rate", "Revenue", "Product Performance"]

const METRICS = [
    { v: "2.4", t: "Patch-to-Sneaker Ratio", d: "Patches sold per sneaker." },
    { v: "68%", t: "Customization Rate", d: "How actively customers use the modular option." },
    { v: "195", t: "Bundle Readiness", d: "How many complete pairs can actually ship." },
]

const IA = [
    { h: "Dashboard", c: ["Revenue KPIs", "Customer split", "Traffic sources"] },
    { h: "Orders", c: ["Order table", "Eleven states", "Export CSV"] },
    { h: "Inventory", c: ["Stock KPIs", "Size run health", "Dead stock", "Bundle readiness"] },
    { h: "Users", c: ["User KPIs", "Insights", "User directory"] },
    { h: "Content & CMS", c: ["Products", "Banners", "Campaigns", "Stories", "Site settings"] },
    { h: "Analytics", c: ["Sales", "By category", "Top products", "Returns"] },
    { h: "Settings", c: ["Team & roles", "Brand account", "Billing", "Activity log"] },
]
const UTIL = ["Search", "Sync status", "Notifications", "Account and role"]

const BUILT = ["Navigation", "Date ranges", "Tables", "Actions", "Dashboard states", "Interactions"]
const PIPE = ["Figma", "Figma Make", "GitHub", "Vercel"]

const NEXT = [
    "Speak with e-commerce operators and warehouse teams",
    "How they actually monitor inventory",
    "How they define dead stock",
    "How they evaluate performance and decide what needs immediate action",
    "Whether Bundle Readiness and Customization Rate are useful day to day",
    "Check whether a third-party bundle app already surfaces component readiness",
    "Pressure-test the dead-stock threshold with someone who has traded a bundle catalogue",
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

function Pic(p: { k: string; alt: string; className?: string; sizes?: string; eager?: boolean }) {
    const i = IMG[p.k]
    return <img className={p.className} src={i.src} srcSet={srcSet(i)} sizes={p.sizes || "(max-width: 700px) 100vw, 1020px"} width={i.w} height={i.h} alt={p.alt} loading={p.eager ? "eager" : "lazy"} decoding="async" />
}

function Sec(p: { n: string; id: string; title: string; lead?: React.ReactNode; children?: React.ReactNode }) {
    return (
        <section className="sv-sec" id={p.id} aria-labelledby={p.id + "-h"}>
            <p className="sv-num" aria-hidden="true">{p.n}</p>
            <div className="sv-col">
                <h2 id={p.id + "-h"} className="sv-h2">{p.title}</h2>
                {p.lead && <p className="sv-lead">{p.lead}</p>}
                {p.children}
            </div>
        </section>
    )
}

function Kick(p: { children: React.ReactNode; tone?: "red" | "ink" }) {
    return <p className={"sv-kick" + (p.tone ? " is-" + p.tone : "")}>{p.children}</p>
}

function Fig(p: { k: string; alt: string; cap?: React.ReactNode; className?: string; sizes?: string }) {
    return (
        <figure className={"sv-fig " + (p.className || "")}>
            <Pic k={p.k} alt={p.alt} className="sv-shot" sizes={p.sizes} />
            {p.cap && <figcaption className="sv-cap">{p.cap}</figcaption>}
        </figure>
    )
}

function Steps(p: { items: React.ReactNode[] }) {
    return (
        <ol className="sv-steps">
            {p.items.map((t, i) => (
                <li key={i}><span className="sv-dot" aria-hidden="true">{i + 1}</span><span>{t}</span></li>
            ))}
        </ol>
    )
}

function Chips(p: { items: string[]; label: string }) {
    return <ul className="sv-chips" aria-label={p.label}>{p.items.map((c) => <li key={c}>{c}</li>)}</ul>
}

function Band() {
    return <div className="sv-band" aria-hidden="true"><div style={{ backgroundImage: `url(${sized(IMG.band.src, 512)})` }} /></div>
}

const ICON: Record<string, string> = {
    store: "M4 6h16v12H4zM4 10h16",
    warehouse: "M3 10 12 5l9 5v9H3zM8 19v-5h8v5M8 16h8",
    team: "M6 8a1.6 1.6 0 1 0 0-.01M12 8a1.6 1.6 0 1 0 0-.01M18 8a1.6 1.6 0 1 0 0-.01M6 15a1.6 1.6 0 1 0 0-.01M12 15a1.6 1.6 0 1 0 0-.01M18 15a1.6 1.6 0 1 0 0-.01",
    person: "M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5 20c0-3.9 3.1-6 7-6s7 2.1 7 6z",
    check: "M5 12.5 10 17l9-10",
    cross: "M6 6l12 12M18 6 6 18",
    arrow: "M5 12h14M13 6l6 6-6 6",
    bag: "M6 8h12l-1 12H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2",
    ext: "M14 5h5v5M19 5l-8 8M18 14v5H5V6h5",
}
function Ic(p: { n: string; fill?: boolean }) {
    return (
        <svg className="sv-ic" viewBox="0 0 24 24" aria-hidden="true" fill={p.fill ? "currentColor" : "none"} stroke={p.fill ? "none" : "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={ICON[p.n]} />
        </svg>
    )
}

/* ---------- component ---------- */

interface Props {
    accent?: string
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function SvarootsPage(props: Props) {
    const topRootRef = React.useRef<HTMLElement>(null)
    const { accent = "rgb(179, 1, 0)" } = props

    return (
        <div className="sv-shell">
            <style dangerouslySetInnerHTML={{ __html: FONTS }} />
            <style dangerouslySetInnerHTML={{ __html: css(accent) }} />
            <CaseStudyBackToTop rootRef={topRootRef} accent={accent} />
            <article ref={topRootRef} className="sv" aria-label="Svaroots case study">
                {/* hero */}
                <header className="sv-hero">
                    <div className="sv-hero-card">
                        <Band />
                        <div className="sv-hero-text">
                            <span className="sv-logo">{LOGO}</span>
                            <p className="sv-title">Svaroots</p>
                            <p className="sv-sub">An operations dashboard for modular sneakers.</p>
                        </div>
                        <div className="sv-hero-art">
                            <Pic k="heroLaptop" alt="The Svaroots operations dashboard on a laptop, showing revenue, orders, customers and traffic" className="sv-laptop" sizes="(max-width: 700px) 65vw, 740px" eager />
                            <Pic k="heroLegs" alt="" className="sv-legs" sizes="(max-width: 700px) 22vw, 260px" eager />
                        </div>
                        <div className="sv-featured">
                            <p>Brand packaging featured on</p>
                            <Pic k="potw" alt="Packaging of the World" className="sv-potw" sizes="150px" eager />
                        </div>
                        <Band />
                    </div>
                </header>

                {/* overview and project facts follow the shared case-study column */}
                <section className="sv-sec sv-intro" aria-labelledby="sv-short-h">
                    <span aria-hidden="true" />
                    <div className="sv-col">
                        <Kick tone="red">Svaroots · Operations dashboard</Kick>
                        <h1 id="sv-short-h" className="sv-h2">Three numbers this brand runs on. None of them exist in a standard dashboard.</h1>
                        <p className="sv-lead">Svaroots is a conceptual modular sneaker brand: one base shoe, swappable textile patches. I designed and built an operations dashboard prototype for a solo operator, bringing orders, inventory and the brand’s three key metrics into one place.</p>
                        <div className="sv-details">
                            <CaseStudyDetails
                                responsibilities="Research · UX/UI design · Data visualisation · Prototyping"
                                timeline="4 weeks"
                                course="Visual Interface Design & Design Management"
                                industry="Footwear · E-commerce"
                                teammates=""
                                accent="rgb(164, 32, 0)"
                                background="transparent"
                            />
                        </div>
                        <Pic k="exploded" alt="The dashboard's Orders, Inventory, Analytics and Users screens fanned out around the main overview" className="sv-wide" />
                    </div>
                </section>

                <section className="sv-sec sv-intro" aria-labelledby="sv-try-h">
                    <span aria-hidden="true" />
                    <div className="sv-col">
                        <Kick tone="red">See it before you read it</Kick>
                        <h2 id="sv-try-h" className="sv-h2">It shipped. Try the dashboard.</h2>
                        <p className="sv-lead">Designed in Figma, built with Figma Make, pushed to GitHub and deployed on Vercel.</p>
                        <a className="sv-live" href={LIVE} target="_blank" rel="noopener noreferrer">
                            <span>svarootsdashboard.vercel.app</span>
                            <em>Opens in a new tab <Ic n="ext" /></em>
                        </a>
                        <Kick>What this case study covers</Kick>
                        <Chips items={COVERS} label="What this case study covers" />
                        <p className="sv-body">A modular brand breaks the metrics every commerce dashboard assumes. I designed the three that were missing, proved the gap in a live Shopify store, and shipped it.</p>
                    </div>
                </section>

                <Sec n="01" id="sv-brand" title="One sneaker, many identities" lead="A conceptual brand built on Indian textile traditions. The team built the brand. I built the dashboard.">
                    <div className="sv-anatomy" role="img" aria-label="A Svaroots sneaker taken apart: the base sneaker, the laces, and the Gamusa patch made of a left and right quarter panel and a vamp overlay, then the finished sneaker">
                        <div className="sv-anat-parts" aria-hidden="true">
                            <figure><Pic k="baseSneaker" alt="" sizes="300px" /><figcaption className="sv-anat-t">Base Sneaker</figcaption></figure>
                            <span className="sv-anat-plus">+</span>
                            <figure className="sv-anat-laces"><Pic k="laces" alt="" sizes="160px" /></figure>
                            <span className="sv-anat-plus">+</span>
                            <figure>
                                <div className="sv-anat-patch">
                                    <span className="sv-anat-l">Left Quarter Panel</span>
                                    <span className="sv-anat-r">Right Quarter Panel</span>
                                    <Pic k="gamusa" alt="" sizes="220px" />
                                    <span className="sv-anat-v">Vamp / Toe Overlay</span>
                                </div>
                                <figcaption className="sv-anat-t">Gamusa Patch</figcaption>
                            </figure>
                        </div>
                        <Pic k="assembled" alt="" className="sv-anat-full" sizes="(max-width: 700px) 80vw, 480px" />
                    </div>

                    <h3 className="sv-h3 sv-gap">The brand around it</h3>
                    <p className="sv-body">Brand identity, storefront, packaging and visual language were developed collaboratively.</p>
                    <div className="sv-brandgrid">
                        <div className="sv-boxes">
                            <Pic k="box1" alt="A Svaroots shoebox wrapped in a block-printed textile pattern" sizes="300px" />
                            <Pic k="box2" alt="An open Svaroots shoebox showing a red patterned sneaker inside" sizes="300px" />
                        </div>
                        <Pic k="shelf" alt="A black display shelf holding twelve Svaroots sneakers, each with a different textile patch" sizes="(max-width: 700px) 92vw, 720px" />
                    </div>

                    <Kick>The assumed setup</Kick>
                    <ul className="sv-cards4">
                        {SETUP.map((s) => (
                            <li key={s.t} className={s.on ? "is-on" : ""}>
                                <span className="sv-card-ic"><Ic n={s.icon} fill={s.icon === "person"} /></span>
                                <strong>{s.t}</strong>
                                <span>{s.d}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="sv-body">Everything below follows from the fourth card. One person, no analyst. So the dashboard had to answer, not just report.</p>
                </Sec>

                <Sec n="02" id="sv-persona" title="One person runs everything" lead="No ops team. No analyst. One person keeps orders moving and stock honest.">
                    <div className="sv-persona">
                        <div className="sv-persona-pic">
                            <Pic k="rahulText" alt="" className="sv-persona-word" sizes="340px" />
                            <Pic k="rahul" alt="Rahul, a young man in a dark jacket holding a laptop" className="sv-persona-photo" sizes="300px" />
                            <div className="sv-persona-label"><strong>Rahul</strong><span>E-commerce Operations Manager</span></div>
                        </div>
                        <dl className="sv-persona-dl">
                            <div><dt>Role</dt><dd className="is-strong">E-commerce operations manager. One online store, one warehouse, a small team.</dd></div>
                            <div><dt>Goal</dt><dd>Keep the online business running smoothly, and act quickly on anything that needs attention.</dd></div>
                        </dl>
                        <dl className="sv-persona-dl">
                            <div><dt>Pain point</dt><dd>Information is spread across different operational areas, making it difficult to know what needs attention first.</dd></div>
                            <div><dt>Works across</dt><dd><ul className="sv-plain"><li>Orders</li><li>Inventory</li><li>Customers</li><li>Performance</li></ul></dd></div>
                        </dl>
                    </div>
                    <Kick>Their daily loop</Kick>
                    <ol className="sv-loop">
                        {LOOP.map((l, i) => (
                            <li key={l} className={i === 3 ? "is-on" : ""}><em>{String(i + 1).padStart(2, "0")}</em>{l}</li>
                        ))}
                    </ol>
                    <p className="sv-lead">The dashboard had to fit inside this loop.</p>
                </Sec>

                <Sec n="03" id="sv-patch" title="A patch is a product and a part" lead="A patch sells on its own and works as half of a bundle. A normal dashboard counts each sale, but cannot tell you whether the modular idea is working.">
                    <Kick>What Svaroots actually sold</Kick>
                    <ul className="sv-sold">
                        <li><Pic k="soldSneaker" alt="A plain white base sneaker" sizes="260px" /><strong>Base sneaker</strong><span>Sold on its own</span></li>
                        <li><Pic k="soldPatch" alt="A red textile patch set" sizes="200px" /><strong>Textile patch</strong><span>Sold on its own</span></li>
                        <li className="is-on">
                            <div className="sv-sold-pair"><Pic k="bundleShoe" alt="A sneaker wearing the red patch" sizes="240px" /><Pic k="bundlePatch" alt="The same red patch set" sizes="180px" /></div>
                            <strong>Bundle</strong><span>Sneaker + patch, sold together</span>
                        </li>
                    </ul>
                    <p className="sv-body">The same patch sits in card two and card three. Sell one on its own, and a bundle quietly disappears.</p>
                    <Kick>Questions this created</Kick>
                    <ol className="sv-qs">
                        {QUESTIONS.map((q, i) => (
                            <li key={q.q}><em>{String(i + 1).padStart(2, "0")}</em><strong>{q.q}</strong><span>{q.a}</span></li>
                        ))}
                    </ol>
                    <div className="sv-challenge">
                        <Kick tone="red">The design challenge</Kick>
                        <p>How might I design an operations dashboard around the decisions created by Svaroots’ modular business model?</p>
                    </div>
                </Sec>

                <Sec n="04" id="sv-shopify" title="I stopped assuming and opened Shopify" lead="I had assumed a generic dashboard could not run this. Rather than keep asserting it, I set up a Shopify store and checked.">
                    <Kick>Competitive audit · Run inside a live Shopify store</Kick>
                    <h3 className="sv-h3">Shopify runs the bundle calculation. It never reports it.</h3>
                    <p className="sv-body">Searching the report library for “bundle” returns four reports. All four are Sales. None is Inventory.</p>
                    <Kick>Where Shopify stops</Kick>
                    <div className="sv-stops">
                        <p className="sv-stops-h"><Ic n="bag" />Shopify Bundles</p>
                        <div className="sv-stops-grid">
                            <div className="sv-stops-views">
                                <div className="sv-stops-box">
                                    <em>What the customer sees</em>
                                    <p className="sv-stops-prod"><i aria-hidden="true" />Ajrakh bundle · 9</p>
                                    <span className="sv-pill is-red">Sold out</span>
                                </div>
                                <div className="sv-stops-box is-dash">
                                    <em>What Rahul sees</em>
                                    <p className="sv-stops-q" aria-hidden="true">?</p>
                                    <span className="sv-stops-n">which half ran out? which size?</span>
                                </div>
                            </div>
                            <ul className="sv-stops-list">
                                <li><span className="is-ok"><Ic n="check" /></span>It knows a shoe is a sneaker plus a patch. If either half runs out, it stops selling the pair.</li>
                                <li><span className="is-no"><Ic n="cross" /></span>But it only talks to the customer, and all it says is sold out. It never tells Rahul which half ran out, or in which size.</li>
                            </ul>
                        </div>
                    </div>
                    <Kick>The evidence · Shopify’s own report library</Kick>
                    <Fig k="library" alt="Shopify's report library filtered to Inventory: sixteen reports, every one tagged Inventory, none about bundles" cap={<><span className="sv-dot">1</span>Sixteen inventory reports, every one tagged Inventory. Read the names. Not one is about bundles.</>} />
                    <div className="sv-two">
                        <Fig k="searchBundle" alt="Shopify report search for bundle: four results, all tagged Sales" cap={<><span className="sv-dot">2</span>Search “bundle”: all four results are tagged Sales. None is Inventory.</>} sizes="(max-width: 700px) 92vw, 500px" />
                        <Fig k="searchAttach" alt="Shopify report search for attach: no reports found" cap={<><span className="sv-dot">3</span>Search “attach”: no reports found at all.</>} sizes="(max-width: 700px) 92vw, 500px" />
                    </div>
                    <Kick>What the audit returned, metric by metric</Kick>
                    <ul className="sv-cards4 sv-audit">
                        {AUDIT.map((a) => (
                            <li key={a.t}><strong>{a.t}</strong><span className={"sv-pill is-" + a.tone}>{a.s}</span><p>{a.d}</p></li>
                        ))}
                    </ul>
                    <p className="sv-note">Verified 5 Sept 2026 in a live Shopify store. I had expected to build the dead-stock measurement myself. I did not need to. I did not test Zoho, Katana or third-party bundle apps, so I make no claim about them.</p>
                </Sec>

                <Sec n="05" id="sv-metrics" title="Three numbers I had to add" lead="Standard metrics covered most of this business, including how to spot slow stock. The modular half needed three that no report provides.">
                    <Kick tone="ink">Concepts I had to learn</Kick>
                    <Chips items={CONCEPTS} label="Concepts I had to learn" />
                    <Kick>Metrics specific to Svaroots</Kick>
                    <ul className="sv-metrics">
                        {METRICS.map((m) => (
                            <li key={m.t}><span className="sv-metric-v">{m.v}</span><strong>{m.t}</strong><span>{m.d}</span></li>
                        ))}
                    </ul>
                    <p className="sv-lead">That moved the dashboard from reporting sales to showing whether the business model was actually working.</p>
                    <Kick>Patch-to-sneaker ratio · Analytics</Kick>
                    <Fig k="ratioKpis" alt="Analytics KPI row: total revenue ₹11,22,000, customer LTV ₹12,500, conversion rate 3.7%, patch attach rate 2.4 per sneaker" cap="It sits beside revenue, LTV and conversion, so the modular signal is read with the standard ones." />
                    <Kick>Customization rate · Operational insights</Kick>
                    <Fig k="opInsights" className="sv-mid" alt="Operational insights card: customization rate 68%, top selling size IND 9, low rotation SKUs 12%, campaign impact +18%" cap="How many sneakers leave wearing a patch at all, currently 68%." sizes="(max-width: 700px) 92vw, 700px" />
                </Sec>

                <Sec n="06" id="sv-bundles" title="Stock you own is not stock you can sell" lead="Sneakers, patches and bundles all sell separately. So every patch sold on its own quietly reduces how many bundles are left to ship.">
                    <Kick>What a bundle actually needs</Kick>
                    <div className="sv-math" role="img" aria-label="One sneaker plus one patch makes one bundle. In the warehouse: one sneaker and three patches, four items in stock, but only one complete bundle can ship.">
                        <div className="sv-math-eq" aria-hidden="true">
                            <span className="sv-chip">1 sneaker</span><b>+</b><span className="sv-chip">1 patch</span><b>=</b><span className="sv-chip is-on">1 bundle</span>
                        </div>
                        <div className="sv-math-ware" aria-hidden="true">
                            <div className="sv-math-cell">
                                <em>In the warehouse</em>
                                <div className="sv-math-eq is-left"><span className="sv-chip">1 sneaker</span><b className="is-mute">+</b><span className="sv-chip">3 patches</span></div>
                            </div>
                            <div className="sv-math-res">
                                <div><em>In stock</em><strong>4</strong><span>individual items</span></div>
                                <i>→</i>
                                <div className="is-red"><em>Can ship</em><strong>1</strong><span>complete bundle</span></div>
                            </div>
                        </div>
                    </div>
                    <p className="sv-lead">Four items in stock. One bundle can ship.</p>
                    <blockquote className="sv-quote">And the other patches keep selling on their own, so this number moves without anyone touching a bundle. That is why the operator needs it as a live view, not a checkout rule.</blockquote>
                    <Kick>Bundle readiness · Inventory</Kick>
                    <Fig k="readiness" alt="Bundle readiness table, one row per size: base sneakers, patches, can ship today and health. IND 9 has 12 sneakers and 62 patches and is flagged Reorder now." cap="One row per size: sneakers, patches, and pairs that can ship." />
                    <Steps items={["Sneakers and patches are counted separately.", "Can Ship Today is the smaller of the two counts.", "IND 9 holds 62 patches but only 10 sneakers, so 10 pairs."]} />
                </Sec>

                <Sec n="07" id="sv-actions" title="Every chart ends in a button" lead="A dashboard that only reports leaves the hard part to the operator. Every insight here carries its action.">
                    <Kick>Data → insight → action, on one screen</Kick>
                    <div className="sv-split">
                        <Pic k="stockChart" alt="Stock breakdown donut: active, dead and reserved stock, with a warning that dead stock is 23.9%, above the healthy threshold, and a Manage button" className="sv-shot" sizes="(max-width: 700px) 92vw, 540px" />
                        <ol className="sv-notes">
                            <li><span className="sv-dot">1</span><div><strong>Data</strong><p>The chart shows how big the problem is.</p></div></li>
                            <li><span className="sv-dot">2</span><div><strong>Insight</strong><p>The line underneath says whether it needs attention.</p></div></li>
                            <li><span className="sv-dot">3</span><div><strong>Action</strong><p>One button opens the SKUs themselves, already grouped.</p></div></li>
                        </ol>
                    </div>
                    <Fig k="deadTabs" alt="The Manage button opens the Dead Stock tab of inventory, with the dead SKUs already listed" cap="The chart says what the number means, then gives one button to act on it." />
                    <Kick>Measured vs managed · Dead stock</Kick>
                    <div className="sv-split">
                        <Pic k="sellThrough" alt="Shopify's Products by sell-through rate report" className="sv-shot" sizes="(max-width: 700px) 92vw, 590px" />
                        <div className="sv-gives">
                            <Kick>What Shopify gives you</Kick>
                            <strong>Shopify measures it. That is where it stops.</strong>
                            <p>Products by sell-through rate shows how quickly stock is selling. Its dimensions are product title, variant and SKU. You get a number and nothing to do with it: no reason it stopped selling, no status, no action.</p>
                            <p className="is-mute">Below is what I built instead.</p>
                        </div>
                    </div>
                    <Fig k="deadTable" alt="Dead stock management table with a reason column (wrong size mix, out of season, end of festive), a status column (flagged), and per-row actions" cap="Reason and status are separate columns, so the operator acts on the cause, not the symptom." />
                    <Steps items={["Reason comes first: why it stopped selling.", "Status is the triage state, waiting for a decision.", "The response sits on the same row as the reason."]} />
                </Sec>

                <Sec n="08" id="sv-wrong" title="Three things I got wrong first" lead="Each fix came from a specific failure.">
                    <Kick>Iteration 01 · One long page became tabs</Kick>
                    <ol className="sv-flow">
                        <li><em>V1</em><strong>Everything stacked vertically</strong><span>KPIs, charts, insights and actions on a single page.</span></li>
                        <li className="sv-flow-arrow" aria-hidden="true">→</li>
                        <li><em>Problem</em><strong>Too much scrolling, competing information</strong><span>Reviewed the layout with a peer experienced in data visualization.</span></li>
                        <li className="sv-flow-arrow" aria-hidden="true">→</li>
                        <li className="is-on"><em>V2</em><strong>Tabular + tab-based structure</strong><span>Related information accessible within the same workspace.</span></li>
                    </ol>
                    <blockquote className="sv-quote">More information doesn’t mean better visibility.</blockquote>
                    <Kick>From scrolling to structure</Kick>
                    <Fig k="tabsSku" alt="Inventory with Inventory, Dead Stock and Bundle Readiness tabs above an SKU inventory table" cap="Related information in one workspace, without a longer page." />
                    <Kick>Iteration 02 · Fewer visible actions</Kick>
                    <div className="sv-two">
                        <figure className="sv-fig"><p className="sv-ba">Before</p><Pic k="actionsBefore" alt="Before: a table row showing every action icon at once" className="sv-shot" sizes="(max-width: 700px) 92vw, 500px" /></figure>
                        <figure className="sv-fig"><p className="sv-ba">After</p><Pic k="actionsAfter" alt="After: two actions per row with the rest in an overflow menu" className="sv-shot" sizes="(max-width: 700px) 92vw, 500px" /></figure>
                    </div>
                    <p className="sv-cap">Tables exposed every action at once. I cut to two, with the rest in an overflow.</p>
                    <Kick>Iteration 03 · The dashboard speaks first</Kick>
                    <Fig k="greeting" alt="Greetings, Rahul: a dead stock alert with a Review dead stock button sits above the revenue KPIs" cap="The alert sits above revenue with its action attached, so the problem finds the operator." />
                </Sec>

                <Sec n="09" id="sv-ia" title="Everything in one workspace" lead="Six areas, organised around the decisions one person actually makes.">
                    <div className="sv-ia" role="img" aria-label="Information architecture of the Svaroots Ops Dashboard: global Search, Sync status, Notifications and Account and role; then Dashboard, Orders, Inventory, Users, Content and CMS, Analytics and Settings, each with its sub-areas">
                        <div className="sv-ia-top" aria-hidden="true">
                            <span className="sv-ia-root">Svaroots Ops Dashboard</span>
                            <ul className="sv-ia-util">{UTIL.map((u) => <li key={u}>{u}</li>)}</ul>
                        </div>
                        <ul className="sv-ia-cols" aria-hidden="true">
                            {IA.map((c) => (
                                <li key={c.h}>
                                    <span className="sv-ia-h">{c.h}</span>
                                    <ul>{c.c.map((x) => <li key={x}>{x}</li>)}</ul>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <Kick>The six areas, as built</Kick>
                    <p className="sv-body">This isn't a screenshot. It's the working dashboard, live. Click the tabs, open the tables and try the actions.</p>
                    <div className="sv-embed">
                        <LiveEmbed
                            url={LIVE + "/"}
                            fallback="/media/images/uRD4sMTpwXg8zWMe3ZFTNdJm1E.webp"
                            viewportWidth={1440}
                            viewportHeight={900}
                            title="Svaroots dashboard, live"
                        />
                    </div>
                </Sec>

                <Sec n="10" id="sv-built" title="I built it, not just designed it" lead="Seven Figma screens are not seven working screens. Building it forced the details.">
                    <Kick>From design to working prototype</Kick>
                    <Chips items={BUILT} label="What building it forced" />
                    <ol className="sv-pipe">
                        {PIPE.map((p, i) => (
                            <React.Fragment key={p}>
                                {i > 0 && <li className="sv-pipe-arrow" aria-hidden="true">→</li>}
                                <li className={i === PIPE.length - 1 ? "is-on" : ""}>{p}</li>
                            </React.Fragment>
                        ))}
                    </ol>
                    <a className="sv-try" href={LIVE} target="_blank" rel="noopener noreferrer">
                        <span>Try the working prototype</span>
                        <strong>svarootsdashboard.vercel.app <Ic n="ext" /></strong>
                    </a>
                </Sec>

                <Sec n="11" id="sv-next" title="What I’d test with real operators" lead="The tooling question is answered. The human one is not. Nothing here has met a real warehouse.">
                    <Kick>What I’d do next</Kick>
                    <ol className="sv-next">
                        {NEXT.map((n, i) => <li key={n}><em>{String(i + 1).padStart(2, "0")}</em>{n}</li>)}
                    </ol>
                    <blockquote className="sv-quote sv-close">I started with “What should I put on the dashboard?” I ended with “What decision should this information help someone make?”</blockquote>
                    <p className="sv-lead is-mute">That shift, from displaying data to designing for decisions, was the biggest learning from the project.</p>
                </Sec>
            </article>
        </div>
    )
}

function css(accent: string) {
    return `
.sv-shell{position:relative;width:100%;container-type:inline-size;container-name:sv;overflow-x:clip}
.sv{--accent:${accent};--brand:rgb(164,33,0);--blue:rgb(10,92,224);--ink:rgb(23,24,28);--ink-2:rgb(34,36,42);--muted:rgb(122,126,138);--line:rgb(232,232,236);--card:#fff;--cream:rgb(253,243,230);
  --type-display:44px;--type-section:30px;--type-subhead:21px;--type-lead:18px;--type-body:16px;--type-caption:15px;
  --copy-width:760px;--space-block:20px;--space-chapter:40px;--gutter:20px;
  width:100%;display:flex;flex-direction:column;color:var(--ink);font-family:${BODY};box-sizing:border-box;padding-bottom:var(--space-chapter)}
@container sv (min-width:700px){.sv{--type-display:52px;--type-section:38px;--type-subhead:25px;--type-lead:20px;--type-body:17px;--space-block:24px;--space-chapter:56px;--gutter:32px}}
@container sv (min-width:1000px){.sv{--type-display:56px;--type-section:48px;--type-subhead:30px;--type-lead:22px;--space-chapter:72px;--gutter:40px}}
.sv *,.sv *::before,.sv *::after{box-sizing:border-box}
.sv :where(h1,h2,h3,h4,p,ol,ul,li,dl,dd,dt,figure,figcaption,blockquote){margin:0;padding:0}
.sv :where(ol,ul){list-style:none}
.sv img{display:block;max-width:100%;height:auto}
.sv a{color:inherit;text-decoration:none}
.sv a:focus-visible{outline:3px solid var(--blue);outline-offset:3px;border-radius:8px}
.sv :where(p,h1,h2,h3,span,li,dd,strong){overflow-wrap:break-word}
.sv-ic{width:18px;height:18px;flex:none}

/* grid */
.sv-sec{width:100%;max-width:1160px;margin:0 auto;padding:var(--space-chapter) var(--gutter) 0;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;scroll-margin-top:90px}
.sv-sec::before{content:"";height:1px;background:var(--line);margin-bottom:calc(var(--space-chapter) - 8px)}
.sv-intro::before{display:none}
.sv-intro>span{display:none}
@container sv (min-width:1000px){
  .sv-sec{grid-template-columns:84px minmax(0,1fr);gap:0 16px}
  .sv-sec::before{grid-column:1/-1;margin-bottom:var(--space-chapter)}
  .sv-intro>span{display:block}
  .sv-num{padding-top:14px}
}
.sv-num{font-weight:700;font-size:16px;line-height:1.4;color:var(--accent)}
.sv-col{min-width:0;display:flex;flex-direction:column;gap:var(--space-block)}
.sv-col>*{min-width:0;max-width:100%}

/* type */
.sv-h2{font-family:${HEAD};font-weight:700;font-size:var(--type-section);line-height:1.1;letter-spacing:-.03em;color:var(--ink);max-width:920px}
.sv-h3{font-family:${HEAD};font-weight:600;font-size:var(--type-subhead);line-height:1.25;letter-spacing:-.02em;color:var(--ink)}
.sv-gap{margin-top:calc(var(--space-block) * .75)}
.sv-lead{font-weight:500;font-size:var(--type-lead);line-height:1.5;max-width:var(--copy-width);color:var(--ink)}
.sv-body{font-size:var(--type-body);line-height:1.6;max-width:var(--copy-width);color:var(--ink-2)}
.sv-cap,.sv-fig figcaption{display:flex;gap:10px;align-items:flex-start;font-size:var(--type-caption);line-height:1.55;color:var(--ink-2)}
.sv-kick{font-weight:700;font-size:12px;line-height:1.4;letter-spacing:.1em;text-transform:uppercase;color:var(--blue);margin-top:calc(var(--space-block) * .5)}
.sv-kick.is-red{color:var(--accent)}
.sv-kick.is-ink{color:var(--ink)}
.sv-intro .sv-kick:first-child{margin-top:0}
.is-mute{color:var(--muted)!important}
.sv-note{font-size:15px;line-height:1.6;color:var(--muted);max-width:var(--copy-width)}
.sv-dot{width:22px;height:22px;border-radius:50%;background:var(--blue);color:#fff;font-weight:600;font-size:12px;display:inline-flex;align-items:center;justify-content:center;flex:none}
.sv-quote{font-family:${HEAD};font-weight:600;font-size:clamp(20px,3cqi,30px);line-height:1.3;letter-spacing:-.015em;color:var(--ink);max-width:880px;padding-left:18px;border-left:3px solid var(--accent)}
.sv-close{margin-top:calc(var(--space-block) * .5)}

/* figures */
.sv-fig{display:flex;flex-direction:column;gap:12px}
.sv-shot{width:100%;border-radius:12px;border:1px solid var(--line);background:#fff}
.sv-mid{max-width:700px}
.sv-wide{width:100%}
.sv-two{display:grid;grid-template-columns:minmax(0,1fr);gap:20px}
@container sv (min-width:700px){.sv-two{grid-template-columns:repeat(2,minmax(0,1fr))}}
.sv-ba{font-weight:600;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.sv-steps{display:flex;flex-direction:column;gap:12px;padding:18px 20px;border-radius:12px;border:1px solid var(--line);background:#fff;max-width:var(--copy-width)}
.sv-steps li{display:flex;gap:12px;align-items:flex-start;font-size:var(--type-body);line-height:1.5;color:var(--ink-2)}

/* hero: same contained banner and content width as the other case studies */
.sv-hero{width:100%;max-width:1160px;margin:0 auto;padding:0 var(--gutter)}
.sv-hero-card{position:relative;overflow:hidden;isolation:isolate;border-radius:20px;background:rgb(246,246,246);aspect-ratio:16/9;container-type:inline-size}
.sv-band{height:20px;overflow:hidden;position:relative;container-type:inline-size}
.sv-band>div{position:absolute;left:50%;top:50%;width:20px;height:100cqi;transform:translate(-50%,-50%) rotate(-90deg);background-repeat:repeat-y;background-size:20px 147px}
.sv-hero-card>.sv-band{position:absolute;left:0;right:0;top:0;z-index:4}
.sv-hero-card>.sv-band:last-child{top:auto;bottom:0}
.sv-hero-text{position:absolute;z-index:2;left:5%;top:20%;width:35%;display:flex;flex-direction:column;gap:1.6cqi}
.sv-logo{width:6cqi;display:block}
.sv-logo svg{width:100%;height:auto;display:block}
.sv-title{font-family:${HEAD};font-weight:700;font-size:7cqi;line-height:1;letter-spacing:-.04em;color:var(--accent)}
.sv-sub{font-weight:500;font-size:1.9cqi;line-height:1.45;color:rgb(20,40,76);max-width:26cqi}
.sv-hero-art{position:absolute;inset:0}
.sv .sv-laptop{position:absolute;z-index:1;left:39%;top:10%;width:65%;max-width:none;height:auto}
.sv .sv-legs{position:absolute;z-index:3;right:3%;bottom:-12%;width:22%;max-width:none;height:auto}
.sv-details{width:100%;margin-top:8px}
.sv-featured{position:absolute;z-index:3;left:5%;bottom:12%;width:35%;display:flex;flex-direction:column;align-items:flex-start;gap:clamp(6px,1cqi,10px)}
.sv-featured p{font-size:clamp(10px,1.3cqi,14px);line-height:1.4;color:rgb(26,34,51)}
.sv .sv-potw{width:clamp(90px,14cqi,150px);height:auto}
@container sv (max-width:699px){
  .sv-hero-card{border-radius:14px}
  .sv-hero-card>.sv-band{height:10px}
  .sv-hero-card>.sv-band>div{width:10px;background-size:10px 74px}
  .sv-hero-text{top:24%;gap:2cqi}
  .sv-logo{width:7cqi}
  .sv-sub{display:none}
  .sv-featured{width:43%}
}
@container sv (max-width:480px){.sv-hero-card{width:100%;min-height:200px}}
/* Facts respond to this component's width, including the Framer phone canvas. */
@container sv (max-width:850px){.sv-details .csd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container sv (max-width:480px){.sv-details .csd-grid{grid-template-columns:1fr;gap:16px}}

/* live link */
.sv-live{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding:18px 22px;border-radius:12px;background:rgb(255,246,218);border:1px solid rgb(240,222,170);max-width:720px;transition:transform .15s}
.sv-live:hover{transform:translateY(-1px)}
.sv-live span{font-family:${HEAD};font-weight:600;font-size:clamp(18px,2.6cqi,28px);color:#000}
.sv-live em{display:flex;align-items:center;gap:6px;font-style:normal;font-family:${MONO};font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:rgb(138,134,126)}
.sv-live .sv-ic{width:14px;height:14px}
.sv-chips{display:flex;flex-wrap:wrap;gap:8px}
.sv-chips li{padding:7px 12px;border-radius:999px;border:1px solid var(--line);background:#fff;font-weight:500;font-size:14px;color:var(--ink)}

/* anatomy */
.sv-anatomy{display:flex;flex-direction:column;align-items:center;gap:20px;padding:12px 0}
.sv-anat-parts{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-items:center;justify-items:center;width:100%}
.sv-anat-parts figure{display:flex;flex-direction:column;align-items:center;gap:8px}
.sv-anat-parts figure img{width:min(280px,80cqi)}
.sv-anat-laces img{width:min(140px,40cqi)!important}
.sv-anat-plus{font-family:${HEAD};font-weight:700;font-size:22px;color:var(--brand)}
.sv-anat-t{font-family:${HEAD};font-weight:700;font-size:20px;color:rgb(191,38,0)}
.sv-anat-patch{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;align-items:end;justify-items:center}
.sv-anat-patch img{grid-column:1/-1;width:min(200px,60cqi)!important}
.sv-anat-l,.sv-anat-r,.sv-anat-v{font-weight:600;font-size:12px;color:#000;text-align:center}
.sv-anat-v{grid-column:1/-1}
.sv-anat-full{width:min(480px,90%)}
@container sv (min-width:760px){.sv-anat-parts{grid-template-columns:minmax(0,1.3fr) auto minmax(0,.6fr) auto minmax(0,1fr)}}

.sv-brandgrid{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:center}
.sv-boxes{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@container sv (min-width:700px){.sv-brandgrid{grid-template-columns:minmax(0,.42fr) minmax(0,1fr);gap:24px}.sv-boxes{grid-template-columns:1fr;gap:16px}}

/* cards */
.sv-cards4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
@container sv (min-width:860px){.sv-cards4{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}}
.sv-cards4>li{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.sv-cards4>li.is-on{background:var(--cream);border-color:rgb(244,222,196)}
.sv-cards4 strong{font-weight:700;font-size:16px;line-height:1.35;color:var(--ink)}
.sv-cards4 span{font-size:14px;line-height:1.5;color:var(--muted)}
.sv-card-ic{color:var(--ink);margin-bottom:8px}
.sv-cards4 .is-on .sv-card-ic{color:var(--brand)}
.sv-card-ic .sv-ic{width:26px;height:26px}
.sv-audit p{font-size:14px;line-height:1.5;color:var(--ink-2);margin-top:4px}
.sv-pill{align-self:flex-start;padding:3px 8px;border-radius:6px;border:1px solid;font-weight:600;font-size:10.5px!important;letter-spacing:.06em;text-transform:uppercase;line-height:1.3!important}
.sv-pill.is-red{color:var(--accent)!important;border-color:rgba(179,1,0,.35);background:rgba(179,1,0,.06)}
.sv-pill.is-amber{color:rgb(138,106,16)!important;border-color:rgba(190,150,30,.45);background:rgba(240,200,80,.12)}

/* persona */
.sv-persona{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;padding:18px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.sv-persona-pic{position:relative;border-radius:10px;overflow:hidden;max-width:340px;width:100%;justify-self:center;aspect-ratio:326/402;background:linear-gradient(180deg,rgb(170,74,42) 0%,rgb(122,44,20) 55%,rgb(70,24,10) 100%)}
.sv-persona-word{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:cover}
.sv-persona-photo{position:absolute;left:7.7%;top:32%;width:84.7%!important;height:auto!important;aspect-ratio:276/518;object-fit:cover;object-position:center top}
.sv-persona-label{position:absolute;left:0;right:0;bottom:0;padding:48px 12px 16px;text-align:center;color:#fff;background:linear-gradient(transparent,rgba(120,40,10,.92));display:flex;flex-direction:column;gap:2px}
.sv-persona-label strong{font-family:${HEAD};font-weight:700;font-size:32px;line-height:1.1}
.sv-persona-label span{font-style:italic;font-weight:500;font-size:14px}
.sv-persona-dl{display:flex;flex-direction:column;gap:22px;align-self:center}
.sv-persona-dl div{display:flex;flex-direction:column;gap:8px}
.sv-persona-dl dt{font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:rgb(0,102,255)}
.sv-persona-dl dd{font-weight:500;font-size:15px;line-height:1.6;color:rgb(12,12,19)}
.sv-persona-dl dd.is-strong{font-weight:700}
.sv-plain{display:flex;flex-direction:column;gap:6px}
@container sv (min-width:860px){.sv-persona{grid-template-columns:minmax(0,.8fr) minmax(0,1fr) minmax(0,1fr);gap:32px;padding:24px}}
.sv-loop{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:16px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.sv-loop li{display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:rgb(244,244,246);border:1px solid var(--line);font-weight:500;font-size:15px}
.sv-loop li em{font-style:normal;font-family:${MONO};font-size:11px;color:var(--muted)}
.sv-loop li.is-on{background:var(--cream);border-color:rgb(244,222,196)}
.sv-loop li.is-on em{color:var(--accent)}
.sv-loop li+li::before{content:"→";margin-left:-24px;margin-right:6px;color:var(--muted);font-weight:500}
.sv-loop li+li{margin-left:20px}
@container sv (max-width:559.98px){.sv-loop{flex-direction:column;align-items:stretch}.sv-loop li+li{margin-left:0}.sv-loop li+li::before{display:none}}

/* sold */
.sv-sold{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container sv (min-width:700px){.sv-sold{grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.9fr)}}
.sv-sold li{display:flex;flex-direction:column;gap:4px;padding:18px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.sv-sold li.is-on{background:var(--cream);border-color:rgb(244,222,196)}
.sv-sold img{height:120px;width:auto;object-fit:contain;margin:0 auto 14px}
.sv-sold-pair{display:flex;gap:12px;justify-content:center;align-items:center}
.sv-sold-pair img{max-width:48%;height:auto;max-height:130px}
.sv-sold strong{font-weight:700;font-size:16px}
.sv-sold span{font-size:14px;color:var(--muted)}
.sv-qs{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container sv (min-width:700px){.sv-qs{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}}
.sv-qs li{display:flex;flex-direction:column;gap:8px;padding:20px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.sv-qs em{font-style:normal;font-family:${MONO};font-size:12px;color:var(--accent)}
.sv-qs strong{font-weight:500;font-size:clamp(17px,2.2cqi,22px);line-height:1.35}
.sv-qs span{font-size:16px;color:var(--ink-2)}
.sv-challenge{display:flex;flex-direction:column;gap:10px;padding:24px 28px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.sv-challenge .sv-kick{margin:0}
.sv-challenge p:last-child{font-family:${HEAD};font-weight:600;font-size:clamp(20px,2.8cqi,30px);line-height:1.3;letter-spacing:-.015em}

/* shopify stops */
.sv-stops{border-radius:14px;background:#fff;border:1px solid var(--line);overflow:hidden}
.sv-stops-h{display:flex;align-items:center;gap:8px;padding:14px 18px;border-bottom:1px solid var(--line);font-weight:500;font-size:15px}
.sv-stops-h .sv-ic{color:rgb(149,191,71)}
.sv-stops-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;padding:18px}
@container sv (min-width:760px){.sv-stops-grid{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:center;gap:24px}}
.sv-stops-views{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.sv-stops-box{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:10px;border:1px solid var(--line)}
.sv-stops-box.is-dash{border-style:dashed}
.sv-stops-box em{font-style:normal;font-family:${MONO};font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.sv-stops-prod{display:flex;align-items:center;gap:8px;font-weight:500;font-size:13px}
.sv-stops-prod i{width:24px;height:24px;border-radius:6px;background:rgb(230,230,240);flex:none}
.sv-stops-q{font-family:${HEAD};font-weight:700;font-size:34px;line-height:1;color:rgb(154,160,174)}
.sv-stops-n{font-size:12px;color:var(--muted)}
.sv-stops-list{display:flex;flex-direction:column;gap:16px}
.sv-stops-list li{display:flex;gap:10px;font-size:16px;line-height:1.5;color:var(--ink-2)}
.sv-stops-list .is-ok{color:rgb(40,140,80)}
.sv-stops-list .is-no{color:var(--accent)}

/* metrics */
.sv-metrics{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@container sv (min-width:700px){.sv-metrics{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}}
.sv-metrics li{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:14px 14px 20px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.sv-metric-v{width:100%;padding:18px 0;border-radius:8px;background:var(--cream);font-family:${HEAD};font-weight:700;font-size:32px;line-height:1;margin-bottom:8px}
.sv-metrics strong{font-family:${HEAD};font-weight:700;font-size:16px}
.sv-metrics span:last-child{font-weight:500;font-size:13px;color:var(--ink-2)}

/* bundle maths */
.sv-math{display:flex;flex-direction:column;gap:14px;padding:16px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.sv-math-eq{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;padding:14px;border-radius:10px;border:1px solid var(--line)}
.sv-math-eq.is-left{justify-content:flex-start;border:0;padding:0}
.sv-math-eq b{font-family:${HEAD};font-weight:700;font-size:20px;color:var(--accent)}
.sv-math-eq b.is-mute{color:var(--muted)}
.sv-chip{padding:7px 14px;border-radius:999px;background:rgb(244,244,246);border:1px solid var(--line);font-weight:500;font-size:15px}
.sv-chip.is-on{background:var(--cream);border-color:rgb(244,222,196)}
.sv-math-ware{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;padding:16px;border-radius:10px;border:1px solid var(--line)}
@container sv (min-width:700px){.sv-math-ware{grid-template-columns:minmax(0,1fr) auto;align-items:center}}
.sv-math-ware em{font-style:normal;font-family:${MONO};font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:rgb(138,134,126)}
.sv-math-cell{display:flex;flex-direction:column;gap:12px}
.sv-math-res{display:flex;align-items:center;gap:20px}
.sv-math-res>div{display:flex;flex-direction:column;gap:2px}
.sv-math-res strong{font-family:${HEAD};font-weight:700;font-size:32px;line-height:1.1}
.sv-math-res span{font-weight:500;font-size:14px;color:var(--ink-2)}
.sv-math-res i{font-style:normal;font-size:20px;color:rgb(138,134,126)}
.sv-math-res .is-red em,.sv-math-res .is-red strong{color:var(--accent)}

/* split rows */
.sv-split{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;align-items:center}
@container sv (min-width:760px){.sv-split{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:28px}}
.sv-notes{display:flex;flex-direction:column;gap:14px;padding:20px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.sv-notes li{display:flex;gap:12px;align-items:flex-start}
.sv-notes strong{font-weight:500;font-size:16px}
.sv-notes p{font-size:16px;line-height:1.5;color:var(--ink-2);margin-top:2px}
.sv-gives{display:flex;flex-direction:column;gap:10px}
.sv-gives .sv-kick{margin:0}
.sv-gives strong{font-weight:700;font-size:17px}
.sv-gives p{font-size:16px;line-height:1.6;color:var(--ink-2)}

/* iteration flow */
.sv-flow{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;align-items:stretch}
@container sv (min-width:760px){.sv-flow{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);align-items:center}}
.sv-flow li{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.sv-flow li.is-on{background:var(--cream);border-color:rgb(244,222,196)}
.sv-flow em{font-style:normal;font-family:${MONO};font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--blue)}
.sv-flow li.is-on em{color:var(--accent)}
.sv-flow strong{font-weight:700;font-size:17px;line-height:1.3}
.sv-flow span{font-size:15px;line-height:1.5;color:var(--ink-2)}
.sv-flow .sv-flow-arrow{padding:0;border:0;background:none;align-items:center;font-size:20px;color:rgb(138,134,126);transform:rotate(90deg)}
@container sv (min-width:760px){.sv-flow .sv-flow-arrow{transform:none}}

/* IA tree */
.sv-ia{display:flex;flex-direction:column;gap:20px;padding:20px;border-radius:14px;background:#fff;border:1px solid var(--line)}
.sv-ia-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px 20px}
.sv-ia-root{padding:9px 18px;border-radius:999px;border:1.5px solid var(--accent);color:var(--accent);font-family:${HEAD};font-weight:700;font-size:15px}
.sv-ia-util{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.sv-ia-util li,.sv-ia-cols li li{padding:5px 10px;border-radius:999px;border:1px solid var(--line);font-weight:500;font-size:12px;background:#fff;text-align:center}
.sv-ia-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px;padding-top:18px;border-top:1px dashed var(--line)}
@container sv (min-width:560px){.sv-ia-cols{grid-template-columns:repeat(4,minmax(0,1fr))}}
@container sv (min-width:960px){.sv-ia-cols{grid-template-columns:repeat(7,minmax(0,1fr))}}
.sv-ia-cols>li{display:flex;flex-direction:column;align-items:stretch;gap:8px}
.sv-ia-cols ul{display:flex;flex-direction:column;gap:6px;padding-left:10px;border-left:1px solid var(--line)}
.sv-ia-h{padding:7px 10px;border-radius:999px;border:1.5px solid var(--blue);color:var(--blue);font-weight:500;font-size:12.5px;text-align:center}
.sv-embed{width:100%}

/* built */
.sv-pipe{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;padding:16px;border-radius:12px;background:#fff;border:1px solid var(--line)}
.sv-pipe li{padding:8px 14px;border-radius:999px;background:rgb(244,244,246);border:1px solid var(--line);font-weight:500;font-size:15px}
.sv-pipe li.is-on{background:var(--cream);border-color:rgb(244,222,196)}
.sv-pipe .sv-pipe-arrow{padding:0;border:0;background:none;color:rgb(138,134,126)}
.sv-try{display:flex;flex-direction:column;gap:4px;padding:18px 22px;border-radius:12px;background:#fff;border:1px solid var(--line);max-width:720px}
.sv-try span{font-weight:500;font-size:14px;color:var(--ink-2)}
.sv-try strong{display:flex;align-items:center;gap:8px;font-weight:500;font-size:19px;color:#000}
.sv-try:hover strong{color:var(--accent)}

/* next */
.sv-next{display:flex;flex-direction:column;gap:10px}
.sv-next li{display:flex;gap:14px;align-items:baseline;padding:16px 18px;border-radius:10px;background:#fff;border:1px solid var(--line);font-size:var(--type-body);line-height:1.5}
.sv-next em{font-style:normal;font-family:${MONO};font-size:12px;color:var(--accent);flex:none}
`
}

addPropertyControls(SvarootsPage, {
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "rgb(179, 1, 0)" },
})
