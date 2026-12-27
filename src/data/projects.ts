import type { Locale } from "./i18n";

export interface DiagramNode {
  label: string;
  title: string;
  subtitle: string;
  footnote: string;
  accent?: boolean;
}

export interface ProjectDiagram {
  title: string;
  meta: string;
  accessibleLabel: string;
  nodes: DiagramNode[];
  connections: string[];
  footnote: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  tags: string[];
  repository: string | null;
  demo?: string;
  image: string | null;
  imageAlt: string;
  context: string;
  decisions: [string, string][];
  tradeoffs?: [string, string][];
  scope: string;
  next: string;
  diagram?: ProjectDiagram;
}

export interface ArchiveLink {
  label: string;
  url: string;
}

const projectsSectionByLocale = {
  es: {
    eyebrow: "Proyectos",
    heading: "Trabajo reciente.",
    description: ["Código, decisiones técnicas", "y despliegue en producción."],
    archiveLabel: "Otros repositorios en GitHub",
  },
  en: {
    eyebrow: "Projects",
    heading: "Recent work.",
    description: ["Code, architectural decisions,", "and real deployments."],
    archiveLabel: "More repositories on GitHub",
  },
} as const;

const projectsByLocale: Record<Locale, Project[]> = {
  es: [
    {
      slug: "tana",
      name: "Tana",
      category: "Plataforma editorial web",
      status: "En producción",
      summary:
        "Catálogo y lector web de publicaciones por capítulos: API REST en Java 21 con Spring Boot, PostgreSQL en Neon, imágenes en Supabase Storage y frontend SSR en Cloudflare Workers.",
      tags: [
        "Java 21",
        "Spring Boot",
        "PostgreSQL",
        "Astro",
        "Cloudflare",
        "Supabase",
      ],
      repository: "https://github.com/ChrstDev/tana-v2",
      demo: "https://tana-v2-frontend.tanav2.workers.dev/",
      image: null,
      imageAlt: "",
      context:
        "Construí Tana para llevar una arquitectura full stack separada a producción real: catálogo con búsqueda y paginación en servidor, control de visibilidad editorial (borrador y publicado) y lectura secuencial de capítulos.",
      decisions: [
        [
          "Consultas SQL sin N+1",
          "En el listado paginado agrupo los conteos de capítulos publicados en una sola consulta por lote y uso procedimientos almacenados en PostgreSQL para el orden del catálogo.",
        ],
        [
          "Visibilidad editorial y acceso seguro a medios",
          "La API filtra por estado publicado antes de devolver cualquier registro o imagen y valida rutas canónicas (toRealPath) para bloquear accesos fuera del directorio configurado.",
        ],
        [
          "Almacenamiento desacoplado de la API",
          "La capa de medios alterna por variables de entorno entre disco local y almacenamiento externo (Supabase Storage), evitando cargar el servicio Java en Render con archivos estáticos.",
        ],
      ],
      tradeoffs: [
        [
          "SQL / PLpgSQL frente a lógica 100% ORM",
          "Delegué el orden del catálogo y conteo publicado a PostgreSQL para evitar N+1 y controlar el plan de ejecución; el compromiso es mantener el esquema SQL alineado manualmente con Hibernate (ddl-auto: validate).",
        ],
        [
          "Infraestructura gratuita frente a disponibilidad siempre activa",
          "Elegí Render + Neon + Cloudflare Workers para operar sin costo fijo; el sacrificio es un cold start de ~30–50s en el backend Java tras periodos de inactividad.",
        ],
      ],
      scope:
        "Desplegado con Cloudflare Workers, Render, Neon y Supabase Storage. El backend corre en el plan gratuito de Render, así que la primera petición tras inactividad puede tardar unos segundos en despertar.",
      next: "Añadir pruebas de integración para visibilidad y rutas de medios, un panel editorial con autenticación JWT y el README raíz con pasos de levantado en Docker.",
      diagram: {
        title: "tana-v2",
        meta: "Cloudflare · Render · Neon · Supabase",
        accessibleLabel:
          "Arquitectura de Tana: frontend Astro SSR en Cloudflare Workers, API REST Java 21 con Spring Boot en Render, PostgreSQL en Neon y medios en Supabase Storage.",
        nodes: [
          {
            label: "Frontend",
            title: "Astro SSR",
            subtitle: "Cloudflare Workers",
            footnote: "Catálogo y lector",
          },
          {
            label: "API REST",
            title: "Spring Boot",
            subtitle: "Java 21 · Render",
            footnote: "Paginación y reglas",
            accent: true,
          },
          {
            label: "Datos y media",
            title: "PostgreSQL",
            subtitle: "Neon · Supabase",
            footnote: "BD y Storage",
          },
        ],
        connections: ["HTTP", "JPA"],
        footnote:
          "Frontend en Cloudflare conectado a la API en Render, PostgreSQL en Neon y archivos en Supabase.",
        caption: "Arquitectura desplegada en producción",
      },
    },
    {
      slug: "jobspy-peru",
      name: "JobSpy Perú",
      category: "Herramienta web local",
      status: "Open source",
      summary:
        "Agregador local de ofertas laborales en Python sin frameworks frontend: consulta 4 portales con progreso SSE, deduplica vacantes, detecta brechas técnicas y genera PDFs ATS de 1 página.",
      tags: [
        "Python",
        "ThreadingHTTPServer",
        "SSE",
        "BeautifulSoup",
        "pypdf",
        "Load Tests",
      ],
      repository: "https://github.com/ChrstDev/jobspy-peru",
      image: null,
      imageAlt: "",
      context:
        "Construí esta herramienta para centralizar búsquedas en LinkedIn, Indeed, Bumeran y Computrabajo en un solo panel local, filtrando ruido fuera de perfil y midiendo brechas reales sin depender de servicios de pago.",
      decisions: [
        [
          "Deduplicación y filtrado determinista",
          "Normalizo variantes de empresas entre portales (ej. INDRA / INDRA PERU / Indra Group) conservando la copia más completa y aplicando filtros estrictos por stack. En benchmark procesa 1,000 ofertas a 500 únicas en ~153 ms.",
        ],
        [
          "Servidor stdlib concurrente con SSE y locks",
          "Implementé el panel sobre ThreadingHTTPServer con Server-Sent Events para progreso en vivo, locks de archivo para escrituras seguras y validación contra path traversal (HTTP 400).",
        ],
        [
          "Generación limpia de PDF y suite de carga",
          "Exporto a 1 página con Edge/Chrome headless limpiando metadatos con pypdf, respaldado por tests_carga.py: 60 peticiones concurrentes en 12 hilos en 0.52s (114.5 req/s, 0 errores, p95 de 138 ms).",
        ],
      ],
      tradeoffs: [
        [
          "Almacenamiento JSON local frente a base de datos",
          "Elegí archivos JSON con locks de hilo y backups automáticos para correr en cualquier PC sin levantar contenedores; el límite es uso individual local y no multiusuario.",
        ],
        [
          "Scrapers directos frente a APIs oficiales",
          "Permite cubrir portales peruanos sin API pública (Bumeran y Computrabajo), asumiendo mantenimiento si cambia el HTML y límites de velocidad (HTTP 429) en LinkedIn.",
        ],
      ],
      scope:
        "Aplicación local lista para clonar con perfil_maestro.example.json ficticio, todos los datos personales aislados por .gitignore y suite de pruebas funcionales y de carga pasando al 100%.",
      next: "Añadir pruebas de arranque limpio sin perfil_maestro.json y un workflow de GitHub Actions que ejecute los tests funcionales automáticamente en cada push.",
      diagram: {
        title: "jobspy-peru",
        meta: "Python stdlib · SSE · PDF",
        accessibleLabel:
          "Arquitectura de JobSpy Perú: panel local HTTP con SSE, motor Python de scrapers con deduplicación y locks, y almacenamiento JSON con exportador PDF.",
        nodes: [
          {
            label: "Panel local",
            title: "HTTP + SSE",
            subtitle: "127.0.0.1:8765",
            footnote: "Sin frameworks JS",
          },
          {
            label: "Motor Python",
            title: "Agregador",
            subtitle: "4 portales · Locks",
            footnote: "Deduplicación y score",
            accent: true,
          },
          {
            label: "Salida",
            title: "JSON + PDF",
            subtitle: "Headless · pypdf",
            footnote: "114.5 req/s · Tests",
          },
        ],
        connections: ["SSE", "I/O"],
        footnote:
          "Panel local concurrente conectado a 4 fuentes, deduplicación normalizada y exportador PDF de 1 página.",
        caption: "Arquitectura local y pruebas de carga",
      },
    },
  ],
  en: [
    {
      slug: "tana",
      name: "Tana",
      category: "Web publishing platform",
      status: "In production",
      summary:
        "Catalog and chapter reader built on a separated stack: Java 21 Spring Boot REST API, PostgreSQL on Neon, media on Supabase Storage, and an Astro SSR frontend on Cloudflare Workers.",
      tags: [
        "Java 21",
        "Spring Boot",
        "PostgreSQL",
        "Astro",
        "Cloudflare",
        "Supabase",
      ],
      repository: "https://github.com/ChrstDev/tana-v2",
      demo: "https://tana-v2-frontend.tanav2.workers.dev/",
      image: null,
      imageAlt: "",
      context:
        "I built Tana to ship a cleanly decoupled full-stack architecture to real cloud infrastructure: server-side search and pagination, editorial visibility rules (draft vs. published), and sequential chapter reading.",
      decisions: [
        [
          "N+1-free SQL queries",
          "For paginated catalog pages I batch published chapter counts in a single grouped query and use PostgreSQL stored procedures for catalog ordering.",
        ],
        [
          "Editorial visibility & safe media serving",
          "The API enforces published-only visibility before returning records or files and validates canonical paths (toRealPath) to block path-traversal access outside the media directory.",
        ],
        [
          "Decoupled media storage",
          "The media layer switches via environment variables between local disk and external object storage (Supabase Storage), keeping static assets off the Java API on Render.",
        ],
      ],
      tradeoffs: [
        [
          "SQL / PLpgSQL vs. 100% ORM logic",
          "Moving catalog ordering and counts to PostgreSQL avoids N+1 queries and keeps execution plans predictable; the trade-off is keeping SQL migrations aligned with Hibernate (ddl-auto: validate).",
        ],
        [
          "Free-tier hosting vs. always-on instances",
          "Using Render + Neon + Cloudflare Workers keeps hosting cost at zero; the trade-off is a ~30–50s cold start on the Java backend after idle periods.",
        ],
      ],
      scope:
        "Deployed across Cloudflare Workers, Render, Neon, and Supabase Storage. Because the Java backend runs on Render's free tier, the first request after inactivity may take a few seconds to wake up.",
      next: "Add integration tests for editorial visibility and media paths, an authenticated editorial dashboard with JWT, and a root Docker Compose README.",
      diagram: {
        title: "tana-v2",
        meta: "Cloudflare · Render · Neon · Supabase",
        accessibleLabel:
          "Tana architecture: Astro SSR frontend on Cloudflare Workers, Java 21 Spring Boot REST API on Render, PostgreSQL on Neon, and media on Supabase Storage.",
        nodes: [
          {
            label: "Frontend",
            title: "Astro SSR",
            subtitle: "Cloudflare Workers",
            footnote: "Catalog & reader",
          },
          {
            label: "REST API",
            title: "Spring Boot",
            subtitle: "Java 21 · Render",
            footnote: "Pagination & rules",
            accent: true,
          },
          {
            label: "Data & media",
            title: "PostgreSQL",
            subtitle: "Neon · Supabase",
            footnote: "DB & Storage",
          },
        ],
        connections: ["HTTP", "JPA"],
        footnote:
          "Cloudflare frontend connected to Render API, PostgreSQL on Neon, and media in Supabase.",
        caption: "Production cloud architecture",
      },
    },
    {
      slug: "jobspy-peru",
      name: "JobSpy Perú",
      category: "Local web tool",
      status: "Open source",
      summary:
        "Zero-framework Python job aggregator for Peru: queries 4 job boards with live SSE progress, deduplicates listings across portals, flags real skill gaps, and exports 1-page ATS PDFs.",
      tags: [
        "Python",
        "ThreadingHTTPServer",
        "SSE",
        "BeautifulSoup",
        "pypdf",
        "Load Tests",
      ],
      repository: "https://github.com/ChrstDev/jobspy-peru",
      image: null,
      imageAlt: "",
      context:
        "I built this local tool to unify job searches across LinkedIn, Indeed, Bumeran, and Computrabajo into a single dashboard—filtering out irrelevant roles and tracking real skill gaps without paid services.",
      decisions: [
        [
          "Deterministic deduplication & filtering",
          "Normalizes company name variants across portals (e.g. INDRA / INDRA PERU / Indra Group) while retaining the richest description. Benchmarks deduplicate 1,000 listings down to 500 unique entries in ~153 ms.",
        ],
        [
          "Concurrent stdlib server with SSE & locks",
          "Built directly on Python's ThreadingHTTPServer with Server-Sent Events for live progress, thread-safe file locks for writes, and path-traversal protection (HTTP 400).",
        ],
        [
          "Clean PDF export & load test suite",
          "Exports 1-page PDFs via headless Edge/Chrome with pypdf metadata cleanup, verified by tests_carga.py: 60 concurrent requests across 12 threads in 0.52s (114.5 req/s, 0 errors, 138 ms p95).",
        ],
      ],
      tradeoffs: [
        [
          "Local JSON storage vs. database engine",
          "File-locked JSON with automatic backups lets the app run on any laptop without containers; the limit is single-user local usage rather than multi-tenant concurrency.",
        ],
        [
          "Direct scrapers vs. official APIs",
          "Covers local Peruvian boards without public APIs (Bumeran and Computrabajo), at the cost of parser upkeep when HTML changes and rate limits (HTTP 429) on LinkedIn.",
        ],
      ],
      scope:
        "Ready-to-clone local app with a synthetic perfil_maestro.example.json template, personal data excluded via .gitignore, and functional + load tests passing.",
      next: "Add clean-start tests without perfil_maestro.json and a GitHub Actions workflow to run functional tests on every push.",
      diagram: {
        title: "jobspy-peru",
        meta: "Python stdlib · SSE · PDF",
        accessibleLabel:
          "JobSpy Perú architecture: local HTTP/SSE dashboard, Python scraper engine with deduplication and locks, and JSON storage with PDF exporter.",
        nodes: [
          {
            label: "Local UI",
            title: "HTTP + SSE",
            subtitle: "127.0.0.1:8765",
            footnote: "No JS frameworks",
          },
          {
            label: "Python engine",
            title: "Aggregator",
            subtitle: "4 boards · Locks",
            footnote: "Dedup & scoring",
            accent: true,
          },
          {
            label: "Output",
            title: "JSON + PDF",
            subtitle: "Headless · pypdf",
            footnote: "114.5 req/s · Tests",
          },
        ],
        connections: ["SSE", "I/O"],
        footnote:
          "Concurrent local dashboard pulling from 4 sources, normalized deduplication, and 1-page PDF export.",
        caption: "Local architecture & load benchmarks",
      },
    },
  ],
};

export function getProjectsSection(locale: Locale) {
  return projectsSectionByLocale[locale];
}

export function getProjects(locale: Locale): Project[] {
  return projectsByLocale[locale];
}

export const archive: ArchiveLink[] = [];
