'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { FaWhatsapp, FaInstagram, FaLinkedin, FaGithub, FaYoutube } from 'react-icons/fa'
import Cursor from '@/app/components/ui/Cursor'
import Navbar from '@/app/components/ui/Header'
import { Arrow, PORTFOLIO, EXPERIENCE, SOCIALS } from '@/app/components/ui/site'

const ICONS = { WhatsApp: FaWhatsapp, Instagram: FaInstagram, LinkedIn: FaLinkedin, GitHub: FaGithub, YouTube: FaYoutube }

// Outlined letters
const hollow = 'text-transparent [-webkit-text-stroke:1px_white]'

function Marquee() {
    const track = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = track.current
        if (!el) return
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
        const SPEED = 1.2 // px of text movement per px scrolled
        let frame = 0

        const update = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => {
                const copy = el.firstElementChild as HTMLElement
                const x = reduced.matches ? 0 : (window.scrollY * SPEED) % copy.offsetWidth
                el.style.transform = `translate3d(${-x}px, 0, 0)`
            })
        }

        update()
        window.addEventListener('scroll', update, { passive: true })
        window.addEventListener('resize', update)
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('scroll', update)
            window.removeEventListener('resize', update)
        }
    }, [])

    return (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
            <h1 className="sr-only">A technologist who crafts visual that tells a story.</h1>
            <div ref={track} aria-hidden className="flex w-max whitespace-nowrap text-[max(28px,3.2vw)] font-black uppercase leading-tight will-change-transform">
                {[0, 1, 2, 3].map((i) => (
                    <span key={i} className="px-[0.2em]">
                        A <span className={hollow}>technologist</span> who{' '}
                        <span className={hollow}>crafts visual</span> that tells a story.
                    </span>
                ))}
            </div>
        </div>
    )
}

export default function HomePage() {
    return (
        <main
            className="min-h-screen overflow-x-clip bg-black uppercase text-white"
        >
            <Cursor />
            <Navbar />

            {/* 1. HERO */}
            <section className="relative flex flex-col pt-[44.8px]" style={{ height: '100dvh' }}>
                <div className="relative mx-8 min-h-0 flex-1">
                    {/* plain img keeps the WebP animated */}
                    <img src="/hero.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <Marquee />
                <button
                    onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                    aria-label="Scroll to next section"
                    className="mx-auto grid h-[44.8px] w-14 shrink-0 place-items-center"
                >
                    <svg viewBox="0 0 26 26" className="h-5 w-5 fill-[#c40d0d] motion-safe:animate-bounce">
                        <path d="M0 0 Q13 7 26 0 L13 26Z" />
                    </svg>
                </button>
            </section>

            {/* 2. ABOUT */}
            <section id="about" className="px-8 pb-20 pt-12 text-center">
                <h2 className="text-3xl font-black">Hello! I am Daffa Fauzan</h2>
                <p className="mx-auto mt-5 max-w-[720px] text-xl leading-none">
                    My work moves between technology and visual arts, combining the logic of development
                    with the expression of design and filmmaking.
                </p>
                <h3 className="mt-10 text-xl font-black">My portfolio</h3>
                <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-4 text-lg">
                    {PORTFOLIO.map((item) => (
                        <li key={item.href}>
                            <Link href={item.href} className="group relative inline-flex items-center gap-1 py-1">
                                {item.label}
                                <Arrow className="h-4 w-4" />
                                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            {/* 3. WORK EXPERIENCE */}
            <section className="bg-[#feeaea] pb-12 text-black">
                <div className="h-[59px] bg-black [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                <h2 className="pb-9 pt-12 text-center text-3xl font-black">Work experience</h2>
                <ul className="mx-8 space-y-6">
                    {EXPERIENCE.map((job, i) => (
                        <li key={i}>
                            <Link href={job.href} className="group flex items-center justify-between gap-4 bg-black p-4 text-white transition-colors duration-300 hover:bg-[#7b1512] focus-visible:bg-[#7b1512]">
                                <span className="transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none">
                                    <span className="text-2xl font-black sm:text-3xl">{job.company}</span>
                                    <sup className="ml-1 text-lg">{job.years}</sup>
                                    <span className="block text-xl">{job.role}</span>
                                </span>
                                <Arrow className="h-12 w-12 shrink-0" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            {/* FOOTER */}
            <footer id="contact" className="flex flex-wrap items-center justify-between gap-6 px-8 py-12">
                <h2 className="text-3xl font-black">Get in touch</h2>
                <ul className="flex gap-4">
                    {SOCIALS.map(({ name, href }) => {
                        const Icon = ICONS[name]
                        return (
                            <li key={name}>
                                <a href={href} target="_blank" rel="noreferrer" aria-label={name} className="block transition-transform duration-200 hover:-translate-y-1.5">
                                    <Icon className="h-9 w-9" />
                                </a>
                            </li>
                        )
                    })}
                </ul>
            </footer>
        </main>
    )
}