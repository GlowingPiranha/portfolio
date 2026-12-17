import { Box, Code2, Cpu, Globe, Server, Terminal } from 'lucide-react'

export type Language = 'it' | 'en'

export const content = {
  it: {
    nav: ['Progetti', 'Competenze', 'Profilo', 'Contatti'],
    availability: 'Disponibile per opportunità lavorative',
    eyebrow: 'PROFILO TECNICO / 2026',
    title: 'Capire i sistemi.',
    titleAccent: 'Costruire soluzioni.',
    intro:
      'Un approccio multidisciplinare alla tecnologia, tra sviluppo software, infrastrutture IT e progettazione tecnica.',
    explore: 'Esplora i progetti',
    profile: 'Il mio profilo',
    projectsLabel: '01 / LAVORI SELEZIONATI',
    projectsTitle: 'Progetti concreti.',
    projectsIntro:
      'Esperimenti, sistemi e applicazioni sviluppati per trasformare idee in soluzioni funzionanti.',
    skillsLabel: '02 / COMPETENZE',
    skillsTitle: 'Strumenti e conoscenze.',
    skillsIntro:
      'Un insieme di competenze tecniche costruite attraverso formazione, pratica e sperimentazione.',
    aboutLabel: '03 / PROFILO',
    aboutTitle: 'Un approccio pratico alla tecnologia.',
    aboutText:
      'Mi interessa comprendere come funzionano le cose, individuare problemi e trovare soluzioni. Il mio percorso combina esperienza pratica con hardware, progettazione CAD e sviluppo software.',
    contactLabel: '04 / CONTATTI',
    contactTitle: 'Parliamo di progetti.',
    contactText:
      'Sono interessato a nuove opportunità professionali e collaborazioni in ambito tecnico.',
    contactButton: 'Contattami',
    footer: 'Progettato e sviluppato con React + TypeScript.',
    projects: [
      {
        number: '001',
        title: 'Home Server',
        category: 'SYSTEMS & INFRASTRUCTURE',
        description:
          'Progettazione e configurazione di un server domestico per servizi multimediali e gestione dello storage.',
        status: 'IN SVILUPPO',
        icon: Server,
        tags: ['Linux', 'Hardware', 'Networking'],
      },
      {
        number: '002',
        title: 'Game Development',
        category: 'SOFTWARE DEVELOPMENT',
        description:
          'Sviluppo di un gioco 2D con Godot, logiche di gioco, gestione delle entità e generazione procedurale.',
        status: 'IN SVILUPPO',
        icon: Code2,
        tags: ['Godot', 'GDScript', 'Game Logic'],
      },
      {
        number: '003',
        title: 'CAD & Design',
        category: 'TECHNICAL DESIGN',
        description:
          'Modellazione tridimensionale, progettazione di componenti e prototipazione.',
        status: 'DOCUMENTAZIONE',
        icon: Box,
        tags: ['SolidWorks', 'FreeCAD', '3D Printing'],
      },
      {
        number: '004',
        title: 'Web Applications',
        category: 'WEB DEVELOPMENT',
        description:
          'Applicazioni web moderne con interfacce responsive e gestione dei dati.',
        status: 'IN PIANIFICAZIONE',
        icon: Globe,
        tags: ['React', 'TypeScript', 'CSS'],
      },
      {
        number: '005',
        title: 'Local AI',
        category: 'AI & AUTOMATION',
        description:
          'Sperimentazione con modelli linguistici locali, API e automazione di processi.',
        status: 'SPERIMENTALE',
        icon: Cpu,
        tags: ['LLM', 'Python', 'API'],
      },
    ],
    skills: [
      {
        icon: Code2,
        title: 'Software Development',
        items: 'HTML · CSS · JavaScript · React · TypeScript',
      },
      {
        icon: Server,
        title: 'IT & Infrastructure',
        items: 'Hardware · Windows · Linux · Networking',
      },
      {
        icon: Box,
        title: 'CAD & Manufacturing',
        items: 'SolidWorks · AutoCAD · FreeCAD · 3D Printing',
      },
      {
        icon: Terminal,
        title: 'AI & Automation',
        items: 'Python · Local LLM · APIs · Scripting',
      },
    ],
  },
  en: {
    nav: ['Projects', 'Skills', 'About', 'Contact'],
    availability: 'Open to professional opportunities',
    eyebrow: 'TECHNICAL PROFILE / 2026',
    title: 'Understanding systems.',
    titleAccent: 'Building solutions.',
    intro:
      'A multidisciplinary approach to technology, combining software development, IT infrastructure and technical design.',
    explore: 'Explore projects',
    profile: 'About me',
    projectsLabel: '01 / SELECTED WORK',
    projectsTitle: 'Practical projects.',
    projectsIntro:
      'Experiments, systems and applications developed to turn ideas into working solutions.',
    skillsLabel: '02 / SKILLS',
    skillsTitle: 'Tools and knowledge.',
    skillsIntro:
      'A collection of technical skills developed through education, practice and experimentation.',
    aboutLabel: '03 / PROFILE',
    aboutTitle: 'A practical approach to technology.',
    aboutText:
      'I enjoy understanding how things work, identifying problems and finding solutions. My background combines hands-on hardware experience, CAD design and software development.',
    contactLabel: '04 / CONTACT',
    contactTitle: "Let's discuss projects.",
    contactText:
      'Interested in new professional opportunities and technical collaborations.',
    contactButton: 'Get in touch',
    footer: 'Designed and developed with React + TypeScript.',
    projects: [
      {
        number: '001',
        title: 'Home Server',
        category: 'SYSTEMS & INFRASTRUCTURE',
        description:
          'Design and configuration of a home server for media services and storage management.',
        status: 'IN PROGRESS',
        icon: Server,
        tags: ['Linux', 'Hardware', 'Networking'],
      },
      {
        number: '002',
        title: 'Game Development',
        category: 'SOFTWARE DEVELOPMENT',
        description:
          'Development of a 2D game with Godot, game logic, entity management and procedural generation.',
        status: 'IN PROGRESS',
        icon: Code2,
        tags: ['Godot', 'GDScript', 'Game Logic'],
      },
      {
        number: '003',
        title: 'CAD & Design',
        category: 'TECHNICAL DESIGN',
        description:
          '3D modelling, component design and prototyping.',
        status: 'DOCUMENTATION',
        icon: Box,
        tags: ['SolidWorks', 'FreeCAD', '3D Printing'],
      },
      {
        number: '004',
        title: 'Web Applications',
        category: 'WEB DEVELOPMENT',
        description:
          'Modern web applications with responsive interfaces and data management.',
        status: 'PLANNED',
        icon: Globe,
        tags: ['React', 'TypeScript', 'CSS'],
      },
      {
        number: '005',
        title: 'Local AI',
        category: 'AI & AUTOMATION',
        description:
          'Experimentation with local language models, APIs and process automation.',
        status: 'EXPERIMENTAL',
        icon: Cpu,
        tags: ['LLM', 'Python', 'API'],
      },
    ],
    skills: [
      {
        icon: Code2,
        title: 'Software Development',
        items: 'HTML · CSS · JavaScript · React · TypeScript',
      },
      {
        icon: Server,
        title: 'IT & Infrastructure',
        items: 'Hardware · Windows · Linux · Networking',
      },
      {
        icon: Box,
        title: 'CAD & Manufacturing',
        items: 'SolidWorks · AutoCAD · FreeCAD · 3D Printing',
      },
      {
        icon: Terminal,
        title: 'AI & Automation',
        items: 'Python · Local LLM · APIs · Scripting',
      },
    ],
  },
}