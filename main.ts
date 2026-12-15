// SPDX-License-Identifier: MIT
// The Fridge Texts at 3AM — one dry, needy line from the fridge itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;

const text =
  "3:06am. You stood in my light for 47 seconds, chose nothing, and now the leftover pasta thinks it has a chance with you.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text + "\n", { encoding: "utf8", mode: 0o644 });
  void botDir; // resolved from import.meta.url above, never process.cwd()
}

main();
