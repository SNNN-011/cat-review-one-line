import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE = "I have reviewed your dawn escapes for money, your dusk returns for love, and your nightly peace offerings of tuna.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
