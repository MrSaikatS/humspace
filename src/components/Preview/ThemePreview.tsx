"use client";

import { Button } from "@/components/shadcnui/button";
import { useEffect, useState } from "react";
import "./goldTheme.css";
import SampleAdmin from "./SampleAdmin";
import SampleColors from "./SampleColors";
import SampleSongs from "./SampleSongs";

const THEMES = ["Now", "Gold"] as const;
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
      className="flex items-center gap-1">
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
  const [theme, setTheme] = useState<(typeof THEMES)[number]>("Gold");
  const [view, setView] = useState<(typeof VIEWS)[number]>("Songs");

  // The theme is set on the root element, so that the Header changes too. It is
  // removed when the user leaves the preview.
  useEffect(() => {
    if (theme !== "Gold") return;
    const { dataset } = document.documentElement;
    dataset.previewTheme = "gold";

    return () => {
      delete dataset.previewTheme;
    };
  }, [theme]);

  return (
    <>
      <div className="border-b bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-6 py-2">
          <Switcher
            label="Theme"
            options={THEMES}
            value={theme}
            onChange={setTheme}
          />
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
