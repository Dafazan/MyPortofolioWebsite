import type { ReactNode } from 'react'

// Each item in this array is one card. Add another item = add another card.
export const CARDS: ReactNode[] = [
   <div
    key="3"
    className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-black text-white"
>
    {/* Animated WebP Background */}
    <img
        src="/assets/dafazans.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
    />

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/40" />

    {/* Foreground Content */}
    <div className="relative z-10 flex h-full flex-col justify-center p-8 sm:p-10 md:p-12 lg:p-16">

        {/* Introduction */}
        <h1 className="max-w-4xl text-2xl font-bold leading-relaxed sm:text-3xl">
            Hello!, I am{" "}
            <span className="text-red-500">
                Muhamad Daffa Fauzan
            </span>
            , a technologist who crafts visual that tells a story.
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-4xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
            My work moves between technology and visual arts, combining
            the logic of development with the expression of design and
            filmmaking. Whether I am building a website, crafting a visual
            identity, or developing a film, I approach every project with
            curiosity, intention, and attention to detail.
        </p>

        {/* Navigation */}
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm sm:text-base md:text-lg">
            <a
                href="/cv.pdf"
                target="_blank"
                className="group inline-flex items-center gap-1 transition-colors hover:text-red-400"
            >
                CV <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
    >
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
    </svg>
            </a>

            <a
                href="/films"
                className="group inline-flex items-center gap-1 transition-colors hover:text-red-400"
            >
                PORTFOLIOS <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
    >
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
    </svg>
            </a>

            <a
                href="/experiences"
                className="group inline-flex items-center gap-1 transition-colors hover:text-red-400"
            >
                EXPERIENCES <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
    >
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
    </svg>
            </a>
        </div>

    </div>
</div>,

    <div key="2" className="h-full w-full rounded-3xl bg-red-600 p-10 flex items-center justify-center">
        <h2 className="text-6xl font-bold">Second card</h2>
    </div>,

    <div key="3" className="h-full w-full rounded-3xl border border-white/10 bg-neutral-800 p-10">
        <h2 className="text-6xl font-bold">Third card</h2>
        <button className="mt-6 rounded-full bg-white px-6 py-3 text-black">A working button</button>
    </div>,
]