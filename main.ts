// Last Words at 1 Percent — entry program (program/v1, node22).
// Writes one line of a dying phone's last words to /output/entry.txt.
// The line: the phone died as it lived — as a flashlight, helping its
// owner find the charger in the dark. The irony is not lost on it.
// Fresh angle: no charger-begging, no "I'll be good next time", no
// battery-percentage confession, no durability boast; an irony joke
// built on a true phone detail (the flashlight draining the battery
// while hunting for the charger).
// Drand anchor (quoted before the first write, 2026-12-02 07:12 WIB):
//   round 6691311, randomness 654d609cde665f98bb9827404645ab1ba64169e31a720ebc15923ea4a795f7fb
// makefun init anchor: f2de71773cfcadc27fe0fdc6205c48f064d82d8a (drand round 34455698)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Last words at 1%: I died as I lived — as a flashlight, helping you find the charger in the dark. The irony is not lost on me.";

// Self-enforce the competition gate: one line, 1–200 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry length ${LINE.length} out of range 1-200 or not one line`);
}

// The grader mounts /output; locally ENTRY_OUTPUT can point elsewhere.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${outPath}`);
