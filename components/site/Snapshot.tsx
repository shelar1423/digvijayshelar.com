import fs from "node:fs"
import path from "node:path"
import Nav from "@/components/site/Nav"
import SnapshotReveal from "@/components/site/SnapshotReveal"

/**
 * Renders one of the older, layout-only pages from `snapshots/<name>.html` and
 * `snapshots/<name>.css`: plain markup and CSS kept from the original page, with
 * the site's header on top. Read at build time, so nothing is fetched at runtime.
 *
 * Interactive pieces are mounted on top by the page (see SnapshotMount).
 */
export default function Snapshot({ name, children }: { name: string; children?: React.ReactNode }) {
    const dir = path.join(process.cwd(), "snapshots")
    const html = fs.readFileSync(path.join(dir, `${name}.html`), "utf8")
    const css = fs.readFileSync(path.join(dir, `${name}.css`), "utf8")
    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <Nav />
            <div data-snapshot={name} dangerouslySetInnerHTML={{ __html: html }} />
            {children}
            <SnapshotReveal name={name} />
        </>
    )
}
