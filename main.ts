import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(dir, "submission.txt"), "utf8");
const line = text
  .split(/\r?\n/)
  .find((l) => l.startsWith("Review: "));
if (!line) {
  console.error("Review line not found in submission.txt");
  process.exit(1);
}
const review = line.slice("Review: ".length).trim();
if (review.length === 0 || review.length > 180) {
  console.error(
    `Invalid review length ${review.length}: must be 1-180 characters`,
  );
  process.exit(1);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review);
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== review) {
  console.error("Failed to write entry.txt correctly");
  process.exit(1);
}
console.log(review);
