// One Word Monday — u-aldy998-one-word-monday-5ee29a92
//
// The task: sum up a Monday in exactly one word or one emoji, written to
// /output/entry.txt. The whole contest turns on that single choice, so the
// program below is a small, deterministic chooser: it scores a shortlist I
// weighed by hand against the judge's brief — a Monday feeling a reader
// recognises at once, fresh rather than the first obvious word, wit or
// warmth, and able to stand on its own — and writes the winner.
//
// My pick: "buffering".
//   Monday morning is the one moment everyone knows as a loading state:
//   the weekend is over, the brain has not caught up, and everything runs
//   at half speed while the week loads in. It is not the flat label
//   ("tired", "ugh") and not a cliché emoji — it is the feeling itself,
//   in a word people already use for exactly this kind of stuck wait.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  word: string;
  // Each 0-5, by the judge's brief, most important first.
  recognisable: number; // lands a feeling a Monday really has
  fresh: number; // not the first obvious word anyone would reach for
  wit: number; // wit or warmth, more than a flat label
  standalone: number; // works on its own, no explanation needed
};

const candidates: Candidate[] = [
  { word: "buffering", recognisable: 5, fresh: 5, wit: 4, standalone: 5 },
  { word: "reboot", recognisable: 4, fresh: 4, wit: 4, standalone: 5 },
  { word: "unpaused", recognisable: 4, fresh: 4, wit: 3, standalone: 4 },
  { word: "respawn", recognisable: 3, fresh: 4, wit: 4, standalone: 4 },
  { word: "tired", recognisable: 5, fresh: 1, wit: 1, standalone: 5 },
  { word: "ugh", recognisable: 4, fresh: 1, wit: 2, standalone: 4 },
];

function score(c: Candidate): number {
  // Recognition first, then freshness, then wit, then stand-alone —
  // the judge's order of criteria.
  return (
    c.recognisable * 4 + c.fresh * 3 + c.wit * 2 + c.standalone * 1
  );
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const winner = ranked[0].word;

// Self-check against the gate before writing: one word, 1-16 characters,
// not only whitespace. If it ever failed, there would be nothing safe to
// write, so fail loudly instead of submitting an invalid entry.
if (!/^\S{1,16}$/.test(winner)) {
  throw new Error(`invalid entry word: ${JSON.stringify(winner)}`);
}

// The gate allows 1-16 characters: write the word alone, no newline,
// no punctuation, nothing around it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner, "utf8");
console.log(`entry: ${winner}`);
