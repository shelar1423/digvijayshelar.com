import PageGridBackground from "@/components/framer/PageGridBackground"

/**
 * Page frame shared by the inner pages: white background, centred vertical stack,
 * and (optionally) the site's grid pattern tiled behind everything.
 */
export default function PageShell({
    children,
    grid = false,
    background = "rgb(255, 255, 255)",
}: {
    children: React.ReactNode
    grid?: boolean
    background?: string
}) {
    return (
        <div
            style={{
                position: "relative",
                minHeight: "100vh",
                background,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                overflowX: "clip",
            }}
        >
            {grid && (
                <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
                    <PageGridBackground tileWidth={1200} />
                </div>
            )}
            <div style={{ position: "relative", zIndex: 1, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                {children}
            </div>
        </div>
    )
}
