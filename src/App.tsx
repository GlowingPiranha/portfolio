
import { useState } from 'react'
import {
  ArrowUpRight,
  Mail,
  X,
  Copy,
  Check,
} from 'lucide-react'
import { Linkedin, Github, } from 'lucide-brands'
import { content, type Language } from './data/content'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'


function App() {
  const [language, setLanguage] = useState<Language>(() => 
  navigator.language.toLowerCase().includes('it') ? 'it' : 'en'
  )
  const [contactOpen, setContactOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const t = content[language]

  return (
    <div className="min-h-screen bg-[#171a1c] text-[#e7e7e2]">
     <Navbar
        language={language}
        nav={t.nav}
        setLanguage={setLanguage}
      />

      <main>
      <Hero
        language={language}
        title={t.title}
        titleAccent={t.titleAccent}
        intro={t.intro}
        explore={t.explore}
        profile={t.profile}
        availability={t.availability}
        eyebrow={t.eyebrow}
      />

      <Projects 
        language={language}
        projectsLabel={t.projectsLabel}
        projectsTitle={t.projectsTitle}
        projectsIntro={t.projectsIntro}
        projects={t.projects}
      />

        {/* SKILLS */}
        <section
          id="skills"
          className="border-y border-white/10 bg-[#1c2124]"
        >
          <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
            <div className="mb-14">
              <p className="mb-4 text-[10px] font-bold tracking-[0.3em] text-[#d78b43]">
                {t.skillsLabel}
              </p>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                {t.skillsTitle}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
                {t.skillsIntro}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {t.skills.map((skill, index) => {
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

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-[10px] font-bold tracking-[0.3em] text-[#d78b43]">
                {t.aboutLabel}
              </p>
              <h2 className="max-w-lg text-4xl font-bold leading-tight sm:text-5xl">
                {t.aboutTitle}
              </h2>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-base leading-8 text-gray-400">
                {t.aboutText}
              </p>
              <div className="mt-8 border-l-2 border-[#d78b43] pl-5">
                <p className="text-xs font-bold tracking-widest">
                  PRACTICAL EXPERIENCE
                </p>
                <p className="mt-2 text-xs leading-6 text-gray-500">
                  Hardware · Software · Design · Troubleshooting
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="border-t border-white/10 bg-[#20272a]"
        >
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
            <p className="mb-4 text-[10px] font-bold tracking-[0.3em] text-[#d78b43]">
              {t.contactLabel}
            </p>
            <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div>
                <h2 className="text-4xl font-bold sm:text-6xl">
                  {t.contactTitle}
                </h2>
                <p className="mt-6 max-w-lg text-sm leading-7 text-gray-400">
                  {t.contactText}
                </p>
              <button
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-4 self-start border border-[#d78b43] px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#d78b43] transition hover:bg-[#d78b43] hover:text-[#171a1c]"
                  >
                <Mail size={17} />
                  {t.contactButton}
                <ArrowUpRight size={17} />
              </button>
              </div>
          </div>
          </div>
        </section>


        {contactOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
              onClick={() => setContactOpen(false)}
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-title"
      className="relative w-full max-w-md border border-white/15 bg-[#1d2225] shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#252c30] px-6 py-4">
        <div>
          <p className="text-[9px] tracking-[0.3em] text-[#d78b43]">
            CONTACT / 001
          </p>
          <h3 id="contact-title" className="mt-1 text-lg font-bold">
            {language === 'it' ? 'Informazioni di contatto' : 'Contact information'}
          </h3>
        </div>

        <button
          onClick={() => setContactOpen(false)}
          aria-label="Close contact window"
          className="text-gray-400 transition hover:text-[#d78b43]"
        >
          <X size={20} />
        </button>
      </div>

      {/* BODY */}
      <div className="space-y-6 p-6">
        <div>
          <p className="text-[9px] tracking-widest text-gray-500">
            NAME
          </p>
          <p className="mt-2 text-base font-semibold">
            Ilija Petković
          </p>
        </div>

        <div>
          <p className="text-[9px] tracking-widest text-gray-500">
            LOCATION
          </p>
          <p className="mt-2 text-sm text-gray-300">
            Trieste, Italy
          </p>
        </div>

        <div>
          <p className="text-[9px] tracking-widest text-gray-500">
            EMAIL
          </p>

          <div className="mt-2 flex items-center justify-between gap-3">
            <a
              href="mailto:ikimus01@gmail.com"
              className="break-all text-sm text-[#d78b43] hover:underline"
            >
              ikimus01@gmail.com
            </a>

            <button
              onClick={() => {
                navigator.clipboard.writeText('ikimus01@gmail.com')
                setCopied(true)
              }}
              className="shrink-0 text-gray-400 hover:text-[#d78b43]"
              aria-label="Copy email"
            >
              {copied ? <Check size={17} /> : <Copy size={17} />}
            </button>
          </div>
        </div>

        <div>
          <p className="text-[9px] tracking-widest text-gray-500">
            SOCIAL / PROFESSIONAL
          </p>

          <div className="mt-3 flex gap-3">
            <a
              href="https://github.com/GlowingPiranha"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 border border-white/10 px-4 py-3 text-xs transition hover:border-[#d78b43] hover:text-[#d78b43]"
            >
              <Github size={16} />
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/ilija-petkovic-ab1258193"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 border border-white/10 px-4 py-3 text-xs transition hover:border-[#d78b43] hover:text-[#d78b43]"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="border-t border-white/10 px-6 py-4">
        <p className="text-[9px] tracking-widest text-gray-600">
          END OF CONTACT RECORD / 001
        </p>
      </div>
    </div>
  </div>
)}

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#171a1c]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 text-[10px] tracking-widest text-gray-500 sm:flex-row lg:px-10">
          <span>© 2026 — TECHNICAL PORTFOLIO</span>
          <span>{t.footer}</span>
          <a href="#home" className="transition hover:text-[#d78b43]">
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
