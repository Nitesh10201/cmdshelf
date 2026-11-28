import { defineCollection } from "astro:content";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { z } from "astro/zod";

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        description: z
          .string()
          .max(120, "description must be 120 characters or fewer")
          .regex(/^[^\r\n]*$/, "description must be a single line")
          .optional(),
      }),
    }),
  }),
};
