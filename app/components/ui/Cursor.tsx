'use client'

import { useRef, useEffect } from 'react'


const DEFAULT_LABEL = 'DAFAZAN'   // shown over any card
const INTERACTIVE = 'a, button, input, textarea, select, [data-no-drag]'

export default function Cursor() {
    const shapeRef = useRef<HTMLDivElement>(null)
    const dotRef = useRef<HTMLDivElement>(null)
    const labelRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // skip touch devices
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
        const shape = shapeRef.current
        const dot = dotRef.current
        const label = labelRef.current
        if (!shape || !dot || !label) return

        let tx = 0, ty = 0, x = 0, y = 0, raf = 0
        let currentText = ''

        const onMove = (e: PointerEvent) => {
            tx = e.clientX
            ty = e.clientY
            shape.style.opacity = '1'

            const t = e.target as HTMLElement
            const interactive = !!t.closest?.(INTERACTIVE)
            const custom = t.closest?.('[data-cursor]') as HTMLElement | null
            const card = t.closest?.('[data-index]')

            // no label while over a button/link, the dot just grows
            let text = ''
            if (!interactive) text = custom?.dataset.cursor ?? (card ? DEFAULT_LABEL : '')

            if (text !== currentText) {
                currentText = text
                label.textContent = text
                label.style.opacity = text ? '1' : '0'
            }
            dot.style.transform = interactive ? 'scale(2.6)' : 'scale(1)'
        }

        const onLeave = () => {
            shape.style.opacity = '0'
            label.style.opacity = '0'
        }

        const loop = () => {
            x += (tx - x) * 0.35   // lower = floatier
            y += (ty - y) * 0.35
            const t = `translate3d(${x}px, ${y}px, 0)`
            shape.style.transform = t
            label.style.transform = t
            raf = requestAnimationFrame(loop)
        }
        raf = requestAnimationFrame(loop)

        window.addEventListener('pointermove', onMove)
        document.addEventListener('pointerleave', onLeave)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener('pointermove', onMove)
            document.removeEventListener('pointerleave', onLeave)
        }
    }, [])

    return (
        <>
            {/* hide the native cursor on mouse devices only */}
            <style>{`@media (hover: hover) and (pointer: fine) { html, body, body * { cursor: none !important; } }`}</style>

            <div
                ref={shapeRef}
                aria-hidden
                style={{
                    position: 'fixed', top: 0, left: 0, zIndex: 9999,
                    pointerEvents: 'none', opacity: 0,
                    mixBlendMode: 'difference',
                }}
            >
                <div
                    ref={dotRef}
                    style={{
                        width: 16, height: 16, marginLeft: -8, marginTop: -8,
                        borderRadius: '50%', background: '#fff',
                        transition: 'transform 0.2s ease',
                    }}
                />
            </div>

            <div
                ref={labelRef}
                aria-hidden
                style={{
                    position: 'fixed', top: 0, left: 0, zIndex: 9999,
                    pointerEvents: 'none', opacity: 0,
                    padding: '22px 0 0 16px',
                    fontSize: 10, letterSpacing: '0.2em', color: '#fff',
                    whiteSpace: 'nowrap', transition: 'opacity 0.2s ease',
                }}
            />
        </>
    )
}
