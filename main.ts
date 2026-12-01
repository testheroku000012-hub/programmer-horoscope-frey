import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your stars say tonight's 3 a.m. page will be a false alarm from your own cron job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} characters)`);
