import LoginForm from "@/components/Login/LoginForm";
import { getOptionalSession } from "@/lib/session";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Log in",
};

const RedirectWhenLoggedIn = async () => {
  if (await getOptionalSession()) redirect("/");

  return null;
};

const LoginPage = () => {
  return (
    <main className="isolate flex flex-1 flex-col overflow-clip md:flex-row">
      <Suspense fallback={null}>
        <RedirectWhenLoggedIn />
      </Suspense>
      <LoginForm />
    </main>
  );
};

export default LoginPage;
