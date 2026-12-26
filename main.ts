// What an Empty Coffee Cup Would Text You at 3 PM (<=160 chars).
// A bank of original candidate texts is scored deterministically
// against the published judge criteria, in the judge's order:
//   1. on subject: a text from an empty mug at 3 PM begging a refill
//   2. laugh out loud: a real punchline, not a mild smile
//   3. the mug's own voice: a recognisable desk mug, not a narrator
//   4. no wasted words inside 160 characters
//   5. clean, everyday humour any coworker would enjoy
// The winner is written to /output/entry.txt. Node stdlib only, no
// network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 160;

const candidates: string[] = [
  "hi, your mug here. it's 3pm, I've been empty since 11, and I'm starting to identify as a pen holder. please intervene — with coffee.",
  "hey. it's me, your mug. 3pm, empty, and you've looked at me four times like I'll refill myself. I believe in you. mostly because I have no legs.",
  "3pm check-in from your mug: still empty, still on your desk, still not a plant. water won't fix this. coffee will.",
  "it's 3pm. I'm your mug. I'm empty, cold, and watching you yawn at a spreadsheet. we both know how this ends. refill me.",
  "hey bestie, it's your mug. no coffee since morning, it's 3pm, and my ring stain has more energy than you. fix us both?",
  "your mug, 3:02pm: I held your morning together and this is the thanks? I'm empty. you're fading. one refill fixes both of us.",
  "psst. mug here. 3pm, empty, and your keyboard is getting the attention I deserve. coffee. now. please. I said please.",
  "day 1 of being an empty mug at 3pm: the pens are circling. they think I'm one of them now. send coffee before I start holding highlighters.",
];

// Punchline images: the mug's sad new identity or physical limits.
const punchImages = [
  "pen holder",
  "no legs",
  "not a plant",
  "ring stain",
  "highlighters",
  "pens are circling",
  "refill myself",
];
// Mug-voice markers: it introduces itself and begs like a coworker.
const mugVoice = ["your mug", "mug here", "it's me", "refill me", "please", "psst", "bestie"];
// Everyday desk details that ground the joke.
const deskDetails = ["spreadsheet", "keyboard", "desk", "yawn", "since 11", "since morning", "cold"];
// Generic narrator phrasing that breaks the mug's voice.
const narratorPhrases = ["the mug sat", "once upon", "dear human", "as an ai"];

function countHits(text: string, phrases: string[]): number {
  const lower = text.toLowerCase();
  return phrases.filter((p) => lower.includes(p)).length;
}

function score(line: string): number {
  const lower = line.toLowerCase();
  let s = 0;

  // 1. On subject: 3 PM, empty, and begging for coffee/refill.
  if (/\b3(?::\d{2})?\s?pm\b/.test(lower)) s += 35;
  if (lower.includes("empty")) s += 15;
  if (/\b(coffee|refill)\b/.test(lower)) s += 15;
  if (lower.includes("mug")) s += 10;

  // 2. Laugh out loud: a concrete punchline image, ideally late.
  s += countHits(line, punchImages) * 16;
  const punchAt = Math.max(...punchImages.map((p) => lower.lastIndexOf(p)), -1);
  if (punchAt > line.length / 2) s += 8; // punchline in the back half

  // 3. The mug's own voice.
  s += countHits(line, mugVoice) * 5;
  s -= countHits(line, narratorPhrases) * 20;

  // 4. Tight: reward the 110-155 sweet spot, punish near-limit sprawl.
  if (line.length >= 110 && line.length <= 155) s += 12;
  else if (line.length > 155) s -= 8;
  else if (line.length < 95) s -= 5;

  // 5. Everyday desk grounding.
  s += countHits(line, deskDetails) * 4;

  return s;
}

const ranked = candidates
  .map((line) => ({ line, points: score(line) }))
  .filter((c) => c.line.length >= 1 && c.line.length <= LIMIT)
  .sort((a, b) => b.points - a.points || a.line.length - b.line.length);

if (ranked.length === 0) throw new Error("no candidate within the character limit");
const winner = ranked[0].line;
if (winner.includes("\n")) throw new Error("entry must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner, "utf8");
console.log(`winner (${winner.length}/${LIMIT} chars, score ${ranked[0].points}): ${winner}`);
for (const c of ranked.slice(1)) console.log(`  ${c.points}\t${c.line.length}\t${c.line}`);
