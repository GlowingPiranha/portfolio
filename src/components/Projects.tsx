import { ArrowUpRight } from "lucide-react"
import type { Language } from "../data/content"

export default function Projects({
  language,
  projectsLabel,
  projectsTitle,
  projectsIntro,
  projects,
}: {
    language: Language
    projectsLabel: string
    projectsTitle: string
    projectsIntro: string
    projects: any[]
}){
    return(
        <>
    {/* PROJECTS */}
            <section id="projects" lang={language} className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
              <div className="mb-14">
                <p className="mb-4 text-[10px] font-bold tracking-[0.3em] text-[#d78b43]">
                  {projectsLabel}
                </p>
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  {projectsTitle}
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
                  {projectsIntro}
                </p>
              </div>
    
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => {
                  const Icon = project.icon
    
                  return (
                    <article
                      key={project.number}
                      className="group flex flex-col border border-white/10 bg-[#1d2225] transition duration-300 hover:-translate-y-1 hover:border-[#d78b43]/60"
                    >
                      <div className="flex h-48 items-center justify-center border-b border-white/10 bg-[#20272a]">
                        <div className="relative flex h-24 w-24 items-center justify-center border border-[#d78b43]/30 text-[#d78b43]">
                          <div className="absolute -left-2 -top-2 h-3 w-3 border-l border-t border-[#d78b43]" />
                          <div className="absolute -bottom-2 -right-2 h-3 w-3 border-b border-r border-[#d78b43]" />
                          <Icon size={38} strokeWidth={1.2} />
                        </div>
                        <span className="absolute ml-48 mt-32 text-[9px] tracking-widest text-gray-600">
                          REF. {project.number}
                        </span>
                      </div>
    
                      <div className="flex flex-1 flex-col p-6">
                        <div className="mb-4 flex items-center justify-between gap-2">
                          <span className="text-[9px] tracking-widest text-[#d78b43]">
                            {project.category}
                          </span>
                          <span className="text-[9px] text-gray-500">
                            {project.number}
                          </span>
                        </div>
    
                        <h3 className="text-xl font-bold">{project.title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">
                          {project.description}
                        </p>
    
                        <div className="my-5 flex flex-wrap gap-2">
                          {project.tags.map((tag: string) => (
                            <span
                              key={tag}
                              className="border border-white/10 px-2 py-1 text-[9px] text-gray-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
    
                        <div className="flex items-center justify-between border-t border-white/10 pt-4">
                          <span className="text-[9px] tracking-widest text-gray-500">
                            {project.status}
                          </span>
                          <ArrowUpRight
                            size={17}
                            className="text-gray-500 transition group-hover:text-[#d78b43]"
                          />
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>
</>
)
}

