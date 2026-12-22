export const PORTFOLIO = [
    { label: 'Filmography', href: '/films' },
    { label: 'Graphic design', href: '/#' },
    { label: '3D and animation', href: '/visuals' },
    { label: 'Website and app', href: '/#' },
    { label: 'Mapping and survey', href: '/#' },
]

export const EXPERIENCE = [
    { company: 'Cyberlabs', years: '2022', role: 'Website Development Intern', href: '/#' },
    { company: 'Saptaloka Digital', years: '2023 - 2026', role: 'As UI/UX Designer - Frontend Developer - Graphic Designer', href: '/#' },
    { company: 'Kovalen Teknologi', years: '2026', role: 'Frontend Developer', href: '/#' },
    { company: 'Freelance', years: '2019 - Now', role: '3D Generalist Freelancer', href: '/#' },
]

export const SOCIALS = [
    { name: 'WhatsApp', href: 'https://wa.me/6285864714906' },
    { name: 'Instagram', href: 'https://instagram.com/dafazans' },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/USERNAME' },
    { name: 'GitHub', href: 'https://github.com/USERNAME' },
    { name: 'YouTube', href: 'https://youtube.com/@USERNAME' },
] as const

// Arrow that "flies out" and back in when its parent link (.group) is hovered
export function Arrow({ className = '' }: { className?: string }) {
    const path = 'M5 19 19 5M7 5h12v12'
    const move = 'absolute inset-0 transition-transform duration-300 motion-reduce:transition-none'
    return (
        <span aria-hidden className={`relative inline-block overflow-hidden ${className}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`${move} group-hover:-translate-y-full group-hover:translate-x-full group-focus-visible:-translate-y-full group-focus-visible:translate-x-full`}>
                <path d={path} />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`${move} -translate-x-full translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0`}>
                <path d={path} />
            </svg>
        </span>
    )
}