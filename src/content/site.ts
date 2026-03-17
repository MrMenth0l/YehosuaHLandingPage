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
    { href: "/en/projects", label: "Projects" },
    { href: "/en/resume", label: "Resume" },
    { href: "/en#contact", label: "Contact" },
  ],
  es: [
    { href: "/es", label: "Inicio" },
    { href: "/es/projects", label: "Proyectos" },
    { href: "/es/resume", label: "CV" },
    { href: "/es#contact", label: "Contacto" },
  ],
} satisfies Record<Locale, { href: string; label: string }[]>;

export const siteCopy = {
  en: {
    localeName: "English",
    switchLabel: "Cambiar a espanol",
    hero: {
      eyebrow: "CS student in Guatemala City",
      title: "I use GitHub as the record of what I build: backend pipelines, vision experiments, web systems work, and the foundations behind them.",
      description:
        "This portfolio is tied directly to the public work under MrMenth0l. It keeps the strong projects in focus, but it also leaves the long tail visible so the progression is honest.",
      primaryCta: "Browse all repositories",
      secondaryCta: "Read flagship work",
      tertiaryCta: "Open resume",
      githubCta: "GitHub profile",
    },
    proof: {
      eyebrow: "Proof, Not Posture",
      title: "The work is on the profile.",
      description:
        "Forty-two current public repositories, a current engineering degree, bilingual communication, and enough range to show how the skill set is actually forming.",
      stats: [
        { value: "42", label: "public repos under MrMenth0l" },
        { value: "4", label: "flagship case studies" },
        { value: "2", label: "site languages" },
        { value: "2024", label: "UVG engineering start" },
      ],
    },
    flagship: {
      eyebrow: "Flagship Work",
      title: "The four repos that best explain how I work.",
      description:
        "These are the projects worth expanding into case studies because they show decisions, tradeoffs, and execution, not just completion.",
    },
    spotlight: {
      eyebrow: "Current Work",
      title: "Newer repos that deserve attention now.",
      description:
        "The profile is still moving. These repos push the site forward by showing more recent coursework and project structure, especially on the web and data side.",
    },
    archivePreview: {
      eyebrow: "Full Archive",
      title: "Everything else stays visible.",
      description:
        "Coursework, Android labs, algorithms, small games, Git drills, and rougher experiments still matter because they show range and progression.",
      cta: "Open full repo archive",
    },
    background: {
      eyebrow: "Background",
      title: "The resume still matters, but it is no longer carrying the whole story alone.",
      description:
        "The site keeps the formal resume accessible while letting the repo history do the heavier lifting on technical credibility.",
      educationTitle: "Education and context",
      skillsTitle: "Skills and working habits",
      resumeLabel: "Resume page",
      resumeCta: "View structured resume",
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
      title: "Open to internships, junior roles, and teams that value clarity as much as execution.",
      description:
        "If the repo history is useful and you want to talk, use the channels below.",
      availabilityLabel: "Current status",
    },
    projectsPage: {
      eyebrow: "GitHub Archive",
      title: "Every current public repository, grouped and searchable.",
      description:
        "This page keeps the strong work easy to find without hiding the longer history underneath it.",
      searchLabel: "Search repositories",
      searchPlaceholder: "Search by repo name, language, or summary",
      tierLabel: "View",
      categoryLabel: "Category",
      resultLabel: "repositories shown",
      emptyTitle: "No repositories match these filters.",
      emptyDescription: "Try a broader search or switch back to the full view.",
      githubCta: "Open GitHub profile",
    },
    resumePage: {
      eyebrow: "Resume",
      title: "Formal background, cleaner structure, same facts.",
      description:
        "Use the web version for a faster scan, then open the PDF when you need the formal document.",
      previewLabel: "PDF preview",
      downloadLabel: "Download PDF",
      openLabel: "Open PDF in new tab",
    },
    caseStudy: {
      backLabel: "Back to all projects",
      problemTitle: "Problem",
      approachTitle: "Approach",
      outcomesTitle: "Outcomes",
      moreLabel: "More from the archive",
      repoLabel: "Repository",
      updatedLabel: "Updated",
      languageLabel: "Primary language",
      categoryLabel: "Category",
      stackLabel: "Stack",
      notAvailableLabel: "n/a",
    },
    footer: {
      note: "Checked-in GitHub snapshot, bilingual overlays, and flagship MDX case studies. The profile is the source of truth.",
    },
  },
  es: {
    localeName: "Espanol",
    switchLabel: "Switch to English",
    hero: {
      eyebrow: "Estudiante de computacion en Ciudad de Guatemala",
      title: "Uso GitHub como el registro de lo que construyo: pipelines backend, experimentos de vision, trabajo de sistemas web y los fundamentos detras de todo eso.",
      description:
        "Este portafolio esta amarrado directamente al trabajo publico bajo MrMenth0l. Mantiene visibles los proyectos fuertes, pero tambien deja a la vista la cola larga para que la progresion sea honesta.",
      primaryCta: "Ver todos los repositorios",
      secondaryCta: "Leer proyectos destacados",
      tertiaryCta: "Abrir CV",
      githubCta: "Perfil de GitHub",
    },
    proof: {
      eyebrow: "Prueba, No Postura",
      title: "El trabajo esta en el perfil.",
      description:
        "Cuarenta y dos repositorios publicos actuales, una carrera de ingenieria en curso, comunicacion bilingue y suficiente rango para mostrar como realmente se esta formando el skill set.",
      stats: [
        { value: "42", label: "repos publicos bajo MrMenth0l" },
        { value: "4", label: "casos de estudio" },
        { value: "2", label: "idiomas del sitio" },
        { value: "2024", label: "inicio en UVG" },
      ],
    },
    flagship: {
      eyebrow: "Trabajo Destacado",
      title: "Los cuatro repos que mejor explican como trabajo.",
      description:
        "Estos son los proyectos que vale la pena expandir porque muestran decisiones, tradeoffs y ejecucion, no solo una entrega terminada.",
    },
    spotlight: {
      eyebrow: "Trabajo Actual",
      title: "Repositorios nuevos que hoy merecen visibilidad.",
      description:
        "El perfil sigue moviendose. Estos repos empujan el sitio hacia adelante porque muestran trabajo mas reciente, sobre todo del lado web y de datos.",
    },
    archivePreview: {
      eyebrow: "Archivo Completo",
      title: "Todo lo demas sigue visible.",
      description:
        "Cursos, labs de Android, algoritmos, juegos pequenos, ejercicios de Git y experimentos mas toscos tambien importan porque muestran rango y progresion.",
      cta: "Abrir archivo completo",
    },
    background: {
      eyebrow: "Contexto",
      title: "El CV sigue importando, pero ya no carga solo con toda la historia.",
      description:
        "El sitio mantiene el CV formal accesible mientras deja que el historial de repos haga mas del trabajo pesado en credibilidad tecnica.",
      educationTitle: "Educacion y contexto",
      skillsTitle: "Habilidades y forma de trabajo",
      resumeLabel: "Pagina de CV",
      resumeCta: "Ver CV estructurado",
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
      title: "Disponible para pasantias, roles junior y equipos que valoren claridad tanto como ejecucion.",
      description:
        "Si el historial de repos te sirve y quieres conversar, usa los canales de abajo.",
      availabilityLabel: "Estado actual",
    },
    projectsPage: {
      eyebrow: "Archivo de GitHub",
      title: "Cada repositorio publico actual, agrupado y buscable.",
      description:
        "Esta pagina mantiene el trabajo fuerte facil de encontrar sin esconder la historia mas larga debajo.",
      searchLabel: "Buscar repositorios",
      searchPlaceholder: "Busca por nombre, lenguaje o resumen",
      tierLabel: "Vista",
      categoryLabel: "Categoria",
      resultLabel: "repositorios mostrados",
      emptyTitle: "Ningun repositorio coincide con estos filtros.",
      emptyDescription: "Prueba una busqueda mas amplia o vuelve a la vista completa.",
      githubCta: "Abrir perfil de GitHub",
    },
    resumePage: {
      eyebrow: "CV",
      title: "Trayectoria formal, estructura mas limpia, mismos hechos.",
      description:
        "Usa la version web para escanear rapido y abre el PDF cuando necesites el documento formal.",
      previewLabel: "Vista previa del PDF",
      downloadLabel: "Descargar PDF",
      openLabel: "Abrir PDF en nueva pestana",
    },
    caseStudy: {
      backLabel: "Volver a proyectos",
      problemTitle: "Problema",
      approachTitle: "Enfoque",
      outcomesTitle: "Resultados",
      moreLabel: "Mas del archivo",
      repoLabel: "Repositorio",
      updatedLabel: "Actualizado",
      languageLabel: "Lenguaje principal",
      categoryLabel: "Categoria",
      stackLabel: "Stack",
      notAvailableLabel: "n/d",
    },
    footer: {
      note: "Snapshot de GitHub versionado, overlays bilingues y casos de estudio MDX. El perfil es la fuente principal.",
    },
  },
};

export const profile: Profile = {
  name: "Yehosua Friedrich Hercules Perez",
  headline: {
    en: "Computer science student with public work across backend, data, computer vision, web systems, and Java/Kotlin coursework.",
    es: "Estudiante de computacion con trabajo publico en backend, datos, vision por computadora, sistemas web y coursework en Java/Kotlin.",
  },
  location: "Guatemala City, Guatemala",
  email: "yehosua.hercules4c@gmail.com",
  phone: "+502 4994 4977",
  github: "https://github.com/MrMenth0l",
  availability: {
    en: "Open to internships, junior engineering roles, and teams that care about readable technical work.",
    es: "Disponible para pasantias, roles junior de ingenieria y equipos que valoren trabajo tecnico legible.",
  },
  summary: [
    {
      en: "I would rather show the repo history directly than write around it. The profile has stronger evidence than a generic personal-site slogan.",
      es: "Prefiero mostrar el historial de repos directamente antes que escribir alrededor de el. El perfil tiene mejor evidencia que un slogan generico de sitio personal.",
    },
    {
      en: "The pattern across the work is consistent: structure first, clearer systems, visible progress, and enough documentation that another person can follow the thinking.",
      es: "El patron a traves del trabajo es consistente: estructura primero, sistemas mas claros, progreso visible y suficiente documentacion para que otra persona pueda seguir el razonamiento.",
    },
  ],
  focusAreas: [
    {
      en: "Backend and data pipelines",
      es: "Pipelines backend y de datos",
    },
    {
      en: "Computer vision experiments",
      es: "Experimentos de vision por computadora",
    },
    {
      en: "Web systems coursework",
      es: "Coursework de sistemas web",
    },
    {
      en: "Java and Kotlin foundations",
      es: "Fundamentos en Java y Kotlin",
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
      en: "Call",
      es: "Llamar",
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
    items: ["Python", "Java", "C", "SQL", "JavaScript", "Kotlin"],
  },
  {
    label: {
      en: "Backend and data",
      es: "Backend y datos",
    },
    items: ["FastAPI", "REST APIs", "Redis", "Parquet", "Docker"],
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
      "IntelliJ",
      "Android Studio",
      "VS Code",
      "LaTeX",
    ],
  },
];

export const coreCompetencies = [
  {
    en: "Systems thinking",
    es: "Pensamiento sistemico",
  },
  {
    en: "Documentation",
    es: "Documentacion",
  },
  {
    en: "Reliability and quality",
    es: "Confiabilidad y calidad",
  },
  {
    en: "Customer-facing communication",
    es: "Comunicacion con clientes",
  },
  {
    en: "Ownership",
    es: "Responsabilidad",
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
