'use client'

import { useRef, useEffect } from 'react'
import { BackgroundGradientAnimation } from '@/app/components/ui/background-gradient-animation'
import { CARDS } from '@/app/components/ui/cards'
import Cursor from '@/app/components/ui/Cursor'

const EASE_MS = 120      // lower = snappier
const TAP_PX = 6         // movement below this counts as a tap
const CARD_W = 0.92      // card width, fraction of window width
const CARD_H = 0.86      // card height, fraction of window height
const GAP_VH = 0.03      // space between cards, fraction of window height
const N = CARDS.length
const mod = (a: number, b: number) => ((a % b) + b) % b

export default function HomePage() {
    const itemRefs = useRef<(HTMLDivElement | null)[]>([])
    const state = useRef({ pos: 0, target: 0, dragging: false })
    const stepRef = useRef(400)
    const dragInfo = useRef({ startY: 0, startPos: 0, lastY: 0, lastT: 0, vel: 0, moved: 0 })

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

        const render = (pos: number) => {
            const step = window.innerHeight * (CARD_H + GAP_VH)
            stepRef.current = step

            for (let i = 0; i < N; i++) {
                const el = itemRefs.current[i]
                if (!el) continue

                const off = mod(i - pos + N / 2, N) - N / 2
                const d = Math.min(Math.abs(off), 1)

                el.style.transform = `translate3d(-50%, calc(-50% + ${off * step}px), 0) scale(${1 - d * 0.06})`
                el.style.opacity = String(1 - d * 0.55)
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
            }
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)

        const onResize = () => { lastPos = NaN }
        window.addEventListener('resize', onResize)

        // wheel: one gesture = one card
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

    // drag / swipe / tap
    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        if ((e.target as HTMLElement).closest('a, button, input, textarea, [data-no-drag]')) return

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
            {/* BACKGROUND */}
             <Cursor />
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

            {/* CARD CAROUSEL */}
            <div
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                style={{ touchAction: 'none' }}
                className="fixed inset-0 z-10 select-none overflow-hidden"
            >
                {CARDS.map((card, i) => (
                    <div
                        key={i}
                        data-index={i}
                        ref={(el) => { itemRefs.current[i] = el }}
                        style={{
                            position: 'absolute',
                            left: '50%',
                            top: '50%',
                            width: `${CARD_W * 100}vw`,
                            height: `${CARD_H * 100}vh`,
                            willChange: 'transform, opacity',
                        }}
                    >
                        {card}
                    </div>
                ))}
            </div>
        </main>
    )
}