import { mkdirSync, writeFileSync } from "node:fs";

function explain(name: string, reason: string): string {
  return `His name is ${name}, because ${reason}.`;
}

const line = explain(
  "Chairman Meow",
  "he sits at the head of the table, approves nothing, and adjourns every meeting by knocking a glass off it",
);
if (line.length > 280) throw new Error("cat story exceeds 280 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { encoding: "utf8" });
