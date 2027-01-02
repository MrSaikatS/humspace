import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const serverEnv = createEnv({
  server: {
    DATABASE_URL: z.url({
      protocol: /^postgres(ql)?$/,
      error: "DATABASE_URL must be a PostgreSQL connection string",
    }),
    BETTER_AUTH_SECRET: z.string().min(32, {
      error: "BETTER_AUTH_SECRET must be at least 32 characters",
    }),
    BETTER_AUTH_URL: z.url({
      protocol: /^https?$/,
      error: "BETTER_AUTH_URL must be the address of the app",
    }),
  },
  experimental__runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
