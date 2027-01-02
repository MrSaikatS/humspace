"use client";

import { cn } from "@/lib/utils";
import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });

  return () => window.removeEventListener("scroll", onChange);
};

const getIsScrolled = () => window.scrollY > 4;
const getServerIsScrolled = () => false;

// The glass behind the Header. It is see-through at the top of a page and fades
// in on scroll.
const HeaderGlass = () => {
  const isScrolled = useSyncExternalStore(
    subscribe,
    getIsScrolled,
    getServerIsScrolled,
  );

  // Each layer fades by itself. A parent that fades would turn off the blur
  // until the end, because the glass cannot see past it.
  const fadeClass = cn(
    "pointer-events-none -z-10 transition-opacity duration-300",
    !isScrolled && "opacity-0",
  );

  return (
    <>
      {/* Hides the content that would show in the gap above the glass. */}
      <div
        aria-hidden
        className={cn(
          fadeClass,
          "fixed inset-x-0 top-0 h-10 bg-linear-to-b from-background from-30% to-transparent",
        )}
      />
      <div
        aria-hidden
        className={cn(fadeClass, "absolute inset-0 rounded-2xl glass")}
      />
    </>
  );
};

export default HeaderGlass;
