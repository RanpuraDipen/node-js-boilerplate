import { config } from 'dotenv';
import { z } from 'zod';

const schema = z.object({
  PORT: z.string().default('5000'),
  DATABASE_URL: z.string().url(),
});

export const loadEnv = (): void => {
  config();
  schema.parse(process.env);
};
