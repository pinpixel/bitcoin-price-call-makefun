import { mkdirSync, writeFileSync } from "node:fs";

// A Bitcoin price call for 21:00 WIB on 5 December 2026, with the case for the number.
const line = "BTC/USD at 21:00 WIB, 5 Dec 2026: $54,850. Yesterday's capitulation to $50,730 was the cycle's worst day; the bounce reclaimed the $52,884 realized price, and oversold rebounds run one to two days toward the $55,500 breakdown level before stalling. Call dies if $52,884 breaks.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
