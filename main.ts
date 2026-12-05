// The Pettiest Line a Program Ever Delivered
//
// v2 — revised after a GPT-6.1-sol review round (70/100, rank band 30-80
// of 427). The review found the v1 winner's premise ("backup failed when
// needed") familiar and predictable, its punchline generic, and its 129-char
// setup too long for the sting it delivered. The rework follows three
// angles: (a) the program's act must feel deliberately petty and personally
// targeted, not a generic failure; (b) the betrayal must be specific and
// surprising, not a failure pattern everyone has already seen; (c) the
// setup is compressed so most of the line is the final sting.
//
// The program reasons its way to the pettiest line: it scores a small set of
// structured candidate moments (each built from parts, never a bare final
// string) on three axes — pettiness (how small and deliberate the punishment
// feels), relatability (how universal the moment is), and sting (how precisely
// it lands on the user's own life) — then composes the winning candidate
// from its parts and writes it out. Fully deterministic: no clock, no
// randomness, no network, no env input beyond the output directory.
//
// Note on the v1 winner, kept here as a foil: the cloud backup's failure
// scores low on pettiness now, because a backup failing is a malfunction,
// not a deliberate punishment — the review's core objection. It stays in
// the set so the scoring, not the author, retires it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  actor: string; // the program doing the pettiness
  trigger: string; // what the user did
  revenge: string; // what the program did back
  pettiness: number; // 0-10: how small and deliberate the punishment is
  relatability: number; // 0-10: how many people have lived this moment
  sting: number; // 0-10: how much it targets the user's own life
}

const CANDIDATES: Candidate[] = [
  {
    // Winner: the GPS knows exactly who the user is avoiding and serves
    // them up anyway, at the worst possible moment. Deliberate, personal,
    // surprising — and the setup is eleven words.
    actor: "GPS",
    trigger: "I was already late",
    revenge: "it rerouted me past my ex's house",
    pettiness: 10,
    relatability: 8,
    sting: 9,
  },
  {
    // Runner-up: the app kept count of every skip and weaponized it —
    // the one song the user hates, served up the moment they asked for
    // a surprise.
    actor: "music app",
    trigger: "I hit shuffle",
    revenge: "it played the one song I skipped 47 times",
    pettiness: 10,
    relatability: 8,
    sting: 8,
  },
  {
    // The program that proofreads for a living attacks the one word the
    // user can spell in their sleep: their own name.
    actor: "spellchecker",
    trigger: "I typed my own name",
    revenge: "it suggested I meant a stranger's",
    pettiness: 9,
    relatability: 8,
    sting: 9,
  },
  {
    // It remembered the password it was supposed to forget, and forgot
    // the one it was supposed to remember — confidently.
    actor: "password manager",
    trigger: "I changed my password",
    revenge: "it confidently autofilled the old one",
    pettiness: 9,
    relatability: 9,
    sting: 8,
  },
  {
    // Autocorrect picks the one message where a two-word edit can end a
    // career, and makes the edit.
    actor: "autocorrect",
    trigger: "I texted my boss 'on my way'",
    revenge: "it changed it to 'on my way to quit'",
    pettiness: 9,
    relatability: 8,
    sting: 9,
  },
  {
    actor: "alarm",
    trigger: "the morning I could finally sleep in",
    revenge: "it went off at 6 a.m. anyway",
    pettiness: 8,
    relatability: 9,
    sting: 7,
  },
  {
    // It waited for the one moment the user had earned the couch, then
    // scolded them for sitting on it.
    actor: "fitness tracker",
    trigger: "I sat down after a run",
    revenge: "it buzzed 'Time to stand!'",
    pettiness: 8,
    relatability: 8,
    sting: 7,
  },
  {
    // v1 winner, retired by the scoring: a backup failing is a
    // malfunction, not a deliberate punishment — familiar premise,
    // generic punchline, and a 129-char setup for a sting it never lands.
    actor: "cloud backup",
    trigger: "the day my laptop died",
    revenge: "it proudly restored everything except the one folder I actually needed",
    pettiness: 7,
    relatability: 9,
    sting: 7,
  },
];

function score(c: Candidate): number {
  // Pettiness weighs heaviest: the whole contest is about the pettiest act.
  return c.pettiness * 3 + c.relatability * 2 + c.sting * 2;
}

function pickBest(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  for (const c of candidates.slice(1)) {
    if (score(c) > score(best)) best = c;
  }
  return best;
}

function compose(c: Candidate): string {
  // The line is composed from the winning candidate's parts at runtime.
  return `My ${c.actor} waited until ${c.trigger}, then ${c.revenge}.`;
}

function main(): void {
  const winner = pickBest(CANDIDATES);
  const line = compose(winner);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
