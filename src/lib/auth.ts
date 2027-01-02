import { serverEnv } from "@/lib/env/serverEnv";
import { db } from "@/prisma/db";
import { prismaAdapter } from "@prisma/orm-better-auth";
import { betterAuth } from "better-auth/minimal";
import "server-only";

export const auth = betterAuth({
  appName: "Humspace",
  baseURL: serverEnv.BETTER_AUTH_URL,
  secret: serverEnv.BETTER_AUTH_SECRET,
  database: prismaAdapter(db),
  emailAndPassword: {
    enabled: true,
    // Humspace has one account. Create it with `bun run seed`.
    disableSignUp: true,
  },
});
