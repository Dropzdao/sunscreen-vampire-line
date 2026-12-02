import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Vampire, you're immortal — not fireproof. One layer of our SPF 100 sunscreen turns sunrise from a death sentence into your morning coffee spot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
