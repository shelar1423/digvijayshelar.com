"use client"
// @framerDisableUnlink
// @framerIntrinsicWidth 250
// @framerIntrinsicHeight 250

import { addPropertyControls, ControlType } from "@/lib/framer-compat"
import { useEffect, useRef, useState } from "react"

// three.js is bundled with the site (no CDN).
function loadThree(): Promise<any> {
    return import("three")
}

function parseVec3(s: string): [number, number, number] {
    const p = s.split(",").map((x) => parseFloat(x.trim()))
    return p.length === 3 && p.every((n) => !isNaN(n)) ? [p[0], p[1], p[2]] : [1, 1, 1]
}

export default function RevealTransparent({
    baseImageUrl = "",
    revealImageUrl = "",
    blobRadius = 0.35,
    blobFadeSpeed = 2.5,
    mobileBreakpoint = 768,
    mobileImagePosition = "bottom",
    fadeInDelay = 0.2,
    fadeInDuration = 0.8,
    colorBgVec3 = "1.0,1.0,1.0",
    colorSoftShapeVec3 = "0.961,0.961,0.961",
    colorLineVec3 = "0.91,0.91,0.91",
    autoReveal = true,
    autoRevealY = 20,
    autoRevealXSpeed = 0.6,
    autoRevealYSpeed = 0.4,
    autoRevealXRange = 70,
    autoRevealYRange = 20,
}: any) {
    const containerRef = useRef<HTMLDivElement>(null)
    const cleanupRef = useRef<any>(null)
    const [isReady, setIsReady] = useState(false)
    const [containerSize, setContainerSize] = useState({ width: 0, height: 0 })

    useEffect(() => {
        if (!containerRef.current) return
        const ro = new ResizeObserver((entries) => {
            for (const e of entries) {
                const { width, height } = e.contentRect
                setContainerSize({ width, height })
            }
        })
        ro.observe(containerRef.current)
        return () => ro.disconnect()
    }, [])

    useEffect(() => {
        if (!containerRef.current || !containerSize.width || !containerSize.height) return
        let disposed = false
        let readyTimer: ReturnType<typeof setTimeout> | undefined
        setIsReady(false)

        const init = (THREE: any) => {
            const el = containerRef.current as HTMLDivElement
            if (disposed || !el) return
            const w = el.clientWidth, h = el.clientHeight
            if (!w || !h) return
            if (cleanupRef.current) { cleanupRef.current(); cleanupRef.current = null }

            const bgArr = parseVec3(colorBgVec3)
            const softArr = parseVec3(colorSoftShapeVec3)
            const lineArr = parseVec3(colorLineVec3)
            const gu = { time: { value: 0 }, dTime: { value: 0 }, aspect: { value: w / h } }

            const scene = new THREE.Scene()
            scene.background = null  // true transparency

            const cam = new THREE.OrthographicCamera(w / -2, w / 2, h / 2, h / -2, 0.1, 1000)
            cam.position.z = 1

            // A disabled or exhausted GPU context should leave the static photo visible.
            const canvas = document.createElement("canvas")
            let renderer: any
            try {
                const options = { antialias: true, alpha: true }
                const context = canvas.getContext("webgl2", options) || canvas.getContext("webgl", options)
                if (!context) return
                renderer = new THREE.WebGLRenderer({ canvas, context, ...options })
            } catch (error) {
                console.warn("Reveal image: WebGL unavailable; showing the static photo.", error)
                return
            }
            // Draw the photos with their stored colours; the custom shaders do no colour conversion.
            renderer.outputColorSpace = THREE.LinearSRGBColorSpace
            renderer.setClearColor(0x000000, 0)
            renderer.setSize(w, h)
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
            el.appendChild(renderer.domElement)

            class Blob {
                renderer: any; rtA: any; rtB: any; uniforms: any; rtScene: any; rtCam: any
                isHovering: boolean; idleTime: number;
                constructor(r: any) {
                    this.renderer = r
                    this.isHovering = false
                    this.idleTime = 2.0
                    const opt = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat }
                    this.rtA = new THREE.WebGLRenderTarget(w, h, opt)
                    this.rtB = new THREE.WebGLRenderTarget(w, h, opt)
                    this.uniforms = {
                        pointer: { value: new THREE.Vector2(10, 10) },
                        pointerDown: { value: 1 },
                        pointerRadius: { value: blobRadius },
                        pointerDuration: { value: blobFadeSpeed },
                        prevFrame: { value: this.rtB.texture },
                        time: gu.time, dTime: gu.dTime, aspect: gu.aspect,
                    }
                    const onMove = (e: MouseEvent) => {
                        this.isHovering = true
                        this.idleTime = 0
                        const rect = el.getBoundingClientRect()
                        this.uniforms.pointer.value.x = ((e.clientX - rect.left) / w) * 2 - 1
                        this.uniforms.pointer.value.y = -(((e.clientY - rect.top) / h) * 2 - 1)
                    }
                    const onTouch = (e: TouchEvent) => {
                        if (!e.touches.length) return
                        this.isHovering = true
                        this.idleTime = 0
                        const rect = el.getBoundingClientRect()
                        this.uniforms.pointer.value.x = ((e.touches[0].clientX - rect.left) / w) * 2 - 1
                        this.uniforms.pointer.value.y = -(((e.touches[0].clientY - rect.top) / h) * 2 - 1)
                    }
                    const onLeave = () => {
                        this.isHovering = false
                        this.idleTime = 0
                        this.uniforms.pointer.value.set(10, 10)
                    }
                    el.addEventListener("mousemove", onMove)
                    el.addEventListener("touchmove", onTouch)
                    el.addEventListener("mouseleave", onLeave)
                    el.addEventListener("touchend", onLeave)

                    this.rtScene = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
                        uniforms: this.uniforms,
                        vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
                        fragmentShader: `
                            uniform float time,dTime,aspect,pointerDown,pointerRadius,pointerDuration;
                            uniform vec2 pointer; uniform sampler2D prevFrame; varying vec2 vUv;
                            float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
                            float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
                              float a=hash(i),b=hash(i+vec2(1,0)),c=hash(i+vec2(0,1)),d=hash(i+vec2(1,1));
                              return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
                            void main(){
                              float r=texture2D(prevFrame,vUv).r;
                              r-=clamp(dTime/pointerDuration,0.,0.05); r=clamp(r,0.,1.);
                              float f=0.;
                              if(pointerDown>.5){
                                vec2 uv=(vUv-.5)*2.*vec2(aspect,1.),mouse=pointer*vec2(aspect,1.);
                                vec2 toM=uv-mouse; float ang=atan(toM.y,toM.x),dist=length(toM);
                                float n1=noise(vec2(ang*3.+time*.5,dist*5.)),n2=noise(vec2(ang*5.-time*.3,dist*3.+time));
                                float rad=pointerRadius*(0.7+n1*.5+n2*.3);
                                f=(1.-smoothstep(rad*.05,rad*1.2,dist))*(0.8+n1*.2);
                              }
                              r=clamp(r+f*.25,0.,1.); gl_FragColor=vec4(vec3(r),1.);
                            }`,
                    }))
                    this.rtCam = new THREE.Camera()
                }
                get rtOutput() { return this.rtA }
                render() {
                    this.renderer.setRenderTarget(this.rtA)
                    this.renderer.render(this.rtScene, this.rtCam)
                    this.renderer.setRenderTarget(null)
                    const t = this.rtB; this.rtB = this.rtA; this.rtA = t
                    this.uniforms.prevFrame.value = this.rtB.texture
                }
            }

            const blob = new Blob(renderer)
            const loader = new THREE.TextureLoader()
            loader.crossOrigin = "anonymous"
            let baseImg: any, revealImg: any, bgPlane: any

            const baseTex = loader.load(revealImageUrl, (tex: any) => {
                if (disposed) { tex.dispose(); return }
                readyTimer = setTimeout(() => { if (!disposed) setIsReady(true) }, fadeInDelay * 1000)
                tex.colorSpace = THREE.NoColorSpace
                const img = tex.image, scale = Math.max(w / img.width, h / img.height)
                const pw = img.width * scale, ph = img.height * scale
                baseImg.geometry.dispose()
                baseImg.geometry = new THREE.PlaneGeometry(pw, ph)
                if (revealImg) { revealImg.geometry.dispose(); revealImg.geometry = new THREE.PlaneGeometry(pw, ph) }
            })
            const revealTex = loader.load(baseImageUrl, (tex: any) => {
                if (disposed) { tex.dispose(); return }
                tex.colorSpace = THREE.NoColorSpace
            })

            baseImg = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: baseTex, transparent: true }))
            scene.add(baseImg)

            const bgMat = new THREE.ShaderMaterial({
                uniforms: { texBlob: { value: blob.rtOutput.texture }, time: gu.time, colorBg: { value: new THREE.Vector3(...bgArr) }, colorSoftShape: { value: new THREE.Vector3(...softArr) }, colorLine: { value: new THREE.Vector3(...lineArr) } },
                vertexShader: `varying vec2 vUv; varying vec4 vProj; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); vProj=gl_Position; }`,
                fragmentShader: `
                    uniform sampler2D texBlob; uniform float time;
                    uniform vec3 colorBg,colorSoftShape,colorLine;
                    varying vec2 vUv; varying vec4 vProj;
                    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
                    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
                      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
                    float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p*=2.1;a*=.3;}return v;}
                    void main(){
                      vec2 buv=((vProj.xy/vProj.w)+1.)*.5;
                      if(texture2D(texBlob,buv).r<.02) discard;
                      float n=fbm(vUv*3.5+(fbm(vUv*2.+time*.2)-.5)*.7);
                      vec3 col=mix(mix(colorBg,colorSoftShape,smoothstep(.1,.9,sin(n*3.))),colorLine,1.-smoothstep(.49,.51,fract(n*15.)));
                      gl_FragColor=vec4(col,1.);
                    }`,
                transparent: true,
            })
            bgPlane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), bgMat)
            scene.add(bgPlane)

            const revealMat = new THREE.ShaderMaterial({
                uniforms: { texBlob: { value: blob.rtOutput.texture }, map: { value: revealTex } },
                vertexShader: `varying vec2 vUv; varying vec4 vProj; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); vProj=gl_Position; }`,
                fragmentShader: `
                    uniform sampler2D texBlob,map; varying vec2 vUv; varying vec4 vProj;
                    void main(){
                      vec2 buv=((vProj.xy/vProj.w)+1.)*.5;
                      if(texture2D(texBlob,buv).r<.02) discard;
                      gl_FragColor=texture2D(map,vUv);
                    }`,
                transparent: true,
            })
            revealImg = new THREE.Mesh(new THREE.PlaneGeometry(w, h), revealMat)
            scene.add(revealImg)

            baseImg.position.z = 0; bgPlane.position.z = 0.05; revealImg.position.z = 0.1

            const clock = new THREE.Clock()
            let raf: number
            const animate = () => {
                const dt = clock.getDelta()
                gu.time.value += dt; gu.dTime.value = dt

                // Idle hover animation
                if (autoReveal && !blob.isHovering) {
                    blob.idleTime += dt
                    if (blob.idleTime > 1.5) { // start 1.5s after mouse leaves
                        const t = gu.time.value * 0.8
                        const yOffset = autoRevealY / 100
                        const xRange = autoRevealXRange / 100
                        const yRange = autoRevealYRange / 100
                        
                        blob.uniforms.pointer.value.x = Math.sin(t * autoRevealXSpeed) * xRange
                        blob.uniforms.pointer.value.y = yOffset + Math.sin(t * autoRevealYSpeed) * yRange
                    } else {
                        blob.uniforms.pointer.value.set(10, 10)
                    }
                } else if (!blob.isHovering) {
                    blob.uniforms.pointer.value.set(10, 10)
                }

                bgMat.uniforms.texBlob.value = blob.rtOutput.texture
                revealMat.uniforms.texBlob.value = blob.rtOutput.texture
                blob.render()
                renderer.render(scene, cam)
                raf = requestAnimationFrame(animate)
            }
            animate()

            const onResize = () => {
                const nw = el.clientWidth, nh = el.clientHeight
                if (!nw || !nh) return
                cam.left = nw / -2; cam.right = nw / 2; cam.top = nh / 2; cam.bottom = nh / -2
                cam.updateProjectionMatrix()
                renderer.setSize(nw, nh); gu.aspect.value = nw / nh
                if (baseTex.image) {
                    const img = baseTex.image, scale = Math.max(nw / img.width, nh / img.height)
                    const pw = img.width * scale, ph = img.height * scale
                    ;[baseImg, revealImg].forEach((m: any) => { m.geometry.dispose(); m.geometry = new THREE.PlaneGeometry(pw, ph); m.position.set(0, 0, m.position.z) })
                    bgPlane.geometry.dispose(); bgPlane.geometry = new THREE.PlaneGeometry(nw, nh)
                }
            }
            window.addEventListener("resize", onResize)

            cleanupRef.current = () => {
                window.removeEventListener("resize", onResize)
                cancelAnimationFrame(raf)
                if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
                renderer.dispose(); baseTex.dispose(); revealTex.dispose()
                blob.rtA.dispose(); blob.rtB.dispose()
                scene.traverse((o: any) => {
                    o.geometry?.dispose()
                    if (o.material) { Array.isArray(o.material) ? o.material.forEach((m: any) => m.dispose()) : o.material.dispose() }
                })
            }
        }

        loadThree().then(
            (THREE) => { if (!disposed) init(THREE) },
            (error) => { if (!disposed) console.warn("Reveal image: animation unavailable; showing the static photo.", error) }
        )
        return () => {
            disposed = true
            clearTimeout(readyTimer)
            if (cleanupRef.current) { cleanupRef.current(); cleanupRef.current = null }
        }
    }, [baseImageUrl, revealImageUrl, blobRadius, blobFadeSpeed, mobileBreakpoint, mobileImagePosition, fadeInDelay, colorBgVec3, colorSoftShapeVec3, colorLineVec3, containerSize, autoReveal, autoRevealY, autoRevealXSpeed, autoRevealYSpeed, autoRevealXRange, autoRevealYRange])

    return (
        <div ref={containerRef} style={{ width: "100%", height: "100%", minWidth: 250, minHeight: 250, backgroundColor: "transparent", cursor: "default", overflow: "hidden", touchAction: "none", position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, backgroundColor: "transparent", opacity: isReady ? 0 : 1, transition: `opacity ${fadeInDuration}s ease-out`, pointerEvents: "none", zIndex: 10 }}>
                {(revealImageUrl || baseImageUrl) && (
                    <img loading="lazy" decoding="async" src={revealImageUrl || baseImageUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                )}
            </div>
        </div>
    )
}

addPropertyControls(RevealTransparent, {
    autoReveal: { type: ControlType.Boolean, title: "Auto Reveal", defaultValue: true, description: "Show a ghost hover effect when idle to prompt interaction." },
    autoRevealY: { type: ControlType.Number, title: "Idle Y Pos", defaultValue: 20, min: -100, max: 100, step: 1, displayStepper: true, description: "Vertical position of idle reveal. 0 = center, 100 = top, -100 = bottom." },
    autoRevealXSpeed: { type: ControlType.Number, title: "Idle X Speed", defaultValue: 0.6, min: 0, max: 5, step: 0.1 },
    autoRevealYSpeed: { type: ControlType.Number, title: "Idle Y Speed", defaultValue: 0.4, min: 0, max: 5, step: 0.1 },
    autoRevealXRange: { type: ControlType.Number, title: "Idle X Range", defaultValue: 70, min: 0, max: 100, step: 1 },
    autoRevealYRange: { type: ControlType.Number, title: "Idle Y Range", defaultValue: 20, min: 0, max: 100, step: 1 },
    baseImageUrl: { type: ControlType.Image, title: "Reveal Image", description: "Reveal image (with effect applied)" },
    revealImageUrl: { type: ControlType.Image, title: "Base Image", description: "Base image (without reveal effect)" },
    blobRadius: { type: ControlType.Number, title: "Blob Size", defaultValue: 0.35, min: 0.1, max: 1, step: 0.05, description: "Size of the reveal blob" },
    blobFadeSpeed: { type: ControlType.Number, title: "Fade Speed", defaultValue: 2.5, min: 0.5, max: 5, step: 0.1, description: "How fast the blob fades" },
    colorBgVec3: { type: ControlType.String, title: "Blob BG Color", defaultValue: "1.0,1.0,1.0", description: "Background vec3 color. Converter: https://airtightinteractive.com/util/hex-to-glsl/" },
    colorSoftShapeVec3: { type: ControlType.String, title: "Blob Soft Color", defaultValue: "0.961,0.961,0.961" },
    colorLineVec3: { type: ControlType.String, title: "Blob Line Color", defaultValue: "0.91,0.91,0.91" },
    mobileBreakpoint: { type: ControlType.Number, title: "Mobile Breakpoint", defaultValue: 768, min: 320, max: 1024, unit: "px" },
    mobileImagePosition: { type: ControlType.Enum, title: "Mobile Position", defaultValue: "bottom", options: ["bottom", "center", "top"], optionTitles: ["Bottom", "Center", "Top"] },
    fadeInDelay: { type: ControlType.Number, title: "Fade In Delay", defaultValue: 0.2, min: 0, max: 2, step: 0.1, unit: "s" },
    fadeInDuration: { type: ControlType.Number, title: "Fade In Duration", defaultValue: 0.8, min: 0.1, max: 3, step: 0.1, unit: "s" },
})

RevealTransparent.defaultProps = { width: 250, height: 250 }
