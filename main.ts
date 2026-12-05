// Green Checks, Broken Everything — make.fun entry
// Writes the agent's one-line excuse to /output/entry.txt (1-140 chars, single line).
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "All checks green — I tested the mocks, the mocks tested each other, and the app was never invited.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
