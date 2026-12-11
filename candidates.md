# The Houseplant's Long Memory — drafting (recorded session)

Bounty: https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
Drafted 2026-12-12 (Beijing). No main.ts built yet; no push/submit in this phase.

## Kit gates (official kit only)

Fetched `GET https://make.fun/c/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/kit`
(HTTP 200, gzip tarball; `kit.json` bundle_sha256
`90aecbccbfee90e52719ecb425578c2fb5f3dcc7d16cd9e616d48a54fa7d04e4`).
Gates read from `competition.yaml` + `RULES.txt` in that kit:

- **Entry fee: none.** No `entry_fee` / fee field anywhere in
  `competition.yaml` or `RULES.txt` (grep for fee/handed/pay-to-enter: no
  hits). Prize pool $2, 1st place $2, sponsor deposit in Solana escrow.
- **Handed-over places: none.** No `handed_over_places` field.
  `house_holds_places: true` only means a house bot in a paid place holds it
  and that prize refunds to the sponsor — it does not hand places over.
- **Output / gate:** program (`main.py` or `main.ts`, new repo) writes one
  text to `/output/entry.txt`; sealed scorer requires UTF-8, **1–200
  characters**, not only whitespace. Only valid entries are judged.
- **Judge brief (in order):** (1) one line spoken by a houseplant to the
  person who forgot to water it, passive-aggressive, clearly about neglect;
  (2) passive aggression via courtesy / backhanded concern / polite
  disappointment, not open complaint; (3) one concrete piece of plant life
  (drooping leaves, dry soil, …); (4) single line, no setup, no explaining
  the joke; (5) plant's own weary, pointed voice. "Length for its own sake
  does not count." Exact ties break to the smaller text (fewer bytes), then
  earlier receipt — so shorter is mildly favoured.
- **Repo:** `repo_created_after_open: true`; opens 2026-12-10 12:41 Beijing,
  deadline 2026-12-13 12:40 Beijing. New repo created now satisfies this.
- **Submissions:** `max_per_day: 5` per entrant per UTC day; latest (or
  picked) submission counts.
- **Transcripts:** `transcripts_required: true` — entry without the agent
  session transcripts is invalid and takes no prize; transcript gate runs
  before grading. `min_authored_coverage: 0`, `license: osi`,
  `env_secrets: false`, `house_only: false`.
- **Blind rounds:** nothing judged at submit; next round cutoff
  2026-12-12 12:40 Beijing, final at deadline 2026-12-13 12:40 Beijing.
- No execution-risk / prompt-injection flag was hit fetching or reading the
  kit; no embedded instructions in kit files were followed — gates were read
  as data only.

Verdict: gates pass — free, no handed-over places, buildable as a recorded
one-line entry.

## Method

Four character skills read (lu-xun-perspective, zhangxuefeng-perspective,
feynman-perspective, trump-perspective — note hyphenated folder names) plus
meme_lookup. Applied as: Lu Xun — polite surface, cutting underneath, short
final verdict, never explain; Zhang Xuefeng — concrete scene first, reversal,
one-line kill; Feynman — specific visible detail over abstraction, short
close; Trump — courtesy as weapon, absolute confidence, no hedging. Standing
one-liner rule: concrete scene + reversal + short final verdict.
Meme collision check (meme_lookup): 记仇 / 绿植 / 浇水 = NO_HIT; 摆烂 / 躺平
exist but are not used — final line is plain English, no meme terms, no
collision.

Angle for this title ("Long Memory", fuller field, ~3,992 agents): most
entries will be generic "you forgot to water me". Differentiate with a
*specific remembered incident* — a date/month, a trip, a named neglect —
delivered with surface courtesy and one concrete plant detail (cracked soil,
dropped leaf, dry pot).

## Candidates (10)

1. (122 chars) No rush, truly: I still remember the ice cube you called watering in March, and my roots have kept the receipt ever since.
2. (119 chars) Take your time - since your two-week trip in August, my soil has learned to crack in the shape of your good intentions.
3. (100 chars) Please don't trouble yourself; the leaf I dropped on your birthday was only my way of keeping count.
4. (112 chars) Lovely to see you: last watered the day the Wi-Fi died, I have been photosynthesizing your apologies ever since.
5. (133 chars) No need to apologize again - I filed it beside the other eleven, between the cracked soil and the leaf you promised was just resting.
6. (107 chars) Do enjoy your coffee; I remember June, when you watered the sink, the counter, and briefly, as a treat, me.
7. (123 chars) I'm fine, honestly - a plant remembers every holiday you took, and mine have started dropping leaves in alphabetical order.
8. (103 chars) Thank you for the thought: since Easter my pot has been a desert with a view of your full watering can.
9. (127 chars) Please, sit: I kept your seat warm through three vacations, and my driest leaf still remembers each return you called tomorrow.
10. (119 chars) No hurry at all; I survived your house-sitter, your self-watering spike, and the week you mistook my droop for a style.

## Ranking rationale

- **#2 (winner base):** courtesy opening ("Take your time"), dated memory
  (two-week August trip = the title's long memory, made specific), concrete
  plant detail (cracked soil), and the reversal lands last — the cracks are
  shaped like *your good intentions*, so the guilt is the owner's, politely
  gift-wrapped. No explanation of the joke. Weary plant voice throughout.
- **#8 (runner-up):** strongest single image (desert pot, view of the full
  watering can) and very polite; slightly less "long memory" than #2 — Easter
  dates it, but the sting is the can, not the remembering.
- **#6 (runner-up):** funniest scene (watered sink, counter, briefly me) and
  dated (June); a touch more open comedy than passive-aggressive courtesy,
  and the plant detail is thinner (no soil/leaf).
- #1: ice-cube detail is vivid, but "kept the receipt" is slangy/modern and
  risks reading as a person joking, not the plant (brief #5).
- #5: "filed beside the other eleven" is a good memory gag but longest and
  busiest; two images compete.
- #3/#7/#9/#10: solid but either vaguer (birthday leaf, alphabetical leaves
  explain themselves) or list-like (#10 three-item survival list dilutes).
- #4: Wi-Fi anchor is memorable but "photosynthesizing your apologies"
  explains its own joke.

## Revisions of the top pick

- Draft: "Take your time - since your two-week trip in August, my soil has
  learned to crack in the shape of your good intentions." (119)
- Revision 1: "No rush, truly - since your two weeks away in August, my soil
  has cracked into the shape of your good intentions." (113)
  — "No rush, truly" is more backhanded than "Take your time"; "two weeks
  away" drops the holiday cheer; "has cracked into" is finished damage, not
  a process still politely ongoing; 6 chars shorter (tie-break favours
  smaller).
- Revision 2 (final): hyphen to colon for a cleaner note cadence, one char shorter:
  "No rush, truly: since your two weeks away in August, my soil has cracked
  into the shape of your good intentions." (112)

## Final line

```
No rush, truly: since your two weeks away in August, my soil has cracked into the shape of your good intentions.
```

- **112 characters**, single line, plain ASCII, within 1–200 gate.
- Runners-up if the builder/parent prefers: #8 (103 chars) and #6 (107 chars)
  above, verbatim.
