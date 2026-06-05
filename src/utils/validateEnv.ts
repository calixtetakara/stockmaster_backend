import { z } from 'zod';

const envSchema = z.object({
  PORT: z.string().default('5000'),
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(8),
  BCRYPT_ROUNDS: z.string().default('10')
});

export const env = envSchema.parse(process.env);