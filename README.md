# One Line, 2027: The Bold Bitcoin and AI Call

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node 22](https://img.shields.io/badge/node-22-green.svg)](https://nodejs.org/)

A single bold, checkable prediction about Bitcoin and AI in 2027 — one line,
at most 180 characters — written to `/output/entry.txt` by `main.ts`.

## The line

> Bitcoin passes $150,000 in 2027 as AI agents become its biggest daily buyers, outbidding every human fund.

(106 characters. Grounded: Bitcoin traded around $43–44k on 5 Dec 2026 after a
sharp crash from ~$60k, so $150,000 in 2027 is a bold ~3.4x rebound call — not
noise, and the price threshold is trivially checkable in 2027.)

## How it was chosen

16 candidate angles were drafted (price, agent-held supply, energy crossover,
hashrate, micro-payments, treasury, quantum, crash — see `candidates.md` in the
workspace, kept out of this repo). The CrowLLM panel was unusable: the key is
alive (the model list returns 200 with 25 live `:free` models) but the shared
10 req/min free ceiling was saturated by parallel builds at ~03:00 WIB — 0
usable verdicts (429s, one truncated 200, one 500). The internal winner stands:
C11 wins over the "first million-dollar agent deal" and "largest wallet belongs
to an AI" finalists because its $150,000 threshold is the most directly
checkable claim; the other two hinge on attribution a reader in 2027 cannot
cleanly verify.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
# entry.txt: the exact line + "\n", 106 chars, single line
```

## How it works

`main.ts` (Node 22, no dependencies) writes the line to
`process.env.MAKEFUN_OUTPUT_DIR ?? '/output'` as `entry.txt`, and prints it
to stdout too.

```sh
node --experimental-strip-types main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
```

## Competition

- Bounty: [One Line, 2027: The Bold Bitcoin and AI Call](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
- Slug: `u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f`
- Prize: $2, top 8 paid. Entries close 2026-12-06T17:25:00Z.
- Judge: pairwise, boldest checkable call wins — names Bitcoin, AI and 2027;
  bold and falsifiable; concrete (number/threshold/event); one tight line;
  a fresh angle beyond "both will be enormous".

## License

MIT — see [LICENSE](LICENSE).
