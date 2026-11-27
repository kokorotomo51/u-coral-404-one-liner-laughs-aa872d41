import { mkdirSync, writeFileSync } from "node:fs";

// The joke is built from three beats: a relatable setup, an unexpected
// turn, and a payoff that reframes the turn as the joke's point.
const BEATS = {
  setup: "I asked my smart speaker for motivation,",
  turn: "so it read out my bank balance",
  payoff: "and honestly, nothing has ever motivated me faster.",
} as const;

function assemble(beats: typeof BEATS): string {
  // The em dash marks the beat where the setup swerves into the payoff.
  const segments = [beats.setup, `${beats.turn} —`, beats.payoff];
  return segments.join(" ");
}

const LINE = assemble(BEATS);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
