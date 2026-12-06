/** /work page content. Cards without a title are skipped by the grid. */

const img = (name: string) => ({ src: `/media/images/${name}` })

export const workProjects = [
    {
        title: "HDFC My Cards",
        description:
            "Simplifying card management and improving feature discoverability for over 61 million HDFC Bank cardholders through a more intuitive and user-centric experience.",
        tags: "Internship Project, NDA-compliant ",
        image: img("wNIOAfH2qC7aQSlMloeYACEzGBM.webp"),
        fileName: "Fintech",
        link: "/hdfc",
        background: "rgb(231, 240, 251)",
        textColor: "rgb(0, 0, 0)",
        chipBg: "rgb(248, 248, 246)",
        chipText: "rgb(28, 53, 117)",
    },
    {
        title: "Blinkit x Hot Wheels",
        description:
            "An immersive commerce experience case study about using AR and interaction design to make a product drop more engaging for the people who collect and play with it.",
        tags: "Immersive Commerce, Product Thinking, Interaction Design",
        image: img("Lncsg1LBkT95Ra3yDhHDU0sioXk.webp"),
        fileName: "",
        link: "/hotwheels",
        background: "rgb(255, 225, 103)",
        textColor: "rgb(0, 0, 0)",
        chipBg: "rgb(0, 0, 0)",
        chipText: "rgb(255, 225, 103)",
    },
    {
        title: "EliteFit",
        description:
            "A premium fitness tracker for a Revolut design task. It turns sleep, recovery and training into one clear call each morning: Train, Go easy or Rest.",
        tags: "Mobile App, UX Research, Product Design",
        image: { src: "/media/elitefit/thumb.webp" },
        video: "/media/elitefit/thumb.mp4",
        fileName: "Health and Fitness",
        link: "/elitefit",
        background: "rgb(230, 243, 235)",
        textColor: "rgb(0, 0, 0)",
        chipBg: "rgb(14, 122, 85)",
        chipText: "rgb(255, 255, 255)",
    },
    {
        title: "When Breathing becomes play",
        description:
            "A breath-controlled game for children with asthma. A flute controller turns strength, duration, steadiness and pattern into four game mechanics.",
        tags: "UX Design,Game Design ,Physical Interaction",
        image: img("c0ZrJ43E8YzlxtN3BDGgYTZvAY0.webp"),
        fileName: "Healthcare",
        link: "/breezy",
        background: "rgb(93, 54, 156)",
        textColor: "rgb(255, 255, 255)",
        chipBg: "rgb(128, 80, 208)",
        chipText: "rgb(255, 255, 255)",
    },
    {
        title: "Book Less, Work More",
        description:
            "An agentic assistant for hot-desking offices. It reads the calendar, holds the desk, room and parking, and hands back what you stop needing.",
        tags: "Design for AI Agents, Mobile Experience, Sprint",
        image: img("RaJQcLyoGqzz5zLT1mtPT0caFk.webp"),
        fileName: "Agentic AI",
        link: "/sync",
        background: "rgb(19, 64, 129)",
        textColor: "rgb(255, 255, 255)",
        chipBg: "rgb(255, 255, 255)",
        chipText: "rgb(19, 64, 129)",
    },
    {
        title: "Making Operations Visible",
        description:
            "A modular sneaker brand where stock is pairs, not products. The ops dashboard counts what can actually leave the warehouse.",
        tags: "Dashboard Design, Data Visualisation",
        image: img("typ4xKlqShA8aih52kTc7jW5QyE.webp"),
        fileName: "Operations Dashboard",
        link: "/svaroots",
        background: "rgb(154, 55, 30)",
        textColor: "rgb(245, 245, 245)",
        chipBg: "rgb(255, 255, 255)",
        chipText: "rgb(154, 55, 30)",
    },
]

export const otherProjects = [
    {
        title: "Reviving Heritage - Wadas of Pune",
        description:
            "Designing a city-wide heritage experience that transforms passive sightseeing into meaningful cultural exploration through physical collectibles and digital interactions.",
        tags: "UX Research",
        image: img("4SepPu31un3SzRrXyHi4zDdtaq8.webp"),
        fileName: "Heritage & Cultural Tourism",
        link: "/wada",
        background: "rgb(233, 179, 60)",
        textColor: "rgb(17, 17, 17)",
        chipBg: "rgb(17, 17, 17)",
        chipText: "rgb(233, 179, 60)",
    },
]

export const conductorProject = {
    title: "PMPL — Conductor’s Companion",
    description: "Redesigning bus ticketing for one thumb, a moving aisle and full sun.",
    tags: "Product Design, UX Research",
    fileName: "",
    link: "/conductor-companion",
    background: "rgb(233, 245, 238)",
    textColor: "rgb(13, 84, 59)",
    chipBg: "rgb(13, 122, 82)",
    chipText: "rgb(255, 255, 255)",
}
