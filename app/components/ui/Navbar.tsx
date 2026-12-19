'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const LINKS = [
    { label: 'Film', href: '/films' },
    { label: '3D and Visual', href: '/visuals' },
    { label: 'Website', href: '/sites' },
    { label: 'Branding', href: '/brands' },
    { label: 'Contact', href: '/contacts' },
]

export default function Navbar() {
    const pathname = usePathname()

    return (
        <nav className="fixed z-30 top-8 right-8 flex items-center gap-8">
            <ul className="flex items-center gap-6 text-[12px] tracking-widest uppercase">
                {LINKS.map((l) => {
                    const active = pathname === l.href
                    return (
                        <li key={l.href}>
                            <Link
                                href={l.href}
                                className={`relative pb-1 transition-colors duration-200 ${
                                    active ? 'text-white' : 'text-white/60 hover:text-white'
                                }`}
                            >
                                {l.label}
                                <span
                                    className={`absolute left-0 -bottom-px h-px bg-white transition-all duration-300 ${
                                        active ? 'w-full' : 'w-0'
                                    }`}
                                />
                            </Link>
                        </li>
                    )
                })}
            </ul>

            <div className="h-4 w-px bg-white/20" />

            {/* Logo = home button */}
            <Link href="/" aria-label="Home" className="block opacity-80 hover:opacity-100 transition-opacity">
                <Image
                    src="/DAFAZAN.png"   // ← change to your file in /public (e.g. /assets/logo.png)
                    alt="Logo"
                    width={100}
                    height={40}
                    priority
                />
            </Link>
        </nav>
    )
}