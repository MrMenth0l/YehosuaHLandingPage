import type {
  AchievementItem,
  ContactLink,
  EducationItem,
  ExperienceItem,
  Locale,
  Profile,
  SkillGroup,
} from "@/lib/types";

export const navigation = {
  en: [
    { href: "/en", label: "Home" },
    { href: "/en/projects", label: "Work" },
    { href: "/en/resume", label: "Resume" },
    { href: "/en/contact", label: "Contact" },
  ],
  es: [
    { href: "/es", label: "Inicio" },
    { href: "/es/projects", label: "Trabajo" },
    { href: "/es/resume", label: "CV" },
    { href: "/es/contact", label: "Contacto" },
  ],
} satisfies Record<Locale, { href: string; label: string }[]>;

export const siteCopy = {
  en: {
    localeName: "English",
    switchLabel: "Cambiar a espanol",
    hero: {
      eyebrow: "Engineering portfolio | Guatemala City",
      title: "Backend systems, native product foundations, and data workflows presented with evidence before claims.",
      description:
        "This site is built for technical reviewers, founders, and collaborators who need a fast read on how I think, what I build, and whether the work holds up under closer inspection.",
      primaryCta: "Open work index",
      secondaryCta: "Review selected work",
      tertiaryCta: "View resume",
      githubCta: "GitHub",
    },
    proof: {
      eyebrow: "Positioning",
      title: "A bilingual engineering profile shaped around execution quality, system clarity, and controlled range.",
      description:
        "The strongest signal is not breadth by itself. It is the ability to move across backend, native, data, and web layers while keeping the implementation coherent, reviewable, and useful to the people who inherit it.",
      stats: [
        { value: "4", label: "flagship case studies built for close review" },
        { value: "EN / ES", label: "core experience maintained in both languages" },
        { value: "Native + Backend", label: "current product direction across app and service layers" },
        { value: "Public Work", label: "projects, GitHub trail, and structured resume all accessible" },
      ],
    },
    capability: {
      eyebrow: "Capabilities",
      title: "The work is organized around evaluable engineering signals, not generic skill lists.",
      description:
        "Each area below exists to help a reviewer understand where the strongest judgment currently shows up and what kind of environment the work is best suited for.",
      pillars: [
        {
          title: "Backend systems",
          description: "APIs, ingestion flows, data boundaries, and service contracts that stay legible as scope grows.",
        },
        {
          title: "Native product foundations",
          description: "iOS work focused on vertical slices, persistence, analytics, and product structure that can support iteration.",
        },
        {
          title: "Interface discipline",
          description: "Web and product surfaces built with attention to state handling, information hierarchy, and review speed.",
        },
      ],
    },
    flagship: {
      eyebrow: "Selected Work",
      title: "Selected projects built to show decisions, tradeoffs, and implementation standards.",
      description:
        "These are the projects worth reading first if the goal is to understand judgment rather than just stack familiarity.",
    },
    spotlight: {
      eyebrow: "Current Work",
      title: "Recent projects showing the current operating direction.",
      description:
        "The most recent builds lean further into native product architecture, current site development, and interface systems with clearer information control.",
    },
    archivePreview: {
      eyebrow: "Archive",
      title: "The wider body of work remains available without diluting the strongest proof.",
      description:
        "Course projects, experiments, and earlier foundations still matter for context. They stay visible, but they no longer lead the story.",
      cta: "Open full work index",
    },
    workChapter: {
      eyebrow: "Work",
      title: "Start with the strongest case studies, then move outward into current direction and broader evidence.",
      description:
        "The site is structured for progressive review: strongest proof first, then current momentum, then the rest of the catalog when wider context matters.",
      primaryCta: "Open full work index",
    },
    background: {
      eyebrow: "Credibility",
      title: "Context that helps a reviewer verify seriousness without interrupting the work itself.",
      description:
        "The projects carry most of the weight. This layer provides the supporting context: education, operating habits, tool range, and public-facing continuity.",
      educationTitle: "Education and experience",
      skillsTitle: "Skills and tools",
      resumeLabel: "Resume",
      resumeCta: "Open structured resume",
    },
    credibility: {
      eyebrow: "Close",
      title: "Once the evidence is clear, the next step should be straightforward.",
      description:
        "The ask is simple: if the work maps to what your team or project needs, use the strongest channel and continue from there.",
      focusTitle: "Current focus",
      resumeTitle: "Validation layer",
    },
    skills: {
      competenciesTitle: "Core competencies",
    },
    leadership: {
      title: "Leadership and community",
      leadershipTitle: "Leadership and involvement",
      communityTitle: "Community service",
    },
    contact: {
      eyebrow: "Contact",
      title: "Open to technical hiring conversations, selective collaborations, and teams that value clear implementation.",
      description:
        "If the work maps to what you are building or who you are hiring for, email remains the cleanest first step.",
      availabilityLabel: "Availability",
    },
    contactPage: {
      eyebrow: "Contact",
      title: "Built for direct, low-friction continuation once the work has earned attention.",
      description:
        "This page keeps the handoff simple: what kinds of conversations make sense, how to reach me, and where to validate the profile further if needed.",
      opportunitiesTitle: "Best-fit conversations",
      opportunities: [
        "Internship and junior engineering opportunities with strong technical mentorship",
        "Founder and operator conversations where product judgment and implementation clarity both matter",
        "Collaborations that benefit from bilingual communication and evidence-first execution",
      ],
      validationTitle: "Validation",
      validationDescription:
        "Resume, GitHub, selected case studies, and the broader work index remain available as follow-up layers after first contact.",
      primaryCta: "Send email",
      secondaryCta: "Review resume",
    },
    projectsPage: {
      eyebrow: "Work",
      title: "A structured review environment for selected case studies, current direction, and broader project history.",
      description:
        "Use this page when you want the full picture: strongest evidence first, current momentum second, and the larger archive only when extra context is useful.",
      searchLabel: "Search projects",
      searchPlaceholder: "Search by project name, language, or focus",
      tierLabel: "View",
      categoryLabel: "Category",
      resultLabel: "projects shown",
      emptyTitle: "No projects match these filters.",
      emptyDescription: "Try a broader search or clear one of the active filters.",
      githubCta: "GitHub",
      allCategoriesLabel: "All categories",
      fullViewHint: "Showing the full work index",
      tierDescriptions: {
        flagship:
          "Longer write-ups for the projects that best show judgment, tradeoffs, and implementation standards.",
        spotlight:
          "Recent work that reflects current direction across native, web, and product systems.",
        archive:
          "Additional projects that show breadth, coursework, and earlier foundations without leading the narrative.",
      },
      selectedTitle: "Selected case studies",
      selectedDescription:
        "Start here if the goal is to evaluate how the work is framed, structured, and carried through implementation.",
      currentTitle: "Current direction",
      currentDescription:
        "These recent projects show where the operating focus is moving now: product foundations, clearer interfaces, and tighter system boundaries.",
      archiveTitle: "Broader archive",
      archiveDescription:
        "The larger catalog stays searchable for reviewers who want more range, coursework context, or supporting evidence beyond the flagship set.",
      contactTitle: "If the work reads as a fit, continue directly.",
      contactDescription:
        "The strongest next step is still a straightforward one: review the resume if needed, then reach out through the clearest channel.",
      contactCta: "Open contact",
    },
    resumePage: {
      eyebrow: "Resume",
      title: "Background, experience, and technical range in a format built for fast review.",
      description:
        "Use the web version for the fastest read. The PDF stays available when a formal document is the better handoff.",
      previewLabel: "PDF",
      downloadLabel: "Download PDF",
      openLabel: "Open PDF",
      documentDescription:
        "The structured version is the faster review path. The PDF remains here when a formal file is more useful.",
      summaryTitle: "Review lens",
      summaryDescription:
        "This page is the factual counterpart to the portfolio: education, experience, tools, leadership, and a clean validation layer for technical review.",
      contactCta: "Open contact",
      sections: {
        educationLabel: "Education",
        educationTitle: "Education",
        skillsLabel: "Skills",
        skillsTitle: "Skills and tools",
        experienceLabel: "Experience",
        experienceTitle: "Experience",
        leadershipLabel: "Leadership and service",
        leadershipTitle: "Leadership and service",
      },
    },
    caseStudy: {
      backLabel: "Back to all projects",
      problemTitle: "Problem",
      approachTitle: "Approach",
      outcomesTitle: "Outcomes",
      moreLabel: "More projects",
      repoLabel: "Source",
      updatedLabel: "Updated",
      languageLabel: "Primary language",
      categoryLabel: "Category",
      stackLabel: "Stack",
      summaryTitle: "Project context",
      nextStepTitle: "Continue the review",
      notAvailableLabel: "n/a",
      githubCta: "Open on GitHub",
      moreProjectsCta: "All projects",
      contactCta: "Contact",
    },
    projectCard: {
      caseStudyCta: "Read case study",
      projectCta: "Open project",
      mixedStackLabel: "Mixed stack",
    },
    footer: {
      note: "Selected work first, broader evidence second, bilingual parity throughout, and enough structure to make technical review fast.",
    },
  },
  es: {
    localeName: "Espanol",
    switchLabel: "Switch to English",
    hero: {
      eyebrow: "Portafolio de ingenieria | Ciudad de Guatemala",
      title: "Sistemas backend, bases de producto nativo y flujos de datos presentados con evidencia antes que discurso.",
      description:
        "Este sitio esta hecho para revisores tecnicos, founders y colaboradores que necesitan una lectura rapida de como pienso, que construyo y si el trabajo aguanta una revision mas cercana.",
      primaryCta: "Abrir indice de trabajo",
      secondaryCta: "Revisar trabajo seleccionado",
      tertiaryCta: "Abrir CV",
      githubCta: "Perfil de GitHub",
    },
    proof: {
      eyebrow: "Posicionamiento",
      title: "Un perfil bilingue de ingenieria construido alrededor de calidad de ejecucion, claridad de sistemas y amplitud controlada.",
      description:
        "La senal mas fuerte no es solo amplitud. Es poder moverme entre backend, nativo, datos y web sin perder coherencia, facilidad de revision ni utilidad para quien hereda el sistema.",
      stats: [
        { value: "4", label: "casos de estudio principales listos para revision cercana" },
        { value: "EN / ES", label: "experiencia principal mantenida en ambos idiomas" },
        { value: "Nativo + Backend", label: "direccion actual entre app y capas de servicio" },
        { value: "Trabajo publico", label: "proyectos, rastro en GitHub y CV estructurado accesibles" },
      ],
    },
    capability: {
      eyebrow: "Capacidades",
      title: "El trabajo esta organizado alrededor de senales de ingenieria evaluables, no listas genericas de habilidades.",
      description:
        "Cada area existe para ayudar al revisor a entender donde aparece el juicio tecnico mas fuerte y para que tipo de entorno encaja mejor el trabajo.",
      pillars: [
        {
          title: "Sistemas backend",
          description: "APIs, flujos de ingestion, limites de datos y contratos de servicio que siguen siendo legibles cuando el alcance crece.",
        },
        {
          title: "Bases de producto nativo",
          description: "Trabajo en iOS enfocado en vertical slices, persistencia, analitica y estructura de producto que soporte iteracion.",
        },
        {
          title: "Disciplina de interfaz",
          description: "Superficies web y de producto construidas con atencion a estados, jerarquia de informacion y velocidad de revision.",
        },
      ],
    },
    flagship: {
      eyebrow: "Trabajo Seleccionado",
      title: "Proyectos seleccionados para mostrar decisiones, tradeoffs y estandar de implementacion.",
      description:
        "Empieza aqui si la meta es entender el criterio tecnico y no solo familiaridad con herramientas.",
    },
    spotlight: {
      eyebrow: "Trabajo Actual",
      title: "Proyectos recientes que muestran la direccion operativa actual.",
      description:
        "Lo mas reciente se mueve mas hacia arquitectura de producto nativo, desarrollo del sitio actual y sistemas de interfaz con mejor control de informacion.",
    },
    archivePreview: {
      eyebrow: "Archivo",
      title: "El resto del trabajo sigue disponible sin debilitar la prueba mas fuerte.",
      description:
        "Proyectos de curso, experimentos y fundamentos tempranos siguen importando para el contexto. Se mantienen visibles, pero ya no abren la historia.",
      cta: "Abrir indice completo",
    },
    workChapter: {
      eyebrow: "Trabajo",
      title: "Empieza por los casos de estudio mas fuertes y luego abre la direccion actual y la evidencia mas amplia.",
      description:
        "El sitio esta ordenado para una revision progresiva: primero la prueba mas fuerte, despues el impulso actual, y al final el resto del catalogo cuando hace falta mas contexto.",
      primaryCta: "Abrir indice completo",
    },
    background: {
      eyebrow: "Credibilidad",
      title: "Contexto que ayuda a verificar seriedad sin interrumpir el trabajo mismo.",
      description:
        "Los proyectos cargan con la mayor parte del peso. Esta capa agrega el contexto de soporte: educacion, forma de trabajo, rango de herramientas y continuidad publica.",
      educationTitle: "Educacion y experiencia",
      skillsTitle: "Habilidades y herramientas",
      resumeLabel: "CV",
      resumeCta: "Abrir CV estructurado",
    },
    credibility: {
      eyebrow: "Cierre",
      title: "Cuando la evidencia ya esta clara, el siguiente paso debe ser simple.",
      description:
        "La propuesta es directa: si el trabajo se parece a lo que tu equipo o proyecto necesita, usa el canal mas claro y continuamos desde ahi.",
      focusTitle: "Enfoque actual",
      resumeTitle: "Capa de validacion",
    },
    skills: {
      competenciesTitle: "Competencias clave",
    },
    leadership: {
      title: "Liderazgo y comunidad",
      leadershipTitle: "Liderazgo e involucramiento",
      communityTitle: "Servicio comunitario",
    },
    contact: {
      eyebrow: "Contacto",
      title: "Disponible para conversaciones tecnicas de contratacion, colaboraciones selectivas y equipos que valoran implementacion clara.",
      description:
        "Si el trabajo se parece a lo que estas construyendo o contratando, el correo sigue siendo la forma mas limpia de empezar.",
      availabilityLabel: "Disponibilidad",
    },
    contactPage: {
      eyebrow: "Contacto",
      title: "Hecho para una continuidad directa y sin friccion una vez que el trabajo ya gano atencion.",
      description:
        "Esta pagina deja simple el handoff: que tipos de conversacion tienen sentido, como contactarme y donde validar mas el perfil si hace falta.",
      opportunitiesTitle: "Conversaciones que encajan mejor",
      opportunities: [
        "Pasantias y roles junior de ingenieria con mentorship tecnico fuerte",
        "Conversaciones con founders y operadores donde importan tanto el criterio de producto como la claridad de implementacion",
        "Colaboraciones que se benefician de comunicacion bilingue y ejecucion basada en evidencia",
      ],
      validationTitle: "Validacion",
      validationDescription:
        "CV, GitHub, casos de estudio seleccionados y el indice completo de trabajo siguen disponibles como capas de seguimiento despues del primer contacto.",
      primaryCta: "Enviar correo",
      secondaryCta: "Revisar CV",
    },
    projectsPage: {
      eyebrow: "Trabajo",
      title: "Un entorno de revision estructurado para casos de estudio, direccion actual e historial mas amplio de proyectos.",
      description:
        "Usa esta pagina cuando quieras la vista completa: primero la evidencia mas fuerte, despues el impulso actual y al final el archivo mas grande solo cuando hace falta.",
      searchLabel: "Buscar proyectos",
      searchPlaceholder: "Busca por nombre, lenguaje o enfoque",
      tierLabel: "Vista",
      categoryLabel: "Categoria",
      resultLabel: "proyectos mostrados",
      emptyTitle: "Ningun proyecto coincide con estos filtros.",
      emptyDescription: "Prueba una busqueda mas amplia o limpia alguno de los filtros activos.",
      githubCta: "Abrir perfil de GitHub",
      allCategoriesLabel: "Todas las categorias",
      fullViewHint: "Mostrando el indice completo de trabajo",
      tierDescriptions: {
        flagship:
          "Write-ups mas largos para los proyectos que mejor muestran criterio, tradeoffs y estandar de implementacion.",
        spotlight:
          "Trabajo reciente que muestra la direccion actual entre producto nativo, web y sistemas de producto.",
        archive:
          "Trabajo adicional que deja ver amplitud, coursework y fundamentos mas tempranos sin liderar la narrativa.",
      },
      selectedTitle: "Casos de estudio seleccionados",
      selectedDescription:
        "Empieza aqui si la meta es evaluar como el trabajo se enmarca, se estructura y se lleva hasta la implementacion.",
      currentTitle: "Direccion actual",
      currentDescription:
        "Estos proyectos recientes muestran hacia donde se mueve hoy el foco operativo: bases de producto, interfaces mas claras y limites de sistema mas precisos.",
      archiveTitle: "Archivo amplio",
      archiveDescription:
        "El catalogo mas grande sigue siendo searchable para revisores que quieren mas rango, contexto academico o evidencia de soporte fuera del set principal.",
      contactTitle: "Si el trabajo se siente alineado, continua de forma directa.",
      contactDescription:
        "El siguiente paso mas fuerte sigue siendo simple: revisa el CV si hace falta y luego abre contacto por el canal mas claro.",
      contactCta: "Abrir contacto",
    },
    resumePage: {
      eyebrow: "CV",
      title: "Contexto, experiencia y rango tecnico en un formato pensado para revision rapida.",
      description:
        "Usa primero la version web para la lectura rapida. El PDF sigue disponible cuando hace falta un documento formal.",
      previewLabel: "PDF",
      downloadLabel: "Descargar PDF",
      openLabel: "Abrir PDF",
      documentDescription:
        "La version estructurada se revisa mas rapido. El PDF se mantiene aqui cuando un archivo formal es mas util.",
      summaryTitle: "Lente de revision",
      summaryDescription:
        "Esta pagina es la contraparte factual del portafolio: educacion, experiencia, herramientas, liderazgo y una capa limpia de validacion para revision tecnica.",
      contactCta: "Abrir contacto",
      sections: {
        educationLabel: "Educacion",
        educationTitle: "Educacion",
        skillsLabel: "Habilidades",
        skillsTitle: "Habilidades y herramientas",
        experienceLabel: "Experiencia",
        experienceTitle: "Experiencia",
        leadershipLabel: "Liderazgo y servicio",
        leadershipTitle: "Liderazgo y servicio",
      },
    },
    caseStudy: {
      backLabel: "Volver a proyectos",
      problemTitle: "Problema",
      approachTitle: "Enfoque",
      outcomesTitle: "Resultados",
      moreLabel: "Mas proyectos",
      repoLabel: "Fuente",
      updatedLabel: "Actualizado",
      languageLabel: "Lenguaje principal",
      categoryLabel: "Categoria",
      stackLabel: "Stack",
      summaryTitle: "Contexto del proyecto",
      nextStepTitle: "Continuar la revision",
      notAvailableLabel: "n/d",
      githubCta: "Abrir en GitHub",
      moreProjectsCta: "Todos los proyectos",
      contactCta: "Contacto",
    },
    projectCard: {
      caseStudyCta: "Leer caso",
      projectCta: "Abrir proyecto",
      mixedStackLabel: "Stack mixto",
    },
    footer: {
      note: "Trabajo seleccionado primero, evidencia mas amplia despues, paridad bilingue en toda la experiencia y suficiente estructura para volver rapida la revision tecnica.",
    },
  },
};

export const profile: Profile = {
  name: "Yehosua Friedrich Hercules Perez",
  headline: {
    en: "Engineer-in-progress building backend systems, native product foundations, and data workflows with a bias toward clarity.",
    es: "Ingeniero en formacion construyendo sistemas backend, bases de producto nativo y flujos de datos con sesgo hacia la claridad.",
  },
  location: "Guatemala City, Guatemala",
  email: "yehosua.hercules4c@gmail.com",
  phone: "+502 4994 4977",
  github: "https://github.com/MrMenth0l",
  availability: {
    en: "Open to internships, junior engineering roles, and technically serious teams that value clear implementation.",
    es: "Disponible para pasantias, roles junior de ingenieria y equipos tecnicamente serios que valoran implementacion clara.",
  },
  summary: [
    {
      en: "Most projects start the same way: clarify the system boundaries, understand the data flow, and make the implementation easy for another engineer to review.",
      es: "La mayoria de proyectos empieza igual: aclarar los limites del sistema, entender el flujo de datos y volver la implementacion facil de revisar para otra persona de ingenieria.",
    },
    {
      en: "The stack changes from project to project, but the standard stays the same: solve the real problem directly and leave behind something more structured than what was there before.",
      es: "El stack cambia de proyecto a proyecto, pero el estandar se mantiene: resolver el problema real de forma directa y dejar algo mas ordenado que lo que habia antes.",
    },
  ],
  focusAreas: [
    {
      en: "Native iOS product foundations",
      es: "Bases de producto nativo en iOS",
    },
    {
      en: "Backend APIs and data pipelines",
      es: "APIs backend y pipelines de datos",
    },
    {
      en: "Web systems and UI state handling",
      es: "Sistemas web y manejo de estados de interfaz",
    },
    {
      en: "Applied computer vision and CS foundations",
      es: "Vision aplicada y fundamentos de computacion",
    },
  ],
};

export const contactLinks: ContactLink[] = [
  {
    href: "mailto:yehosua.hercules4c@gmail.com",
    label: {
      en: "Email",
      es: "Correo",
    },
    accent: true,
  },
  {
    href: "tel:+50249944977",
    label: {
      en: "Phone",
      es: "Telefono",
    },
  },
  {
    href: "https://github.com/MrMenth0l",
    label: {
      en: "GitHub",
      es: "GitHub",
    },
  },
];

export const education: EducationItem[] = [
  {
    institution: "Universidad del Valle de Guatemala (UVG)",
    degree: {
      en: "B.S. in Computer Science and Information Technology Engineering",
      es: "Ingenieria en Ciencias de la Computacion y Tecnologias de la Informacion",
    },
    period: "Jan 2024 - Present",
    location: "Guatemala City, Guatemala",
  },
  {
    institution: "Village School of Guatemala",
    degree: {
      en: "High School Diploma | Bachillerato en Ciencias y Letras (GPA: 3.2)",
      es: "High School Diploma | Bachillerato en Ciencias y Letras (GPA: 3.2)",
    },
    period: "2023",
    location: "Guatemala City, Guatemala",
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Inmobiliaria REBEHEPE",
    title: {
      en: "Operations and Client Support (Family Business)",
      es: "Operaciones y soporte al cliente (negocio familiar)",
    },
    period: "2022 - 2024",
    location: "Guatemala City, Guatemala",
    bullets: [
      {
        en: "Managed inventory records and kept property and material documentation organized and current.",
        es: "Maneje registros de inventario y mantuve organizada y actualizada la documentacion de propiedades y materiales.",
      },
      {
        en: "Supported client relationships through scheduling, follow-ups, and timely inquiry handling.",
        es: "Apoye relaciones con clientes mediante agenda, seguimiento y manejo oportuno de consultas.",
      },
      {
        en: "Coordinated staff tasks and outreach work to keep day-to-day operations moving.",
        es: "Coordine tareas del personal y trabajo de outreach para mantener el flujo diario en marcha.",
      },
    ],
  },
  {
    company: "Zoah Surf Hotel",
    title: {
      en: "Volunteer - Cash Handling and Sales Support",
      es: "Voluntario - manejo de caja y soporte de ventas",
    },
    period: "Dec 2024",
    location: "El Paredon, Guatemala",
    bullets: [
      {
        en: "Handled POS and cashier tasks while supporting accurate daily transactions.",
        es: "Realice tareas de POS y caja manteniendo precision en las transacciones diarias.",
      },
      {
        en: "Assisted on-site sales and guest service for international visitors.",
        es: "Apoye ventas en sitio y atencion a huespedes internacionales.",
      },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: {
      en: "Languages",
      es: "Lenguajes",
    },
    items: ["Python", "Java", "Swift", "TypeScript", "JavaScript", "SQL", "Kotlin", "C"],
  },
  {
    label: {
      en: "Backend and data",
      es: "Backend y datos",
    },
    items: ["FastAPI", "REST APIs", "Redis", "Parquet", "PostgreSQL", "SQLAlchemy", "Docker"],
  },
  {
    label: {
      en: "Tools",
      es: "Herramientas",
    },
    items: [
      "Git",
      "GitHub",
      "Linux/CLI",
      "Xcode",
      "IntelliJ",
      "Android Studio",
      "VS Code",
      "LaTeX",
    ],
  },
];

export const coreCompetencies = [
  {
    en: "System design",
    es: "Diseno de sistemas",
  },
  {
    en: "Readable implementation",
    es: "Implementacion legible",
  },
  {
    en: "Documentation",
    es: "Documentacion",
  },
  {
    en: "Reliability",
    es: "Confiabilidad",
  },
  {
    en: "Communication",
    es: "Comunicacion",
  },
];

export const leadership: AchievementItem[] = [
  {
    title: {
      en: "Best Speaker (Spanish)",
      es: "Mejor orador (espanol)",
    },
    organization: "UFM Interschool Debate Tournament",
    period: "Sep 2022",
  },
  {
    title: {
      en: "Best Delegate",
      es: "Mejor delegado",
    },
    organization: "HACIA Democracy Summit of the Americas XXVII (ADHOC Committee)",
    period: "Oct 2022",
  },
  {
    title: {
      en: "AASCA Debate (English Team)",
      es: "Debate AASCA (equipo en ingles)",
    },
    organization: "3rd Place (2022), 2nd Place (2023)",
    period: "2022 - 2023",
  },
];

export const communityService: AchievementItem[] = [
  {
    title: {
      en: "Beach Cleanup Participant",
      es: "Participante de limpieza de playa",
    },
    organization: "Independent volunteer work",
    period: "2025",
    location: "El Paredon, Guatemala",
  },
  {
    title: {
      en: "Bolsas de Amor Volunteer",
      es: "Voluntario de Bolsas de Amor",
    },
    organization: "Village School of Guatemala",
    period: "2018 - 2023",
  },
];
