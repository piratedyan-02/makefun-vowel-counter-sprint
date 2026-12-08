[![make.fun](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)
[![Rank](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/piratedyan-02/makefun-vowel-counter-sprint/rank.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)
[![Reward](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/piratedyan-02/makefun-vowel-counter-sprint/reward.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)

# Vowel Counter Sprint: Fastest Node 22 Code

Entry for the make.fun bounty **"Vowel Counter Sprint: Fastest Node 22 Code"**
($2, https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa),
by @piratedyan-02.

A single-file Node 22 program (`main.ts`, standard library only). It reads
the whole input from stdin at once and scans it in one pass with a 256-entry
vowel lookup table, jumping LF to LF with `Buffer.indexOf`.

Rules followed: only ASCII vowels a, e, i, o, u (either case) count; lines
end at LF; a trailing LF closes the last line without starting a new empty
one; an empty line contains no vowel, so it counts toward the second number.
Output is exactly two lines: total vowels, then lines with no vowel.

## Run

```sh
node main.ts < input.txt
# writes e.g. "42\n3" to stdout
```
