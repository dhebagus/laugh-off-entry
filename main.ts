// The One-Line Laugh-Off — entry program (Node 22).
// Writes a single funny line to /output/entry.txt (UTF-8, 1-200 chars).
// Deterministic: same bytes on every run. Cleans any stale entry.txt first.
// Gate: exactly one line, 1-200 characters, nothing else in the file.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "My printer only works when I'm not in a hurry — it printed my resignation letter in 0.4 seconds flat.";

mkdirSync("/output", { recursive: true });
rmSync("/output/entry.txt", { force: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
