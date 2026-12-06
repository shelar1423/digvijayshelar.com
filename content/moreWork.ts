/** "View these too" cards at the end of each case study. Two per page. */

const card = {
    breezy: {
        title: "Breezy",
        description: "Each breathing behaviour became a different game mechanic.",
        tags: "Interaction Design, Game Design",
        image: { src: "/media/images/c0ZrJ43E8YzlxtN3BDGgYTZvAY0.webp" },
        link: "/breezy",
        background: "rgb(91, 52, 155)",
        textColor: "rgb(255, 255, 255)",
        chipBg: "rgb(127, 80, 209)",
        chipText: "rgb(255, 255, 255)",
    },
    sync: {
        title: "Sync",
        description: "Aims to ease the daily booking ritual and return the space nobody is using",
        tags: "Agentic AI Experience, Workplace",
        image: { src: "/media/images/RaJQcLyoGqzz5zLT1mtPT0caFk.webp" },
        link: "/sync",
        background: "rgb(19, 64, 129)",
        textColor: "rgb(245, 245, 245)",
        chipBg: "rgb(255, 255, 255)",
        chipText: "rgb(19, 64, 129)",
    },
    elitefit: {
        title: "EliteFit",
        description: "Turns sleep, recovery and training into one clear call for today.",
        tags: "Mobile App, UX Research",
        image: { src: "/media/elitefit/thumb.webp" },
        link: "/elitefit",
        background: "rgb(230, 243, 235)",
        textColor: "rgb(0, 0, 0)",
        chipBg: "rgb(14, 122, 85)",
        chipText: "rgb(255, 255, 255)",
    },
    svaroots: {
        title: "Svaroots",
        description: "Aims to cut the time an operator spends working out what needs attention.",
        tags: "Dashboard Design, Data Visualisation",
        image: { src: "/media/images/typ4xKlqShA8aih52kTc7jW5QyE.webp" },
        link: "/svaroots",
        background: "rgb(154, 55, 30)",
        textColor: "rgb(245, 245, 245)",
        chipBg: "rgb(255, 255, 255)",
        chipText: "rgb(154, 55, 30)",
    },
}

export const moreWork = {
    hdfc: [card.breezy, card.sync],
    sync: [card.breezy, card.svaroots],
    breezy: [{ ...card.svaroots, textColor: "rgb(255, 255, 255)" }, card.sync],
    svaroots: [card.breezy, card.sync],
    hotwheels: [card.elitefit, card.breezy],
    elitefit: [card.breezy, card.sync],
    hotwheelsSafe: [card.svaroots, card.sync],
}
