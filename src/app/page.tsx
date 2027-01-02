import PluckString from "@/components/Home/PluckString";
import { buttonVariants } from "@/components/shadcnui/button";
import { getOptionalSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { FolderGit2Icon, LogInIcon } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

const loginClass = cn(buttonVariants({ size: "xl" }));

const loginContent = (
  <>
    <LogInIcon data-icon="inline-start" />
    Log in
  </>
);

const LoginLink = async () => {
  if (await getOptionalSession()) return null;

  return (
    <Link
      href="/login"
      className={loginClass}>
      {loginContent}
    </Link>
  );
};

// Anyone can open this page, so it must not show anything private.
const Home = () => {
  return (
    <main className="flex flex-1 flex-col justify-center overflow-x-clip py-10">
      <div className="mx-auto w-full max-w-7xl px-6">
        <h1 className="max-w-4xl font-heading text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-7xl lg:text-8xl">
          Your music, humming along.
        </h1>
      </div>

      <PluckString />

      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
        <p className="max-w-xl text-lg text-balance text-muted-foreground sm:text-xl">
          A private music web app for your own collection. Upload, organize, and
          listen from any browser.
        </p>

        <div className="flex shrink-0 flex-wrap items-center gap-3 md:flex-row-reverse">
          {/* Keeps the place of the button, so that nothing moves. */}
          <Suspense
            fallback={
              <span
                aria-hidden
                className={cn(loginClass, "invisible")}>
                {loginContent}
              </span>
            }>
            <LoginLink />
          </Suspense>
          <a
            href="https://github.com/MrSaikatS/humspace"
            className={cn(
              buttonVariants({ variant: "ghost", size: "xl" }),
              "text-muted-foreground",
            )}>
            <FolderGit2Icon data-icon="inline-start" />
            View on GitHub
          </a>
        </div>
      </div>
    </main>
  );
};

export default Home;
