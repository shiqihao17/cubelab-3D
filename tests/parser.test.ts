import { describe, expect, it } from "vitest";
import { parseAlgorithm } from "@/lib/cube/parser";

describe("parseAlgorithm", () => {
  it("parses spaced Singmaster moves", () => {
    const moves = parseAlgorithm("R U R' U'");
    expect(moves).toHaveLength(4);
    expect(moves.map((move) => move.notation)).toEqual(["R", "U", "R'", "U'"]);
  });

  it("parses compact and partially spaced input", () => {
    expect(parseAlgorithm("RUR'U' F2").map((move) => move.notation)).toEqual([
      "R",
      "U",
      "R'",
      "U'",
      "F2"
    ]);
  });
});
