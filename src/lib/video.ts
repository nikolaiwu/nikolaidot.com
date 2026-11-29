import path from "node:path";
import type { WorkEntry } from "./work";

// Every clip in the work folder (and drafts, in dev:drafts), emitted as a hashed
// asset. Keys are relative to the project root ("/src/…" inside it, "../…"
// outside), so resolve them.
const clips = new Map(
  Object.entries(
    import.meta.glob<string>(
      ["@work/**/*.{mp4,webm}", "@drafts/**/*.{mp4,webm}"],
      { query: "?url", import: "default", eager: true },
    ),
  ).map(([key, url]) => [path.resolve(key.replace(/^\//, "")), url]),
);

export interface VideoSource {
  src: string;
  type: string;
}

/** The entry's clip as `<source>`s, WebM first, or none without a `video`. */
export function getVideoSources(entry: WorkEntry): VideoSource[] {
  const { video } = entry.data;
  if (!video || !entry.filePath) return [];

  const dir = path.dirname(path.resolve(entry.filePath));
  const files = [
    ...(video.webm ? [{ file: video.webm, type: "video/webm" }] : []),
    { file: video.mp4, type: "video/mp4" },
  ];

  return files.map(({ file, type }) => {
    const src = clips.get(path.resolve(dir, file));
    if (!src) throw new Error(`${entry.id}: no video at ${file}`);
    return { src, type };
  });
}
