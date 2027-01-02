import LoginForm from "@/components/Login/LoginForm";
import { getSession } from "@/lib/session";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Log in",
};

const RedirectWhenLoggedIn = async () => {
  if (await getSession()) redirect("/");

  return null;
};

const LoginPage = () => {
  return (
    <main className="flex flex-1 flex-col overflow-x-clip pt-11 pb-24 md:justify-center md:pt-16">
      <Suspense fallback={null}>
        <RedirectWhenLoggedIn />
      </Suspense>
      <LoginForm />
    </main>
  );
};

export default LoginPage;
