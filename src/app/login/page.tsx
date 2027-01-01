import LoginForm from "@/components/Login/LoginForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in",
};

const LoginPage = () => {
  return (
    <main className="flex flex-1 flex-col overflow-x-clip pt-11 pb-24 md:justify-center md:pt-16">
      <LoginForm />
    </main>
  );
};

export default LoginPage;
