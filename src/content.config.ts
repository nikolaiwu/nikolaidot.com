import { existsSync } from "node:fs";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { contentDir, withDrafts, workDir } from "./lib/work-dir.mjs";

if (!existsSync(workDir)) {
  throw new Error(`No case studies at ${workDir}`);
}

const work = defineCollection({
  loader: glob({
    pattern: [
      "work/**/*.{md,mdx}",
      ...(withDrafts ? ["drafts/**/*.{md,mdx}"] : []),
    ],
    base: contentDir,
    // "work/en/slug.md" and "drafts/en/slug.md" both become "en/slug".
    generateId: ({ entry }) =>
      entry.replace(/^(work|drafts)\//, "").replace(/\.mdx?$/, ""),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      role: z.string(),
      year: z.number(),
      stack: z.array(z.string()),
      // One sentence, used for cards and meta
      summary: z.string(),
      cover: image(),
      // A clip shown in place of the cover on the case study, with the cover as its poster.
      // Paths are relative to the entry, like images.
      video: z
        .object({
          mp4: z.string(),
          webm: z.string().optional(),
          alt: z.string(),
        })
        .optional(),
      // "development" is a project not launched yet; its url can point to the coming site.
      status: z.enum(["live", "development", "archived"]),
      // Omit for archived projects
      url: z.url().optional(),
      featured: z.boolean().default(false),
      // Sorts the featured entries; the rest go newest first, by order within a year.
      order: z.number().default(99),
    }),
});

export const collections = { work };
