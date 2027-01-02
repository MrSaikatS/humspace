"use client";

import { Button } from "@/components/shadcnui/button";
import { useState } from "react";
import SampleAdmin from "./SampleAdmin";
import SampleColors from "./SampleColors";
import SampleSongs from "./SampleSongs";

const VIEWS = ["Songs", "Admin", "Colors"] as const;

type SwitcherProps<Option extends string> = {
  label: string;
  options: readonly Option[];
  value: Option;
  onChange: (option: Option) => void;
};

const Switcher = <Option extends string>({
  label,
  options,
  value,
  onChange,
}: SwitcherProps<Option>) => {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-1">
      <span className="mr-1 text-sm text-muted-foreground">{label}</span>
      {options.map((option) => (
        <Button
          key={option}
          size="sm"
          variant={option === value ? "secondary" : "ghost"}
          aria-pressed={option === value}
          onClick={() => onChange(option)}>
          {option}
        </Button>
      ))}
    </div>
  );
};

const ThemePreview = () => {
  const [view, setView] = useState<(typeof VIEWS)[number]>("Songs");

  return (
    <>
      <div className="border-b bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-6 py-2">
          <Switcher
            label="Screen"
            options={VIEWS}
            value={view}
            onChange={setView}
          />
        </div>
      </div>

      {view === "Songs" && <SampleSongs />}
      {view === "Admin" && <SampleAdmin />}
      {view === "Colors" && <SampleColors />}
    </>
  );
};

export default ThemePreview;
