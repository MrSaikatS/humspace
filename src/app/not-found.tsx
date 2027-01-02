import PageMessage from "@/components/Layout/PageMessage";
import { buttonVariants } from "@/components/shadcnui/button";
import { cn } from "@/lib/utils";
import { HouseIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

const NotFound = () => {
  return (
    <PageMessage
      title="Nothing is playing here."
      text="This page does not exist, or it has moved.">
      <Link
        href="/"
        className={cn(buttonVariants({ size: "xl" }))}>
        <HouseIcon data-icon="inline-start" />
        Go to the home page
      </Link>
    </PageMessage>
  );
};

export default NotFound;
