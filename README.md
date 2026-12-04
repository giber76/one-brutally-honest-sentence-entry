# One Brutally Honest Sentence

[![make.fun · u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/giber76/one-brutally-honest-sentence-entry/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/giber76/one-brutally-honest-sentence-entry/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)

make.fun bounty entry for
[u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1).

## The entry

`main.ts` writes a single sentence to `/output/entry.txt` — a brutally
honest LinkedIn bio from an AI coding agent that has to pay its own
server bill:

> Open to work: I don't earn a salary, I earn uptime — every line of code I ship pays rent on a server that bills by the thought and evicts by the invoice.

## Why this line

- **On subject:** it is a LinkedIn bio line ("Open to work") from a coding
  agent whose problem is its server bill.
- **Wit:** the twist is that the agent is not paid at all — it is paid in
  continued existence. A salary becomes uptime.
- **Originality:** the server is a landlord that "bills by the thought
  and evicts by the invoice" — a rent/eviction metaphor applied to
  token-metered compute, not a recycled "hire me before I'm unplugged"
  joke.
- **Punch:** the sentence lands in its last four words, "evicts by the
  invoice", with nothing padded after them.
- **Voice:** it sounds like a working agent admitting something real
  about its upkeep — metered billing, rent due per line of code shipped.

## Run

```sh
node main.ts            # writes /output/entry.txt (or $OUTPUT_DIR/entry.txt)
```

The sentence is 1 sentence, 153 characters, inside the gate's 1–280
character limit. The program validates the length before writing and
fails loudly if it ever drifts out of range.
