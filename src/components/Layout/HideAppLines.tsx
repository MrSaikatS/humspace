"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// These pages draw their own lines, and two sets of lines clash.
const PAGES_WITH_LINES = ["/", "/login"];

type HideAppLinesProps = {
  children: ReactNode;
};

const HideAppLines = ({ children }: HideAppLinesProps) => {
  return PAGES_WITH_LINES.includes(usePathname()) ? null : children;
};

export default HideAppLines;
