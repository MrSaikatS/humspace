"use client";

import { Button } from "@/components/shadcnui/button";
import { Input } from "@/components/shadcnui/input";
import { cn } from "@/lib/utils";
import {
  ListMusicIcon,
  MicVocalIcon,
  MusicIcon,
  PauseIcon,
  PlayIcon,
  SkipBackIcon,
  SkipForwardIcon,
  UploadIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

// Made-up songs, because the real list does not exist yet.
const SONGS = [
  { title: "Evening Ferry", artist: "Sample Artist One", length: "3:42" },
  { title: "Rain on Tin", artist: "Sample Artist Two", length: "4:18" },
  { title: "Paper Kites (Remix)", artist: "Sample Artist One", length: "5:06" },
  { title: "Last Tram Home", artist: "Sample Artist Three", length: "3:27" },
  { title: "Slow Lanterns", artist: "Sample Artist Two", length: "4:51" },
  {
    title: "Blue Window (Cover)",
    artist: "Sample Artist Four",
    length: "2:58",
  },
  { title: "Monsoon Radio", artist: "Sample Artist Three", length: "3:33" },
  { title: "Tea at Midnight", artist: "Sample Artist Four", length: "4:02" },
  { title: "Two Rivers (Mashup)", artist: "Sample Artist One", length: "6:10" },
  { title: "Quiet Rooftop", artist: "Sample Artist Two", length: "3:15" },
  { title: "Station Lights", artist: "Sample Artist Three", length: "4:40" },
  { title: "Morning Tape", artist: "Sample Artist Four", length: "3:51" },
];
const CURRENT = SONGS[3];

const MENU = [
  { name: "Songs", Icon: ListMusicIcon },
  { name: "Artists", Icon: MicVocalIcon },
  { name: "Upload", Icon: UploadIcon },
];
const FILTERS = ["All", "Remix", "Cover", "Mashup"];

const Cover = () => {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-md bg-foreground/8 text-muted-foreground">
      <MusicIcon className="size-4" />
    </span>
  );
};

const SampleSongs = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  // The light behind the app gets stronger while a song plays.
  useEffect(() => {
    if (!isPlaying) return;
    const { style } = document.documentElement;
    style.setProperty("--app-light", "0.65");

    return () => {
      style.removeProperty("--app-light");
    };
  }, [isPlaying]);

  return (
    <>
      <main className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-6 pt-8 pb-28">
        <ul className="hidden w-44 shrink-0 space-y-1 md:block">
          {MENU.map(({ name, Icon }) => (
            <li
              key={name}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 type-small text-muted-foreground",
                name === "Songs" &&
                  "bg-foreground/8 font-semibold text-foreground",
              )}>
              <Icon className="size-4" />
              {name}
            </li>
          ))}
        </ul>

        <div className="min-w-0 flex-1">
          <h1 className="type-title">Songs</h1>

          <div className="mt-5 mb-4 flex flex-wrap items-center gap-2">
            <Input
              aria-label="Search songs"
              placeholder="Search songs"
              className="h-9 w-full sm:w-64"
            />
            {FILTERS.map((name) => (
              <span
                key={name}
                className={cn(
                  "rounded-full border px-3 py-1 type-small text-muted-foreground",
                  name === "All" && "border-current font-semibold text-primary",
                )}>
                {name}
              </span>
            ))}
          </div>

          <ul>
            {SONGS.map((song) => (
              <li
                key={song.title}
                className="flex items-center gap-4 rounded-lg px-2 py-2 hover:bg-foreground/5">
                <Cover />
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "truncate font-medium",
                      song === CURRENT && "text-primary",
                    )}>
                    {song.title}
                  </p>
                  <p className="truncate type-small text-muted-foreground">
                    {song.artist}
                  </p>
                </div>
                <span className="type-small text-muted-foreground tabular-nums">
                  {song.length}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <section
        aria-label="Sample player"
        className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-7xl px-3 pb-3">
        {/* Hides the songs that would show in the gap below the glass. */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-10 bg-linear-to-t from-background from-30% to-transparent"
        />
        <div className="relative flex items-center gap-4 overflow-clip rounded-2xl glass p-3">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-0.5 bg-foreground/10">
            <div className="h-full w-2/5 bg-primary" />
          </div>
          <Cover />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{CURRENT.title}</p>
            <p className="truncate type-small text-muted-foreground">
              {CURRENT.artist}
            </p>
          </div>
          <SkipBackIcon
            aria-hidden
            className="size-5"
          />
          <Button
            size="icon"
            aria-label={isPlaying ? "Pause" : "Play"}
            onClick={() => setIsPlaying(!isPlaying)}
            className="size-11 rounded-full">
            {isPlaying ?
              <PauseIcon className="size-5 fill-current" />
            : <PlayIcon className="size-5 fill-current" />}
          </Button>
          <SkipForwardIcon
            aria-hidden
            className="size-5"
          />
        </div>
      </section>
    </>
  );
};

export default SampleSongs;
