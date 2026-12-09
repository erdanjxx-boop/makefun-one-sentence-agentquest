// One Sentence to Grow AgentQuest — entry program.
// Writes a single growth idea (1-240 characters) to /output/entry.txt.
// The idea: reward a 7-day check-in streak with a limited-edition badge
// frame, and reward both sides of an invite when the invitee mints a first
// badge — one concrete loop tying check-ins to badge mints.
// The sentence must stay within the 1-240 character limit, UTF-8, non-blank.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Let anyone who checks in 7 days in a row mint a limited-edition streak badge frame, and give both the inviter and the invitee a raffle ticket when an invited friend mints their first badge.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, sentence, "utf8");
console.log(`Wrote ${sentence.length} characters to ${outPath}`);
