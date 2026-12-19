type Project = {
    id: number
    title: string
    category: string
    type: string
    description: string
    image: string
    year: string
}

type ProjectIndexProps = {
    projects: Project[]
    activeProject: number
    onSelect: (id: number) => void
}

export default function ProjectIndex({
    projects,
    activeProject,
    onSelect,
}: ProjectIndexProps) {

    return (

        <div className="
            fixed z-20
            bottom-8 left-8
            w-[22vw] max-w-[300px]
            flex flex-col
        ">

            <p className="
                text-[10px]
                tracking-widest
                text-white/40
                mb-4
            ">
                SELECTED WORKS
            </p>

            <div className="flex flex-col">

                {projects.map((project) => {

                    const active = activeProject === project.id

                    return (

                        <button
                            key={project.id}
                            onClick={() => onSelect(project.id)}
                            className={`
                                group
                                flex items-center
                                justify-between
                                text-left
                                py-1.5
                                text-xs
                                tracking-wider
                                transition-all duration-300
                                ${active
                                    ? 'text-white'
                                    : 'text-white/40 hover:text-white'
                                }
                            `}
                        >

                            <span>
                                {project.title}
                            </span>

                            <span className={`
                                text-[9px]
                                transition-opacity duration-300
                                ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
                            `}>
                                ↗
                            </span>

                        </button>

                    )
                })}

            </div>

        </div>

    )
}