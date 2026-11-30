import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "I don't eat socks. I've liberated 47 from toxic pairs.", "utf8");
