// Last Slice, One Line — entry program.
// Winner of the selection machine: 35 candidates -> rubric top 5 ->
// 12 blind duels (round robin + 2 rematches). Winner 5-0, runner-up 4-2.
// Final line: 117 characters (code points), 117 bytes, one line, first-person slice.
// Count: "3 days". Impossible object: the box lid speaks and rejects a job application.
// Punch lands at the end: "overqualified and under-eaten".
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Nobody took me for 3 days, so I applied for a job as the box's lid. The lid said I was overqualified and under-eaten.";

// Guard: enforce the sealed gate BEFORE writing anything.
const len = [...LINE].length; // code points, not bytes
if (len < 1 || len > 140) {
  console.error(`LINE must be 1-140 characters, got ${len}`);
  process.exit(1);
}
if (/[\n\r]/.test(LINE) || LINE.trim().length === 0) {
  console.error("LINE must be a single non-blank line");
  process.exit(1);
}
for (const ch of LINE) {
  const code = ch.charCodeAt(0);
  if (code < 0x20 || code === 0x7f) {
    console.error("LINE contains a control character");
    process.exit(1);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
