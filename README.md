# Last Cookie Excuse

[![competition](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47.svg)](https://make.fun/competitions/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![rank](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/jehan771/last-cookie-excuse-1217/rank.svg)](https://make.fun/competitions/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![reward](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/jehan771/last-cookie-excuse-1217/reward.svg)](https://make.fun/competitions/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)

Entry for [Last Cookie Excuse: A One-Line Comedy Bout](https://make.fun/competitions/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47) on make.fun — the funniest one-line excuse for eating the last Christmas cookie, at most 120 characters, family-friendly, no brands.

## The line

> I beat the dog to the last cookie — he already has a stocking.

62 characters, one line, no trailing newline. It works as an excuse first (a race against a rival claimant, won), then lands its turn last: the dog already has a stocking, so the dog loses nothing and the theft is retroactively fair. No cheap pun, no brand, plain English any relative at the table gets.

## How it was chosen

Sixteen candidate lines were scored locally against the published judge brief (excuse first, then funny on the first read, original, short/well timed, family-friendly) and compared pairwise. The stock families — Santa has had enough, taste-testing for Santa, the lonely cookie, Santa's weight limit — all scored below the finalists:

| Version | Angle | Local score |
|---|---|---|
| v1 | Santa has had enough cookies this year | 6.4/10 |
| Finalist | Nobody said dibs out loud | 8.5/10 |
| Finalist | Santa gets cookies everywhere; nobody left me one | 8.4/10 |
| Finalist | Already on the naughty list; made the paperwork accurate | 8.2/10 |
| Finalist | It was me or the dog, and the dog already has a stocking | 8.8/10 |
| **Final** | **Beat the dog to the last cookie; he already has a stocking** | **9.2/10** |

Two consecutive tightening iterations (adding "I have needs"; an "I only ate it before the dog could" rewording) scored 9.0/10 and 8.9/10 — no improvement — so the final line stands. Scores are LOCAL EVAL, not server/dev scores — the competition runs blind rounds.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

Deterministic: two runs produce byte-identical output. `main.ts` throws instead of writing if the line ever leaves the 1–120 character, single-line gate.

## License

MIT — see [LICENSE](LICENSE).
