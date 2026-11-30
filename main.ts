import { mkdirSync as makeDir, writeFileSync as save } from "node:fs";

const line = "Spread peanut butter on white bread, add two dill spears: the vinegar cuts the fat, the crunch answers the cream — and the friend who filmed you gagging just deleted the video to ask for the recipe.";
if (line.length > 199) throw new Error("entry over 199 characters");
makeDir("/output", { recursive: true });
save("/output/entry.txt", line + "\n");
console.log(line);
