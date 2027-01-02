"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type HideOnLoginProps = {
  children: ReactNode;
};

const HideOnLogin = ({ children }: HideOnLoginProps) => {
  return usePathname() === "/login" ? null : children;
};

export default HideOnLogin;
