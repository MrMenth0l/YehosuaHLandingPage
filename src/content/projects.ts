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
  },
): ProjectOverlay {
  return {
    repoName,
    category,
    tier,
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
  "Lab4-SisTecWeb",
  "MineriaDatos-Lab2",
  "ProyectoSoftwareFlowDesk",
  "Portfolio_YehosuaHercules",
] as const;

export const projectCategoryOrder: ProjectCategory[] = [
  "web-systems-product",
  "data-ml",
  "computer-vision-experiments",
  "android-kotlin",
  "java-cs-foundations",
  "games-tools-misc",
];

export const projectCategoryLabels: Record<ProjectCategory, LocalizedString> = {
  "web-systems-product": localize("Web Systems & Product", "Sistemas Web y Producto"),
  "data-ml": localize("Data / ML", "Datos / ML"),
  "computer-vision-experiments": localize(
    "Computer Vision & Experiments",
    "Vision por Computadora y Experimentos",
  ),
  "android-kotlin": localize("Android / Kotlin", "Android / Kotlin"),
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
    all: "All work",
    flagship: "Flagship",
    spotlight: "Current work",
    archive: "Archive",
  },
  es: {
    all: "Todo el trabajo",
    flagship: "Destacados",
    spotlight: "Trabajo actual",
    archive: "Archivo",
  },
};

export const projectOverlays: ProjectOverlay[] = [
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
    "spotlight",
    localize("Recent web systems lab", "Laboratorio reciente de sistemas web"),
    localize(
      "One of the newest JavaScript repos on the profile and a better signal of current web work.",
      "Uno de los repositorios mas recientes en JavaScript del perfil y mejor senal del trabajo web actual.",
    ),
    localize(
      "Part of the recent web systems sequence and worth surfacing because it shows fresher front-end work than older portfolio material.",
      "Parte de la secuencia reciente de sistemas web y vale la pena destacarlo porque muestra trabajo front-end mas fresco que material de portafolio mas viejo.",
    ),
    {
      order: 1,
      stack: ["JavaScript", "Web Systems"],
    },
  ),
  project(
    "MineriaDatos-Lab2",
    "data-ml",
    "spotlight",
    localize("Recent data-mining lab", "Laboratorio reciente de mineria de datos"),
    localize(
      "Current coursework on the data side of the profile, delivered through a web-facing repo.",
      "Curso actual del lado de datos del perfil, entregado desde un repositorio con capa web.",
    ),
    localize(
      "A newer repo that helps the portfolio show ongoing academic work in data rather than only older experiments.",
      "Repositorio nuevo que ayuda a mostrar trabajo academico vigente en datos y no solo experimentos mas viejos.",
    ),
    {
      order: 2,
      stack: ["HTML", "Data Mining"],
    },
  ),
  project(
    "ProyectoSoftwareFlowDesk",
    "web-systems-product",
    "spotlight",
    localize("Software project workspace", "Espacio de trabajo de proyecto de software"),
    localize(
      "Repo centered on flow, structure, and software project framing rather than empty polish.",
      "Repositorio centrado en flujo, estructura y planteamiento de proyecto de software, no en polish vacio.",
    ),
    localize(
      "Important because it points to how I think about project shape and delivery, not only final screens or isolated code snippets.",
      "Importa porque apunta a como pienso la forma y la entrega de un proyecto, no solo a pantallas finales o snippets aislados.",
    ),
    {
      order: 3,
      stack: ["Product Flow", "Planning"],
    },
  ),
  project(
    "Portfolio_YehosuaHercules",
    "web-systems-product",
    "spotlight",
    localize("Earlier portfolio iteration", "Iteracion anterior del portafolio"),
    localize(
      "An older portfolio repo that makes the evolution of the current site visible.",
      "Repositorio anterior de portafolio que hace visible la evolucion del sitio actual.",
    ),
    localize(
      "Kept in the spotlight row because it shows the presentation layer improving over time instead of appearing fully formed.",
      "Se mantiene en el spotlight porque muestra como la capa de presentacion mejora con el tiempo y no aparece de la nada.",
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
      "Part of the recent web coursework sequence and useful for showing progression through the class.",
      "Parte de la secuencia reciente de sistemas web y util para mostrar progresion dentro del curso.",
    ),
    localize(
      "Supports the newer web work by showing the broader run of class repos behind it.",
      "Apoya el trabajo web mas nuevo al mostrar la corrida mas amplia de repos de clase que lo rodean.",
    ),
  ),
  project(
    "Proyecto1",
    "data-ml",
    "archive",
    localize("Notebook-based course project", "Proyecto de curso basado en notebooks"),
    localize(
      "Jupyter-heavy repo that likely sits closer to prototyping, analysis, or experimentation.",
      "Repositorio con mucho notebook que probablemente se acerca mas a prototipado, analisis o experimentacion.",
    ),
    localize(
      "Useful as part of the data track in the profile, especially when read alongside the other mining and ML repos.",
      "Util como parte de la linea de datos del perfil, especialmente junto a los otros repos de mineria y ML.",
    ),
  ),
  project(
    "Laboratorio1-1_SisTecWeb",
    "web-systems-product",
    "archive",
    localize("Early web systems lab", "Laboratorio inicial de sistemas web"),
    localize(
      "An earlier HTML-focused lab from the same course line as the newer web repos.",
      "Laboratorio temprano enfocado en HTML dentro de la misma linea de curso que los repos web mas nuevos.",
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
      "Repo tied to software-project coursework and likely more about structure and process than surface-level visuals.",
      "Repositorio ligado a curso de proyecto de software y probablemente mas relacionado con estructura y proceso que con visuales de superficie.",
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
      "A repo that reads like command-line or security practice rather than a polished product build.",
      "Repositorio que se lee mas como practica de linea de comandos o seguridad que como producto pulido.",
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
    localize("Foundational data-mining repo", "Repositorio base de mineria de datos"),
    localize(
      "Older data-mining coursework that gives context to the newer mining labs on the profile.",
      "Curso anterior de mineria de datos que da contexto a los labs mas recientes del perfil.",
    ),
    localize(
      "Helps show that the data track is not a one-off repo but a recurring part of the work.",
      "Ayuda a mostrar que la linea de datos no es un repo aislado sino una parte repetida del trabajo.",
    ),
  ),
  project(
    "Laboratorio5",
    "android-kotlin",
    "archive",
    localize("Kotlin lab", "Laboratorio en Kotlin"),
    localize(
      "Later-stage Kotlin coursework from the Android and mobile side of the profile.",
      "Trabajo de Kotlin de una etapa mas avanzada dentro del lado Android y mobile del perfil.",
    ),
    localize(
      "Useful as part of the mobile track even if it is not one of the headline repos.",
      "Util como parte de la linea mobile aunque no sea uno de los repos principales.",
    ),
  ),
  project(
    "Domingazo",
    "android-kotlin",
    "archive",
    localize("Kotlin app experiment", "Experimento de app en Kotlin"),
    localize(
      "A Kotlin-based repo that looks more like an app or prototype than a systems assignment.",
      "Repositorio en Kotlin que parece mas una app o prototipo que una tarea de sistemas.",
    ),
    localize(
      "Adds variety to the mobile side of the archive and keeps the portfolio from looking one-dimensional.",
      "Agrega variedad al lado mobile del archivo y evita que el portafolio se vea unidimensional.",
    ),
  ),
  project(
    "Photos",
    "android-kotlin",
    "archive",
    localize("Photo-focused Kotlin exercise", "Ejercicio de Kotlin enfocado en fotos"),
    localize(
      "A Kotlin repo that likely explores media, UI, or photo-related mobile behavior.",
      "Repositorio en Kotlin que probablemente explora media, UI o comportamiento mobile relacionado con fotos.",
    ),
    localize(
      "Included as part of the broader Android track rather than isolated as a single showcase piece.",
      "Incluido como parte de la linea Android mas amplia y no como pieza aislada de exhibicion.",
    ),
  ),
  project(
    "GenAI_Competition",
    "android-kotlin",
    "archive",
    localize("Competition-oriented prototype", "Prototipo orientado a competencia"),
    localize(
      "A Kotlin repo tied to a GenAI competition context rather than a generic class lab.",
      "Repositorio en Kotlin ligado a un contexto de competencia de GenAI y no a un laboratorio de clase generico.",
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
    localize("GitHub profile configuration", "Configuracion del perfil de GitHub"),
    localize(
      "Profile repository for GitHub presence and account-level presentation details.",
      "Repositorio de perfil para la presencia en GitHub y detalles de presentacion a nivel de cuenta.",
    ),
    localize(
      "Not a product project, but it still belongs in the archive because the public developer surface matters.",
      "No es un proyecto-producto, pero igual pertenece al archivo porque la superficie publica del desarrollador importa.",
    ),
  ),
  project(
    "MicroPoryecto2",
    "java-cs-foundations",
    "archive",
    localize("Small course project", "Proyecto pequeno de curso"),
    localize(
      "A compact course repo that reads as part of the general foundations track.",
      "Repositorio corto de curso que se lee como parte de la linea general de fundamentos.",
    ),
    localize(
      "Kept visible because the archive should reflect progression, including smaller repositories with rougher edges.",
      "Se mantiene visible porque el archivo debe reflejar progresion, incluyendo repos pequenos y mas toscos.",
    ),
  ),
  project(
    "Laboratorio4.2",
    "android-kotlin",
    "archive",
    localize("Intermediate Kotlin lab", "Laboratorio intermedio en Kotlin"),
    localize(
      "Mid-sequence Kotlin coursework from the Android portion of the profile.",
      "Trabajo intermedio en Kotlin dentro de la porcion Android del perfil.",
    ),
    localize(
      "Part of the mobile progression, useful more as continuity than as a standalone highlight.",
      "Parte de la progresion mobile, util mas por continuidad que como highlight aislado.",
    ),
  ),
  project(
    "Lab4Android",
    "android-kotlin",
    "archive",
    localize("Android lab", "Laboratorio Android"),
    localize(
      "Android coursework repo showing the mobile side of the portfolio directly.",
      "Repositorio de curso Android que muestra de forma directa el lado mobile del portafolio.",
    ),
    localize(
      "Important for range: the site should not read as only backend and data when mobile work is present too.",
      "Importante para el rango: el sitio no debe leerse solo como backend y datos cuando tambien hay trabajo mobile.",
    ),
  ),
  project(
    "Laboratorio3_interfacesHerencia",
    "android-kotlin",
    "archive",
    localize("Interfaces and inheritance lab", "Laboratorio de interfaces y herencia"),
    localize(
      "Kotlin repo focused on object-oriented concepts like interfaces and inheritance.",
      "Repositorio en Kotlin enfocado en conceptos orientados a objetos como interfaces y herencia.",
    ),
    localize(
      "Useful because it makes the learning path visible instead of skipping straight to finished-looking repos.",
      "Util porque hace visible el camino de aprendizaje en vez de saltar directo a repos con apariencia final.",
    ),
  ),
  project(
    "Laboratorio3",
    "android-kotlin",
    "archive",
    localize("Kotlin coursework lab", "Laboratorio de curso en Kotlin"),
    localize(
      "Another step in the Kotlin sequence, helpful as part of the wider Android track.",
      "Otro paso dentro de la secuencia de Kotlin, util como parte de la linea Android mas amplia.",
    ),
    localize(
      "Better represented as part of a grouped archive than as a standalone hero project.",
      "Se representa mejor como parte de un archivo agrupado que como proyecto principal aislado.",
    ),
  ),
  project(
    "BellMan-Ford",
    "java-cs-foundations",
    "archive",
    localize("Graph algorithm implementation", "Implementacion de algoritmo de grafos"),
    localize(
      "Repository centered on implementing the Bellman-Ford algorithm in Java.",
      "Repositorio centrado en implementar el algoritmo Bellman-Ford en Java.",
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
    localize("Later-stage homework repo", "Repositorio de tarea de etapa avanzada"),
    localize(
      "One of the later homework repositories in the Java foundations run.",
      "Uno de los repositorios de tarea mas avanzados dentro de la corrida de fundamentos en Java.",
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
    localize("Homework repository", "Repositorio de tarea"),
    localize(
      "Part of the Java homework sequence in the profile.",
      "Parte de la secuencia de tareas en Java del perfil.",
    ),
    localize(
      "Small on its own, but useful inside a transparent archive of how the foundations were built.",
      "Pequeno por si solo, pero util dentro de un archivo transparente de como se construyeron los fundamentos.",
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
      "Good evidence that the profile includes conceptual CS work, not only application-layer exercises.",
      "Buena evidencia de que el perfil incluye trabajo conceptual de computacion y no solo ejercicios de capa aplicativa.",
    ),
  ),
  project(
    "HDT5",
    "java-cs-foundations",
    "archive",
    localize("Python homework repo", "Repositorio de tarea en Python"),
    localize(
      "A Python-based homework repository from the earlier academic work on the profile.",
      "Repositorio de tarea en Python proveniente del trabajo academico mas temprano del perfil.",
    ),
    localize(
      "Useful as part of the long-tail archive because it shows language range and earlier implementation practice.",
      "Util como parte del archivo largo porque muestra rango de lenguaje y practica temprana de implementacion.",
    ),
  ),
  project(
    "HDT4",
    "java-cs-foundations",
    "archive",
    localize("Homework repository", "Repositorio de tarea"),
    localize(
      "Another repo from the Java homework track in the profile.",
      "Otro repositorio dentro de la linea de tareas en Java del perfil.",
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
    localize("Homework repository", "Repositorio de tarea"),
    localize(
      "Early Java coursework repository from the same homework sequence.",
      "Repositorio temprano de trabajo en Java dentro de la misma secuencia de tareas.",
    ),
    localize(
      "More useful in aggregate than alone, which is exactly why the archive exists.",
      "Mas util en conjunto que por separado, que es justamente por lo que existe el archivo.",
    ),
  ),
  project(
    "HDT2",
    "java-cs-foundations",
    "archive",
    localize("Homework repository", "Repositorio de tarea"),
    localize(
      "Early coursework repo from the Java foundations line.",
      "Repositorio temprano de la linea de fundamentos en Java.",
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
      "Assignment repository from the earlier foundations side of the profile.",
      "Repositorio de tarea desde la parte mas temprana de fundamentos del perfil.",
    ),
    localize(
      "Included because the archive should show how the foundation was built, not only the later projects.",
      "Incluido porque el archivo debe mostrar como se construyo la base y no solo los proyectos posteriores.",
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
      "A more domain-shaped class project that helps the archive feel broader than algorithm and lab repos alone.",
      "Proyecto de clase con mas forma de dominio que ayuda a que el archivo se sienta mas amplio que solo repos de algoritmos y laboratorios.",
    ),
  ),
  project(
    "RepositorioTaller1",
    "games-tools-misc",
    "archive",
    localize("Git workshop repo", "Repositorio de taller de Git"),
    localize(
      "Repository from a Git workshop or tooling exercise.",
      "Repositorio proveniente de un taller de Git o ejercicio de herramientas.",
    ),
    localize(
      "Small, but still relevant because developer workflow skills deserve space in the archive too.",
      "Pequeno, pero igual relevante porque las habilidades de workflow del desarrollador tambien merecen espacio en el archivo.",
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
      "Useful because it shows project work done in a group context rather than only solo repositories.",
      "Util porque muestra trabajo de proyecto en contexto grupal y no solo repositorios individuales.",
    ),
  ),
  project(
    "Bingo_PAR",
    "java-cs-foundations",
    "archive",
    localize("Java game project", "Proyecto de juego en Java"),
    localize(
      "Java bingo project that adds some game logic to the course-work side of the profile.",
      "Proyecto de bingo en Java que agrega algo de logica de juego al lado de coursework del perfil.",
    ),
    localize(
      "Another example of the archive being broader than only backend and data repos.",
      "Otro ejemplo de que el archivo es mas amplio que solo repos de backend y datos.",
    ),
  ),
  project(
    "Laboratorio1POO",
    "java-cs-foundations",
    "archive",
    localize("Intro OOP lab", "Laboratorio introductorio de POO"),
    localize(
      "Introductory object-oriented programming classwork repository.",
      "Repositorio introductorio de trabajo de clase en programacion orientada a objetos.",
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
      "Not glamorous, but exactly the kind of repo that should remain visible in a truthful archive.",
      "No es glamoroso, pero es exactamente el tipo de repo que debe seguir visible en un archivo honesto.",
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
      "Older, but still one of the more obviously interactive experiments on the profile.",
      "Mas viejo, pero sigue siendo uno de los experimentos mas claramente interactivos del perfil.",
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
      "Part of the early experimentation layer in the profile and useful as visible progression.",
      "Parte de la capa temprana de experimentacion del perfil y util como progresion visible.",
    ),
  ),
];
