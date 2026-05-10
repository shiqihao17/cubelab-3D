import { RoundedBox } from "@react-three/drei";
import { Sticker } from "@/components/Sticker";
import type { Cubelet as CubeletType } from "@/lib/cube/types";

export function Cubelet({ cubelet, highlighted = false }: { cubelet: CubeletType; highlighted?: boolean }) {
  return (
    <group position={[cubelet.position.x * 1.04, cubelet.position.y * 1.04, cubelet.position.z * 1.04]}>
      <RoundedBox args={[0.96, 0.96, 0.96]} radius={0.055} smoothness={5}>
        <meshStandardMaterial color={highlighted ? "#1f2937" : "#111111"} roughness={0.7} />
      </RoundedBox>
      {cubelet.stickers.map((sticker) => (
        <Sticker key={`${cubelet.id}-${sticker.face}`} sticker={sticker} />
      ))}
    </group>
  );
}
