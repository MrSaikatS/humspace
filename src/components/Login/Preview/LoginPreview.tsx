"use client";

import { Button } from "@/components/shadcnui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import LevelMeter from "./LevelMeter";
import LogoLine from "./LogoLine";
import PreviewForm from "./PreviewForm";
import WaveField from "./WaveField";

const DESIGNS = [
  { name: "Line", Art: LogoLine },
  { name: "Waves", Art: WaveField },
  { name: "Meter", Art: LevelMeter },
];

const LoginPreview = () => {
  const [selected, setSelected] = useState("Waves");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [keyCount, setKeyCount] = useState(0);

  const isSplit = selected === "Waves";

  return (
    <>
      <main
        className={cn(
          "flex flex-1 flex-col overflow-x-clip",
          isSplit ? "md:flex-row" : "pt-11 pb-24 md:justify-center md:pt-16",
        )}>
        {DESIGNS.map(
          ({ name, Art }) =>
            name === selected && (
              <Art
                key={name}
                isHumming={isLoggingIn}
                keyCount={keyCount}
              />
            ),
        )}

        <PreviewForm
          onType={() => setKeyCount((count) => count + 1)}
          onLoggingInChange={setIsLoggingIn}
          className={isSplit ? "pt-9 pb-24 md:my-auto" : "mt-9"}
        />
      </main>

      <div
        role="group"
        aria-label="Design"
        className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-xl border bg-popover p-1 shadow-lg">
        {DESIGNS.map(({ name }) => (
          <Button
            key={name}
            variant={name === selected ? "secondary" : "ghost"}
            aria-pressed={name === selected}
            onClick={() => setSelected(name)}>
            {name}
          </Button>
        ))}
      </div>
    </>
  );
};

export default LoginPreview;
