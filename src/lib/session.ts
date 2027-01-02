import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { cache } from "react";
import "server-only";

export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

// For public pages, which must still open when the database cannot be reached.
// The visitor then counts as logged out. Never use it to protect anything.
export const getOptionalSession = cache(async () => {
  try {
    return await getSession();
  } catch (error) {
    // Next.js throws errors of its own here while it builds the page.
    unstable_rethrow(error);
    return null;
  }
});

// Call this in every page, Server Action, and query that needs a login. The
// redirect in `src/proxy.ts` does not check whether the session is real.
export const verifySession = cache(async () => {
  const session = await getSession();
  if (!session) redirect("/login");

  return session;
});
