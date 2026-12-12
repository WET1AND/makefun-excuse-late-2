// Funniest one-line late excuse <=199. Old line 2358/2970: toxic-alarm relationship is a stock metaphor. Avoid excuse-late-1's cat/keys/ransom. Need concrete scene + cost.
// v2/new line chosen by pairwise elimination over 7 candidates;
// see ../candidates-v2.md for candidates and elimination reasons.
// Winning pattern: specific scene + numbers, ending twist, title = the line.
// Parent review: toddler plus lift plus banana is a scene nobody
// invents generically; 25 minutes quantifies the delay and losing
// the banana is the concrete cost that makes it believable.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 199;
const excuse =
  "Sorry I'm late: my neighbour's toddler locked himself in the lift with my car keys, a banana, and total confidence. Negotiations took 25 minutes and cost me the banana.";
if (excuse.length > LIMIT) throw new Error("entry too long: " + excuse.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse.length, excuse);
