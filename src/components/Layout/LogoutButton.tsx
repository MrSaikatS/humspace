"use client";

import { Button } from "@/components/shadcnui/button";
import { toast } from "@/components/shadcnui/toast";
import { authClient } from "@/lib/authClient";
import { LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const LogoutButton = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();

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
      <LogOutIcon data-icon="inline-start" />
      {isLoggingOut ? "Logging out…" : "Log out"}
    </Button>
  );
};

export default LogoutButton;
