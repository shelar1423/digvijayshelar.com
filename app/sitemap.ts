import type { MetadataRoute } from "next"

export const dynamic = "force-static"

const SITE = "https://digvijayshelar.com"

/** Every public page, in the same order as the original site's sitemap. */
const pages = [
    "", "origin", "broken-pots", "broken-pots-3", "svar", "wada", "emerald", "playground", "work",
    "hdfc-internship", "willow", "financial-literacy", "sync", "hdfc", "svaroots", "breezy",
    "hotwheels-safe", "test", "hotwheels-research", "hotwheels-workflow", "hotwheels", "home-v2",
    "conductor-companion", "matkarma", "elitefit",
]

export default function sitemap(): MetadataRoute.Sitemap {
    return pages.map((p) => ({ url: p ? `${SITE}/${p}` : `${SITE}/` }))
}
