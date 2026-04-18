import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

export default function StarsBG() {
  const count =
    typeof window !== "undefined" && window.innerWidth < 768 ? 2000 : 8000;

  return (
    <Canvas>
      <Stars radius={120} depth={60} count={count} factor={6} fade />
    </Canvas>
  );
}
