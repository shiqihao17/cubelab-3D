import { MOVE_FACES } from "./constants";
import type { Face, Move } from "./types";

const suffixToAmount = (suffix: "" | "'" | "2"): 1 | 2 | -1 => {
  if (suffix === "'") return -1;
  if (suffix === "2") return 2;
  return 1;
};

export function makeMove(base: Face, suffix: "" | "'" | "2" = ""): Move {
  return {
    base,
    suffix,
    amount: suffixToAmount(suffix),
    notation: `${base}${suffix}`
  };
}

export function parseAlgorithm(input: string): Move[] {
  const moves: Move[] = [];
  const normalized = input.replace(/\s+/g, "");
  let i = 0;

  while (i < normalized.length) {
    const raw = normalized[i]?.toUpperCase();
    if (!MOVE_FACES.includes(raw as Face)) {
      throw new Error(`无法识别的公式字符 "${normalized[i]}"，目前支持 U D L R F B。`);
    }

    const base = raw as Face;
    const next = normalized[i + 1];
    const suffix = next === "'" || next === "2" ? (next as "'" | "2") : "";
    moves.push(makeMove(base, suffix));
    i += suffix ? 2 : 1;
  }

  return moves;
}

export function formatAlgorithm(moves: Move[]): string {
  return moves.map((move) => move.notation).join(" ");
}
