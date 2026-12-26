import { defineConfig } from "astro/config";
import icon from "astro-icon";

export default defineConfig({
  site: "https://arthur-kirdiashkin.github.io",
  base: "/portfolio",
  integrations: [
    icon({
      iconDir: "src/shared/ui/assets/icons",
    }),
  ],
});
