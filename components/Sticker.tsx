import { FACE_COLORS } from "@/lib/cube/constants";
import type { StickerFace } from "@/lib/cube/types";

const stickerPosition = (normal: StickerFace["normal"]): [number, number, number] => [
  normal.x * 0.514,
  normal.y * 0.514,
  normal.z * 0.514
];

const stickerRotation = (normal: StickerFace["normal"]): [number, number, number] => {
  if (normal.y === 1) return [-Math.PI / 2, 0, 0];
  if (normal.y === -1) return [Math.PI / 2, 0, 0];
  if (normal.x === 1) return [0, Math.PI / 2, 0];
  if (normal.x === -1) return [0, -Math.PI / 2, 0];
  if (normal.z === -1) return [0, Math.PI, 0];
  return [0, 0, 0];
};

export function Sticker({ sticker }: { sticker: StickerFace }) {
  return (
    <mesh position={stickerPosition(sticker.normal)} rotation={stickerRotation(sticker.normal)}>
      <boxGeometry args={[0.78, 0.78, 0.035]} />
      <meshStandardMaterial color={FACE_COLORS[sticker.face]} roughness={0.48} metalness={0.02} />
    </mesh>
  );
}
