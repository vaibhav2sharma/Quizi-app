import { mulberry32, hashDate } from "./rng";

export function generateDailyPuzzle(date) {
  const seed = hashDate(date);
  const rnd = mulberry32(seed);

  const seqBase = 2 + Math.floor(rnd() * 5);
  const step = 1 + Math.floor(rnd() * 5);
  const seq = Array.from({ length: 6 }, (_, i) => seqBase + i * step);
  const missingIndex = Math.floor(rnd() * 4) + 1;
  const answer = seq[missingIndex];
  const display = seq.map((n, i) => (i === missingIndex ? "?" : n));

  const opts = new Set([answer]);
  while (opts.size < 4) {
    opts.add(answer + Math.floor(rnd() * 10 - 5));
  }
  const options = Array.from(opts);

  return {
    question: `Fill the missing value: ${display.join(" ")}`,
    options,
    answer,
  };
}
