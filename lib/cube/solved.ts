import { FACE_NORMALS } from "./constants";
import type { Cubelet, CubeState, Face, Vector3Int } from "./types";

const facesForPosition = (position: Vector3Int): Face[] => {
  const faces: Face[] = [];
  if (position.y === 1) faces.push("U");
  if (position.y === -1) faces.push("D");
  if (position.z === 1) faces.push("F");
  if (position.z === -1) faces.push("B");
  if (position.x === 1) faces.push("R");
  if (position.x === -1) faces.push("L");
  return faces;
};

export function createSolvedState(): CubeState {
  const cubelets: Cubelet[] = [];

  for (const x of [-1, 0, 1] as const) {
    for (const y of [-1, 0, 1] as const) {
      for (const z of [-1, 0, 1] as const) {
        const position = { x, y, z };
        cubelets.push({
          id: `${x},${y},${z}`,
          home: position,
          position,
          stickers: facesForPosition(position).map((face) => ({
            face,
            normal: FACE_NORMALS[face]
          }))
        });
      }
    }
  }

  return { cubelets };
}
