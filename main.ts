// Entry for make.fun "Gold or Bitcoin: One Line, One Year Out".
// The line below was written fresh in this session, in this file, after
// checking live prices on 5 Dec 2026: gold ~$3,795/oz (up ~1.9% on the
// day, goldprice.com) while Bitcoin crashed ~14% to ~$41k (Reuters) on
// ~$3.8B of liquidations, with November ETF flows -$6.2B. The program
// writes only that line to /output/entry.txt. Node 22, standard library
// only, no network, no clock, no randomness: two runs therefore write
// byte-identical output.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = `Gold: rose to $3,795 while Bitcoin crashed 14% to $41k on $3.8B liquidations — even flat gold outlasts a year of ETF exits.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

// The sealed gate accepts 1–140 characters of UTF-8 text; stay inside it.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..140 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("line must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, "utf8");
console.log(`wrote ${target}: ${LINE.length} characters`);
