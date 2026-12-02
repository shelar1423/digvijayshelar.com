import Nav from "@/components/site/Nav"

/** Frame for case-study pages: header, then the study on the site's off-white background. */
export default function CasePage({ children, gap = 0 }: { children: React.ReactNode; gap?: number }) {
    return (
        <div style={{ minHeight: "100vh", background: "rgb(252, 252, 252)", display: "flex", flexDirection: "column", alignItems: "center", gap, overflowX: "clip" }}>
            <Nav />
            {children}
        </div>
    )
}
