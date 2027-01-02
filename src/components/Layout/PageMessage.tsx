import type { ReactNode } from "react";

type PageMessageProps = {
  title: string;
  text: string;
  // The buttons or links below the text.
  children: ReactNode;
};

// Fills the page when there is nothing else to show, such as after an error.
const PageMessage = ({ title, text, children }: PageMessageProps) => {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-10 pb-24">
      <h1 className="font-heading text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-6xl">
        {title}
      </h1>
      <p className="mt-4 max-w-xl text-lg text-pretty text-muted-foreground sm:text-xl">
        {text}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>
    </main>
  );
};

export default PageMessage;
