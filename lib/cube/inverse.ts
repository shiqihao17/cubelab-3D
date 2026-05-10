import { formatAlgorithm, makeMove, parseAlgorithm } from "./parser";
import type { Move } from "./types";

export function invertMove(move: Move): Move {
  if (move.suffix === "2") return makeMove(move.base, "2");
  return makeMove(move.base, move.suffix === "'" ? "" : "'");
}

export function invertMoves(moves: Move[]): Move[] {
  return [...moves].reverse().map(invertMove);
}

export function invertAlgorithm(input: string): string {
  return formatAlgorithm(invertMoves(parseAlgorithm(input)));
}
