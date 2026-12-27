export type Locale = "es" | "en";

export function getHomePath(locale: Locale): string {
  return locale === "en" ? "/en/" : "/";
}

export function getProjectPath(locale: Locale, slug: string): string {
  return locale === "en" ? `/en/projects/${slug}/` : `/proyectos/${slug}/`;
}

export function getNotePath(locale: Locale, slug: string): string {
  return locale === "en" ? `/en/notes/${slug}/` : `/notas/${slug}/`;
}

export function getAlternatePath(pathname: string, locale: Locale): string {
  if (locale === "es") {
    if (pathname.startsWith("/proyectos/")) {
      return pathname.replace("/proyectos/", "/en/projects/");
    }
    if (pathname.startsWith("/notas/")) {
      return pathname.replace("/notas/", "/en/notes/");
    }
    return "/en/";
  }

  if (pathname.startsWith("/en/projects/")) {
    return pathname.replace("/en/projects/", "/proyectos/");
  }
  if (pathname.startsWith("/en/notes/")) {
    return pathname.replace("/en/notes/", "/notas/");
  }
  return "/";
}

export const uiText = {
  es: {
    skipContent: "Saltar al contenido",
    mainNav: "Navegación principal",
    homeLabel: "inicio",
    switchLangLabel: "Switch to English",
    switchLangShort: "EN",
    menuLabel: "Menú",
    menuOpenAria: "Abrir navegación",
    menuCloseAria: "Cerrar navegación",
    showHighlights: "Ver logros",
    hideHighlights: "Ocultar logros",
    newTab: ", abre en otra pestaña",
    backToTop: "Volver arriba",
    technologies: "Tecnologías",
    technologiesOf: "Tecnologías de",
    technologiesUsedAt: "Tecnologías usadas en",
    viewProject: "Ver proyecto",
    viewDetails: "Ver detalles de",
    viewDemo: "Ver demo",
    codeGithub: "Código en GitHub",
    viewCodeGithub: "Ver código en GitHub",
    projectCapture: "Captura del proyecto",
    noCapture: "Sin captura disponible",
    allProjects: "Todos los proyectos",
    context: "Contexto",
    decisions: "Decisiones técnicas",
    tradeoffs: "Trade-offs",
    scope: "Estado actual",
    next: "Pendiente",
    otherProjects: "Otros proyectos",
    nextProject: "Siguiente proyecto:",
    backToProjects: "Volver a proyectos",
    contactLink: "Contacto",
    readNote: "Leer nota",
    allNotes: "Todas las notas",
    otherNotes: "Otras notas",
    nextNote: "Siguiente nota:",
    backToNotes: "Volver a notas",
    cvHero: "CV (PDF)",
    cvDownload: "Descargar CV",
    copy: {
      idle: "Copiar correo",
      pending: "Copiando…",
      done: "Copiado",
      success: "Correo copiado al portapapeles.",
      error: "No se pudo copiar. Puedes seleccionarlo o abrir tu cliente de correo.",
    },
    theme: {
      system: "Sistema",
      light: "Claro",
      dark: "Oscuro",
      initialAria: "Tema: Sistema. Cambiar a Claro",
    },
  },
  en: {
    skipContent: "Skip to content",
    mainNav: "Main navigation",
    homeLabel: "home",
    switchLangLabel: "Cambiar a Español",
    switchLangShort: "ES",
    menuLabel: "Menu",
    menuOpenAria: "Open navigation",
    menuCloseAria: "Close navigation",
    showHighlights: "View highlights",
    hideHighlights: "Hide highlights",
    newTab: ", opens in a new tab",
    backToTop: "Back to top",
    technologies: "Technologies",
    technologiesOf: "Technologies used in",
    technologiesUsedAt: "Technologies used at",
    viewProject: "View project",
    viewDetails: "View details for",
    viewDemo: "Live demo",
    codeGithub: "GitHub code",
    viewCodeGithub: "View code on GitHub",
    projectCapture: "Project screenshot",
    noCapture: "No screenshot available",
    allProjects: "All projects",
    context: "Context",
    decisions: "Technical decisions",
    tradeoffs: "Trade-offs",
    scope: "Current status",
    next: "Next steps",
    otherProjects: "More projects",
    nextProject: "Next project:",
    backToProjects: "Back to projects",
    contactLink: "Contact",
    readNote: "Read note",
    allNotes: "All notes",
    otherNotes: "More notes",
    nextNote: "Next note:",
    backToNotes: "Back to notes",
    cvHero: "Resume (PDF)",
    cvDownload: "Download Resume",
    copy: {
      idle: "Copy email",
      pending: "Copying…",
      done: "Copied",
      success: "Email copied to clipboard.",
      error: "Could not copy. Select the address or open your mail client.",
    },
    theme: {
      system: "System",
      light: "Light",
      dark: "Dark",
      initialAria: "Theme: System. Switch to Light",
    },
  },
} as const;
