import { Button } from "@/components/shadcnui/button";
import {
  BanIcon,
  GhostIcon,
  LayersIcon,
  SquareIcon,
  Trash2Icon,
  UploadIcon,
} from "lucide-react";

const SURFACES = [
  {
    name: "Page",
    use: "Behind everything",
    className: "bg-background text-foreground",
  },
  {
    name: "Card",
    use: "Panels and menus",
    className: "bg-card text-card-foreground",
  },
  {
    name: "Hover",
    use: "Hovered and selected rows",
    className: "bg-accent text-accent-foreground",
  },
  {
    name: "Primary",
    use: "Main button, play, current song",
    className: "bg-primary text-primary-foreground",
  },
];

const SampleColors = () => {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 py-8">
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        Colors
      </h1>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SURFACES.map(({ name, use, className }) => (
          <li
            key={name}
            className={`flex h-36 flex-col justify-end rounded-xl border p-4 ${className}`}>
            <p className="font-heading text-lg font-semibold">{name}</p>
            <p className="text-sm">{use}</p>
          </li>
        ))}
      </ul>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-xl font-semibold">Text</h2>
        <p>Main text, such as the title of a song.</p>
        <p className="text-muted-foreground">
          Quiet text, such as the artist and the length.
        </p>
        <p className="text-primary">Gold text, such as the current song.</p>
        <p className="text-destructive">Error text, such as a failed upload.</p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-xl font-semibold">Buttons</h2>
        <p className="text-muted-foreground">
          A screen gets only one main button. The others stay quiet.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg">
            <UploadIcon data-icon="inline-start" />
            Main
          </Button>
          <Button
            size="lg"
            variant="secondary">
            <LayersIcon data-icon="inline-start" />
            Secondary
          </Button>
          <Button
            size="lg"
            variant="outline">
            <SquareIcon data-icon="inline-start" />
            Outline
          </Button>
          <Button
            size="lg"
            variant="ghost">
            <GhostIcon data-icon="inline-start" />
            Ghost
          </Button>
          <Button
            size="lg"
            variant="destructive">
            <Trash2Icon data-icon="inline-start" />
            Delete
          </Button>
          <Button
            size="lg"
            disabled>
            <BanIcon data-icon="inline-start" />
            Disabled
          </Button>
        </div>
      </section>
    </main>
  );
};

export default SampleColors;
