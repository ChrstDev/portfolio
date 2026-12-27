import type { Locale } from "./i18n";

export interface NavItem {
  id: string;
  label: string;
}

export interface StackGroup {
  area: string;
  technologies: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary?: string;
  contributions: string[];
  tags?: string[];
}

export const sharedProfile = {
  name: "Christopher Ramos",
  location: "Lima, Perú",
  email: "ofchrist2@gmail.com",
  github: "https://github.com/ChrstDev",
  linkedin: "https://www.linkedin.com/in/christopher-ramos-torres/",
  // Coloca tu PDF en public/ y pon aquí la ruta (ej. '/cv-christopher-ramos.pdf') para mostrar el enlace.
  cv: "/cv-christopher-ramos.pdf" as string | null,
  themeColor: "#f8faf8",
  monogram: "cr",
  signature: "cr.",
  ogImage: "/og.png",
} as const;

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", url: sharedProfile.linkedin },
  { label: "GitHub", url: sharedProfile.github },
];

const contentByLocale = {
  es: {
    site: {
      language: "es" as Locale,
      locale: "es_PE",
      titleSuffix: "Desarrollo web con Java y TypeScript",
      description:
        "Portafolio de Christopher Ramos, desarrollador backend Java y Oracle en Lima. Experiencia en producción, proyectos web y notas técnicas.",
    },
    profile: {
      ...sharedProfile,
      role: "Desarrollador Backend Java & Oracle",
      intro:
        "Desarrollo sistemas en producción con Java, Oracle PL/SQL y APIs REST. También construyo interfaces web con TypeScript y Astro.",
    },
    navigation: [
      { id: "experiencia", label: "Experiencia" },
      { id: "proyectos", label: "Proyectos" },
      { id: "notas", label: "Notas" },
      { id: "sobre-mi", label: "Sobre mí" },
      { id: "contacto", label: "Contacto" },
    ] satisfies NavItem[],
    hero: {
      firstLine: "Backend Java,",
      secondLine: "datos y ",
      accent: "web.",
      primaryAction: "Ver experiencia",
      secondaryAction: "GitHub",
      footnotes: [
        "Java 8/21 · Spring Boot · Oracle PL/SQL · PostgreSQL",
        "TypeScript · React · Astro · Docker",
      ],
    },
    experience: {
      eyebrow: "Experiencia",
      heading: "Trabajo en producción.",
      items: [
        {
          company: "Progrez Consultores Asociados S.A.C.",
          role: "Desarrollador de Base de Datos y Backend Java",
          period: "Septiembre 2025 – Julio 2026",
          summary:
            "Sistemas operativos del sector telecomunicaciones sobre Java, Apache Tomcat y Oracle Database.",
          contributions: [
            "Resolví timeouts y saturación del pool de conexiones hacia Oracle Database durante una migración de servidores en producción.",
            "Optimicé procedimientos almacenados y paquetes PL/SQL para flujos transaccionales de ventas y gestión de tickets ITSM.",
            "Dividí un controlador monolítico en Java 8 (Servlets / Apache Tomcat) de más de 5,400 líneas para separar las reglas de negocio del acceso a datos.",
          ],
          tags: ["Java 8", "Servlets", "Tomcat", "Oracle", "PL/SQL"],
        },
        {
          company: "Telefónica Tech",
          role: "Desarrollador Oracle PL/SQL y Backend Java",
          period: "Marzo 2025 – Julio 2025",
          contributions: [
            "Desarrollé procedimientos almacenados y triggers para procesos batch sobre Oracle Database.",
            "Afiné consultas críticas con EXPLAIN PLAN y construí APIs REST en Java.",
          ],
          tags: ["Java", "Oracle", "PL/SQL", "APIs REST"],
        },
        {
          company: "Inetum & Freelance",
          role: "Desarrollador Backend Java y Soporte SQL N2",
          period: "Noviembre 2022 – Octubre 2024",
          contributions: [
            "Desarrollé APIs REST en Java con pruebas en JUnit y automatización en GitHub Actions.",
            "Atendí incidencias de soporte N2 en producción resolviendo consultas SQL complejas.",
          ],
          tags: ["Java", "APIs REST", "SQL", "JUnit", "GitHub Actions"],
        },
      ] satisfies ExperienceItem[],
      confidentiality:
        "Por confidencialidad describo únicamente mi rol y el trabajo técnico realizado, sin código, capturas ni nombres de plataformas internas.",
    },
    about: {
      eyebrow: "Sobre mí",
      heading: "Soy Chris.",
      lead: "Antes de cambiar un sistema, prefiero entender bien cómo funciona.",
      paragraphs: [
        "Trabajo como desarrollador de software en Lima. En el día a día mantengo y amplío aplicaciones Java con Oracle, y en mis proyectos personales practico Spring Boot, TypeScript y desarrollo web.",
        "Me siento más cómodo conectando las tres piezas: base de datos, reglas de negocio e interfaz. Desde optimizar una consulta lenta hasta dejar más claro un flujo para el usuario.",
      ],
      stackHeading: "Tecnologías que uso",
    },
    stack: [
      {
        area: "Backend y datos",
        technologies:
          "Java · Spring Boot · Oracle · PL/SQL · PostgreSQL · MySQL · Python",
      },
      {
        area: "Interfaces web",
        technologies:
          "TypeScript · JavaScript · React · Astro · JSP · HTML · CSS",
      },
      {
        area: "Entorno de trabajo",
        technologies:
          "Git · Docker · SQL Developer · JUnit · GitHub Actions · APIs REST",
      },
    ] satisfies StackGroup[],
    contact: {
      eyebrow: "Contacto",
      heading: "Si tienes un proyecto o vacante, escríbeme.",
      description: "Respondo por correo o por LinkedIn.",
      socialLinks,
    },
  },
  en: {
    site: {
      language: "en" as Locale,
      locale: "en_US",
      titleSuffix: "Java Backend, Oracle SQL & TypeScript",
      description:
        "Portfolio of Christopher Ramos, Java and Oracle backend software developer in Lima, Peru. Production experience, web projects, and technical notes.",
    },
    profile: {
      ...sharedProfile,
      location: "Lima, Peru",
      role: "Java & Oracle Backend Developer",
      intro:
        "I build and maintain production systems with Java, Oracle PL/SQL, and REST APIs. I also build web interfaces with TypeScript and Astro.",
    },
    navigation: [
      { id: "experiencia", label: "Experience" },
      { id: "proyectos", label: "Projects" },
      { id: "notas", label: "Notes" },
      { id: "sobre-mi", label: "About" },
      { id: "contacto", label: "Contact" },
    ] satisfies NavItem[],
    hero: {
      firstLine: "Java backend,",
      secondLine: "data and ",
      accent: "web.",
      primaryAction: "View experience",
      secondaryAction: "GitHub",
      footnotes: [
        "Java 8/21 · Spring Boot · Oracle PL/SQL · PostgreSQL",
        "TypeScript · React · Astro · Docker",
      ],
    },
    experience: {
      eyebrow: "Experience",
      heading: "Production work.",
      items: [
        {
          company: "Progrez Consultores Asociados S.A.C.",
          role: "Database & Java Backend Developer",
          period: "September 2025 – July 2026",
          summary:
            "Operational telecom systems built on Java, Apache Tomcat, and Oracle Database.",
          contributions: [
            "Resolved Oracle Database connection pool saturation and timeouts during a live production server migration.",
            "Optimized PL/SQL stored procedures and packages for transactional sales flows and ITSM ticket management.",
            "Split a 5,400+ line monolithic Java 8 Servlet controller (Apache Tomcat) to separate business rules from data access.",
          ],
          tags: ["Java 8", "Servlets", "Tomcat", "Oracle", "PL/SQL"],
        },
        {
          company: "Telefónica Tech",
          role: "Oracle PL/SQL & Java Backend Developer",
          period: "March 2025 – July 2025",
          contributions: [
            "Built Oracle stored procedures and triggers for high-volume batch processing.",
            "Tuned slow production queries with EXPLAIN PLAN and developed Java REST APIs.",
          ],
          tags: ["Java", "Oracle", "PL/SQL", "REST APIs"],
        },
        {
          company: "Inetum & Freelance",
          role: "Java Backend Developer & L2 SQL Support",
          period: "November 2022 – October 2024",
          contributions: [
            "Built Java REST APIs backed by JUnit tests and GitHub Actions automation.",
            "Resolved L2 production incidents through complex SQL troubleshooting and data fixes.",
          ],
          tags: ["Java", "REST APIs", "SQL", "JUnit", "GitHub Actions"],
        },
      ] satisfies ExperienceItem[],
      confidentiality:
        "For confidentiality, I describe only my role and technical work—no proprietary code, screenshots, or internal platform names.",
    },
    about: {
      eyebrow: "About",
      heading: "I'm Chris.",
      lead: "Before changing a system, I prefer to understand how it really works.",
      paragraphs: [
        "I work as a software developer in Lima, Peru. Day to day I maintain and extend Java applications backed by Oracle Database, and in personal projects I work with Spring Boot, TypeScript, and modern web tooling.",
        "I enjoy connecting all three layers: database queries, business rules, and the user interface—whether tuning a slow query or clarifying a workflow.",
      ],
      stackHeading: "Tools I use",
    },
    stack: [
      {
        area: "Backend & data",
        technologies:
          "Java · Spring Boot · Oracle · PL/SQL · PostgreSQL · MySQL · Python",
      },
      {
        area: "Web interfaces",
        technologies:
          "TypeScript · JavaScript · React · Astro · JSP · HTML · CSS",
      },
      {
        area: "Workflow",
        technologies:
          "Git · Docker · SQL Developer · JUnit · GitHub Actions · REST APIs",
      },
    ] satisfies StackGroup[],
    contact: {
      eyebrow: "Contact",
      heading: "Have a role or project in mind? Reach out.",
      description: "I reply over email or LinkedIn.",
      socialLinks,
    },
  },
} as const;

export function getProfileContent(locale: Locale) {
  return contentByLocale[locale];
}
