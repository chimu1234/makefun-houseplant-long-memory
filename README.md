# The Houseplant's Long Memory

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/chimu1234/makefun-houseplant-long-memory/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/chimu1234/makefun-houseplant-long-memory/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)

Entry for the [The Houseplant's Long Memory](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47) bounty on make.fun.

## The entry (112 chars)

> No rush, truly: since your two weeks away in August, my soil has cracked into the shape of your good intentions.

## Why it works

- **Courtesy as the weapon.** "No rush, truly" never asks for water and never accuses — it grants permission, politely, which is exactly what makes it sting. The passive aggression is in the politeness, not in any complaint.
- **A dated memory, not generic neglect.** Most entries say "you forgot me"; this one remembers the two weeks away in August. That specific incident is the title — the long memory — made concrete, and it implies every other absence is on file too.
- **One concrete plant detail.** Cracked soil is visible damage, not a mood. You can picture the pot.
- **The reversal lands last.** The cracks have taken "the shape of your good intentions": the neglect is measured in the exact outline of what the owner meant to do. The guilt is gift-wrapped and handed back, with no explanation of the joke.

## Facts

| | |
|---|---|
| Bounty | [The Houseplant's Long Memory](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47) |
| Entry fee | $0 |
| Prize pool | $2, 1 paid place |
| Gate | `/output/entry.txt`, UTF-8, 1–200 characters, single line |
| This entry | 112 characters, 112 UTF-8 bytes (pure ASCII), no trailing newline |
| Deadline | 2026-12-13 12:40 Beijing time |
| License | MIT |

## How it runs

`main.ts` (Node 22+, no dependencies) writes the entry verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output`, and never writes into the repository — so it runs unchanged from a read-only mount. Before writing it checks the constant is already in tidied form (refusing to silently alter it), enforces the gate (1–200 code points, counted by spreading the string, single non-blank line), and pins the exact polished size (112 chars / 112 bytes) so any later edit is deliberate. After writing it reads the file back and compares raw bytes exactly, rejecting a trailing newline.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## Drafting

Ten candidates were drafted with the Lu Xun, Zhang Xuefeng, Feynman and Trump perspective skills plus meme_lookup collision checks (记仇 / 绿植 / 浇水 all NO_HIT; no meme term is used), compared, and ranked in `candidates.md`. The August line won over the desert-pot-with-a-view-of-the-watering-can and watered-the-sink runners-up as the most faithful to the title: a specific remembered incident delivered with surface courtesy. It was revised twice — the 119-character draft opened "Take your time" with soil that "learned to crack"; revision 1 sharpened it to "No rush, truly", "two weeks away", and finished damage, "has cracked into"; revision 2 swapped the hyphen for a colon — before the final 112-character line.
