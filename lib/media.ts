/**
 * Every WebP under /media/{images,hosted,hotwheels} has width variants
 * `<id>-512.webp`, `<id>-1024.webp` and `<id>-2048.webp` beside it (smaller
 * originals are copied, never upscaled), so these names always exist.
 */
const WIDTHS = [512, 1024, 2048]
const SIZED = /^\/media\/(images|hosted|hotwheels)\/[^/]+\.webp$/

/** The smallest stored variant at least `width` pixels wide, or the full file. */
export function sized(src: string, width: number): string {
    if (!SIZED.test(src) || /-\d+\.webp$/.test(src)) return src
    const v = WIDTHS.find((x) => x >= width)
    return v ? src.replace(/\.webp$/, `-${v}.webp`) : src
}
