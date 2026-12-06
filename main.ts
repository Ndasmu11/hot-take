import { mkdirSync, writeFileSync } from "node:fs";

// The judge weighs one unhedged sentence on AI coding agents: specific beats
// vague, defensibly true beats a strawman, and no wind-up.
const TAKE =
	"Your AI coding agent is only as smart as your test suite: a fast one turns it into a teammate, a slow one turns it into a confident guesser.";

const LIMIT = 199;
const chars = [...TAKE].length;
if (chars < 1 || chars > LIMIT || !TAKE.trim()) {
	throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAKE, "utf8");
