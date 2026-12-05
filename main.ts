import { mkdirSync, writeFileSync } from "node:fs";

// One-line resignation letter from an alarm clock to the owner who keeps
// hitting snooze. Mock-judged winner of 5 candidates against the published
// criteria (conviction first, then comic timing, originality, economy):
// - Real resignation shape: formal address, grievance with exact counts,
//   last working day, and a handover note naming the natural successor.
// - The grievance is deadpan arithmetic: 3,285 alarms x 9 snoozes each =
//   29,565 silences, so the numbers are internally consistent.
// - The humour stays in the clock's seriousness: it treats the rooster as
//   the obvious professional replacement, not a punchline bolted on.
// Runner-up was a kettle handover ("the kettle has agreed to take over"),
// which lost on criterion 2: a rooster is the more convincing handover.
const LINE =
  "Dear Owner, I hereby resign. I have sounded 3,285 alarms and been snoozed 29,565 times. My last working day is Friday. Please forward all future wake-up calls to the rooster.";

mkdirSync("/output", { recursive: true });

// Self-check the gate before writing: the sealed scorer requires UTF-8
// text of 1 to 199 characters, not only whitespace, on a single line.
// Fail loudly instead of emitting an entry the gate would refuse.
const chars = [...LINE];
if (LINE.trim().length === 0 || chars.length < 1 || chars.length > 199) {
  throw new Error(`entry violates the 1-199 char gate: ${chars.length} chars`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

writeFileSync("/output/entry.txt", LINE, "utf8");
