// Countertop confession, delivered at last.
// The cooker remembers the yearly pattern even when its owner pretends not to.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const confession =
  "Every single January: half a cup. Every February: two cups and a hand on my lid, like I might tell.";

// Gate guard: the sealed scorer accepts 1-140 characters of real text.
if (confession.trim().length === 0 || confession.length > 140) {
  throw new Error(`entry length ${confession.length} is outside the 1-140 gate`);
}
if (confession.includes("\n")) {
  throw new Error("entry must stay on one line");
}

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, confession + "\n", "utf8");
console.log(`wrote ${confession.length} characters to ${destination}`);
