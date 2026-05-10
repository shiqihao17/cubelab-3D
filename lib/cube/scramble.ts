import { MOVE_FACES } from "./constants";
import { formatAlgorithm, makeMove } from "./parser";
import type { Face, Move } from "./types";

const suffixes = ["", "'", "2"] as const;
const opposite: Record<Face, Face> = {
  U: "D",
  D: "U",
  L: "R",
  R: "L",
  F: "B",
  B: "F"
};

export function generateScramble(length = 20): string {
  const moves: Move[] = [];
  let previous: Face | undefined;

  while (moves.length < length) {
    const face = MOVE_FACES[Math.floor(Math.random() * MOVE_FACES.length)];
    if (face === previous || (previous && opposite[face] === previous)) continue;
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    moves.push(makeMove(face, suffix));
    previous = face;
  }

  return formatAlgorithm(moves);
}
