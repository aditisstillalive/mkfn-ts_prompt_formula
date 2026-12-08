// One-Shot TypeScript Prompt Formula: writes a reusable prompt an AI coding agent is
// handed to ship a zero-bug TypeScript app, to /output/entry.txt (gate: 1-1000 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = process.env.ENTRY_OUT ?? "/output/entry.txt";
const MAX = 1000;

// Sections in the order the agent should follow them; {PLACEHOLDERS} are filled per project.
const SECTIONS: ReadonlyArray<readonly [label: string, body: string]> = [
  ["ROLE", "Senior TypeScript engineer. Build {APP}: {FEATURES}. Runtime {RUNTIME=Node 22}. Plan files and types first, then code."],
  ["TYPES", 'tsconfig "strict", "noUncheckedIndexedAccess", "exactOptionalPropertyTypes": true. Banned: any, as-casts, non-null !, @ts-ignore/@ts-expect-error. Parse all external input with {SCHEMA_LIB=zod}.'],
  ["ERRORS", "I/O returns Result<T, E> or throws a typed Error caught at one boundary. No empty catch, no floating promise."],
  ["LINT", "typescript-eslint strictTypeChecked config, every rule an error."],
  ["TESTS", "{TEST_CMD=vitest run} covering each exported function: happy path, bad input, failure path."],
  ["GATE (non-negotiable, all exit 0)", "tsc --noEmit; eslint . --max-warnings 0; {TEST_CMD}."],
  ["VERIFY", "Before saying shipped, paste the raw output of the 3 gate commands and one real run of {RUN_CMD}. On any failure fix and rerun all 3. Never weaken a test or config to pass."],
  ["DONE", "gate green + run output shown + list of assumptions."],
];

const entry = SECTIONS.map(([label, body]) => `${label}: ${body}`).join("\n");
if (entry.length > MAX) throw new Error(`length ${entry.length} > ${MAX}`);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, entry + "\n", "utf8");
console.log(`${entry.length} chars -> ${OUT}`);
