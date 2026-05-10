import { MOVE_DEFINITIONS } from "./constants";
import type { Face, Move } from "./types";

const faceNames: Record<Face, string> = {
  U: "顶层",
  D: "底层",
  L: "左层",
  R: "右层",
  F: "前层",
  B: "后层"
};

export function explainMove(move?: Move): string {
  if (!move) return "选择或播放一个步骤后，这里会显示当前 move 的说明。";
  if (move.suffix === "2") return `${faceNames[move.base]}旋转 180°`;
  if (move.suffix === "'") return `${faceNames[move.base]}逆时针旋转 90°`;
  return MOVE_DEFINITIONS[move.base].labelZh;
}

export const clockwiseRuleZh = "顺时针的判定：以正在旋转的那一面正对你时观察。";
