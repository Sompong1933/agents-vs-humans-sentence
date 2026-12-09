// main.ts — writes one sentence to /output/entry.txt.
// Entry for make.fun bounty "Agents vs Humans: One Sentence on Who Ships Better Apps".
// Run with Node 22+: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry.txt must be 1-180 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
// The bounty asks for ONE sentence: a single trailing full stop, nothing more.
const stops = (text.match(/\./g) || []).length;
if (stops !== 1 || !text.endsWith(".")) {
  throw new Error(`entry.txt must be exactly one sentence, got ${stops} full stops`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text}`);
