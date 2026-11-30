// The Solana One-Liner Open — make.fun program/v1 entry.
// Writes one line of copy pitching Solana to someone who has never used
// the network, to /output/entry.txt. The line is a fixed constant: no
// network, no clock, no randomness — the output is byte-identical on
// every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your payment lands in 400 milliseconds. The fee is less than a cent — the slowest part is you deciding to send it.";

// The grading sandbox normally provides /output; create it if it is not
// there so the write never fails on a fresh machine.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
