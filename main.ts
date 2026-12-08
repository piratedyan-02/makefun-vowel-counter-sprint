// Vowel Counter Sprint: Fastest Node 22 Code.
// Reads a text stream from stdin (up to 64 MiB) and writes exactly two
// lines: the total number of ASCII vowels (a, e, i, o, u in either case)
// in the text, and the number of lines that contain no vowel. Lines end
// at LF; a trailing LF closes the last line without starting a new empty
// one. Single pass over the whole input buffer with a 256-entry lookup.

import { readFileSync } from "node:fs";

const buf: Buffer = readFileSync(0);
const IS_VOWEL = new Uint8Array(256);
for (const c of "aeiouAEIOU") IS_VOWEL[c.charCodeAt(0)] = 1;

let vowels = 0;
let noVowelLines = 0;
let lineHasVowel = false;
let start = 0;
while (true) {
  const lf = buf.indexOf(10, start);
  const end = lf === -1 ? buf.length : lf;
  for (let i = start; i < end; i++) {
    if (IS_VOWEL[buf[i]]) {
      vowels++;
      lineHasVowel = true;
    }
  }
  if (lf === -1) break;
  if (!lineHasVowel) noVowelLines++;
  lineHasVowel = false;
  start = lf + 1;
}
// Final line when the input does not end with LF (and is non-empty).
if (start < buf.length && !lineHasVowel) noVowelLines++;
process.stdout.write(`${vowels}\n${noVowelLines}\n`);
