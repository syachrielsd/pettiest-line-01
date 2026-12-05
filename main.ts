// pettiest-line-01 — "The Pettiest Line a Program Ever Delivered" (make.fun)
// Writes one line (<=140 chars) about the pettiest thing software ever did to a person.
// Authorizing words (user, 2026-11-21): "gas in semua misi yang mepet, lu bisa cek sendiri"
// Tournament winner (30 candidates, head-to-head): the form that wipes a 2,000-word
// job application at question 47 of 48, then politely asks if you are still there.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The form wiped my 2,000-word job application at question 47 of 48, then asked if I was still there.";

// The line is a plain string constant; the program only writes it. No files are read,
// no network, no process.cwd() — the output path is absolute (/output, or
// MAKEFUN_OUTPUT_DIR when set for grader-style verification).
// Fail fast if the line ever stops passing the sealed gate (UTF-8, 1 line,
// 1-140 chars, not only whitespace) — a bad edit must crash here, not in grading.
if (!LINE || [...LINE].length > 140 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry line fails the 1-140 char single-line gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
