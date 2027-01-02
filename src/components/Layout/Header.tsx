import { getSession } from "@/lib/session";
import Link from "next/link";
import { Suspense } from "react";
import AccountButton from "./AccountButton";
import ThemeToggleButton from "./ThemeToggleButton";

const Account = async () => {
  const session = await getSession();

  return <AccountButton isLoggedIn={session !== null} />;
};

const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-heading text-xl font-semibold">
          <span
            aria-hidden
            className="size-8 bg-[#8F5A00] mask-[url(/logo/logo-mark.svg)] mask-contain dark:bg-[#FFB638]"
          />
          Humspace
        </Link>

        <nav className="flex items-center gap-4">
          {/* The logo also leads home, so very small phones can do without it. */}
          <Link
            href="/"
            className="max-[360px]:hidden">
            Home
          </Link>
          <ThemeToggleButton />
          <Suspense fallback={null}>
            <Account />
          </Suspense>
        </nav>
      </div>
    </header>
  );
};

export default Header;
