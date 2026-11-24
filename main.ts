// Warning Label for Humans: One Line, Big Laugh.
// Writes a single funny safety warning label for human beings to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// SPDX-License-Identifier: MIT

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label: a real printed-warning shape ("WARNING: Do not ...") with a
// concrete hazard list and the laugh landing in the last few words —
// nobody reads the instructions they just agreed to.
const LABEL =
  "WARNING: Do not feed after midnight, shake when angry, or expect this unit to read the instructions it just agreed to.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Validate BEFORE writing anything: exactly one line, 1-160 chars
  // (counted as characters, not UTF-16 code units), not only whitespace,
  // no trailing newline in the content itself.
  const charCount = [...LABEL].length;
  if (charCount < 1 || charCount > 160) {
    fail(`label is ${charCount} characters, must be 1-160`);
  }
  if (LABEL.trim().length === 0) {
    fail("label is only whitespace");
  }
  if (LABEL.includes("\n") || LABEL.includes("\r")) {
    fail("label must be exactly one line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  try {
    mkdirSync(outDir, { recursive: true });
  } catch (err) {
    fail(`cannot create output directory ${outDir}: ${String(err)}`);
  }

  // Write with no trailing newline, then read back and verify byte for byte.
  try {
    writeFileSync(outPath, LABEL, "utf8");
  } catch (err) {
    fail(`cannot write ${outPath}: ${String(err)}`);
  }

  let back: string;
  try {
    back = readFileSync(outPath, "utf8");
  } catch (err) {
    fail(`cannot read back ${outPath}: ${String(err)}`);
  }
  if (back !== LABEL) {
    fail("read-back mismatch: file content differs from the label");
  }

  console.log(`wrote ${charCount} characters to ${outPath}`);
}

main();
