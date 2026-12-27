import { defineConfig } from "astro/config";

// Define tu dominio final aquí (o via SITE_URL en el despliegue) para habilitar canonical y og:url absolutos.
const site = process.env.SITE_URL;

export default defineConfig({
  ...(site ? { site } : {}),
  output: "static",
  trailingSlash: "always",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
