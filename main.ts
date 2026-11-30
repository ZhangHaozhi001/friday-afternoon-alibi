// The Friday Afternoon Alibi - writes the one-line entry to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The server is down, but per your out-of-office settings I have classified this as a Monday problem and already feel much better about it.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 160;
const charCount = [...ENTRY].length;
if (charCount < MIN_ENTRY_CHARS || charCount > MAX_ENTRY_CHARS) {
  throw new Error(
    `entry must be ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} characters, got ${charCount}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
// Keep the entry plain ASCII so the judged text is byte-stable everywhere.
if (!/^[\x20-\x7E]+$/.test(ENTRY)) {
  throw new Error("entry must be printable ASCII on a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`entry written: ${charCount} chars`);

// Read back and verify: exact contents, nothing appended or trimmed.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not match ENTRY");
}
// Byte-level guard: the file must be exactly ENTRY's UTF-8 bytes, so no
// trailing newline or BOM can slip in and change the judged text.
const raw = readFileSync(outPath);
if (raw.length !== Buffer.byteLength(ENTRY, "utf8") || raw[raw.length - 1] === 0x0a) {
  throw new Error("entry.txt must be exactly the entry bytes, no trailing newline");
}
