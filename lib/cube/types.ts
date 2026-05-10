export type Face = "U" | "D" | "L" | "R" | "F" | "B";
export type Axis = "x" | "y" | "z";

export type Vector3Int = {
  x: -1 | 0 | 1;
  y: -1 | 0 | 1;
  z: -1 | 0 | 1;
};

export type StickerFace = {
  face: Face;
  normal: Vector3Int;
};

export type Cubelet = {
  id: string;
  home: Vector3Int;
  position: Vector3Int;
  stickers: StickerFace[];
};

export type MoveBase = Face;

export type Move = {
  base: MoveBase;
  suffix: "" | "'" | "2";
  amount: 1 | 2 | -1;
  notation: string;
};

export type MoveDefinition = {
  face: Face;
  axis: Axis;
  layer: -1 | 1;
  quarterTurn: 1 | -1;
  labelZh: string;
};

export type CubeState = {
  cubelets: Cubelet[];
};
