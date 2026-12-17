import { mkdirSync, writeFileSync } from "node:fs";

// Last Cookie Excuse: A One-Line Comedy Bout (make.fun)
// Gate: /output/entry.txt is UTF-8 text of 1 to 120 characters, not only
// white space. Judge order: excuse for eating the last Christmas cookie
// first, then funny on the first read, original, short and well timed,
// family-friendly plain English with no brands or links.
//
// Chosen from 16 locally scored candidates (see README): the rival-claimant
// excuse beats the stock Santa-diet / taste-test / lonely-cookie lines, and
// the dog's stocking is the concrete Christmas detail that makes the theft
// fair — the dog loses nothing, so the punchline justifies the crime.
const entry =
  "I beat the dog to the last cookie — he already has a stocking.";

// Fail loudly rather than ship an invalid line: one line, 1..120 chars.
if (
  entry.length < 1 ||
  entry.length > 120 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error(`invalid entry: ${entry.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
