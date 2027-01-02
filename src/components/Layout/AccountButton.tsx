"use client";

import { buttonVariants } from "@/components/shadcnui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "./LogoutButton";

type AccountButtonProps = {
  isLoggedIn: boolean;
};

const AccountButton = ({ isLoggedIn }: AccountButtonProps) => {
  const pathname = usePathname();

  // The login page needs neither button.
  if (pathname === "/login") return null;
  if (isLoggedIn) return <LogoutButton />;

  return (
    <Link
      href="/login"
      className={buttonVariants({ variant: "outline" })}>
      Log in
    </Link>
  );
};

export default AccountButton;
