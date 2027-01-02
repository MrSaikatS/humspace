import { serverEnv } from "@/lib/env/serverEnv";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import "server-only";
import type { Contract } from "./contract";
import contractJson from "./contract.json" with { type: "json" };

// For data that has to be read at request time, call `await connection()` from
// "next/server" before the query. Otherwise Next.js may run it during the build.
export const db = postgres({
  contract: contractFromJson<Contract>(contractJson),
  url: serverEnv.DATABASE_URL,
});
