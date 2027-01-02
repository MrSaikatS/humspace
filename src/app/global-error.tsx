"use client";

import ErrorMessage from "@/components/Layout/ErrorMessage";
import ThemeProvider from "@/components/Providers/ThemeProvider";
import { notoSansHeading, nunitoSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import type { ErrorInfo } from "next/error";
import "./globals.css";

// Replaces the root layout when the layout itself fails, so it brings its own
// fonts, styles, and theme.
const GlobalError = ({ retry }: ErrorInfo) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        nunitoSans.variable,
        notoSansHeading.variable,
      )}>
      <body className="flex min-h-full flex-col">
        <title>Something went wrong | Humspace</title>
        <ThemeProvider>
          <ErrorMessage retry={retry} />
        </ThemeProvider>
      </body>
    </html>
  );
};

export default GlobalError;
