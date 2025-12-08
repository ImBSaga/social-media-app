import { z } from 'zod';

// Post
export const postSchema = z.object({
  caption: z.string().optional(),
});

export type PostTypes = z.infer<typeof postSchema>;
