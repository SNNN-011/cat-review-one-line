import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE = "I have reviewed your dawn escapes for money, your dusk returns for love, and your nightly peace offerings of tuna.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE + "\n", "utf8");
