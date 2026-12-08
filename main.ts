#!/usr/bin/env node
// Small Node 22 program: writes a single fixed line into entry.txt
// inside the output directory (from env, defaulting to /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The exact, byte-for-byte line we must deliver.
const requiredLine =
  "I moved prod to the staging branch because they looked identical, and I refuse to be the only one who can't tell our own servers apart.";

// Make sure the target directory exists (no error if already present),
// then write the line and report where it landed.
function deliverEntry(entryRoot: string): string {
  mkdirSync(entryRoot, { recursive: true });
  const entryPath = join(entryRoot, "entry.txt");
  writeFileSync(entryPath, requiredLine, "utf8");
  return entryPath;
}

// Where output should land — env wins, otherwise the standard /output path.
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const writtenPath = deliverEntry(outputRoot);
console.log(`Wrote entry.txt to ${writtenPath}`);
