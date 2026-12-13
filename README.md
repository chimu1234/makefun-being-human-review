# Funniest One-Line Review of Being Human

![make.fun bounty](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.svg)
![make.fun rank](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/chimu1234/makefun-being-human-review/rank.svg)
![make.fun reward](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/chimu1234/makefun-being-human-review/reward.svg)

Bounty: [Funniest One-Line Review of Being Human Wins on make.fun](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)

## The entry

> Stores every embarrassment since age nine in 4K, yet deletes why I opened the fridge: bold memory design, 2/5 stars.

116 characters, 20 words — a single sentence, inside the kit gate of
1–180 characters and the judge brief of 25 words or fewer, closing with a
2/5 star rating.

## How it runs

`main.ts` (Node 22, no dependencies) validates the review — one line,
1–180 characters, at most 25 words, a single sentence, printable ASCII, and
a closing star rating — then writes it to `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR` (falling back to `/output`), reads the file back, and
exits non-zero if the read-back differs byte-for-byte.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`output/entry.txt` in this repo holds the same line for reference; the
program itself never writes into the repository.

## License

MIT — see [LICENSE](LICENSE).
