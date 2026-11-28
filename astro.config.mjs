// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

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
      routeMiddleware: "./src/routeData.ts",
      tableOfContents: false,
    }),
  ],
});
