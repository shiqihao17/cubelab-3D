import { getMoveDefinition, isInMoveLayer, quarterTurnsForMove, rotateVector } from "./moves";
import { createSolvedState } from "./solved";
import type { CubeState, Move } from "./types";

export function cloneCubeState(state: CubeState): CubeState {
  return {
    cubelets: state.cubelets.map((cubelet) => ({
      ...cubelet,
      home: { ...cubelet.home },
      position: { ...cubelet.position },
      stickers: cubelet.stickers.map((sticker) => ({
        face: sticker.face,
        normal: { ...sticker.normal }
      }))
    }))
  };
}

export function applyMove(state: CubeState, move: Move): CubeState {
  const next = cloneCubeState(state);
  const definition = getMoveDefinition(move);
  const turns = quarterTurnsForMove(move);

  next.cubelets = next.cubelets.map((cubelet) => {
    if (!isInMoveLayer(cubelet.position, move)) return cubelet;
    return {
      ...cubelet,
      position: rotateVector(cubelet.position, definition.axis, turns),
      stickers: cubelet.stickers.map((sticker) => ({
        ...sticker,
        normal: rotateVector(sticker.normal, definition.axis, turns)
      }))
    };
  });

  return next;
}

export function applyMoves(state: CubeState, moves: Move[]): CubeState {
  return moves.reduce((current, move) => applyMove(current, move), state);
}

export function isSolved(state: CubeState): boolean {
  const solved = createSolvedState();
  return state.cubelets.every((cubelet) => {
    const target = solved.cubelets.find((item) => item.id === cubelet.id);
    if (!target) return false;
    const samePosition =
      cubelet.position.x === target.position.x &&
      cubelet.position.y === target.position.y &&
      cubelet.position.z === target.position.z;
    const sameStickers = cubelet.stickers.every((sticker, index) => {
      const targetSticker = target.stickers[index];
      return (
        targetSticker?.face === sticker.face &&
        targetSticker.normal.x === sticker.normal.x &&
        targetSticker.normal.y === sticker.normal.y &&
        targetSticker.normal.z === sticker.normal.z
      );
    });
    return samePosition && sameStickers;
  });
}
