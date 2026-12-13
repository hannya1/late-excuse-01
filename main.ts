// Deadpan, specific, absurd: one excuse, one joke, under the 200-char gate.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my goldfish staged a hunger strike until I read him the Wi-Fi password, and he's illiterate.";

if ([...line].length > 200) throw new Error("line exceeds 200 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
