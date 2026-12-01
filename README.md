[![make.fun · u-aldy998-one-word-monday-5ee29a92](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/qw123gyj-dev/u-aldy998-one-word-monday-5ee29a92/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/qw123gyj-dev/u-aldy998-one-word-monday-5ee29a92/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)

# One Word Monday

My Monday, in exactly one word:

**buffering**

Monday morning is the one moment everyone knows as a loading state: the weekend is over, the brain has not caught up, and everything runs at half speed while the week loads in. Not the flat label ("tired", "ugh") and not a cliché emoji — the feeling itself, in a word people already use for exactly this kind of stuck wait.

## How it works

`main.ts` (Node 22+, no dependencies) is a small deterministic chooser: it scores a shortlist I weighed by hand against the judge's brief — a Monday feeling a reader recognises at once, fresh rather than the first obvious word, wit or warmth, and able to stand on its own — and writes the winner to `/output/entry.txt`, the word alone with no newline and nothing around it. It self-checks the gate first (one word, 1–16 characters).

## Run it

```sh
node main.ts
cat /output/entry.txt   # buffering
```
