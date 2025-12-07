import { z } from 'zod';

// Signup
export const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  username: z.string().min(2, 'Username must be at least 2 characters'),
  email: z.email('Invalid email address'),
  phone: z.string().min(10, 'Number phone must be at least 10 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
export type SignupTypes = z.infer<typeof signupSchema>;

// Signin
export const signinSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
export type SigninTypes = z.infer<typeof signinSchema>;
