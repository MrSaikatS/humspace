import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const serverEnv = createEnv({
  server: {
    DATABASE_URL: z.url({
      protocol: /^postgres(ql)?$/,
      error: "DATABASE_URL must be a PostgreSQL connection string",
    }),
  },
  experimental__runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
