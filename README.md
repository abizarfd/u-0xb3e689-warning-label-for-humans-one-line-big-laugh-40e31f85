# Warning Label for Humans: One Line, Big Laugh

Entry for make.fun competition
`u-0xb3e689-warning-label-for-humans-one-line-big-laugh-40e31f85`.

`main.ts` (Node 22, stdlib only) writes one funny single-line safety warning
label — at most 160 characters, no trailing newline — to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It validates the
line before writing (exactly one line, 1–160 characters, not only
whitespace), exits non-zero on any failure, and reads the file back to
verify it matches byte for byte.

Run: `node main.ts`

The label:

> WARNING: Do not feed after midnight, shake when angry, or expect this unit to read the instructions it just agreed to.
