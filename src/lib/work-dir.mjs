import path from "node:path";
import { fileURLToPath } from "node:url";

// Real case studies live outside this repo, in CONTENT_DIR. Without it, the placeholders build.
export const contentDir = process.env.CONTENT_DIR
  ? path.resolve(process.env.CONTENT_DIR)
  : fileURLToPath(new URL("../content", import.meta.url));

export const workDir = path.join(contentDir, "work");

// Drafts load beside the case studies only in the dev server (dev:drafts),
// so no build, and no deploy, can ever include them.
export const withDrafts =
  process.env.DRAFTS === "true" &&
  !!process.env.CONTENT_DIR &&
  process.argv.includes("dev");

// Without drafts, an empty path, so the video glob finds nothing there.
export const draftsDir = path.join(
  contentDir,
  withDrafts ? "drafts" : "drafts/.none",
);
