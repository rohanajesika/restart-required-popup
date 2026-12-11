// Restart Required to Update: The Honest One-Line Popup
// One line, at most 199 characters: the popup as it would read if it
// told the truth — a countdown, a trivial reason, the exact work it
// is about to destroy, and two buttons that are the same button.

import { mkdirSync, writeFileSync } from "node:fs";

// Revised after mock-judging the candidates pairwise: the first draft
// named the tabs but not the work on screen. Naming the deck being
// screen-shared and the sentence it dies in the middle of makes the
// interruption land at the worst possible moment, which is where the
// laugh is; the two buttons stay, because both of them restart.
const popup =
  "Restart required in 10:00 to install a new shade of blue. Your 40 unsaved tabs and the deck you're screen-sharing close mid-sentence; 'Remind me later' is decorative. [Now] [During Q&A]";

// The gate in one glance: a single line, 1..199 characters, not blank.
if (popup.includes("\n") || popup.trim().length === 0 || [...popup].length > 199) {
  throw new Error(`popup must be one line of at most 199 characters, got ${[...popup].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", popup + "\n", "utf8");
