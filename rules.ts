import fs from "fs";
import { profilesToConfig } from "./utils";
import { normalProfile } from "./profiles/normal";
import { check } from "./checks";

// One unified profile. "Modes" (Programming / Reading / Trivia) are now
// variable-based and gated inside this single profile, so switching between
// them is an instant variable flip instead of a slow profile reload.
const profiles = [normalProfile];

// Refuse to write a config with a dead or silently dropped binding (checks.ts).
const { errors, warnings } = check(normalProfile);
for (const w of warnings) console.warn(`warning: ${w}`);
if (errors.length) {
        for (const e of errors) console.error(`error: ${e}`);
        console.error("karabiner.json not written.");
        process.exit(1);
}

fs.writeFileSync("karabiner.json", profilesToConfig(profiles));
