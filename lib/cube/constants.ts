import type { Face, MoveDefinition, Vector3Int } from "./types";

export const FACE_COLORS: Record<Face, string> = {
  U: "#f8fafc",
  D: "#facc15",
  F: "#22c55e",
  B: "#2563eb",
  R: "#ef4444",
  L: "#f97316"
};

export const FACE_NORMALS: Record<Face, Vector3Int> = {
  U: { x: 0, y: 1, z: 0 },
  D: { x: 0, y: -1, z: 0 },
  F: { x: 0, y: 0, z: 1 },
  B: { x: 0, y: 0, z: -1 },
  R: { x: 1, y: 0, z: 0 },
  L: { x: -1, y: 0, z: 0 }
};

export const MOVE_DEFINITIONS: Record<Face, MoveDefinition> = {
  U: { face: "U", axis: "y", layer: 1, quarterTurn: 1, labelZh: "顶层顺时针旋转 90°" },
  D: { face: "D", axis: "y", layer: -1, quarterTurn: -1, labelZh: "底层顺时针旋转 90°" },
  R: { face: "R", axis: "x", layer: 1, quarterTurn: -1, labelZh: "右层顺时针旋转 90°" },
  L: { face: "L", axis: "x", layer: -1, quarterTurn: 1, labelZh: "左层顺时针旋转 90°" },
  F: { face: "F", axis: "z", layer: 1, quarterTurn: -1, labelZh: "前层顺时针旋转 90°" },
  B: { face: "B", axis: "z", layer: -1, quarterTurn: 1, labelZh: "后层顺时针旋转 90°" }
};

export const MOVE_FACES: Face[] = ["U", "D", "L", "R", "F", "B"];
