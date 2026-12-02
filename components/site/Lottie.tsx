"use client"

import { DotLottieReact, setWasmUrl } from "@lottiefiles/dotlottie-react"

// Serve the player's WebAssembly runtime from this site instead of a CDN.
// (Copied into public/vendor by the postinstall script.)
setWasmUrl("/vendor/dotlottie-player.wasm")

export default function Lottie({ src, loop = true, autoplay = true, speed = 1 }: { src: string; loop?: boolean; autoplay?: boolean; speed?: number }) {
    return <DotLottieReact src={src} loop={loop} autoplay={autoplay} speed={speed} style={{ width: "100%", height: "100%" }} />
}
