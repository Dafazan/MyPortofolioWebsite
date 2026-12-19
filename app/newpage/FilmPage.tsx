'use client'

import { useRef, useState, useEffect } from 'react'
import { BackgroundGradientAnimation } from '@/app/components/ui/background-gradient-animation'
import ProjectIndex from '@/app/components/ui/ProjectIndex'
import Navbar from '@/app/components/ui/Navbar'
import Cursor from '@/app/components/ui/Cursor'
import Link from 'next/link'

//const N = projects.length
const EASE_MS = 120          // lower = snappier
const TAP_PX = 6             // movement below this counts as a tap
const GAP_VH = 0.03          // space between cards, as a fraction of screen height
const mod = (a: number, b: number) => ((a % b) + b) % b

const EDGE_LAYERS = [
    { blur: 3, size: '18vh' },
    { blur: 7, size: '12vh' },
    { blur: 14, size: '6vh' },
]

// function Cursor() {
//     const shapeRef = useRef<HTMLDivElement>(null)
//     const labelRef = useRef<HTMLDivElement>(null)
//     const [overCard, setOverCard] = useState(false)

//     useEffect(() => {
//         // skip touch devices
//         if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
//         const shape = shapeRef.current
//         const label = labelRef.current
//         if (!shape || !label) return

//         let tx = 0, ty = 0, x = 0, y = 0, raf = 0

//         const onMove = (e: PointerEvent) => {
//             tx = e.clientX
//             ty = e.clientY
//             shape.style.opacity = '1'
//             label.style.opacity = ''
//             setOverCard(!!(e.target as HTMLElement).closest?.('[data-index]'))
//         }
//         const onLeave = () => {
//             shape.style.opacity = '0'
//             label.style.opacity = '0'
//         }

//         const loop = () => {
//             x += (tx - x) * 0.35   // lower = floatier
//             y += (ty - y) * 0.35
//             const t = `translate3d(${x}px, ${y}px, 0)`
//             shape.style.transform = t
//             label.style.transform = t
//             raf = requestAnimationFrame(loop)
//         }
//         raf = requestAnimationFrame(loop)

//         window.addEventListener('pointermove', onMove)
//         document.addEventListener('pointerleave', onLeave)
//         return () => {
//             cancelAnimationFrame(raf)
//             window.removeEventListener('pointermove', onMove)
//             document.removeEventListener('pointerleave', onLeave)
//         }
//     }, [])

//     return (
//         <>
//             <div ref={shapeRef} className="cursor-shape" aria-hidden />
//             <div ref={labelRef} className="cursor-tag" aria-hidden>
//                 <div className={`cursor-label ${overCard ? 'show' : ''}`}>DAFAZAN</div>
//             </div>
//         </>
//     )
// }
import type { Project } from '@/app/data/types'

export default function FilmPage({ projects }: { projects: Project[] }) {
    const N = projects.length
    const itemRefs = useRef<(HTMLDivElement | null)[]>([])
    const [activeIndex, setActiveIndex] = useState(0)
    const [frame, setFrame] = useState(0)

    // pos = what is drawn, target = where it is heading (both unbounded, so it loops forever)
    const state = useRef({ pos: 0, target: 0, dragging: false })
    const stepRef = useRef(400) // px between card centers, updated on render
    const dragInfo = useRef({ startY: 0, startPos: 0, lastY: 0, lastT: 0, vel: 0, moved: 0 })

    const activeProject = projects[activeIndex]

    const goBy = (dir: number) => {
        const s = state.current
        s.target = Math.round(s.target) + dir
    }

    const goTo = (index: number) => {
        const s = state.current
        const base = Math.round(s.target)
        let diff = index - mod(base, N)
        if (diff > N / 2) diff -= N
        if (diff < -N / 2) diff += N
        s.target = base + diff
    }

    useEffect(() => {
        const s = state.current
        let raf = 0
        let last = performance.now()
        let lastPos = NaN
        let lastIdx = 0
        let lastFrame = -1

        const render = (pos: number) => {
            const first = itemRefs.current[0]
            const cardH = first ? first.offsetHeight : window.innerHeight * 0.46
            const step = cardH + window.innerHeight * GAP_VH
            stepRef.current = step

            for (let i = 0; i < N; i++) {
                const el = itemRefs.current[i]
                if (!el) continue

                const off = mod(i - pos + N / 2, N) - N / 2
                const d = Math.min(Math.abs(off), 1)

                el.style.setProperty('--y', `${off * step}px`)
                el.style.setProperty('--d', d.toFixed(3))
                el.style.setProperty('--s', off < 0 ? '-1' : '1')
                el.style.visibility = Math.abs(off) > 1.7 ? 'hidden' : 'visible'
            }
        }

        const tick = (now: number) => {
            const dt = Math.min(now - last, 50)
            last = now

            if (!s.dragging) {
                const diff = s.target - s.pos
                if (Math.abs(diff) < 0.0005) s.pos = s.target
                else s.pos += diff * (1 - Math.exp(-dt / EASE_MS))
            }

            if (s.pos !== lastPos) {
                lastPos = s.pos
                render(s.pos)

                const idx = mod(Math.round(s.pos), N)
                if (idx !== lastIdx) {
                    lastIdx = idx
                    setActiveIndex(idx)
                }

                const f = Math.round((mod(s.pos, N) / N) * 100)
                if (f !== lastFrame) {
                    lastFrame = f
                    setFrame(f)
                }
            }

            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)

        const onResize = () => { lastPos = NaN }
        window.addEventListener('resize', onResize)

        // ---- wheel: one gesture = one project, instantly ----
        let lastTrigger = 0
        let lastEvt = 0
        let prevAbs = 0

        const onWheel = (e: WheelEvent) => {
            e.preventDefault()
            if (s.dragging) return

            const now = performance.now()
            const abs = Math.abs(e.deltaY)
            const gap = now - lastEvt
            lastEvt = now

            const newGesture = gap > 140 || (abs > prevAbs * 1.8 && abs > 30)
            const steadyNotches = now - lastTrigger > 450 && abs >= prevAbs * 0.98
            prevAbs = abs

            if (abs < 3) return

            if ((newGesture && now - lastTrigger > 220) || steadyNotches) {
                lastTrigger = now
                goBy(e.deltaY > 0 ? 1 : -1)
            }
        }
        window.addEventListener('wheel', onWheel, { passive: false })

        // ---- keyboard ----
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowDown' || e.key === 'PageDown') goBy(1)
            if (e.key === 'ArrowUp' || e.key === 'PageUp') goBy(-1)
        }
        window.addEventListener('keydown', onKey)

        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener('resize', onResize)
            window.removeEventListener('wheel', onWheel)
            window.removeEventListener('keydown', onKey)
        }
    }, [])

    // ---- drag / swipe / tap ----
    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        const s = state.current
        s.dragging = true
        s.target = s.pos
        dragInfo.current = {
            startY: e.clientY,
            startPos: s.pos,
            lastY: e.clientY,
            lastT: performance.now(),
            vel: 0,
            moved: 0,
        }
        e.currentTarget.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        const s = state.current
        if (!s.dragging) return

        const di = dragInfo.current
        const step = stepRef.current
        const now = performance.now()

        s.pos = di.startPos - (e.clientY - di.startY) / step
        s.target = s.pos
        di.moved = Math.max(di.moved, Math.abs(e.clientY - di.startY))

        const dt = now - di.lastT
        if (dt > 0) di.vel = -(e.clientY - di.lastY) / step / dt
        di.lastY = e.clientY
        di.lastT = now
    }

    const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        const s = state.current
        if (!s.dragging) return
        s.dragging = false

        const di = dragInfo.current

        if (di.moved < TAP_PX) {
            // tap: jump to the project that was tapped
            const hit = document
                .elementFromPoint(e.clientX, e.clientY)
                ?.closest('[data-index]') as HTMLElement | null
            s.target = Math.round(s.pos)
            if (hit) goTo(Number(hit.dataset.index))
            return
        }

        s.target = Math.round(s.pos + di.vel * 160)
    }

    return (
        <main className="fixed inset-0 overflow-hidden bg-black text-white">
<Cursor />
 <Navbar />
            {/* SVG channel filters for the prism split */}
            <svg width="0" height="0" className="absolute" aria-hidden>
                <defs>
                    <filter id="ch-r" colorInterpolationFilters="sRGB">
                        <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
                    </filter>
                    <filter id="ch-g" colorInterpolationFilters="sRGB">
                        <feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" />
                    </filter>
                    <filter id="ch-b" colorInterpolationFilters="sRGB">
                        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" />
                    </filter>
                </defs>
            </svg>

            {/* BACKGROUND */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <BackgroundGradientAnimation
                    gradientBackgroundStart="rgb(0, 0, 0)"
                    gradientBackgroundEnd="rgb(0, 0, 0)"
                    firstColor="255, 0, 0"
                    secondColor="220, 20, 60"
                    thirdColor="255, 69, 0"
                    fourthColor="178, 34, 34"
                    fifthColor="255, 99, 71"
                    pointerColor="255, 0, 0"
                />
            </div>

            {/* INFINITE REEL (full-screen gesture layer) */}
            <div
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                style={{ touchAction: 'none' }}
                className="fixed inset-0 z-10 select-none overflow-hidden"
            >
                {projects.map((project, i) => (
                    <div
                        key={project.id}
                        data-index={i}
                        ref={(el) => { itemRefs.current[i] = el }}
                        className="reel-item"
                    >
                        <img src={project.image} alt={project.title} draggable={false} className="reel-layer reel-r" />
                        <img src={project.image} alt="" draggable={false} className="reel-layer reel-g" />
                        <img src={project.image} alt="" draggable={false} className="reel-layer reel-b" />
                    </div>
                ))}
            </div>

            {/* PROGRESSIVE EDGE BLUR (top + bottom, over the reel column) */}
            {(['top', 'bottom'] as const).map((side) =>
                EDGE_LAYERS.map((l, i) => (
                    <div
                        key={`${side}-${i}`}
                        className="fixed z-[15] pointer-events-none"
                        style={{
                            ...(side === 'top' ? { top: 0 } : { bottom: 0 }),
                            left: 'calc(var(--reel-left) - 20px)',
                            width: 'calc(var(--reel-w) + 40px)',
                            height: l.size,
                            backdropFilter: `blur(${l.blur}px)`,
                            WebkitBackdropFilter: `blur(${l.blur}px)`,
                            maskImage: `linear-gradient(to ${side === 'top' ? 'bottom' : 'top'}, black, transparent)`,
                            WebkitMaskImage: `linear-gradient(to ${side === 'top' ? 'bottom' : 'top'}, black, transparent)`,
                        }}
                    />
                ))
            )}

            {/* FRAME COUNTER */}
                        {/* FRAME COUNTER */}
            <div className="fixed z-20 top-8 left-8 text-[10px] tracking-widest text-white/60">
                F {String(frame).padStart(3, '0')} / 100
            </div>

            {/* PROJECT INDEX (bottom left, positions itself) */}
            <div className="hidden md:block">
    <ProjectIndex
        projects={projects}
        activeProject={activeProject.id}
        onSelect={(id: number) => goTo(projects.findIndex((p) => p.id === id))}
    />
</div>

            {/* GHOST NUMBER (far right) */}
            <div className="reel-ghost" aria-hidden>
                {String(activeProject.id).padStart(2, '0')}
            </div>

            {/* PROGRESS RAIL (far right) */}
            <div className="reel-rail">
                {projects.map((p, i) => (
                    <div
                        key={p.id}
                        className={`reel-tick ${i === activeIndex ? 'active' : ''}`}
                        onClick={() => goTo(i)}
                    />
                ))}
            </div>

            {/* PROJECT DETAILS */}
            <div className="reel-info pointer-events-none">
                {/* key remounts the block so it fades in on every change */}
                <div key={activeProject.id} className="reel-info-inner flex flex-col gap-6">
                    <div className="flex justify-between items-center text-[11px] tracking-[0.2em] text-white/50">
                        <span>{activeProject.category}</span>
                        <span>{activeProject.year}</span>
                    </div>

                    <div className="h-px w-full bg-white/15" />

                    <a
    href={activeProject.url}
    target="_blank"
    rel="noopener noreferrer"
    className="reel-title font-bold pointer-events-auto inline-block transition-opacity duration-200 hover:opacity-70"
>
    {activeProject.title}
</a>

                    <p className="text-base md:text-lg leading-relaxed text-white/70">
                        {activeProject.description}
                    </p>

                    <div className="flex justify-between items-center mt-2 text-[11px] font-semibold tracking-[0.2em]">
                        <span>{activeProject.type}</span>
                        <span>
                            {String(activeProject.id).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                        </span>
                    </div>
                </div>
            </div>
        </main>
    )
}