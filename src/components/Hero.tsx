import type {Language} from '../data/content'
import { ArrowDown } from 'lucide-react'


  
  export default function Hero({
    language,
    title,
    titleAccent,
    intro,
    explore,
    profile,
    availability,
    eyebrow,
  }: {
    language: Language
    title: string
    titleAccent: string
    intro: string
    explore: string
    profile: string
    availability: string
    eyebrow: string
  }) {
    return(
        <>
        {/* HERO */}
        <section
          id="home"
          lang={language}
          className="relative overflow-hidden border-b border-white/10"
        >
          <div className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(#aab0b3 1px, transparent 1px), linear-gradient(90deg, #aab0b3 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-[1.4fr_0.6fr] lg:px-10 lg:py-40">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-10 bg-[#d78b43]" />
                <span className="text-[10px] font-bold tracking-[0.3em] text-[#d78b43]">
                  {eyebrow}
                </span>
              </div>

              <h1 className="max-w-4xl text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
                {title}
                <br />
                <span className="text-[#d78b43]">{titleAccent}</span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-gray-400">
                {intro}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="flex items-center gap-3 bg-[#d78b43] px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#171a1c] transition hover:bg-[#e8a45e]"
                >
                  {explore}
                  <ArrowDown size={16} />
                </a>
                <a
                  href="#about"
                  className="flex items-center border border-white/20 px-6 py-4 text-xs font-bold uppercase tracking-widest transition hover:border-[#d78b43] hover:text-[#d78b43]"
                >
                  {profile}
                </a>
              </div>
            </div>

            <div className="hidden flex-col justify-center border-l border-white/10 pl-10 lg:flex">
              <div className="mb-10">
                <p className="text-[10px] tracking-[0.25em] text-gray-500">
                  LOCATION
                </p>
                <p className="mt-2 text-sm">Trieste, Italy</p>
              </div>
              <div className="mb-10">
                <p className="text-[10px] tracking-[0.25em] text-gray-500">
                  FOCUS AREAS
                </p>
                <div className="mt-3 space-y-3 text-sm text-gray-300">
                  <p>01 — Software</p>
                  <p>02 — Infrastructure</p>
                  <p>03 — Technical Design</p>
                  <p>04 — Automation</p>
                </div>
              </div>
              <div>
                <span className="inline-flex items-center gap-2 text-xs text-[#d78b43]">
                  <span className="h-2 w-2 rounded-full bg-[#d78b43]" />
                  {availability}
                </span>
              </div>
            </div>
          </div>
        </section>
        </>
    )
  }