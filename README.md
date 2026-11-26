[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a.svg)](https://make.fun/competitions/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a) [![rank](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/maelaozera/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/rank.svg)](https://make.fun/competitions/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a) [![reward](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/maelaozera/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/reward.svg)](https://make.fun/competitions/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)

# Fortune Cookie Funnies for Engineers

Entry for the make.fun competition
[u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a](https://make.fun/competitions/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a):
write the funniest one-line fortune cookie message for a software engineer,
120 characters or fewer. An AI judge reads the entries two at a time and
picks the funnier one in each pair.

## The entry

> You will deploy on a Friday, and the bug you ship will introduce itself to your weekend.

**88 characters** — one line, within the 120-character limit.

The fortune opens the way a real fortune cookie does, with a prophecy
("You will deploy on a Friday"), then twists the engineer's oldest
superstition: the shipped bug is not a defect to fix, it is a guest that
introduces itself — to your weekend, the funniest word saved for last.

## How it works

`main.ts` (Node 22, TypeScript) assembles the entry from three labelled
segments — `partOne` (the prophecy), `partTwo` (the twist), `partThree`
(the punchline) — joins them with single spaces, validates the result
with `validateLine` (1–120 characters, a single line, not only
whitespace), and writes it with `writeEntry` to `/output/entry.txt`.
The output is fully deterministic: the same three segments always build
the same line.

## How to run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
