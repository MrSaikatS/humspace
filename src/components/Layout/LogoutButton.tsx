"use client";

import { Button } from "@/components/shadcnui/button";
import { toast } from "@/components/shadcnui/toast";
import { authClient } from "@/lib/authClient";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const LogoutButton = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Every other page needs a login, so only these have nothing to log out of.
  if (pathname.startsWith("/login")) return null;

  const logOut = async () => {
    setIsLoggingOut(true);

    // A lost connection throws instead of returning an error.
    const isLoggedOut = await authClient.signOut().then(
      ({ error }) => !error,
      () => false,
    );

    setIsLoggingOut(false);

    if (!isLoggedOut) {
      toast.add({ title: "Could not log out", description: "Try again." });
      return;
    }

    router.replace("/login");
    router.refresh();
  };

  return (
    <Button
      variant="outline"
      disabled={isLoggingOut}
      onClick={logOut}>
      {isLoggingOut ? "Logging out…" : "Log out"}
    </Button>
  );
};

export default LogoutButton;
