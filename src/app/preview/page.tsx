import SampleSongs from "@/components/Preview/SampleSongs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Song list preview",
};

// Shows an idea for the song list and the player during development. It is not
// part of the app.
const SongListPreviewPage = () => {
  if (process.env.NODE_ENV === "production") notFound();

  return <SampleSongs />;
};

export default SongListPreviewPage;
