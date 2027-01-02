import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import "server-only";

export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

// Call this in every page, Server Action, and query that needs a login. The
// redirect in `src/proxy.ts` does not check whether the session is real.
export const verifySession = cache(async () => {
  const session = await getSession();
  if (!session) redirect("/login");

  return session;
});
