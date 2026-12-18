import type { Language } from "../data/content"


export default function About({
    aboutLabel,
    aboutTitle,
    aboutText,
    language
}: {
    aboutLabel : string
    aboutTitle : string
    aboutText : string
    language : Language
}) {
    return (
        <>
        

        {/* ABOUT */}
        <section id="about" lang={language} className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-[10px] font-bold tracking-[0.3em] text-[#d78b43]">
                {aboutLabel}
              </p>
              <h2 className="max-w-lg text-4xl font-bold leading-tight sm:text-5xl">
                {aboutTitle}
              </h2>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-base leading-8 text-gray-400">
                {aboutText}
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
        </>
    )
}