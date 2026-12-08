// houseplant-review: the plant's own one-line performance review of its caretaker.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const review =
  'Generous with apologies, stingy with water: moved me to the sun only after I dropped a leaf as a formal complaint.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${review}\n`, 'utf8');
console.log(`houseplant-review: entry.txt ready, ${review.length} of 199 characters used`);
