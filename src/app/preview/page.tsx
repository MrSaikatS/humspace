import ThemePreview from "@/components/Preview/ThemePreview";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Theme preview",
};

// Shows the proposed gold theme on sample screens during development. It is not
// part of the app.
const ThemePreviewPage = () => {
  if (process.env.NODE_ENV === "production") notFound();

  return <ThemePreview />;
};

export default ThemePreviewPage;
