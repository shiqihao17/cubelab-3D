import { describe, expect, it } from "vitest";
import { invertAlgorithm } from "@/lib/cube/inverse";

describe("invertAlgorithm", () => {
  it("reverses move order and direction", () => {
    expect(invertAlgorithm("R U R' U'")).toBe("U R U' R'");
  });
});
