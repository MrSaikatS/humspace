"use client";

import { buttonVariants } from "@/components/shadcnui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LoginLink = () => {
  const pathname = usePathname();

  if (pathname === "/login") return null;

  return (
    <Link
      href="/login"
      className={buttonVariants({ variant: "outline" })}>
      Log in
    </Link>
  );
};

export default LoginLink;
