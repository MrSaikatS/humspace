import Link from "next/link";
import LoginLink from "./LoginLink";
import ThemeToggleButton from "./ThemeToggleButton";

const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link
          href="/"
          className="font-heading text-xl font-semibold">
          Humspace
        </Link>

        <nav className="flex items-center gap-4">
          <Link href="/">Home</Link>
          <ThemeToggleButton />
          <LoginLink />
        </nav>
      </div>
    </header>
  );
};

export default Header;
