"use client";

import { Button } from "@/components/shadcnui/button";
import { ListMusicIcon, PaletteIcon, SettingsIcon } from "lucide-react";
import { useState } from "react";
import SampleAdmin from "./SampleAdmin";
import SampleColors from "./SampleColors";
import SampleSongs from "./SampleSongs";

const VIEWS = ["Songs", "Admin", "Colors"] as const;

const ICONS = {
  Songs: ListMusicIcon,
  Admin: SettingsIcon,
  Colors: PaletteIcon,
};

type View = (typeof VIEWS)[number];

type SwitcherProps = {
  value: View;
  onChange: (view: View) => void;
};

const Switcher = ({ value, onChange }: SwitcherProps) => {
  return (
    <div
      role="group"
      aria-label="Screen"
      className="flex flex-wrap items-center gap-1">
      <span className="mr-1 type-small text-muted-foreground">Screen</span>
      {VIEWS.map((view) => {
        const Icon = ICONS[view];
        return (
          <Button
            key={view}
            size="sm"
            variant={view === value ? "secondary" : "ghost"}
            aria-pressed={view === value}
            onClick={() => onChange(view)}>
            <Icon data-icon="inline-start" />
            {view}
          </Button>
        );
      })}
    </div>
  );
};

const ThemePreview = () => {
  const [view, setView] = useState<View>("Songs");

  return (
    <>
      <div className="border-b bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-6 py-2">
          <Switcher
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
