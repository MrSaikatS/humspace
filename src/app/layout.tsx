import AppBackground from "@/components/Layout/AppBackground";
import Header from "@/components/Layout/Header";
import ThemeProvider from "@/components/Providers/ThemeProvider";
import { Toaster } from "@/components/shadcnui/toast";
import { serverEnv } from "@/lib/env/serverEnv";
import { geistMono, notoSansHeading, nunitoSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import "./globals.css";

const description =
  "A private, single-user web application for uploading, organizing, and listening to your personal music collection.";

export const metadata: Metadata = {
  metadataBase: new URL(serverEnv.BETTER_AUTH_URL),
  title: {
    default: "Humspace",
    template: "%s | Humspace",
  },
  description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icons/icon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/icons/apple-icon.png", sizes: "180x180" },
  },
  // A shared link to a private page opens the login page, so the title is set
  // here to keep the preview from saying "Log in".
  openGraph: {
    type: "website",
    siteName: "Humspace",
    title: "Humspace",
    description,
    images: {
      url: "/logo/opengraph-image.png",
      width: 1200,
      height: 630,
      alt: "Humspace",
    },
  },
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        nunitoSans.variable,
        notoSansHeading.variable,
        geistMono.variable,
      )}>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <AppBackground />
          <Header />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
