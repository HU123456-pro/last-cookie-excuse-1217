// Last Cookie Excuse — entry program.
// Writes the excuse to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The last cookie looked lonely, so I staged a rescue. It did not survive, but it died loved.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
