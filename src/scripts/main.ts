import { initReveal } from "./reveal";
import { initTheme } from "./theme";
import { initTimeline } from "./timeline";

const copyButton =
  document.querySelector<HTMLButtonElement>("[data-copy-email]");
const feedback = document.querySelector<HTMLElement>(".copy-feedback");

if (copyButton && navigator.clipboard && feedback) {
  const button = copyButton;
  const status = feedback;
  const label =
    button.querySelector<HTMLElement>("[data-copy-label]") ?? button;
  const messages = button.dataset;
  let resetTimer: ReturnType<typeof setTimeout> | undefined;
  button.hidden = false;

  button.addEventListener("click", async () => {
    clearTimeout(resetTimer);
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    status.textContent = messages.pending ?? "";
    let permissionTimer: ReturnType<typeof setTimeout> | undefined;

    try {
      await Promise.race([
        navigator.clipboard.writeText(messages.copyEmail ?? ""),
        new Promise<never>((_, reject) => {
          permissionTimer = setTimeout(
            () => reject(new Error("clipboard-timeout")),
            2500,
          );
        }),
      ]);
      status.textContent = messages.success ?? "";
      label.textContent = messages.done ?? "";
      resetTimer = setTimeout(() => {
        label.textContent = messages.idle ?? "";
        status.textContent = "";
      }, 4000);
    } catch {
      label.textContent = messages.idle ?? "";
      status.textContent = messages.error ?? "";
    } finally {
      clearTimeout(permissionTimer);
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  });
}

function initScrollSpy(): void {
  const navLinks = [
    ...document.querySelectorAll<HTMLAnchorElement>(
      '.site-header nav a[href^="#"]',
    ),
  ];
  if (navLinks.length === 0 || !("IntersectionObserver" in window)) return;

  const linkById = new Map<string, HTMLAnchorElement>();
  const sections: HTMLElement[] = [];

  for (const link of navLinks) {
    const id = link.getAttribute("href")?.slice(1);
    const section = id ? document.getElementById(id) : null;
    if (id && section) {
      linkById.set(id, link);
      sections.push(section);
    }
  }
  if (sections.length === 0) return;

  const setActive = (activeId: string | null) => {
    for (const [id, link] of linkById) {
      const current = id === activeId;
      link.classList.toggle("is-current", current);
      if (current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    },
    { rootMargin: "-30% 0px -60% 0px" },
  );

  sections.forEach((section) => observer.observe(section));
}

function initMobileMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  const mobile = window.matchMedia("(max-width: 760px)");
  toggle.hidden = false;
  nav.dataset.collapsible = "true";

  const setOpen = (open: boolean) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    const label = open ? toggle.dataset.closeLabel : toggle.dataset.openLabel;
    if (label) toggle.setAttribute("aria-label", label);
  };

  toggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  mobile.addEventListener("change", (event) => {
    if (!event.matches) setOpen(false);
  });
}

function initMobileExperience(): void {
  const items = [
    ...document.querySelectorAll<HTMLDetailsElement>(
      'details[data-collapse-mobile="true"]',
    ),
  ];
  if (items.length === 0) return;

  const mobile = window.matchMedia("(max-width: 760px)");
  const sync = () => {
    items.forEach((details) => {
      details.open = !mobile.matches;
    });
  };
  sync();
  mobile.addEventListener("change", sync);
}

initTheme();
initReveal();
initTimeline();
initScrollSpy();
initMobileMenu();
initMobileExperience();
