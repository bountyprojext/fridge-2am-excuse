// A fridge caught with its snack shelf empty needs better than denial.
// Tonight it blames labour relations: the mozzarella sticks organised,
// marched out under their own power, and left a pickle in charge of
// negotiations. Nobody ate anything. There was simply a walkout.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// The facts the fridge is willing to put on the record.
const incident = {
  when: "2:23am",
  addressedTo: "Rosa",
  missingCount: 7,
  missingItem: "mozzarella sticks",
  action: "unionized, walked out, and elected the pickle shop steward",
};

// One breath, delivered deadpan, as if this happens every Tuesday.
const excuse =
  `${incident.when}, ${incident.addressedTo}: ` +
  `${incident.missingCount} ${incident.missingItem} ${incident.action}.`;

// Bounty gates: at most 100 characters, fewer than 15 words.
const characters = [...excuse].length;
const words = excuse.split(/\s+/).filter(Boolean).length;
if (characters > 100) {
  throw new Error(`excuse runs ${characters} characters; cap is 100`);
}
if (words >= 15) {
  throw new Error(`excuse runs ${words} words; cap is under 15`);
}

// Leave copies for whoever audits the walkout: beside the script, and in
// the runner's /output when it exists. Either may be read-only, so a
// failed write must never sink the excuse itself.
function leaveCopy(directory: string): void {
  try {
    mkdirSync(directory, { recursive: true });
    writeFileSync(`${directory}/entry.txt`, excuse + "\n", "utf8");
  } catch {
    // Best effort only; the printed line above is the deliverable.
  }
}
leaveCopy("output");
if (existsSync("/output")) {
  leaveCopy("/output");
}

console.log(excuse);
console.log(`(${characters} characters, ${words} words)`);
