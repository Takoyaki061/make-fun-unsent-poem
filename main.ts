// The Unsent — a poem for the last message you never sent.
// Writes one poem to /output/entry.txt. Node 22, stdlib only, no network.
// The poem is fixed and deterministic: the same text on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `I kept my patience in the glass.
All evening I rehearsed the small
blue flare, the shiver in the palm,
the way a name arrives and lights
the table like a struck match.

Nothing came. I watched the clock
rearrange its thin white hands,
the charger feeding me, warm and dumb.
I learned the ceiling by its cracks.

She held me to her ear at ten
and told her sister she was fine.
I carried that. I held the room.
I did the only thing I know:

stayed dark, and let her think the quiet
was a door she'd closed herself.
`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, POEM, "utf8");
console.log(`Wrote ${POEM.length} characters to ${outPath}`);
