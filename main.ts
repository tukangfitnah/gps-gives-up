// Output contract: this program emits exactly one line of text, the GPS's surrender, written once into /output/entry.txt.
// The GPS gives up: one line, the device speaking, quitting mid-sentence.
//
// The device opens with its own instruction — "Turn around when possible" —
// then takes it back and confesses it has been guessing since the second
// exit. That is the moment it stops trying to place you: not a description
// of a lost GPS, but the GPS itself, out loud, done helping. Flat,
// faintly passive-aggressive, and instantly got, with no setup beyond the
// instruction every driver already knows.
//
// The program's only job is to write that line, exactly as written here,
// to /output/entry.txt — no input to read, no branch to take, no formatting
// beyond the line itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Turn around when possible. Actually, don't — I've been guessing since the second exit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
