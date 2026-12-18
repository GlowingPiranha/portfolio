
import { useState } from 'react'
import { content, type Language } from './data/content'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects' 
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'


function App() {
  const [language, setLanguage] = useState<Language>(() => 
  navigator.language.toLowerCase().includes('it') ? 'it' : 'en'
  )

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

      <Skills 
        language={language}
        skills={t.skills}
        skillsIntro={t.skillsIntro}
        skillsLabel={t.skillsLabel}
        skillsTitle={t.skillsTitle}

      />

      <About
        language={language}
        aboutLabel={t.aboutLabel}
        aboutText={t.aboutText}
        aboutTitle={t.aboutTitle}
      />

      <Contact
      language={language}
      contactLabel={t.contactLabel}
      contactText={t.contactText}
      contactTitle={t.contactTitle}
      contactButton={t.contactButton}
      />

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
