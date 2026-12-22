'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { PORTFOLIO } from './site'

// Solid text turns hollow on hover / keyboard focus
const hollowHover =
    '[-webkit-text-stroke:1px_transparent] transition-[color,-webkit-text-stroke-color,translate,transform] duration-300 hover:text-transparent hover:[-webkit-text-stroke-color:white] focus-visible:text-transparent focus-visible:[-webkit-text-stroke-color:white]'

export default function Navbar() {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)
    const [hidden, setHidden] = useState(false)
    const [overHero, setOverHero] = useState(true)

    // hide when scrolling down, show when scrolling up
    useEffect(() => {
        let last = window.scrollY
        const onScroll = () => {
            const y = Math.max(window.scrollY, 0)
            setOverHero(y < window.innerHeight / 2) // more than half of the first section is visible
            if (Math.abs(y - last) < 6) return // ignore tiny jitters
            setHidden(y > last && y > 64)
            last = y
        }
        onScroll() // correct state if the page loads already scrolled
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', onKey)
        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', onKey)
        }
    }, [open])

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 flex h-[104px] items-center justify-end gap-8 px-8 transition-[translate,transform,background-color] duration-300 focus-within:translate-y-0 motion-reduce:transition-none ${open || (overHero && pathname === '/') ? 'bg-transparent' : 'bg-black'} ${hidden && !open ? '-translate-y-full' : 'translate-y-0'}`}
            >
                <ul className={`hidden items-center gap-6 text-[12px] uppercase tracking-widest lg:flex ${open ? 'invisible' : ''}`}>
                    {PORTFOLIO.map((l) => {
                        const active = pathname === l.href
                        return (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    className={`group relative inline-flex items-center gap-1 pb-1 transition-colors duration-200 ${active ? 'text-white' : 'text-white/60 hover:text-white'}`}
                                >
                                    {l.label}
                                
                                </Link>
                            </li>
                        )
                    })}
                </ul>

                <div className={`hidden h-4 w-px bg-white/20 lg:block ${open ? 'invisible' : ''}`} />

                {/* Logo = hamburger button */}
                <a
                    href='/'
                >
                    <Image src="/DAFAZAN.png" alt="" width={100} height={40} priority className="h-10 w-[100px] object-contain" />
                </a>
            </header>

            {/* <nav
                id="site-menu"
                className={`fixed inset-0 z-40 flex flex-col justify-between gap-12 overflow-y-auto bg-[#7b1512] px-8 pb-8 pt-[104px] font-black transition-[translate,transform,visibility] duration-500 ease-in-out motion-reduce:transition-none ${open ? 'visible translate-y-0' : 'invisible -translate-y-full'}`}
            >
                <div className="text-[clamp(1.5rem,3.5vw,2.4rem)] leading-snug">
                    <p>Portfolio</p>
                    <ul className="pl-6">
                        {PORTFOLIO.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} onClick={close} className={`group inline-flex items-start gap-3 hover:translate-x-3 ${hollowHover}`}>
                                    {item.label}
                                    <Arrow className="mt-2 h-5 w-5 shrink-0 text-white" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex flex-col items-start text-2xl">
                    <a href="#contact" onClick={close} className={`group inline-flex items-center gap-2 ${hollowHover}`}>
                        Contact me
                        <Arrow className="h-4 w-4 shrink-0 text-white" />
                    </a>
                    <a href="#about" onClick={close} className={`group inline-flex items-center gap-2 ${hollowHover}`}>
                        About me
                        <Arrow className="h-4 w-4 shrink-0 text-white" />
                    </a>
                </div>
            </nav> */}
        </>
    )
}