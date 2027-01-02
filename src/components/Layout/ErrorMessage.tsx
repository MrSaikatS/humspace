"use client";

import { Button } from "@/components/shadcnui/button";
import { RotateCwIcon } from "lucide-react";
import PageMessage from "./PageMessage";

type ErrorMessageProps = {
  retry: () => void;
};

const ErrorMessage = ({ retry }: ErrorMessageProps) => {
  return (
    <PageMessage
      title="Something went wrong."
      text="Humspace could not load this page. Wait a moment, then try again.">
      <Button
        size="xl"
        onClick={() => retry()}>
        <RotateCwIcon data-icon="inline-start" />
        Try again
      </Button>
    </PageMessage>
  );
};

export default ErrorMessage;
