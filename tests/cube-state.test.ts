import { describe, expect, it } from "vitest";
import { applyMoves, isSolved } from "@/lib/cube/cube-state";
import { invertMoves } from "@/lib/cube/inverse";
import { parseAlgorithm } from "@/lib/cube/parser";
import { createSolvedState } from "@/lib/cube/solved";

describe("cube state", () => {
  it("returns to solved after an algorithm and its inverse", () => {
    const algorithm = parseAlgorithm("R U R' U' F2 L D'");
    const scrambled = applyMoves(createSolvedState(), algorithm);
    const restored = applyMoves(scrambled, invertMoves(algorithm));
    expect(isSolved(restored)).toBe(true);
  });

  it("returns to solved after U four times", () => {
    const state = applyMoves(createSolvedState(), parseAlgorithm("U U U U"));
    expect(isSolved(state)).toBe(true);
  });

  it("returns to solved after R2 twice", () => {
    const state = applyMoves(createSolvedState(), parseAlgorithm("R2 R2"));
    expect(isSolved(state)).toBe(true);
  });
});
