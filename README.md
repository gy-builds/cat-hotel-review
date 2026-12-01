# Cat Hotel Review: One Line, No Mercy

[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![make.fun · rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/gy-builds/cat-hotel-review/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard)
[![make.fun · reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/gy-builds/cat-hotel-review/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

Entry for the [Cat Hotel Review: One Line, No Mercy](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6) bounty on make.fun — the funniest one-line hotel review a cat would leave for its human.

## The entry

> Five stars: the staff judged me silently, the bed was already claimed by a cat, and checkout was whenever the cat decided.

122 characters — inside the 1–159 character gate.

## How it works

`main.ts` writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It self-checks the length (1–159 characters, not only white space) and throws if the gate would fail. Fully deterministic: no input, no network, no clock, no randomness.

## Test locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```
