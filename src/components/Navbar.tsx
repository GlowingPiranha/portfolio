import {useState} from 'react'
import {Globe, Wrench, Menu, X} from 'lucide-react'
import type {Language} from '../data/content'

type NavbarProps = {
  language: Language
  nav: string[]
  setLanguage: (language: Language) => void
}
 
 export default function Navbar({
    language,
    nav,
    setLanguage,
 }: NavbarProps) {

    const [menuOpen, setMenuOpen] = useState(false)

    const navTargets = ['#projects', '#skills', '#about', '#contact']


    return (
        <>
        {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#171a1c]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center bg-[#d78b43] text-[#171a1c]">
              <Wrench size={20} />
            </div>
            <div>
              <p className="text-sm font-bold tracking-widest">PORTFOLIO</p>
              <p className="text-[9px] tracking-[0.25em] text-gray-500">
                TECHNICAL PROFILE
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item, index) => (
              <a
                key={item}
                href={navTargets[index]}
                className="text-xs uppercase tracking-widest text-gray-400 transition hover:text-[#d78b43]"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() =>
                setLanguage(language === 'it' ? 'en' : 'it')
              }
              className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#d78b43]"
              aria-label="Change language"
            >
              <Globe size={15} />
              {language.toUpperCase()}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-300 md:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="flex flex-col border-t border-white/10 px-6 py-4 md:hidden">
            {nav.map((item, index) => (
              <a
                key={item}
                href={navTargets[index]}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-xs uppercase tracking-widest text-gray-300"
              >
                {item}
              </a>
            ))}
          </nav>
        )}
      </header>
        </>
    )
}