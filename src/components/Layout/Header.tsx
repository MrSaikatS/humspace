import { getOptionalSession } from "@/lib/session";
import Link from "next/link";
import { Suspense } from "react";
import LogoutButton from "./LogoutButton";
import ThemeToggleButton from "./ThemeToggleButton";

// There is no "Log in" button here, because the home page already has one and
// every other page sends visitors to the login page.
const Account = async () =>
  (await getOptionalSession()) ? <LogoutButton /> : null;

const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 max-[360px]:px-4">
        {/* This is the link to the home page, so there is no separate one. */}
        <Link
          href="/"
          className="flex items-center gap-2.5 font-heading text-xl font-semibold">
          <span
            aria-hidden
            className="size-8 bg-primary mask-[url(/logo/logo-mark.svg)] mask-contain"
          />
          Humspace
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggleButton />
          <Suspense fallback={null}>
            <Account />
          </Suspense>
        </div>
      </div>
    </header>
  );
};

export default Header;
