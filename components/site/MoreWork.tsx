import CaseNextTwo from "@/components/framer/CaseNextTwo"

/** "More work / View these too" block that closes each case study. */
export default function MoreWork({ projects }: { projects: object[] }) {
    return (
        <CaseNextTwo
            kicker="MORE WORK"
            heading="View these too"
            tabPrefix="NEXT"
            first="breezy"
            second="svaroots"
            projects={projects}
            sectionBg="rgb(249, 251, 254)"
            headingColor="rgb(20, 20, 20)"
            kickerColor="rgb(138, 143, 152)"
            lineColor="rgba(20, 20, 20, 0.12)"
            showDivider
            contentMaxWidth={1080}
            cardGap={32}
            cardHeight={460}
            tabWidth={160}
            paddingTop={0}
            paddingBottom={80}
        />
    )
}
