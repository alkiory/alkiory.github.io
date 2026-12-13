import type { Role } from '../content'

export const en = {
  meta: {
    title: 'Alkiory — Sergio Campbell, Senior Fullstack Developer',
    description:
      'Portfolio of Sergio Campbell (Alkiory): senior fullstack developer crafting scalable React, TypeScript and Node.js products, leading teams and writing about the craft.',
  },
  a11y: { skip: 'Skip to content' },
  notFound: {
    metaTitle: 'Page not found',
    eyebrow: 'Off the map',
    title: 'This page is not on the map',
    description: 'The road you followed leads nowhere. Return to the guild and choose another path.',
    home: 'Back to home',
  },
  nav: { '/': 'Home', '/portfolio': 'Portfolio', '/blog': 'Blog', '/about': 'About', '/contact': 'Contact' },
  places: {
    '/': 'Fittoa Region',
    '/about': 'Buena Village',
    '/portfolio': 'Ranoa University of Magic',
    '/blog': 'Library of Sharia',
    '/contact': "Adventurers' Guild",
  },
  header: {
    homeAria: 'Alkiory — home',
    mainNav: 'Main',
    mobileNav: 'Mobile',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    tongueOn: 'Human Tongue',
    tongueOff: 'Common',
    switchTo: 'Switch language to',
  },
  teleport: { to: 'Teleporting to' },
  hero: {
    role: 'Senior Fullstack Developer',
    first: 'Sergio',
    last: 'Campbell',
    intro:
      'I turn tangled requirements into clear, scalable products. Clean code, empathy and a constant drive to learn — the ingredients behind every incantation I ship.',
    primary: 'Open the grimoire',
    secondary: 'Send a missive',
    emblemAlt: 'Alkiory emblem: a staff and quill forming the letter A inside a golden magic circle',
    stats: [
      { value: '9+', label: 'years since the first incantation' },
      { value: '10', label: 'spells in the grimoire' },
      { value: '17', label: 'scrolls written' },
    ],
  },
  pillars: {
    eyebrow: 'Three schools of craft',
    title: 'How I work',
    description: 'Like any mage worth their staff, I practice more than one school — and the magic is in combining them.',
    items: [
      {
        title: 'Fullstack',
        school: 'Water school',
        body: 'I adapt to any tech challenge by relying on strong fundamentals. I dive deep into documentation — and if it is missing, I write it on the fly so progress never stops.',
      },
      {
        title: 'Team Leader',
        school: 'Healing school',
        body: 'Great projects are driven by great teams. I foster a collaborative environment where we build whatever architecture the product demands, from the ground up.',
      },
      {
        title: 'Strategy Minded',
        school: 'Summoning school',
        body: 'I approach challenges with a big-picture focus while sharing knowledge — designing with an “all for one and one for all” mindset that multiplies the whole team’s impact.',
      },
    ],
  },
  featured: { eyebrow: 'From the grimoire', title: 'Selected spells', all: 'All projects' },
  journey: {
    eyebrow: 'The long road',
    title: 'A decade of building, leading and learning',
    body: 'From .NET enterprise tools to leading React and Next.js teams — every stop on the road taught a new school of the craft.',
    cta: 'Read the full chronicle',
  },
  latest: { eyebrow: 'The library', title: 'Latest scrolls', cta: 'All articles' },
  card: { spell: 'Spell', tech: 'Technologies' },
  portfolio: {
    metaTitle: 'Portfolio',
    metaDescription: 'Ten projects by Sergio Campbell — desktop, mobile, web, data visualization and self-hosted tooling.',
    eyebrow: 'The grimoire',
    title: 'Portfolio',
    description:
      'Every project is a spell: a problem, a constraint and the incantation that finally worked. Pick one to read the full write-up.',
    back: 'Back to projects',
    stack: 'Stack',
    moreProjects: 'More projects',
    previous: 'Previous project',
    next: 'Next project',
    author:
      'I built these projects end to end: design, code, deploy and the times I had to start over. If you want the technical detail, open the case.',
  },
  blog: {
    metaTitle: 'Blog',
    topics: 'Topics',
    taggedWith: 'Notes on',
    tagIntro: 'Every note tagged with this topic, newest first.',
    metaDescription: 'Essays on architecture, performance, AI-assisted coding, team culture and wellbeing in software.',
    eyebrow: 'The library',
    title: 'Scrolls & essays',
    description:
      'Notes on architecture, performance, teams and the humans behind the code — written down so the next traveler finds the road a little easier.',
    back: 'Back to the logbook',
    readingTime: 'min read',
    onThisPage: 'On this page',
    related: 'Keep reading',
    moreNotes: 'More notes',
    previous: 'Previous note',
    next: 'Next note',
    author:
      'I keep this logbook to sort out what I learn while building software. If a note helped you, write to me and we can keep the conversation going.',
  },
  about: {
    metaTitle: 'About',
    metaDescription: 'The chronicle of Sergio Campbell: experience, toolkit, education and certifications.',
    eyebrow: 'The traveler',
    title: 'About me',
    description:
      'Senior fullstack developer from Colombia. I lead frontend teams, design architectures that age well and keep a notebook of everything I learn along the way.',
    facts: [
      { label: 'Based in', value: 'Colombia · Remote' },
      { label: 'Main schools', value: 'React · TypeScript · Node.js' },
      { label: 'Currently', value: 'Freelance · open to quests' },
    ],
    chronicleEyebrow: 'The chronicle',
    chronicleTitle: 'Experience',
    turningPoint: 'Turning point',
    toolkitEyebrow: 'Spellbook',
    toolkitTitle: 'Toolkit',
    toolkitDescription: 'The tools I reach for every day. Mastery is measured in shipped products, not in levels.',
    groups: { frontend: 'Frontend', backend: 'Backend', testing: 'Testing & QA', devops: 'DevOps & Cloud' },
    softEyebrow: 'Beyond the code',
    softTitle: 'How I show up for a team',
    credentialsEyebrow: 'Academy & guild',
    credentialsTitle: 'Education and certification',
    languagesTitle: 'Languages',
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'B2 · Upper-intermediate' },
    ],
    hiddenLanguage: { name: 'Demon God Tongue', level: 'Still studying' },
    guildBadge: 'Guild badge',
    certIssuer: 'IBM · Professional Certificate',
    certDate: 'Sept. 2026',
    verify: 'Verify certificate',
  },
  contact: {
    metaTitle: 'Contact',
    metaDescription: 'Get in touch with Sergio Campbell for fullstack, frontend leadership or architecture work.',
    eyebrow: "Adventurers' guild",
    title: "Let's build something together",
    description:
      'Have a quest that needs a fullstack party member, a frontend lead or a second opinion on architecture? Send word — replies travel faster than any guild courier.',
    email: 'Email',
    emblemAlt: 'Alkiory emblem',
  },
  footer: {
    blurb: 'Portfolio of Sergio Campbell — fullstack developer, team lead and lifelong apprentice of the craft.',
    hidden: 'I will live this life seriously, without regrets.',
    wayfinding: 'Wayfinding',
    correspondence: 'Correspondence',
    inscribed: 'Inscribed somewhere in the Six-Faced World',
  },
  eggs: {
    logo: [
      'The sigil hums. A voice whispers: “This time, I will live without regrets.”',
      'Teleportation failed. You are still here, which is fine.',
      'Roxy grades this entrance: “B+. Practice the incantation.”',
    ],
  },
  experience: [
    {
      period: 'Oct 2018 — Present',
      title: 'Senior Fullstack Developer',
      company: 'Freelance',
      turningPoint: true,
      summary:
        'Independent fullstack development with React, Angular and modern stacks, focused on scalable architecture, user-centered design and front–backend integrations.',
      points: [
        'Delivered scalable, user-friendly solutions with React, Angular, Git and GitHub.',
        'Improved software architecture and design across the full SDLC.',
        'Built responsive web and mobile features with React and Redux.',
        'Bridged marketing and IT, integrating frontend assets with backend systems.',
        'Applied Azure DevOps best practices to cloud administration workflows.',
      ],
    },
    {
      period: 'Jul 2025 — Jun 2026',
      title: 'Senior Frontend Developer',
      company: 'CAS Training',
      summary:
        'Corporate frontend with React, TypeScript and Tailwind on Turborepo monorepos; Vitest testing, Zod-backed validation and optimized pipelines.',
      points: [
        'Complex React + TypeScript components with Redux and Hooks.',
        'Vitest suites plus static analysis and security with SonarQube and Fortify.',
        'High-fidelity Tailwind UIs translated from Figma.',
        'Turborepo + PNPM monorepos with full i18n.',
        'Zod schema validation guarding backend integrations.',
      ],
    },
    {
      period: 'Aug 2024 — Feb 2025',
      title: 'Senior Frontend Developer',
      company: 'Exelia',
      summary:
        'React/TypeScript frontend with real-time data flows; +25% efficiency via React Query and improved reliability with PM2 supervision.',
      points: [
        'React + TypeScript frontend built from Figma designs.',
        'Real-time data with React Query and context: +25% query efficiency.',
        'Continuous PM2 monitoring across staging and production.',
      ],
    },
    {
      period: 'Jan 2024 — Jul 2024',
      title: 'Senior Frontend Developer',
      company: 'Bchange',
      summary:
        'Frontend leadership with React/TypeScript on AWS; +15% user satisfaction and +25% reliability, using generative AI tooling to ship faster.',
      points: [
        'Coordinated dev teams to deliver on time.',
        'Maintenance and scalability work: +25% system reliability.',
        'AWS deployments and operations with uptime guarantees.',
      ],
    },
    {
      period: 'Dec 2022 — Dec 2023',
      title: 'Senior Frontend Developer',
      company: 'Evolution Code',
      summary:
        'Tech lead with React, Next.js and TypeScript; team mentoring and automated commit pipelines that cut cycle time by 20%.',
      points: [
        'Multi-project team leadership within budget and schedule.',
        'Husky + Jest commit pipelines: −20% cycle time.',
        'Continuous process improvements and client-driven innovation.',
      ],
    },
    {
      period: 'Jun 2022 — Mar 2023',
      title: 'Frontend Developer',
      summary: 'Agile frontend with Angular and React on AWS, translating Figma into cross-platform interfaces.',
      points: [
        'Cross-functional work with sales, CX and design.',
        'Cross-platform features in Angular and React.',
        'AWS + Node.js practices for internal scalability.',
      ],
    },
    {
      period: 'Feb 2022 — Jun 2022',
      title: 'Implementation Leader',
      company: 'Devitech',
      summary: 'Implementation lead for Node.js services with PM2, managing fullstack squads and APIs under SCRUM.',
      points: [
        'Modular Node.js backend deployments with PM2.',
        'Fullstack squad management across Node, TS and React.',
        'API route and service design for seamless integration.',
      ],
    },
    {
      period: 'Nov 2021 — Feb 2022',
      title: 'Fullstack Developer',
      summary: 'React, Node.js and TypeScript; legacy refactor that reduced operating costs by 20%.',
      points: ['Legacy codebase modernization: −20% operating costs.', 'In-situ field testing of performance.'],
    },
    {
      period: 'Jul 2017 — Dec 2017',
      title: 'Technical Programmer',
      company: 'ITA SA',
      summary: '.NET MVC apps, BI tooling and CI pipelines in a SQL Server enterprise environment.',
      points: ['BI apps to capture business metrics.', 'CI pipelines that simplified deployments.'],
    },
  ] as Role[],
  softSkills: [
    { title: 'Hands-on leadership', body: 'I guide teams toward robust solutions without losing sight of the people. I ask before I impose, and I celebrate small wins as much as big ones.' },
    { title: 'Genuine collaboration', body: 'Great products are born from great teams — from the first architecture sketch to the last line of code.' },
    { title: 'Clear communication', body: 'I document what I discover and translate technical complexity into actionable conversations.' },
    { title: 'Initiative with purpose', body: 'I see gaps, name them and propose a path — and I know when it is worth pausing to recalibrate.' },
    { title: 'Active listening', body: 'Listening first is how I uncover real constraints, unspoken risks and needs that never make it onto the board.' },
    { title: 'Everyday empathy', body: 'Software is for people. I treat teammates and users with the same curiosity and respect.' },
  ],
  education: [
    {
      title: 'Software Development Technologist',
      school: 'Universidad Politécnico de la Costa Atlántica',
      years: '2014 — 2020',
      body: 'Software architecture, distributed systems and web engineering.',
    },
    {
      title: 'Software Development Technician',
      school: 'SENA Colombo Alemán',
      years: '2011 — 2013',
      body: 'Backend foundations, databases and agile practices.',
    },
  ],
}
