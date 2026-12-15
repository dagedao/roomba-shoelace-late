// One line, offered as the reason, no further questions taken.
// The vacuum has since been promoted to head of security.
import { mkdirSync, writeFileSync } from "node:fs";

const reason =
  "I'm running late because my robot vacuum ate my shoelace, and I refuse to lose a hostage negotiation in my own hallway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reason + "\n", "utf8");
console.log(reason);
