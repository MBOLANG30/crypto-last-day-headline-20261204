// The Headline From Crypto's Last Day — make.fun bounty entry.
//
// Writes one newspaper headline, the last day of crypto in a single line,
// to /output/entry.txt. Deterministic: the same headline every run, no
// trailing newline, plain ASCII, well inside the 1-200 character gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const HEADLINE =
  'CRYPTO, 17, DIES SURROUNDED BY BAGHOLDERS; "HE WAS EARLY," MOURNERS INSIST';

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  if (HEADLINE.includes("\n") || HEADLINE.includes("\r")) {
    throw new Error("headline must be a single line");
  }
  const bytes = Buffer.from(HEADLINE, "utf8");
  if (bytes.length < 1 || bytes.length > 200) {
    throw new Error(`headline must be 1-200 bytes, got ${bytes.length}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, HEADLINE, "utf8");
  // Read back the raw bytes: the gate counts characters, so verify both the
  // exact byte length and the exact text, and reject any stray carriage
  // return that would break the single-line rule.
  const backBytes = readFileSync(OUTPUT_PATH);
  if (backBytes.length !== bytes.length) {
    throw new Error(
      `read-back byte length mismatch: wrote ${bytes.length}, read ${backBytes.length}`,
    );
  }
  const back = backBytes.toString("utf8");
  if (back !== HEADLINE || back.includes("\r")) {
    throw new Error("read-back verification failed");
  }
}

main();
