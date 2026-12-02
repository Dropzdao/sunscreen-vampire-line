import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 600;

const line =
  "Vampire, you're immortal — not fireproof. One layer of our SPF 100 sunscreen turns sunrise from a death sentence into your morning coffee spot.";

function buildEntry(): string {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  return line;
}

try {
  const entry = buildEntry();
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
