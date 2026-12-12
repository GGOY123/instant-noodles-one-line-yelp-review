// Entry for the Make.Fun bounty "Your Instant Noodles' One-Line
// Yelp Review of Your Life Choices": one line, max 199
// characters, spoken by a single pack of instant noodles rating
// the person who boils it at 2am. Draft under test: the
// expiry-date angle, kept as a reserve while the 12-pack
// "for guests" verdict is cross-scored against it in the kit
// judge's sealed order: (1) a Yelp review from one pack rating
// its owner's 2am life choices, star rating in the voice,
// (2) first person from inside the packet, (3) sharp detail
// from that particular night, (4) a fresh angle instead of a
// stock gag, (5) one payoff that follows from the setup.
// Two independent scorings and a paste-verbatim test put the
// 12-pack verdict below ahead of the expiry reserve: the
// "for guests" fiction carries the exact night detail (the
// 12-pack, guest number nine, 2:07) inside one mechanism the
// title census shows nobody else using, and the payoff is a
// direct consequence of the setup rather than a second joke.
import { mkdirSync, writeFileSync } from "node:fs";

const reviewLine =
  "★★☆☆☆ He bought the 12-pack \"for guests.\" It's 2:07, " +
  "I'm guest number nine, and nobody else has ever been invited.";

const MAX_CHARS = 199;

function assertValidLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside 1-${MAX_CHARS} chars`);
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

assertValidLine(reviewLine);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reviewLine + "\n", "utf8");
console.log(`entry written: ${[...reviewLine].length} chars`);
