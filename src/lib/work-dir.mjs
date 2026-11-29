import path from "node:path";
import { fileURLToPath } from "node:url";

// Real case studies live outside this repo, in CONTENT_DIR. Without it, the placeholders build.
export const workDir = process.env.CONTENT_DIR
  ? path.resolve(process.env.CONTENT_DIR, "work")
  : fileURLToPath(new URL("../content/work", import.meta.url));
