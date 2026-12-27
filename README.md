# Portafolio de Christopher | Astro + TypeScript

Portafolio estático bilingüe (`ES` en `/` y `EN` en `/en/`) con tema `Sistema / Claro / Oscuro`, rama de experiencia animada con GSAP, casos de estudio de proyectos y notas técnicas.

## Estructura

```text
src/
  data/
    i18n.ts                      Rutas y textos compartidos ES/EN
    profile.ts                   Perfil, SEO, navegación, experiencia, sobre mí, stack y contacto
    projects.ts                  Proyectos destacados (ES/EN)
    notes.ts                     Notas técnicas breves (ES/EN)
  views/
    HomePage.astro               Vista principal compartida (ES/EN)
    ProjectDetailPage.astro      Ficha de proyecto compartida (ES/EN)
    NoteDetailPage.astro         Nota técnica compartida (ES/EN)
  components/
    Header.astro                 Header sticky, selector ES/EN y tema
    Footer.astro
    ProjectCard.astro
    ProjectVisual.astro
    TechnologyList.astro
    Contact.astro
    Icon.astro
  layouts/MainLayout.astro
  pages/
    index.astro                  Inicio ES
    proyectos/[slug].astro       Proyectos ES
    notas/[slug].astro           Notas ES
    en/                          Rutas equivalentes en inglés
    404.astro
  styles/global.css
  scripts/
    main.ts                      Copiar correo + scroll-spy
    theme.ts                     Tema Sistema / Claro / Oscuro
    timeline.ts                  Rama de experiencia con GSAP ScrollTrigger
    reveal.ts                    Aparición progresiva
public/
  svg/
  og.png
  favicon.svg
  robots.txt
```

## Desarrollo

```powershell
pnpm install
pnpm dev
pnpm check
pnpm build
pnpm preview
```
