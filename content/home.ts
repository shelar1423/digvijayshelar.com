/**
 * Homepage content. Edit text, links and images here; the layout lives in app/page.tsx
 * and components/home/.
 */

const img = (name: string) => ({ src: `/media/images/${name}` })

export const GRID_BG = "/media/images/FG8mlvDxt9bFwrDSJcxt9YaD6tk.webp"

export const featuredProjects = [
    {
        id: "hotwheels",
        title: "Blinkit X Hot Wheels",
        description:
            "An immersive commerce experience case study about using AR and interaction design to make a product drop more engaging for the people who collect and play with it.",
        tags: "Immersive Commerce, Product Thinking, Interaction Design",
        image: img("Lncsg1LBkT95Ra3yDhHDU0sioXk.webp"),
        fileName: "",
        link: "/hotwheels",
        background: "rgb(255, 225, 105)",
        textColor: "rgb(0, 0, 0)",
        chipBg: "rgb(0, 0, 0)",
        chipText: "rgb(254, 210, 40)",
    },
    {
        id: "elitefit",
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
        id: "hdfc",
        title: "HDFC MyCards",
        description:
            "Simplifying card management and improving feature discoverability for over 61 million HDFC Bank cardholders through a more intuitive and user-centric experience.\n",
        tags: "Internship Project, NDA-compliant ",
        image: img("CL6n25mhHo2a0y9hox8jqUwOeWs.webp"),
        video: "/media/assets/0zHgcuQB06a1UDzDRp0bhmUeps.mp4",
        fileName: "Fintech",
        link: "/hdfc",
        background: "rgb(231, 240, 251)",
        textColor: "rgb(0, 0, 0)",
        chipBg: "rgb(248, 248, 246)",
        chipText: "rgb(14, 45, 114)",
    },
    {
        id: "breezy",
        title: "When Breathing Becomes Play",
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
        id: "sync",
        title: "Book Less. Work More.",
        description:
            "An agentic assistant for hot-desking offices. It reads the calendar, holds the desk, room and parking, and hands back what you stop needing.",
        tags: "Design for AI Agents, Mobile Experience, Sprint",
        image: img("5faovxvFbuZ0ZJ8M4eUpXSQUS6M.webp"),
        fileName: "Agentic AI",
        link: "/sync",
        background: "rgb(22, 63, 129)",
        textColor: "rgb(245, 245, 245)",
        chipBg: "rgb(255, 255, 255)",
        chipText: "rgb(22, 63, 129)",
    },
    {
        id: "svaroots",
        title: "Making Operations Visible",
        description:
            "A modular sneaker brand where stock is pairs, not products. The ops dashboard counts what can actually leave the warehouse.",
        tags: "Dashboard Design, Data Visualisation",
        image: img("typ4xKlqShA8aih52kTc7jW5QyE.webp"),
        fileName: "Operations Dashboard",
        link: "/svaroots",
        background: "rgb(153, 55, 31)",
        textColor: "rgb(245, 245, 245)",
        chipBg: "rgb(255, 255, 255)",
        chipText: "rgb(153, 55, 32)",
    },
// Keep these projects and their case studies available in /work, but off the homepage.
].filter((project) => !["elitefit", "sync"].includes(project.id))

export const teammates = [
    {
        id: "suresh",
        video: "",
        classLabel: "Design leader",
        name: "Suresh Sonawane",
        role: "AVP Design",
        company: "HDFC Bank",
        excerpt:
            "He consistently shows a willingness to learn, explore new possibilities, and turn ideas into practical solutions.",
        quote: "Digvijay Shelar has been a valuable addition to our team during his two-month internship. He is highly creative, brings fresh perspectives, and demonstrates a strong understanding of the latest technologies and innovative solutions. His dedication, enthusiasm, and commitment to delivering quality work are truly commendable. He consistently shows a willingness to learn, explore new possibilities, and turn ideas into practical solutions. I wish him all the very best for his future endeavors.",
        logo: "",
    },
    {
        id: "nishant",
        video: "",
        classLabel: "Senior designer",
        name: "Nishant Saxena",
        role: "Sr. Product Designer",
        company: "HDFC Bank",
        excerpt:
            "What stood out to me was his ability to bring visual clarity to his designs while keeping usability and user needs in mind.",
        quote: "I had the pleasure of working with Digvijay during his 3-month internship at HDFC, and I was impressed by his strong UI design skills and thoughtful approach to product design.\n\nHe has a great eye for visual design, a good understanding of UI principles, and the ability to think beyond aesthetics to consider the overall product experience. What stood out to me was his ability to bring visual clarity to his designs while keeping usability and user needs in mind.\n\nHe is a curious, capable designer with a lot of potential, and I’m confident he will continue to grow and make meaningful contributions to any team he joins. I’d happily recommend him to teams looking for a designer with strong visual skills and a solid foundation in product thinking.",
        logo: "",
    },
    {
        id: "nandini",
        video: "",
        classLabel: "Senior designer",
        name: "Nandini Biswas",
        role: "Sr. Product Designer",
        company: "",
        excerpt: "He was always prompt, proactive, and brought fresh perspectives to the table.",
        quote: "I had the opportunity to work with Digvijay on two projects, HDFC CASA Statement Design and MyCards, and what stood out to me was his enthusiasm, creativity, and ability to turn ideas into action quickly. He was always prompt, proactive, and brought fresh perspectives to the table. His knowledge of AI and design tools, combined with his curiosity and willingness to experiment, made collaborating with him a great experience. I’m confident he’ll be a valuable addition to any team, bringing fresh ideas, energy, and a genuine passion for design.",
        logo: "",
    },
]

export const beyondDesignCards = [
    { id: "philosophy", type: "text", quote: "Design is how it works,\nnot just how it looks.", accentColor: "rgb(18, 18, 18)", caption: "", tag: "Philosophy" },
    { id: "gaming", type: "image", media: img("SUov23eCS25h4jRc5YxV06pjhbA.webp"), quote: "", accentColor: "rgb(0, 0, 0)", caption: "Playing Games", tag: "Gaming" },
    { id: "travel", type: "image", media: img("5NbXD2Ica9C3uqnGeR022k4el0.webp"), quote: "", accentColor: "rgb(0, 0, 0)", caption: "Experiencing Sunset", tag: "Travel" },
    { id: "pets", type: "image", media: img("6rvZlDlRbDOWFPFY8COF447mh4.webp"), quote: "", accentColor: "rgb(0, 0, 0)", caption: "Play With PawMates", tag: "Pets" },
    { id: "thought", type: "text", quote: "Ship it.\nRefine it.\nRepeat.", accentColor: "rgb(31, 103, 241)", caption: "", tag: "Thought" },
]

export const achievements = [
    { id: "mlsa", quote: "Microsoft Learn\nStudent Ambassador", tag: "Chapter Lead", accentColor: "rgb(210, 70, 30)", icon: img("KCOpLiooqMh75REeuWdN1VMMk.webp") },
    { id: "potw", quote: "Featured on\nPackaging Of The World", tag: "Featured", accentColor: "rgb(31, 103, 241)", icon: img("VTkRIpXPM4LyamdlDJFeww4fw4Y.webp") },
    { id: "plugin", quote: "Published Figma Plugin:\nDesign Token Generator", tag: "Figma Plugin", accentColor: "rgb(90, 57, 250)", icon: img("kOPm0h8ADqEnpoPm3h6yjHCHgMM.webp") },
    { id: "sodacode", quote: "2nd Runner-Up\nSODA CODE", tag: "Hackathon", accentColor: "rgb(0, 148, 90)", icon: img("JXZkiBRYtAk3qn1F7eP6yTh6haU.webp") },
]
