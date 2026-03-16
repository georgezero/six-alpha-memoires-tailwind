import "dotenv/config";

import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().optional(),
  NEON_AUTH_BASE_URL: z.string().url().optional(),
  NEON_AUTH_COOKIE_SECRET: z.string().optional(),
  APP_URL: z.string().url().default("http://localhost:3000"),
  PORT: z.coerce.number().int().positive().default(3000),
  ADMIN_EMAIL_ALLOWLIST: z.string().default(""),
  CLASS_INVITE_CODES: z.string().default(""),
});

const parsedEnv = envSchema.parse(process.env);

const splitCsv = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export const env = {
  ...parsedEnv,
  adminAllowlist: new Set(splitCsv(parsedEnv.ADMIN_EMAIL_ALLOWLIST).map((email) => email.toLowerCase())),
  inviteCodes: splitCsv(parsedEnv.CLASS_INVITE_CODES),
};

export const authConfigured = Boolean(env.NEON_AUTH_BASE_URL && env.NEON_AUTH_COOKIE_SECRET);
export const dbConfigured = Boolean(env.DATABASE_URL);
