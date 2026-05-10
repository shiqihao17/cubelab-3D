import { MOVE_DEFINITIONS } from "./constants";
import type { Axis, Move, MoveDefinition, Vector3Int } from "./types";

function normalize(value: number): -1 | 0 | 1 {
  const rounded = Math.round(value);
  if (rounded > 0) return 1;
  if (rounded < 0) return -1;
  return 0;
}

export function getMoveDefinition(move: Move): MoveDefinition {
  return MOVE_DEFINITIONS[move.base];
}

export function quarterTurnsForMove(move: Move): number {
  const definition = getMoveDefinition(move);
  return definition.quarterTurn * move.amount;
}

export function rotationRadiansForMove(move: Move): number {
  return (Math.PI / 2) * quarterTurnsForMove(move);
}

export function isInMoveLayer(position: Vector3Int, move: Move): boolean {
  const definition = getMoveDefinition(move);
  return position[definition.axis] === definition.layer;
}

export function rotateVector(vector: Vector3Int, axis: Axis, quarterTurns: number): Vector3Int {
  let result = { ...vector };
  const turns = ((quarterTurns % 4) + 4) % 4;

  for (let i = 0; i < turns; i += 1) {
    if (axis === "x") {
      result = { x: result.x, y: normalize(-result.z), z: normalize(result.y) };
    }
    if (axis === "y") {
      result = { x: normalize(result.z), y: result.y, z: normalize(-result.x) };
    }
    if (axis === "z") {
      result = { x: normalize(-result.y), y: normalize(result.x), z: result.z };
    }
  }

  return result;
}
