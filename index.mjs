import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";

export function run(input) {
  const levels = new Map();
  const errors = new Map();
  for (const record of input) {
    levels.set(record.level, (levels.get(record.level) ?? 0) + 1);
    if (record.level === "error") errors.set(record.message, (errors.get(record.message) ?? 0) + 1);
  }
  return {levels: Object.fromEntries(levels), errors: [...errors].sort((a, b) => b[1] - a[1])};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error("Usage: node index.mjs INPUT.json");
    const input = JSON.parse(readFileSync(process.argv[2], "utf8"));
    console.log(JSON.stringify(run(input), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
