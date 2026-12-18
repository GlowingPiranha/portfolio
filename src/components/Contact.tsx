import { useState } from "react";
import { ArrowUpRight, Mail, X, Check, Copy } from "lucide-react";
import { Github, Linkedin } from "lucide-brands";
import type { Language } from "../data/content";

export default function Contact ({
    contactLabel,
    contactButton,
    contactTitle,
    contactText,
    language,
}:{
    contactLabel : string
    contactButton : string
    contactTitle : string
    contactText : string
    language : Language
})  {
    const [contactOpen, setContactOpen] = useState(false)

    const [copied, setCopied] =useState(false)

    return (

    <>
    
               {/* CONTACT */}
        <section
          id="contact"
          lang={language}
          className="border-t border-white/10 bg-[#20272a]"
        >
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
            <p className="mb-4 text-[10px] font-bold tracking-[0.3em] text-[#d78b43]">
              {contactLabel}
            </p>
            <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div>
                <h2 className="text-4xl font-bold sm:text-6xl">
                  {contactTitle}
                </h2>
                <p className="mt-6 max-w-lg text-sm leading-7 text-gray-400">
                  {contactText}
                </p>
              <button
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-4 self-start border border-[#d78b43] px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#d78b43] transition hover:bg-[#d78b43] hover:text-[#171a1c]"
                  >
                <Mail size={17} />
                  {contactButton}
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
                        onClick={async () => {
                            await navigator.clipboard.writeText('ikimus01@gmail.com')
                            setCopied(true)

                            setTimeout(() => setCopied(false), 2000)
                        }}
                        className="shrink-0 text-gray-400 hover:text-[#d78b43]"
                        aria-label="Copy email"
                        >
                        {copied ? <Check size={17} /> : <Copy size={17} />}
                        
                        {copied && (
                            <span className="absolute right-0 top-full mt-2 whitespace-nowrap border border-green-500/30 bg-[#202b27] px-3 py-2 text-xs text-green-400 shadow-x1">
                                Email copied!
                            </span>
                        )}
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
               
    </>
    
    )

}