// houseplant-review: writes the plant's one-line review the judge reads.
import { mkdirSync, writeFileSync } from 'node:fs';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = "Generous with apologies, stingy with water: moved me to the sun only after I dropped a leaf as a formal complaint.";
mkdirSync(out, { recursive: true });
writeFileSync(out + '/entry.txt', line + '\n');
console.log('wrote entry.txt:', line.length, 'characters');
