// The Houseplant's Long Memory
//
// The plant says "No rush, truly" and means the opposite.
// Courtesy is the weapon, not open complaint: it never asks for
// water, never accuses, and still leaves the owner nowhere to
// hide. The remembered two weeks away in August is the title
// made specific — this is not generic forgetfulness, it is a
// dated incident the plant has been keeping. Cracked soil is
// the concrete plant detail, visible damage rather than a mood.
// And the reversal lands last: the cracks have taken the shape
// of "your good intentions", so the neglect is measured in the
// exact outline of what the owner meant to do. No setup, no
// explaining the joke, one weary line.
//
// Drafted from ten candidates (see candidates.md) with the Lu
// Xun, Zhang Xuefeng, Feynman and Trump perspective skills
// plus meme_lookup collision checks (记仇 / 绿植 / 浇水 all
// NO_HIT; no meme term is used). Revised twice: the 119-char
// draft opened "Take your time" and had soil that "learned to
// crack"; revision 1 sharpened the courtesy to "No rush,
// truly", dropped the holiday cheer from "two weeks away",
// and made the damage finished — "has cracked into". Revision
// 2 swapped the hyphen for a colon, a cleaner note cadence,
// for the final 112 characters. Pure ASCII, so chars and bytes
// coincide, which also helps the fewer-bytes exact-tie break.
//
// This program writes that line verbatim to
// $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to /output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "No rush, truly: since your two weeks away in August, my soil has cracked into the shape of your good intentions.";

// Gate from the official kit: UTF-8 text, 1 to 200 characters,
// exactly one line, not only whitespace.
const SHORTEST = 1;
const LONGEST = 200;

// Tidy before judging: fold CRLF/CR to LF and squeeze whitespace
// runs. The constant is already tidy, so normalization must be a
// no-op — if a later edit smuggles in a stray newline or double
// space, refuse to silently "fix" it and fail loudly instead,
// keeping checked == written.
const tidied = ENTRY.replace(/\r\n?/g, "\n").replace(/\s+/g, " ").trim();
if (tidied !== ENTRY) {
  throw new Error("entry constant is not in tidied form; edit it, do not patch it at runtime");
}

// Count code points by spreading the string, not UTF-16 units
// or bytes.
const charCount = [...tidied].length;
if (charCount < SHORTEST || charCount > LONGEST) {
  throw new Error(`entry is ${charCount} characters, gate allows ${SHORTEST}-${LONGEST}`);
}
if (tidied.trim().length === 0 || /[\r\n]/.test(tidied)) {
  throw new Error("entry must be a single non-blank line");
}

// Pin the exact polished size: 112 chars / 112 bytes. Any future
// edit must be deliberate, not accidental drift.
const EXPECTED_CHARS = 112;
const EXPECTED_BYTES = 112;
if (charCount !== EXPECTED_CHARS || Buffer.byteLength(tidied, "utf8") !== EXPECTED_BYTES) {
  throw new Error(
    `entry is ${charCount} chars / ${Buffer.byteLength(tidied, "utf8")} bytes, expected ${EXPECTED_CHARS} / ${EXPECTED_BYTES}`,
  );
}

// Write only to the output directory, never into the repository,
// so the program runs unchanged from a read-only mount.
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, tidied, "utf8");

// Verify after write: read back and compare raw bytes exactly.
// The decoded text must match, the byte length must match, and
// there must be no trailing newline — the entry is one line,
// not a file that happens to contain one.
const onDisk = readFileSync(targetPath);
const expected = Buffer.from(tidied, "utf8");
if (!onDisk.equals(expected)) {
  throw new Error("read-back mismatch: entry.txt is not the entry byte for byte");
}
if (onDisk.length > 0 && onDisk[onDisk.length - 1] === 0x0a) {
  throw new Error("entry.txt must not end with a newline");
}

console.log(`entry.txt written: ${charCount} chars, ${expected.length} bytes -> ${targetPath}`);
