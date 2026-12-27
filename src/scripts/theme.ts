type ThemePreference = "system" | "light" | "dark";

const STORAGE_KEY = "theme";
const ORDER: ThemePreference[] = ["system", "light", "dark"];
const ICONS: Record<ThemePreference, "monitor" | "sun" | "moon"> = {
  system: "monitor",
  light: "sun",
  dark: "moon",
};

const LABELS = {
  es: {
    system: "Sistema",
    light: "Claro",
    dark: "Oscuro",
    prefix: "Tema",
    nextAction: "Cambiar a",
    titleHint: "clic para cambiar a",
  },
  en: {
    system: "System",
    light: "Light",
    dark: "Dark",
    prefix: "Theme",
    nextAction: "Switch to",
    titleHint: "click to switch to",
  },
} as const;

const LIGHT_COLOR = "#f8faf8";
const DARK_COLOR = "#101713";

function readPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // storage unavailable (private mode or blocked)
  }
  return "system";
}

function savePreference(pref: ThemePreference): void {
  try {
    if (pref === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, pref);
  } catch {
    // ignore storage errors
  }
}

export function initTheme(): void {
  const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
  if (!button) return;

  const lang = document.documentElement.lang.startsWith("en") ? "en" : "es";
  const text = LABELS[lang];
  const label = button.querySelector<HTMLElement>("[data-theme-label]");
  const useEl = button.querySelector<SVGUseElement>("use");
  const themeColorMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  let current = readPreference();

  function sync(): void {
    const resolvedDark =
      current === "dark" || (current === "system" && systemDark.matches);

    if (current === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = current;

    if (themeColorMeta) {
      themeColorMeta.content = resolvedDark ? DARK_COLOR : LIGHT_COLOR;
    }

    const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
    if (label) label.textContent = text[current];
    if (useEl) useEl.setAttribute("href", `/svg/${ICONS[current]}.svg#icon`);
    button!.setAttribute(
      "aria-label",
      `${text.prefix}: ${text[current]}. ${text.nextAction} ${text[next]}`,
    );
    button!.title = `${text.prefix}: ${text[current]} (${text.titleHint} ${text[next]})`;
  }

  button.hidden = false;
  sync();

  button.addEventListener("click", () => {
    current = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
    savePreference(current);
    sync();
  });

  systemDark.addEventListener("change", () => {
    if (current === "system") sync();
  });
}
