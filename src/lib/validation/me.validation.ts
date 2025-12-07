import { z } from 'zod';

// Me
export const meSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  username: z.string().min(1, 'Username is required'),
  phone: z.string().optional(),
  bio: z.string().optional(),
});

export type MeTypes = z.infer<typeof meSchema>;
