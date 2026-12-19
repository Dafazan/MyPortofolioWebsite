import type { Project } from '@/app/data/types'

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
    return (
        <div className="h-full w-full rounded-3xl border border-white/10 bg-neutral-900 p-10 flex flex-col justify-between overflow-hidden">
            <div className="flex justify-between text-xs tracking-[0.2em] text-white/50">
                <span>{project.category}</span>
                <span>{project.year}</span>
            </div>

            <div>
                <h2 className="text-6xl font-bold mb-4">{project.title}</h2>
                <p className="max-w-xl text-white/70">{project.description}</p>
            </div>

            <div className="text-xs tracking-[0.2em] text-white/50">
                {String(index + 1).padStart(2, '0')}
            </div>
        </div>
    )
}