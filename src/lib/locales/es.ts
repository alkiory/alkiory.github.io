import type { en } from './en'

export const es: typeof en = {
  meta: {
    title: 'Alkiory — Sergio Campbell, Desarrollador Fullstack Senior',
    description:
      'Portafolio de Sergio Campbell (Alkiory): desarrollador fullstack senior que crea productos escalables con React, TypeScript y Node.js, lidera equipos y escribe sobre el oficio.',
  },
  a11y: { skip: 'Saltar al contenido' },
  notFound: {
    metaTitle: 'Página no encontrada',
    eyebrow: 'Fuera del mapa',
    title: 'Esta página no está en el mapa',
    description: 'El camino que seguiste no lleva a ningún lado. Vuelve al gremio y elige otra ruta.',
    home: 'Volver al inicio',
  },
  nav: { '/': 'Inicio', '/portfolio': 'Portafolio', '/blog': 'Blog', '/about': 'Sobre mí', '/contact': 'Contacto' },
  places: {
    '/': 'Región de Fittoa',
    '/about': 'Aldea Buena',
    '/portfolio': 'Universidad de Magia de Ranoa',
    '/blog': 'Biblioteca de Sharia',
    '/contact': 'Gremio de Aventureros',
  },
  header: {
    homeAria: 'Alkiory — inicio',
    mainNav: 'Principal',
    mobileNav: 'Móvil',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    tongueOn: 'Lengua Humana',
    tongueOff: 'Común',
    switchTo: 'Cambiar idioma a',
  },
  teleport: { to: 'Teletransportando a' },
  hero: {
    role: 'Desarrollador Fullstack Senior',
    first: 'Sergio',
    last: 'Campbell',
    intro:
      'Convierto requisitos enredados en productos claros y escalables. Código limpio, empatía y ganas constantes de aprender: los ingredientes de cada conjuro que entrego.',
    primary: 'Abrir el grimorio',
    secondary: 'Enviar un mensaje',
    emblemAlt: 'Emblema de Alkiory: un bastón y una pluma que forman la letra A dentro de un círculo mágico dorado',
    stats: [
      { value: '9+', label: 'años desde el primer conjuro' },
      { value: '10', label: 'hechizos en el grimorio' },
      { value: '17', label: 'pergaminos escritos' },
    ],
  },
  pillars: {
    eyebrow: 'Tres escuelas del oficio',
    title: 'Cómo trabajo',
    description: 'Como todo mago que se respete, practico más de una escuela, y la magia está en combinarlas.',
    items: [
      {
        title: 'Fullstack',
        school: 'Escuela de agua',
        body: 'Me adapto a cualquier reto técnico apoyándome en fundamentos sólidos. Me sumerjo en la documentación y, si no existe, la escribo sobre la marcha para que el avance nunca se detenga.',
      },
      {
        title: 'Líder de equipo',
        school: 'Escuela de sanación',
        body: 'Los grandes proyectos nacen de grandes equipos. Fomento un ambiente colaborativo donde construimos desde cero la arquitectura que el producto necesite.',
      },
      {
        title: 'Mente estratégica',
        school: 'Escuela de invocación',
        body: 'Abordo los retos con visión global y compartiendo conocimiento: diseño con la mentalidad de “todos para uno y uno para todos” que multiplica el impacto del equipo.',
      },
    ],
  },
  featured: { eyebrow: 'Del grimorio', title: 'Hechizos destacados', all: 'Todos los proyectos' },
  journey: {
    eyebrow: 'El largo camino',
    title: 'Una década construyendo, liderando y aprendiendo',
    body: 'De herramientas empresariales en .NET a liderar equipos de React y Next.js: cada parada del camino me enseñó una nueva escuela del oficio.',
    cta: 'Leer la crónica completa',
  },
  latest: { eyebrow: 'La biblioteca', title: 'Últimos pergaminos', cta: 'Todos los artículos' },
  card: { spell: 'Hechizo', tech: 'Tecnologías' },
  portfolio: {
    metaTitle: 'Portafolio',
    metaDescription: 'Diez proyectos de Sergio Campbell: escritorio, móvil, web, visualización de datos y herramientas self-hosted.',
    eyebrow: 'El grimorio',
    title: 'Portafolio',
    description:
      'Cada proyecto es un hechizo: un problema, una restricción y el conjuro que finalmente funcionó. Elige uno para leer el caso completo.',
    back: 'Volver a proyectos',
    stack: 'Stack',
    moreProjects: 'Más proyectos',
    previous: 'Proyecto anterior',
    next: 'Proyecto siguiente',
    author:
      'Los proyectos de esta lista son míos de punta a punta: diseño, código, despliegue y las veces que tuve que volver a empezar. Si quieres ver el detalle técnico, abre la ficha.',
  },
  blog: {
    metaTitle: 'Blog',
    topics: 'Temas',
    taggedWith: 'Notas sobre',
    tagIntro: 'Todas las notas marcadas con este tema, de la más reciente a la más antigua.',
    metaDescription: 'Ensayos sobre arquitectura, rendimiento, programación asistida por IA, cultura de equipo y bienestar en el software.',
    eyebrow: 'La biblioteca',
    title: 'Pergaminos y ensayos',
    description:
      'Notas sobre arquitectura, rendimiento, equipos y las personas detrás del código, escritas para que el próximo viajero encuentre el camino un poco más fácil.',
    back: 'Volver a la bitácora',
    readingTime: 'min de lectura',
    onThisPage: 'En esta página',
    related: 'Sigue leyendo',
    moreNotes: 'Más notas',
    previous: 'Nota anterior',
    next: 'Nota siguiente',
    author:
      'Escribo esta bitácora para ordenar lo que aprendo construyendo software. Si una nota te sirvió, escríbeme y seguimos la conversación.',
  },
  about: {
    metaTitle: 'Sobre mí',
    metaDescription: 'La crónica de Sergio Campbell: experiencia, herramientas, formación y certificaciones.',
    eyebrow: 'El viajero',
    title: 'Sobre mí',
    description:
      'Desarrollador fullstack senior de Colombia. Lidero equipos frontend, diseño arquitecturas que envejecen bien y llevo un cuaderno con todo lo que aprendo en el camino.',
    facts: [
      { label: 'Desde', value: 'Colombia · Remoto' },
      { label: 'Escuelas principales', value: 'React · TypeScript · Node.js' },
      { label: 'Actualmente', value: 'Freelance · abierto a misiones' },
    ],
    chronicleEyebrow: 'La crónica',
    chronicleTitle: 'Experiencia',
    turningPoint: 'Punto de inflexión',
    toolkitEyebrow: 'Libro de hechizos',
    toolkitTitle: 'Herramientas',
    toolkitDescription: 'Las herramientas que uso a diario. El dominio se mide en productos entregados, no en niveles.',
    groups: { frontend: 'Frontend', backend: 'Backend', testing: 'Testing y QA', devops: 'DevOps y Cloud' },
    softEyebrow: 'Más allá del código',
    softTitle: 'Cómo aporto a un equipo',
    credentialsEyebrow: 'Academia y gremio',
    credentialsTitle: 'Formación y certificación',
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'B2 · Intermedio alto' },
    ],
    hiddenLanguage: { name: 'Lengua del Dios Demonio', level: 'Aún estudiando' },
    guildBadge: 'Insignia del gremio',
    certIssuer: 'IBM · Certificado profesional',
    certDate: 'Sept. 2026',
    verify: 'Verificar certificado',
  },
  contact: {
    metaTitle: 'Contacto',
    metaDescription: 'Contacta a Sergio Campbell para trabajos fullstack, liderazgo frontend o arquitectura.',
    eyebrow: 'Gremio de aventureros',
    title: 'Construyamos algo juntos',
    description:
      '¿Tienes una misión que necesita un miembro fullstack, un líder frontend o una segunda opinión sobre arquitectura? Envía un mensaje: las respuestas viajan más rápido que cualquier mensajero del gremio.',
    email: 'Correo',
    emblemAlt: 'Emblema de Alkiory',
  },
  footer: {
    blurb: 'Portafolio de Sergio Campbell: desarrollador fullstack, líder de equipo y eterno aprendiz del oficio.',
    hidden: 'Viviré esta vida en serio, sin arrepentimientos.',
    wayfinding: 'Rutas',
    correspondence: 'Correspondencia',
    inscribed: 'Inscrito en algún lugar del Mundo de las Seis Caras',
  },
  eggs: {
    logo: [
      'El sello vibra. Una voz susurra: «Esta vez viviré sin arrepentimientos».',
      'La teletransportación falló. Sigues aquí, y eso está bien.',
      'Roxy califica esta entrada: «B+. Practica el conjuro».',
    ],
  },
  experience: [
    {
      period: 'Oct 2018 — Actualidad',
      title: 'Desarrollador Fullstack Senior',
      company: 'Freelance',
      turningPoint: true,
      summary:
        'Desarrollo fullstack independiente con React, Angular y stacks modernos, enfocado en arquitectura escalable, diseño centrado en el usuario e integraciones front–back.',
      points: [
        'Soluciones escalables y fáciles de usar con React, Angular, Git y GitHub.',
        'Mejora de la arquitectura y el diseño de software en todo el ciclo de vida.',
        'Funcionalidades web y móviles responsivas con React y Redux.',
        'Puente entre marketing y TI, integrando recursos frontend con sistemas backend.',
        'Buenas prácticas de Azure DevOps en flujos de administración cloud.',
      ],
    },
    {
      period: 'Jul 2025 — Jun 2026',
      title: 'Desarrollador Frontend Senior',
      company: 'CAS Training',
      summary:
        'Frontend corporativo con React, TypeScript y Tailwind en monorepos Turborepo; testing con Vitest, validación con Zod y pipelines optimizados.',
      points: [
        'Componentes complejos de React + TypeScript con Redux y Hooks.',
        'Suites de Vitest más análisis estático y seguridad con SonarQube y Fortify.',
        'Interfaces Tailwind de alta fidelidad a partir de Figma.',
        'Monorepos Turborepo + PNPM con i18n completo.',
        'Validación de esquemas con Zod protegiendo las integraciones backend.',
      ],
    },
    {
      period: 'Ago 2024 — Feb 2025',
      title: 'Desarrollador Frontend Senior',
      company: 'Exelia',
      summary:
        'Frontend React/TypeScript con flujos de datos en tiempo real; +25% de eficiencia con React Query y mayor fiabilidad con supervisión PM2.',
      points: [
        'Frontend React + TypeScript construido desde diseños de Figma.',
        'Datos en tiempo real con React Query y context: +25% de eficiencia en consultas.',
        'Monitoreo continuo con PM2 en staging y producción.',
      ],
    },
    {
      period: 'Ene 2024 — Jul 2024',
      title: 'Desarrollador Frontend Senior',
      company: 'Bchange',
      summary:
        'Liderazgo frontend con React/TypeScript en AWS; +15% de satisfacción de usuarios y +25% de fiabilidad, usando IA generativa para entregar más rápido.',
      points: [
        'Coordinación de equipos para entregar a tiempo.',
        'Mantenimiento y escalabilidad: +25% de fiabilidad del sistema.',
        'Despliegues y operación en AWS con garantías de disponibilidad.',
      ],
    },
    {
      period: 'Dic 2022 — Dic 2023',
      title: 'Desarrollador Frontend Senior',
      company: 'Evolution Code',
      summary:
        'Líder técnico con React, Next.js y TypeScript; mentoría del equipo y pipelines de commits automatizados que redujeron el ciclo un 20%.',
      points: [
        'Liderazgo multiproyecto dentro de presupuesto y plazos.',
        'Pipelines de commits con Husky + Jest: −20% de tiempo de ciclo.',
        'Mejora continua de procesos e innovación guiada por el cliente.',
      ],
    },
    {
      period: 'Jun 2022 — Mar 2023',
      title: 'Desarrollador Frontend',
      summary: 'Frontend ágil con Angular y React en AWS, llevando Figma a interfaces multiplataforma.',
      points: [
        'Trabajo multidisciplinario con ventas, CX y diseño.',
        'Funcionalidades multiplataforma en Angular y React.',
        'Prácticas de AWS + Node.js para escalabilidad interna.',
      ],
    },
    {
      period: 'Feb 2022 — Jun 2022',
      title: 'Líder de Implementación',
      company: 'Devitech',
      summary: 'Líder de implementación de servicios Node.js con PM2, gestionando squads fullstack y APIs bajo SCRUM.',
      points: [
        'Despliegues modulares de backend Node.js con PM2.',
        'Gestión de squads fullstack en Node, TS y React.',
        'Diseño de rutas de API y servicios para una integración fluida.',
      ],
    },
    {
      period: 'Nov 2021 — Feb 2022',
      title: 'Desarrollador Fullstack',
      summary: 'React, Node.js y TypeScript; refactor de código legado que redujo los costos operativos un 20%.',
      points: ['Modernización de código legado: −20% de costos operativos.', 'Pruebas de rendimiento en sitio.'],
    },
    {
      period: 'Jul 2017 — Dic 2017',
      title: 'Programador Técnico',
      company: 'ITA SA',
      summary: 'Apps .NET MVC, herramientas de BI y pipelines de CI en un entorno empresarial con SQL Server.',
      points: ['Apps de BI para capturar métricas de negocio.', 'Pipelines de CI que simplificaron los despliegues.'],
    },
  ],
  softSkills: [
    { title: 'Liderazgo cercano', body: 'Guío a los equipos hacia soluciones robustas sin perder de vista a las personas. Pregunto antes de imponer y celebro las pequeñas victorias tanto como las grandes.' },
    { title: 'Colaboración genuina', body: 'Los grandes productos nacen de grandes equipos, desde el primer boceto de arquitectura hasta la última línea de código.' },
    { title: 'Comunicación clara', body: 'Documento lo que descubro y traduzco la complejidad técnica en conversaciones accionables.' },
    { title: 'Iniciativa con propósito', body: 'Veo los vacíos, los nombro y propongo un camino, y sé cuándo vale la pena pausar para recalibrar.' },
    { title: 'Escucha activa', body: 'Escuchar primero es como descubro las restricciones reales, los riesgos no dichos y las necesidades que nunca llegan al tablero.' },
    { title: 'Empatía diaria', body: 'El software es para personas. Trato a compañeros y usuarios con la misma curiosidad y respeto.' },
  ],
  education: [
    {
      title: 'Tecnólogo en Desarrollo de Software',
      school: 'Universidad Politécnico de la Costa Atlántica',
      years: '2014 — 2020',
      body: 'Arquitectura de software, sistemas distribuidos e ingeniería web.',
    },
    {
      title: 'Técnico en Desarrollo de Software',
      school: 'SENA Colombo Alemán',
      years: '2011 — 2013',
      body: 'Fundamentos de backend, bases de datos y prácticas ágiles.',
    },
  ],
}
