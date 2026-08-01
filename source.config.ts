import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import { z } from "zod";

export const docs = defineDocs({
  dir: "content/docs",
});

// Blog collection — posts are written by the Aegis Marketing publisher into
// content/blog/. Its frontmatter carries the editorial fields a blog needs.
export const blog = defineDocs({
  dir: "content/blog",
  docs: {
    schema: z.object({
      title: z.string(),
      description: z.string().optional().default(""),
      date: z.string().optional(),
      author: z.string().optional(),
      tags: z.array(z.string()).optional(),
      draft: z.boolean().optional(),
      language: z.string().optional(),
    }),
  },
});

export default defineConfig({
  mdxOptions: {},
});
