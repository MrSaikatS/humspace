import LoginPreview from "@/components/Login/Preview/LoginPreview";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Login preview",
};

// Compares login page designs during development. It is not part of the app.
const LoginPreviewPage = () => {
  if (process.env.NODE_ENV === "production") notFound();

  return <LoginPreview />;
};

export default LoginPreviewPage;
