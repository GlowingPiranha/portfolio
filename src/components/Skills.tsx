import type { LucideIcon } from "lucide-react"
import type { Language } from "../data/content"


type Skill = {
    icon: LucideIcon
    title: string
    items: string
}

  export default function Skills ({
    language,
    skillsLabel,
    skillsTitle,
    skillsIntro,
    skills,
}: {
    language : Language
    skillsLabel : string
    skillsTitle : string
    skillsIntro : string
    skills: Skill[]
}) {
    return (
        <>
        
  {/* SKILLS */}
        <section
          id="skills"
          lang={language}
          className="border-y border-white/10 bg-[#1c2124]"
        >
          <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
            <div className="mb-14">
              <p className="mb-4 text-[10px] font-bold tracking-[0.3em] text-[#d78b43]">
                {skillsLabel}
              </p>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                {skillsTitle}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
                {skillsIntro}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((skill, index) => {
                const Icon = skill.icon

                return (
                  <div
                    key={skill.title}
                    className="border border-white/10 bg-[#171a1c] p-7 transition hover:border-[#d78b43]/50"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <Icon className="text-[#d78b43]" size={25} />
                      <span className="text-xs text-gray-600">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold">{skill.title}</h3>
                    <p className="mt-3 text-xs leading-6 text-gray-400">
                      {skill.items}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
          </>
      )
  }