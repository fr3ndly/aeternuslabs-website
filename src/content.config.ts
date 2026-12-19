import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Lab notes: one Markdown file per note in src/content/notes/.
// The file name becomes the URL: my-first-note.md -> /notes/my-first-note/
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    area: z.enum(['AI alignment', 'Civilization', 'Physics']),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
