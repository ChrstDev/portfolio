import type { Locale } from "./i18n";

export interface NoteSection {
  heading: string;
  paragraphs: string[];
  code?: string;
}

export interface Note {
  slug: string;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  tags: string[];
  sections: NoteSection[];
}

const notesSectionByLocale = {
  es: {
    eyebrow: "Notas técnicas",
    heading: "Problemas reales y cómo los resolví.",
    description: [
      "Apuntes breves sobre producción,",
      "SQL y refactorización sin exponer código privado.",
    ],
  },
  en: {
    eyebrow: "Technical notes",
    heading: "Real problems and how I solved them.",
    description: [
      "Short engineering notes on production,",
      "SQL, and refactoring without proprietary code.",
    ],
  },
} as const;

const notesByLocale: Record<Locale, Note[]> = {
  es: [
    {
      slug: "pool-conexiones-oracle-tomcat",
      date: "2026",
      readTime: "3 min",
      title: "Saturación del pool de conexiones Oracle + Tomcat en una migración",
      summary:
        "Cómo rastrear timeouts en producción cuando el problema no es la consulta más lenta, sino sesiones retenidas y límites del pool.",
      tags: ["Oracle", "Tomcat", "Java", "Producción"],
      sections: [
        {
          heading: "El síntoma",
          paragraphs: [
            "Durante una migración de servidores en producción, el sistema Java sobre Apache Tomcat empezó a lanzar timeouts intermitentes en horas pico. Reiniciar el nodo daba alivio unos minutos, pero el problema volvía rápido.",
          ],
        },
        {
          heading: "Dónde estaba el cuello de botella",
          paragraphs: [
            "Al contrastar los hilos bloqueados de Tomcat contra las sesiones abiertas en Oracle (V$SESSION), se veía que el pool llegaba al tope mientras varias sesiones quedaban en estado INACTIVE o esperando un cierre que no ocurría al producirse excepciones en ramas antiguas del código.",
            "Además, el cambio de red entre el servidor de aplicaciones y la base de datos hizo más costosos los flujos que abrían y cerraban conexiones repetidas dentro de una misma petición.",
          ],
        },
        {
          heading: "La solución aplicada",
          paragraphs: [
            "Se auditaron los bloques sin try-with-resources para garantizar el cierre de Connection, PreparedStatement y ResultSet incluso ante errores, se ajustaron los timeouts y el tamaño máximo del pool acorde a la concurrencia real, y se consolidaron llamadas repetidas en paquetes PL/SQL.",
          ],
          code: `try (Connection conn = dataSource.getConnection();
     CallableStatement stmt = conn.prepareCall("{call pkg_ops.procesar_ticket(?, ?)}")) {
    stmt.setLong(1, ticketId);
    stmt.registerOutParameter(2, Types.VARCHAR);
    stmt.execute();
    return stmt.getString(2);
}`,
        },
      ],
    },
    {
      slug: "refactor-servlet-monolitico-java",
      date: "2026",
      readTime: "3 min",
      title: "Dividir un controlador Servlet de 5,400 líneas sin romper producción",
      summary:
        "Estrategia incremental para separar reglas de negocio y acceso a datos en código Java 8 heredado manteniendo intacto el contrato HTTP.",
      tags: ["Java 8", "Servlets", "Refactor", "Arquitectura"],
      sections: [
        {
          heading: "El problema",
          paragraphs: [
            "Un único Servlet concentraba enrutamiento por parámetro, validaciones de negocio, armado manual de SQL y respuestas JSON/JSP en más de 5,400 líneas. Cada cambio pequeño implicaba riesgo alto de regresión en flujos que no tenían relación entre sí.",
          ],
        },
        {
          heading: "Enfoque incremental (sin reescritura big-bang)",
          paragraphs: [
            "Reescribir todo desde cero en producción no era viable. En su lugar, mantuve el Servlet como capa delgada de entrada/salida (leer parámetros HTTP, delegar y devolver respuesta) y fui extrayendo módulo por módulo: primero clases de servicio con las reglas puras y luego repositorios dedicados al acceso a Oracle.",
            "Cada extracción respetó exactamente los mismos códigos de respuesta y nombres de parámetros existentes para que las vistas JSP y clientes JavaScript siguieran funcionando sin cambios paralelos.",
          ],
        },
        {
          heading: "Resultado",
          paragraphs: [
            "Los cambios nuevos pasaron de tocar un archivo monolítico difícil de revisar a clases acotadas con responsabilidades claras, facilitando detectar fugas de conexiones, probar reglas aisladas y reducir el tiempo de diagnóstico en incidencias.",
          ],
        },
      ],
    },
    {
      slug: "evitar-n-mas-1-spring-jpa",
      date: "2026",
      readTime: "2 min",
      title: "Evitar consultas N+1 en Spring Data JPA con conteos por lote",
      summary:
        "Patrón aplicado en Tana para paginar catálogos en PostgreSQL y calcular conteos relacionados en una sola consulta agrupada.",
      tags: ["Spring Boot", "JPA", "PostgreSQL", "SQL"],
      sections: [
        {
          heading: "Por qué aparece el N+1 en catálogos",
          paragraphs: [
            "Al mostrar una página de 20 elementos junto con la cantidad de capítulos publicados de cada uno, el enfoque ingenuo ejecuta 1 consulta para la página y 20 consultas adicionales (o carga colecciones LAZY completas en memoria).",
          ],
        },
        {
          heading: "Consulta por lote + mapa en memoria",
          paragraphs: [
            "En Tana separo el flujo en dos consultas fijas sin importar el tamaño de página: primero obtengo la página ordenada de IDs y, si no está vacía, ejecuto una sola consulta GROUP BY filtrada con IN (:ids) que proyecto directo a un DTO y cargo en un Map<Long, Long>.",
          ],
          code: `List<Long> ids = page.getContent().stream().map(Item::getId).toList();
Map<Long, Long> counts = new HashMap<>();

if (!ids.isEmpty()) {
    for (CountRow row : chapterRepo.countPublishedByParentIds(ids)) {
        counts.put(row.parentId(), row.total());
    }
}`,
        },
        {
          heading: "Trade-off",
          paragraphs: [
            "Requiere una consulta explícita adicional en el repositorio en lugar de navegar la relación del ORM, pero garantiza exactamente 2 queries predecibles por página y evita traer miles de filas hijas solo para contarlas.",
          ],
        },
      ],
    },
  ],
  en: [
    {
      slug: "pool-conexiones-oracle-tomcat",
      date: "2026",
      readTime: "3 min",
      title: "Diagnosing Oracle + Tomcat connection pool saturation during a migration",
      summary:
        "How to trace production timeouts when the bottleneck is not a single slow query, but leaked sessions and pool limits.",
      tags: ["Oracle", "Tomcat", "Java", "Production"],
      sections: [
        {
          heading: "The symptom",
          paragraphs: [
            "During a production server migration, a Java application on Apache Tomcat started throwing intermittent timeouts under peak traffic. Restarting the node helped for a few minutes before connections saturated again.",
          ],
        },
        {
          heading: "Finding the bottleneck",
          paragraphs: [
            "Comparing blocked Tomcat threads against Oracle V$SESSION revealed the pool hitting its cap while sessions sat INACTIVE or unclosed along exception paths in legacy code.",
            "Higher network latency between the new app server and Oracle also amplified flows that opened and closed multiple connections inside a single request.",
          ],
        },
        {
          heading: "The fix",
          paragraphs: [
            "We audited legacy blocks lacking try-with-resources so Connection, PreparedStatement, and ResultSet always closed on failure, tuned pool sizing and wait timeouts to actual concurrency, and consolidated repeated round-trips into PL/SQL packages.",
          ],
          code: `try (Connection conn = dataSource.getConnection();
     CallableStatement stmt = conn.prepareCall("{call pkg_ops.process_ticket(?, ?)}")) {
    stmt.setLong(1, ticketId);
    stmt.registerOutParameter(2, Types.VARCHAR);
    stmt.execute();
    return stmt.getString(2);
}`,
        },
      ],
    },
    {
      slug: "refactor-servlet-monolitico-java",
      date: "2026",
      readTime: "3 min",
      title: "Splitting a 5,400-line Java 8 Servlet controller without breaking production",
      summary:
        "An incremental strategy to separate business logic and SQL access in legacy Java code while keeping HTTP contracts untouched.",
      tags: ["Java 8", "Servlets", "Refactoring", "Architecture"],
      sections: [
        {
          heading: "The problem",
          paragraphs: [
            "A single Servlet handled parameter routing, business validations, inline SQL, and JSON/JSP responses across 5,400+ lines. Even small changes risked regressing unrelated operational flows.",
          ],
        },
        {
          heading: "Incremental extraction (no big-bang rewrite)",
          paragraphs: [
            "A full rewrite in production was too risky. Instead, I kept the Servlet as a thin HTTP adapter and extracted one flow at a time: first service classes holding business rules, then focused data-access classes for Oracle queries.",
            "Every extraction preserved the exact existing request parameters and response shapes so legacy JSP views and JavaScript clients kept working without coordinated rewrites.",
          ],
        },
        {
          heading: "Outcome",
          paragraphs: [
            "New features moved from editing a fragile monolith to small, focused classes—making connection leaks easier to spot, logic easier to verify, and production incidents faster to trace.",
          ],
        },
      ],
    },
    {
      slug: "evitar-n-mas-1-spring-jpa",
      date: "2026",
      readTime: "2 min",
      title: "Eliminating N+1 queries in Spring Data JPA with batched counts",
      summary:
        "The pattern used in Tana to paginate PostgreSQL catalogs and compute related counts in a single grouped query.",
      tags: ["Spring Boot", "JPA", "PostgreSQL", "SQL"],
      sections: [
        {
          heading: "Why N+1 sneaks into catalog screens",
          paragraphs: [
            "Rendering a 20-item page alongside each item's published chapter count naively triggers 1 parent query plus 20 extra queries—or loads entire LAZY collections into memory just to call .size().",
          ],
        },
        {
          heading: "Batched query + in-memory map",
          paragraphs: [
            "In Tana I cap catalog pages to 2 fixed queries regardless of page size: fetch the paginated parents first, then run a single GROUP BY query filtered with IN (:ids) projected into a DTO and indexed into a Map<Long, Long>.",
          ],
          code: `List<Long> ids = page.getContent().stream().map(Item::getId).toList();
Map<Long, Long> counts = new HashMap<>();

if (!ids.isEmpty()) {
    for (CountRow row : chapterRepo.countPublishedByParentIds(ids)) {
        counts.put(row.parentId(), row.total());
    }
}`,
        },
        {
          heading: "Trade-off",
          paragraphs: [
            "It adds one explicit repository method instead of traversing ORM collections, but guarantees 2 predictable queries per page without hydrating thousands of child rows.",
          ],
        },
      ],
    },
  ],
};

export function getNotesSection(locale: Locale) {
  return notesSectionByLocale[locale];
}

export function getNotes(locale: Locale): Note[] {
  return notesByLocale[locale];
}
