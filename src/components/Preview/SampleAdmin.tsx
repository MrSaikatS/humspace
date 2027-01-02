"use client";

import { Button } from "@/components/shadcnui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/shadcnui/field";
import { Input } from "@/components/shadcnui/input";
import { toast } from "@/components/shadcnui/toast";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PencilIcon,
  SaveIcon,
  Trash2Icon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

// Made-up songs, because the real list does not exist yet.
const SONGS = [
  {
    id: 1,
    title: "Evening Ferry",
    artist: "Sample Artist One",
    size: "8.6 MB",
  },
  { id: 2, title: "Rain on Tin", artist: "Sample Artist Two", size: "9.9 MB" },
  {
    id: 3,
    title: "Paper Kites (Remix)",
    artist: "Sample Artist One",
    size: "11.7 MB",
  },
  {
    id: 4,
    title: "Last Tram Home",
    artist: "Sample Artist Three",
    size: "7.9 MB",
  },
  {
    id: 5,
    title: "Slow Lanterns",
    artist: "Sample Artist Two",
    size: "11.1 MB",
  },
  {
    id: 6,
    title: "Blue Window (Cover)",
    artist: "Sample Artist Four",
    size: "6.8 MB",
  },
];

type Song = (typeof SONGS)[number];

// Only for this preview, so it is not in `zodSchema.ts`.
const songSchema = z.object({
  title: z.string().trim().min(1, { error: "Enter a title" }),
  artist: z.string().trim().min(1, { error: "Enter an artist" }),
});

type SongValues = z.infer<typeof songSchema>;

type EditSongProps = {
  song: Song;
  onSave: (values: SongValues) => void;
  onCancel: () => void;
};

const EditSong = ({ song, onSave, onCancel }: EditSongProps) => {
  const { handleSubmit, control } = useForm({
    resolver: zodResolver(songSchema),
    defaultValues: { title: song.title, artist: song.artist },
    mode: "all",
  });

  return (
    <form
      onSubmit={handleSubmit(onSave)}
      noValidate
      className="rounded-xl border bg-card p-5 text-card-foreground">
      <h2 className="mb-4 font-heading text-lg font-semibold">Edit song</h2>

      <FieldGroup>
        <Controller
          name="title"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Title</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="artist"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Artist</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <div className="flex justify-end gap-2">
          <Button
            variant="ghost"
            onClick={onCancel}>
            <XIcon data-icon="inline-start" />
            Cancel
          </Button>
          <Button
            type="submit"
            variant="secondary">
            <SaveIcon data-icon="inline-start" />
            Save
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
};

const SampleAdmin = () => {
  const [songs, setSongs] = useState(SONGS);
  const [editingId, setEditingId] = useState<number | null>(2);
  const editing = songs.find(({ id }) => id === editingId);

  const stats = [
    { name: "Songs", value: songs.length },
    { name: "Artists", value: new Set(songs.map((song) => song.artist)).size },
  ];

  const saveSong = (values: SongValues) => {
    setSongs(
      songs.map((song) =>
        song.id === editingId ? { ...song, ...values } : song,
      ),
    );
    setEditingId(null);
    toast.add({ title: "Song saved", description: values.title });
  };

  const deleteSong = ({ id, title }: Song) => {
    setSongs(songs.filter((song) => song.id !== id));
    toast.add({ title: "Song deleted", description: title });
  };

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Admin
        </h1>
        <Button
          size="lg"
          onClick={() =>
            toast.add({
              title: "Nothing was uploaded",
              description: "This is only a preview.",
            })
          }>
          <UploadIcon data-icon="inline-start" />
          Upload songs
        </Button>
      </div>

      <dl className="grid gap-4 sm:grid-cols-4">
        {stats.map(({ name, value }) => (
          <div
            key={name}
            className="rounded-xl border bg-card p-5 text-card-foreground">
            <dt className="text-sm text-muted-foreground">{name}</dt>
            <dd className="font-heading text-3xl font-semibold tabular-nums">
              {value}
            </dd>
          </div>
        ))}
        <div className="rounded-xl border bg-card p-5 text-card-foreground sm:col-span-2">
          <dt className="text-sm text-muted-foreground">Storage</dt>
          <dd>
            <p className="font-heading text-3xl font-semibold tabular-nums">
              1.2 GB{" "}
              <span className="font-sans text-sm font-normal text-muted-foreground">
                of 5 GB
              </span>
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[24%] rounded-full bg-primary" />
            </div>
          </dd>
        </div>
      </dl>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="overflow-x-auto rounded-xl border bg-card text-card-foreground">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium max-sm:hidden">Artist</th>
                <th className="px-4 py-3 font-medium max-sm:hidden">Size</th>
                <th className="px-4 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {songs.map((song) => (
                <tr
                  key={song.id}
                  className={cn(
                    "border-b last:border-b-0 hover:bg-accent/60",
                    song.id === editingId && "bg-accent hover:bg-accent",
                  )}>
                  <td className="px-4 py-2 font-medium">{song.title}</td>
                  <td className="px-4 py-2 text-muted-foreground max-sm:hidden">
                    {song.artist}
                  </td>
                  <td className="px-4 py-2 text-muted-foreground tabular-nums max-sm:hidden">
                    {song.size}
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit ${song.title}`}
                        onClick={() => setEditingId(song.id)}>
                        <PencilIcon />
                      </Button>
                      <Button
                        variant="destructive"
                        size="icon"
                        aria-label={`Delete ${song.title}`}
                        onClick={() => deleteSong(song)}>
                        <Trash2Icon />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {editing && (
          <EditSong
            key={editing.id}
            song={editing}
            onSave={saveSong}
            onCancel={() => setEditingId(null)}
          />
        )}
      </div>
    </main>
  );
};

export default SampleAdmin;
