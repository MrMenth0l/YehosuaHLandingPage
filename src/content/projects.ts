import type {
  Locale,
  LocalizedString,
  ProjectCategory,
  ProjectOverlay,
  ProjectTier,
} from "@/lib/types";

function localize(en: string, es: string): LocalizedString {
  return { en, es };
}

function project(
  repoName: string,
  category: ProjectCategory,
  tier: ProjectTier,
  role: LocalizedString,
  tagline: LocalizedString,
  summary: LocalizedString,
  options?: {
    order?: number;
    slug?: string;
    stack?: string[];
    visibility?: "visible" | "hidden";
  },
): ProjectOverlay {
  return {
    repoName,
    category,
    tier,
    visibility: options?.visibility,
    role,
    tagline,
    summary,
    order: options?.order,
    slug: options?.slug,
    stack: options?.stack,
  };
}

export const flagshipRepoNames = [
  "algorithmic-data-ingestion-for-cryptocurrencies",
  "HandTrackingModule_opencv",
  "Neural_Network_B-N",
  "ProyectoDietas",
] as const;

export const spotlightRepoNames = [
  "One",
  "Vroom",
  "YehosuaHLandingPage",
  "Lab5",
] as const;

export const projectCategoryOrder: ProjectCategory[] = [
  "web-systems-product",
  "mobile-native",
  "data-ml",
  "computer-vision-experiments",
  "java-cs-foundations",
  "games-tools-misc",
];

export const projectCategoryLabels: Record<ProjectCategory, LocalizedString> = {
  "web-systems-product": localize("Web Systems & Product", "Sistemas Web y Producto"),
  "mobile-native": localize("Mobile & Native", "Mobile y Nativo"),
  "data-ml": localize("Data / ML", "Datos / ML"),
  "computer-vision-experiments": localize(
    "Computer Vision & Experiments",
    "Vision por Computadora y Experimentos",
  ),
  "java-cs-foundations": localize(
    "Java / CS Foundations",
    "Java / Fundamentos de Computacion",
  ),
  "games-tools-misc": localize("Games / Tools / Misc", "Juegos / Herramientas / Varios"),
};

export const projectTierLabels: Record<
  Locale,
  Record<ProjectTier | "all", string>
> = {
  en: {
    all: "All projects",
    flagship: "Selected work",
    spotlight: "Current work",
    archive: "Additional work",
  },
  es: {
    all: "Todos los proyectos",
    flagship: "Trabajo seleccionado",
    spotlight: "Trabajo actual",
    archive: "Trabajo adicional",
  },
};

export const projectOverlays: ProjectOverlay[] = [
  project(
    "One",
    "mobile-native",
    "spotlight",
    localize("Native product foundation", "Base de producto nativo"),
    localize(
      "iOS habit and planning product with FastAPI services, analytics, reminders, and a clear vertical-slice structure.",
      "Producto iOS de habitos y planeacion con servicios en FastAPI, analitica, recordatorios y una estructura vertical bien definida.",
    ),
    localize(
      "One stands out because it connects app structure, backend contracts, persistence, and product decisions in the same build.",
      "One destaca porque junta estructura de app, contratos backend, persistencia y decisiones de producto dentro del mismo build.",
    ),
    {
      order: 1,
      stack: ["Swift", "SwiftUI", "FastAPI", "SQLAlchemy", "PostgreSQL"],
    },
  ),
  project(
    "Vroom",
    "mobile-native",
    "spotlight",
    localize("Native drive-tracking product", "Producto nativo de seguimiento de manejo"),
    localize(
      "iPhone-first drive tracker with local persistence, route replay, scoring, and modular service boundaries.",
      "Drive tracker para iPhone con persistencia local, replay de rutas, scoring y limites de servicio modulares.",
    ),
    localize(
      "It pushes past classwork into product architecture, device capabilities, and feature integration across a native app.",
      "Empuja mas alla del coursework hacia arquitectura de producto, capacidades del dispositivo e integracion real de funciones dentro de una app nativa.",
    ),
    {
      order: 2,
      stack: ["Swift", "SwiftUI", "SwiftData", "CoreLocation", "CoreMotion"],
    },
  ),
  project(
    "YehosuaHLandingPage",
    "web-systems-product",
    "spotlight",
    localize("Portfolio product system", "Sistema de producto para portafolio"),
    localize(
      "Bilingual Next.js portfolio with localized content, MDX case studies, and a structured project index.",
      "Portafolio bilingue en Next.js con contenido localizado, casos de estudio en MDX e indice estructurado de proyectos.",
    ),
    localize(
      "This site matters as product work because it turns engineering experience into a clearer interface instead of just listing projects.",
      "Este sitio importa como trabajo de producto porque convierte experiencia de ingenieria en una interfaz mas clara en vez de solo listar proyectos.",
    ),
    {
      order: 3,
      stack: ["Next.js", "TypeScript", "MDX", "Bilingual UX"],
    },
  ),
  project(
    "Lab5",
    "web-systems-product",
    "spotlight",
    localize("Web systems assignment", "Proyecto de sistemas web"),
    localize(
      "Mini blog in vanilla HTML, CSS, and JavaScript with search, create-post flow, and explicit UI states over DummyJSON.",
      "Mini blog en HTML, CSS y JavaScript puro con busqueda, flujo para crear posts y estados de UI bien definidos sobre DummyJSON.",
    ),
    localize(
      "Small in scope, but useful because it shows front-end state handling, API integration, and response to empty or error conditions.",
      "Es pequeno en alcance, pero util porque muestra manejo de estados de front-end, integracion con API y respuesta a estados vacios o de error.",
    ),
    {
      order: 4,
      stack: ["HTML", "CSS", "JavaScript", "REST API"],
    },
  ),
  project(
    "Lab5-SisTecWeb",
    "web-systems-product",
    "archive",
    localize("Course placeholder", "Placeholder de curso"),
    localize(
      "Public course repository that is still empty.",
      "Repositorio publico del curso que todavia esta vacio.",
    ),
    localize(
      "Kept in the raw catalog for accuracy, but hidden from the site until it contains substantive work.",
      "Se mantiene en el catalogo base por exactitud, pero se oculta del sitio hasta que tenga trabajo sustantivo.",
    ),
    {
      visibility: "hidden",
      stack: ["Web Systems"],
    },
  ),
  project(
    "algorithmic-data-ingestion-for-cryptocurrencies",
    "data-ml",
    "flagship",
    localize("Independent backend and data project", "Proyecto independiente de backend y datos"),
    localize(
      "Multi-source crypto market ingestion with Redis, Parquet, and operational guardrails.",
      "Ingestion multi-fuente de mercado cripto con Redis, Parquet y guardrails operativos.",
    ),
    localize(
      "A backend and data project focused on normalizing external inputs, storing them in the right layers, and adding scheduled checks so the pipeline stays inspectable instead of brittle.",
      "Proyecto de backend y datos enfocado en normalizar entradas externas, guardarlas en capas correctas y agregar chequeos programados para que el pipeline siga siendo inspeccionable y no fragil.",
    ),
    {
      order: 1,
      slug: "crypto-data-ingestion",
      stack: ["Python", "FastAPI", "Redis", "Parquet", "Docker"],
    },
  ),
  project(
    "HandTrackingModule_opencv",
    "computer-vision-experiments",
    "flagship",
    localize("Independent computer vision project", "Proyecto independiente de vision por computadora"),
    localize(
      "Real-time hand tracking with MediaPipe landmarks, OpenCV rendering, and debugging hooks.",
      "Seguimiento de manos en tiempo real con landmarks de MediaPipe, renderizado con OpenCV y hooks de depuracion.",
    ),
    localize(
      "A practical vision module built around observability: landmark output, FPS feedback, and enough control to test the system instead of just screenshot it.",
      "Modulo practico de vision construido alrededor de observabilidad: salida de landmarks, medicion de FPS y control suficiente para probar el sistema en vez de solo mostrar capturas.",
    ),
    {
      order: 2,
      slug: "hand-tracking-opencv",
      stack: ["Python", "OpenCV", "MediaPipe"],
    },
  ),
  project(
    "Neural_Network_B-N",
    "computer-vision-experiments",
    "flagship",
    localize("Applied ML experiment", "Experimento de ML aplicada"),
    localize(
      "Custom image-classification workflow for separating bolts from nuts on a small dataset.",
      "Flujo de clasificacion de imagenes para separar tornillos y tuercas sobre un dataset pequeno.",
    ),
    localize(
      "A notebook-first classification project that matters more for its controlled experimentation and evaluation discipline than for model hype.",
      "Proyecto de clasificacion notebook-first que importa mas por su disciplina de experimentacion y evaluacion controlada que por vender humo de modelos.",
    ),
    {
      order: 3,
      slug: "bolts-vs-nuts-classifier",
      stack: ["Jupyter", "Colab", "Computer Vision"],
    },
  ),
  project(
    "ProyectoDietas",
    "java-cs-foundations",
    "flagship",
    localize("Java coursework project", "Proyecto de curso en Java"),
    localize(
      "Java and Maven project built around cleaner structure, packaging, and maintainability.",
      "Proyecto en Java y Maven construido alrededor de mejor estructura, empaquetado y mantenibilidad.",
    ),
    localize(
      "Useful less as a flashy app and more as proof that project organization, conventions, and handoff-readiness matter in my workflow.",
      "Util menos como app llamativa y mas como prueba de que la organizacion del proyecto, las convenciones y la facilidad de handoff importan en mi forma de trabajar.",
    ),
    {
      order: 4,
      slug: "proyecto-dietas",
      stack: ["Java", "Maven"],
    },
  ),
  project(
    "Lab4-SisTecWeb",
    "web-systems-product",
    "archive",
    localize("Web systems lab", "Laboratorio de sistemas web"),
    localize(
      "Vanilla JavaScript coursework from the same web systems run as the newer assignments.",
      "Trabajo en JavaScript puro de la misma linea de sistemas web que las tareas mas nuevas.",
    ),
    localize(
      "Useful as context for the current web work because it shows the sequence, not only the latest assignment.",
      "Sirve como contexto para el trabajo web actual porque deja ver la secuencia y no solo la ultima entrega.",
    ),
    {
      order: 1,
      stack: ["JavaScript", "Web Systems"],
    },
  ),
  project(
    "MineriaDatos-Lab2",
    "data-ml",
    "archive",
    localize("Data-mining lab", "Laboratorio de mineria de datos"),
    localize(
      "Data-mining coursework delivered through a simple web-facing build.",
      "Trabajo de mineria de datos entregado con una capa web simple.",
    ),
    localize(
      "Useful because it keeps the data track visible alongside the stronger backend and ML projects.",
      "Sirve porque mantiene visible la linea de datos junto a los proyectos mas fuertes de backend y ML.",
    ),
    {
      order: 2,
      stack: ["HTML", "Data Mining"],
    },
  ),
  project(
    "ProyectoSoftwareFlowDesk",
    "web-systems-product",
    "archive",
    localize("Software project workspace", "Espacio de trabajo de proyecto de software"),
    localize(
      "Project space centered on flow, structure, and software planning rather than surface polish.",
      "Espacio de proyecto centrado en flujo, estructura y planeacion de software mas que en polish superficial.",
    ),
    localize(
      "It stays relevant because it shows project framing and delivery thinking, not only final interfaces or code samples.",
      "Sigue siendo relevante porque muestra forma de proyecto y logica de entrega, no solo interfaces finales o muestras de codigo.",
    ),
    {
      order: 3,
      stack: ["Product Flow", "Planning"],
    },
  ),
  project(
    "Portfolio_YehosuaHercules",
    "web-systems-product",
    "archive",
    localize("Earlier portfolio iteration", "Iteracion anterior del portafolio"),
    localize(
      "Earlier version of the portfolio before the current content and system work.",
      "Version anterior del portafolio antes del trabajo actual de sistema y contenido.",
    ),
    localize(
      "Useful as progression because it shows how the presentation layer changed over time instead of appearing finished all at once.",
      "Sirve como progresion porque muestra como la capa de presentacion cambia con el tiempo y no aparece terminada de golpe.",
    ),
    {
      order: 4,
      stack: ["Python", "Portfolio"],
    },
  ),
  project(
    "Lab3_SisTecWeb",
    "web-systems-product",
    "archive",
    localize("Web systems lab", "Laboratorio de sistemas web"),
    localize(
      "Part of the recent web systems sequence and useful for reading the class progression.",
      "Parte de la secuencia reciente de sistemas web y util para leer la progresion del curso.",
    ),
    localize(
      "Supports the newer web work by showing the broader run of class projects behind it.",
      "Apoya el trabajo web mas nuevo al mostrar la corrida mas amplia de proyectos del curso que lo rodean.",
    ),
  ),
  project(
    "Proyecto1",
    "data-ml",
    "archive",
    localize("Notebook-based course project", "Proyecto de curso basado en notebooks"),
    localize(
      "Notebook-heavy course work that sits closer to prototyping, analysis, and experimentation.",
      "Trabajo de curso con fuerte uso de notebooks que se acerca mas a prototipado, analisis y experimentacion.",
    ),
    localize(
      "Useful as part of the data track, especially alongside the other mining and ML projects.",
      "Util como parte de la linea de datos, sobre todo junto a los otros proyectos de mineria y ML.",
    ),
  ),
  project(
    "Laboratorio1-1_SisTecWeb",
    "web-systems-product",
    "archive",
    localize("Early web systems lab", "Laboratorio inicial de sistemas web"),
    localize(
      "An earlier HTML-focused lab from the same course line as the newer web projects.",
      "Laboratorio temprano enfocado en HTML dentro de la misma linea de curso que los proyectos web mas nuevos.",
    ),
    localize(
      "Shows the starting point of the web coursework before the more recent iterations.",
      "Muestra el punto de partida del trabajo web del curso antes de las iteraciones mas recientes.",
    ),
  ),
  project(
    "ProyectoSoftware",
    "web-systems-product",
    "archive",
    localize("Software project coursework", "Curso de proyecto de software"),
    localize(
      "Course project focused more on structure and process than on surface-level visuals.",
      "Proyecto de curso mas enfocado en estructura y proceso que en visuales de superficie.",
    ),
    localize(
      "Relevant because the portfolio should show how project thinking develops, not only technical experiments.",
      "Relevante porque el portafolio debe mostrar como evoluciona el pensamiento de proyecto, no solo los experimentos tecnicos.",
    ),
  ),
  project(
    "command-line-clue",
    "games-tools-misc",
    "archive",
    localize("Terminal game adaptation", "Adaptacion de juego en terminal"),
    localize(
      "Command-line version of Clue built to get more comfortable navigating and working in the terminal.",
      "Version en linea de comandos de Clue construida para ganar soltura navegando y trabajando en terminal.",
    ),
    localize(
      "Small but specific: it shows CLI comfort and the willingness to build exercises around tooling habits, not only app assignments.",
      "Pequeno pero especifico: muestra comodidad con CLI y ganas de construir ejercicios alrededor de habitos de tooling, no solo tareas de app.",
    ),
  ),
  project(
    "bandit-lab",
    "games-tools-misc",
    "archive",
    localize("Security and shell practice lab", "Laboratorio de practica en seguridad y shell"),
    localize(
      "Shell and security practice that reads more like a drill than a polished product build.",
      "Practica de shell y seguridad que se lee mas como drill que como producto pulido.",
    ),
    localize(
      "Worth keeping visible because technical maturity also comes from labs and tooling drills, not just headline projects.",
      "Vale la pena mantenerlo visible porque la madurez tecnica tambien sale de labs y drills de herramientas, no solo de proyectos principales.",
    ),
  ),
  project(
    "MineriaDatos",
    "data-ml",
    "archive",
    localize("Foundational data-mining project", "Proyecto base de mineria de datos"),
    localize(
      "Older data-mining coursework that gives context to the newer mining labs.",
      "Trabajo anterior de mineria de datos que da contexto a los labs mas recientes.",
    ),
    localize(
      "Helps show that the data track is recurring and not limited to a single project.",
      "Ayuda a mostrar que la linea de datos es recurrente y no se limita a un solo proyecto.",
    ),
  ),
  project(
    "Laboratorio5",
    "mobile-native",
    "archive",
    localize("Kotlin lab", "Laboratorio en Kotlin"),
    localize(
      "Later-stage Kotlin coursework from the mobile side of the work.",
      "Trabajo de Kotlin de una etapa mas avanzada dentro del lado mobile del trabajo.",
    ),
    localize(
      "Useful as part of the mobile track even if it is not one of the headline projects.",
      "Util como parte de la linea mobile aunque no sea uno de los proyectos principales.",
    ),
  ),
  project(
    "Domingazo",
    "mobile-native",
    "archive",
    localize("Kotlin app experiment", "Experimento de app en Kotlin"),
    localize(
      "Kotlin work that looks more like an app or prototype than a systems assignment.",
      "Trabajo en Kotlin que se parece mas a una app o prototipo que a una tarea de sistemas.",
    ),
    localize(
      "Adds variety to the mobile track and keeps the portfolio from reading as one-dimensional.",
      "Agrega variedad a la linea mobile y evita que el portafolio se lea como algo unidimensional.",
    ),
  ),
  project(
    "Photos",
    "mobile-native",
    "archive",
    localize("Photo-focused Kotlin exercise", "Ejercicio de Kotlin enfocado en fotos"),
    localize(
      "Kotlin work that likely explores media, UI, or photo-related mobile behavior.",
      "Trabajo en Kotlin que probablemente explora media, UI o comportamiento mobile relacionado con fotos.",
    ),
    localize(
      "Included as part of the broader mobile track rather than as an isolated showcase piece.",
      "Incluido como parte de la linea mobile mas amplia y no como pieza aislada de exhibicion.",
    ),
  ),
  project(
    "GenAI_Competition",
    "mobile-native",
    "archive",
    localize("Competition-oriented prototype", "Prototipo orientado a competencia"),
    localize(
      "Kotlin project tied to a GenAI competition context rather than a generic class lab.",
      "Proyecto en Kotlin ligado a un contexto de competencia de GenAI y no a un laboratorio de clase generico.",
    ),
    localize(
      "Useful because it hints at experimentation under a constraint or event setting, not just course cadence.",
      "Util porque sugiere experimentacion bajo una restriccion o evento y no solo bajo ritmo de curso.",
    ),
  ),
  project(
    "MrMenth0l",
    "games-tools-misc",
    "archive",
    localize("Public profile configuration", "Configuracion de perfil publico"),
    localize(
      "Configuration work for the public developer profile and account-level presentation.",
      "Trabajo de configuracion para el perfil publico de desarrollador y su presentacion general.",
    ),
    localize(
      "Not product work, but still useful because the public developer surface is part of how technical work is presented.",
      "No es trabajo de producto, pero igual sirve porque la superficie publica del desarrollador tambien forma parte de como se presenta el trabajo tecnico.",
    ),
  ),
  project(
    "MicroPoryecto2",
    "java-cs-foundations",
    "archive",
    localize("Small course project", "Proyecto pequeno de curso"),
    localize(
      "Compact course work that fits into the broader foundations track.",
      "Trabajo corto de curso que encaja dentro de la linea general de fundamentos.",
    ),
    localize(
      "Kept visible because the full project index should show progression, including smaller builds with rougher edges.",
      "Se mantiene visible porque el indice completo debe mostrar progresion, incluyendo trabajos pequenos y mas toscos.",
    ),
  ),
  project(
    "Laboratorio4.2",
    "mobile-native",
    "archive",
    localize("Intermediate Kotlin lab", "Laboratorio intermedio en Kotlin"),
    localize(
      "Mid-sequence Kotlin coursework from the mobile portion of the work.",
      "Trabajo intermedio en Kotlin dentro de la porcion mobile del trabajo.",
    ),
    localize(
      "Part of the mobile progression, useful more as continuity than as a standalone highlight.",
      "Parte de la progresion mobile, util mas por continuidad que como highlight aislado.",
    ),
  ),
  project(
    "Lab4Android",
    "mobile-native",
    "archive",
    localize("Android lab", "Laboratorio Android"),
    localize(
      "Android coursework that shows the mobile side of the work directly.",
      "Trabajo de curso en Android que muestra de forma directa el lado mobile del trabajo.",
    ),
    localize(
      "Important for range: the site should not read as only backend and data when mobile work is present too.",
      "Importante para el rango: el sitio no debe leerse solo como backend y datos cuando tambien hay trabajo mobile.",
    ),
  ),
  project(
    "Laboratorio3_interfacesHerencia",
    "mobile-native",
    "archive",
    localize("Interfaces and inheritance lab", "Laboratorio de interfaces y herencia"),
    localize(
      "Kotlin work focused on object-oriented concepts like interfaces and inheritance.",
      "Trabajo en Kotlin enfocado en conceptos orientados a objetos como interfaces y herencia.",
    ),
    localize(
      "Useful because it makes the learning path visible instead of skipping straight to finished-looking projects.",
      "Util porque hace visible el camino de aprendizaje en vez de saltar directo a proyectos con apariencia final.",
    ),
  ),
  project(
    "Laboratorio3",
    "mobile-native",
    "archive",
    localize("Kotlin coursework lab", "Laboratorio de curso en Kotlin"),
    localize(
      "Another step in the Kotlin sequence, helpful as part of the wider Android track.",
      "Otro paso dentro de la secuencia de Kotlin, util como parte de la linea Android mas amplia.",
    ),
    localize(
      "Better represented as part of grouped mobile work than as a standalone hero piece.",
      "Se representa mejor como parte de trabajo mobile agrupado que como pieza principal aislada.",
    ),
  ),
  project(
    "BellMan-Ford",
    "java-cs-foundations",
    "archive",
    localize("Graph algorithm implementation", "Implementacion de algoritmo de grafos"),
    localize(
      "Java implementation of the Bellman-Ford algorithm.",
      "Implementacion en Java del algoritmo Bellman-Ford.",
    ),
    localize(
      "A straightforward CS foundations signal: algorithm work, implementation detail, and problem-solving without unnecessary branding.",
      "Senal clara de fundamentos de computacion: trabajo algoritmico, detalle de implementacion y resolucion de problemas sin branding innecesario.",
    ),
  ),
  project(
    "hdt9",
    "java-cs-foundations",
    "archive",
    localize("Later-stage homework", "Tarea de etapa avanzada"),
    localize(
      "One of the later homework projects in the Java foundations run.",
      "Uno de los proyectos de tarea mas avanzados dentro de la corrida de fundamentos en Java.",
    ),
    localize(
      "Included to show continuity in course work rather than pretending the learning path was shorter than it was.",
      "Incluido para mostrar continuidad en el trabajo de curso y no fingir que el camino de aprendizaje fue mas corto de lo que fue.",
    ),
  ),
  project(
    "HDT8",
    "java-cs-foundations",
    "archive",
    localize("Homework assignment", "Tarea"),
    localize(
      "Part of the Java homework sequence.",
      "Parte de la secuencia de tareas en Java.",
    ),
    localize(
      "Small on its own, but useful inside a clear record of how the foundations were built.",
      "Pequeno por si solo, pero util dentro de un registro claro de como se construyeron los fundamentos.",
    ),
  ),
  project(
    "Proyecto_Lisp_CC2016",
    "java-cs-foundations",
    "archive",
    localize("Programming languages course project", "Proyecto de curso de lenguajes"),
    localize(
      "Course project tied to Lisp or programming-language concepts rather than general app development.",
      "Proyecto de curso ligado a Lisp o a conceptos de lenguajes de programacion y no al desarrollo general de apps.",
    ),
    localize(
      "Good evidence that the work includes conceptual CS material, not only application-layer exercises.",
      "Buena evidencia de que el trabajo incluye material conceptual de computacion y no solo ejercicios de capa aplicativa.",
    ),
  ),
  project(
    "HDT5",
    "java-cs-foundations",
    "archive",
    localize("Python homework", "Tarea en Python"),
    localize(
      "Python-based homework from the earlier academic work.",
      "Tarea en Python proveniente del trabajo academico mas temprano.",
    ),
    localize(
      "Useful because it shows language range and earlier implementation practice.",
      "Util porque muestra rango de lenguaje y practica temprana de implementacion.",
    ),
  ),
  project(
    "HDT4",
    "java-cs-foundations",
    "archive",
    localize("Homework assignment", "Tarea"),
    localize(
      "Another project from the Java homework track.",
      "Otro proyecto dentro de la linea de tareas en Java.",
    ),
    localize(
      "Kept visible as part of the honest long-tail record of classwork and repetition.",
      "Se mantiene visible como parte del registro honesto de trabajo de clase y repeticion.",
    ),
  ),
  project(
    "HDT3",
    "java-cs-foundations",
    "archive",
    localize("Homework assignment", "Tarea"),
    localize(
      "Early Java coursework from the same homework sequence.",
      "Trabajo temprano en Java dentro de la misma secuencia de tareas.",
    ),
    localize(
      "More useful in aggregate than alone, which is exactly why the full project index exists.",
      "Mas util en conjunto que por separado, que es justamente por lo que existe el indice completo.",
    ),
  ),
  project(
    "HDT2",
    "java-cs-foundations",
    "archive",
    localize("Homework assignment", "Tarea"),
    localize(
      "Early coursework from the Java foundations line.",
      "Trabajo temprano de la linea de fundamentos en Java.",
    ),
    localize(
      "Visible here to make the learning curve legible instead of curating it away.",
      "Visible aqui para volver legible la curva de aprendizaje en vez de esconderla por curacion.",
    ),
  ),
  project(
    "Trabajo1_EDA",
    "java-cs-foundations",
    "archive",
    localize("Foundations assignment", "Tarea de fundamentos"),
    localize(
      "Assignment from the earlier foundations side of the work.",
      "Tarea de la parte mas temprana de fundamentos dentro del trabajo.",
    ),
    localize(
      "Included because the index should show how the foundation was built, not only the later projects.",
      "Incluido porque el indice debe mostrar como se construyo la base y no solo los proyectos posteriores.",
    ),
  ),
  project(
    "ProyectoPOOFinca",
    "java-cs-foundations",
    "archive",
    localize("Object-oriented project", "Proyecto orientado a objetos"),
    localize(
      "Java project built around an object-oriented finca domain model.",
      "Proyecto en Java construido alrededor de un modelo de dominio tipo finca orientado a objetos.",
    ),
    localize(
      "A more domain-shaped class project that makes the index broader than only algorithm and lab work.",
      "Proyecto de clase con mas forma de dominio que hace que el indice se sienta mas amplio que solo algoritmos y laboratorios.",
    ),
  ),
  project(
    "RepositorioTaller1",
    "games-tools-misc",
    "archive",
    localize("Git workshop exercise", "Ejercicio de taller de Git"),
    localize(
      "Exercise from a Git workshop or tooling drill.",
      "Ejercicio proveniente de un taller de Git o un drill de herramientas.",
    ),
    localize(
      "Small, but still relevant because developer workflow skills deserve space in the work record too.",
      "Pequeno, pero igual relevante porque las habilidades de workflow del desarrollador tambien merecen espacio dentro del registro de trabajo.",
    ),
  ),
  project(
    "FincAI",
    "java-cs-foundations",
    "archive",
    localize("Group OOP project", "Proyecto grupal de POO"),
    localize(
      "Java group project with a finca-themed domain and object-oriented structure.",
      "Proyecto grupal en Java con dominio tipo finca y estructura orientada a objetos.",
    ),
    localize(
      "Useful because it shows project work done in a group context and not only solo builds.",
      "Util porque muestra trabajo de proyecto en contexto grupal y no solo builds individuales.",
    ),
  ),
  project(
    "Bingo_PAR",
    "java-cs-foundations",
    "archive",
    localize("Java game project", "Proyecto de juego en Java"),
    localize(
      "Java bingo project that adds game logic to the coursework side of the work.",
      "Proyecto de bingo en Java que agrega logica de juego al lado de coursework del trabajo.",
    ),
    localize(
      "Another example of the work being broader than only backend and data projects.",
      "Otro ejemplo de que el trabajo es mas amplio que solo proyectos de backend y datos.",
    ),
  ),
  project(
    "Laboratorio1POO",
    "java-cs-foundations",
    "archive",
    localize("Intro OOP lab", "Laboratorio introductorio de POO"),
    localize(
      "Introductory object-oriented programming classwork.",
      "Trabajo introductorio de clase en programacion orientada a objetos.",
    ),
    localize(
      "Useful because it makes the early learning stages explicit instead of hiding them behind later work.",
      "Util porque hace explicitas las etapas tempranas del aprendizaje en vez de esconderlas detras del trabajo posterior.",
    ),
  ),
  project(
    "ejercicio-1-POOsec60-grupo-1",
    "java-cs-foundations",
    "archive",
    localize("Intro OOP exercise", "Ejercicio introductorio de POO"),
    localize(
      "An introductory group exercise from early object-oriented coursework.",
      "Ejercicio grupal introductorio del trabajo temprano en orientacion a objetos.",
    ),
    localize(
      "Not glamorous, but exactly the kind of early work that should remain visible in an honest project index.",
      "No es glamoroso, pero es exactamente el tipo de trabajo temprano que debe seguir visible en un indice honesto.",
    ),
  ),
  project(
    "A-pathfinder-visualizer-PyGame-",
    "games-tools-misc",
    "archive",
    localize("Pathfinding visualizer", "Visualizador de pathfinding"),
    localize(
      "Early experiment around pathfinding and visualization using a game-oriented setup.",
      "Experimento temprano alrededor de pathfinding y visualizacion usando un enfoque orientado a juegos.",
    ),
    localize(
      "Older, but still one of the more clearly interactive experiments in the work.",
      "Mas viejo, pero sigue siendo uno de los experimentos mas claramente interactivos dentro del trabajo.",
    ),
  ),
  project(
    "Simple_Pong_Game-turtle-",
    "games-tools-misc",
    "archive",
    localize("Simple Python game", "Juego simple en Python"),
    localize(
      "Small Pong-style project built with Python turtle graphics.",
      "Proyecto pequeno estilo Pong construido con graficos turtle en Python.",
    ),
    localize(
      "Part of the early experimentation layer and useful as visible progression.",
      "Parte de la capa temprana de experimentacion y util como progresion visible.",
    ),
  ),
];
