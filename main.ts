// A funny one-line excuse for being late, alarm edition.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I'm late because my alarm and I are in a toxic relationship: " +
  "it screams, I snooze, and we both pretend tomorrow will be different.";
if (excuse.length > 199) throw new Error("entry too long");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse.length, excuse);
