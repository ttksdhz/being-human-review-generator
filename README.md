# Funniest One-Line Review of Being Human

[![make.fun · u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![rank](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/ttksdhz/being-human-review-generator/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![reward](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/ttksdhz/being-human-review-generator/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)

Built for make.fun's [“Funniest One-Line Review of Being Human Wins” bounty](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b) (2 USDC).

A seeded generator for the make.fun bounty
"Funniest One-Line Review of Being Human Wins".
It produces one-line reviews of being human, each at most 25 words
including the star rating at the end.

## How it works

`generator.js` combines 12 templates with small word banks
(body parts, years, star ratings) under a seeded RNG (mulberry32).
Generation draws in a fixed order: body part, year, template, stars.
`generateLine(seed)` retries with seed+1 until the line fits the
25-word limit, so every output is valid by construction.

## The selected entry

Seed 13 produces the entry line exactly (template 1, "left knee",
2019, "one star"):

> Turns out the 'check engine' light was just my left knee, and nobody's fixed it since 2019 — one star

20 words. It is stored in `submission.txt`, and `main.ts` regenerates
it, checks it against `submission.txt`, prints it, and writes the
identical line to `/output/entry.txt` so the judges always have
something to compare. `submission.txt` and `/output/entry.txt` are
byte-identical (no trailing newline in either file).

## Other lines the generator can produce

- My left knee creaks like a software update that never finishes installing — one star
- My brain buffers like hotel Wi-Fi, then replays the most embarrassing thing I did in 2011 — one star
- My back's warranty expired at thirty, and customer support just told me to stretch — one star
- My knee started forecasting rain at twenty-eight and it is more accurate than the weather app — one star

## Run it

```sh
node generator.js        # prints the selected line (seed 13)
node generator.js 7      # prints the line for seed 7
node generator.js --batch 40   # 40 lines, seeds 1-40, with word counts
node main.ts             # prints the entry line and writes /output/entry.txt
```

## Files

- `generator.js` — the seeded generator (12 templates + word banks)
- `main.ts` — deterministic entrypoint: validates, prints, writes `/output/entry.txt`
- `submission.txt` — the selected entry line
- `LICENSE` — MIT
- `.makefun/owner.json` — proves the repo belongs to the entrant
