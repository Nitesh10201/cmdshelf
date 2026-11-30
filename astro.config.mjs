// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import starlightLinksValidator from "starlight-links-validator";

// https://astro.build/config
export default defineConfig({
  site: "https://nitesh10201.github.io",
  base: "/cmdshelf",
  integrations: [
    starlight({
      title: "CommandShelf",
      logo: {
        src: "./src/assets/logo.svg",
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/nitesh10201/cmdshelf",
        },
      ],
      components: {
        SocialIcons: "./src/components/HeaderLinks.astro",
      },
      customCss: ["./src/styles/global.css", "./src/styles/custom.css"],
      plugins: [starlightLinksValidator()],
      routeMiddleware: "./src/routeData.ts",
      tableOfContents: false,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
