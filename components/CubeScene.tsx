"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import type * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Cubelet } from "@/components/Cubelet";
import { exportCanvasPng } from "@/lib/export/png";
import { getMoveDefinition, isInMoveLayer, rotationRadiansForMove } from "@/lib/cube/moves";
import { useCubeStore } from "@/store/cube-store";

function CameraResetter() {
  const controls = useRef<OrbitControlsImpl>(null);

  useEffect(() => {
    const reset = () => controls.current?.reset();
    window.addEventListener("cubelab:reset-camera", reset);
    return () => window.removeEventListener("cubelab:reset-camera", reset);
  }, []);

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={3.5}
      maxDistance={10}
      minPolarAngle={0}
      maxPolarAngle={Math.PI}
      enablePan={false}
      rotateSpeed={0.85}
      target={[0, 0, 0]}
    />
  );
}

function ExportBridge() {
  const { gl } = useThree();
  const notify = useCubeStore((state) => state.notify);

  useEffect(() => {
    const exportPng = () => {
      exportCanvasPng(gl.domElement);
      notify("已导出当前魔方截图 PNG", "success");
    };
    window.addEventListener("cubelab:export-png", exportPng);
    return () => window.removeEventListener("cubelab:export-png", exportPng);
  }, [gl, notify]);

  return null;
}

function CubeRig() {
  const cubeState = useCubeStore((state) => state.cubeState);
  const activeMove = useCubeStore((state) => state.activeMove);
  const currentIndex = useCubeStore((state) => state.currentIndex);
  const speed = useCubeStore((state) => state.speed);
  const commitMove = useCubeStore((state) => state.commitMove);
  const setAnimating = useCubeStore((state) => state.setAnimating);
  const rotatingGroup = useRef<THREE.Group>(null);
  const angleRef = useRef(0);

  const target = activeMove ? rotationRadiansForMove(activeMove) : 0;
  const definition = activeMove ? getMoveDefinition(activeMove) : undefined;

  useEffect(() => {
    angleRef.current = 0;
    if (rotatingGroup.current) rotatingGroup.current.rotation.set(0, 0, 0);
  }, [activeMove?.notation, currentIndex]);

  useFrame((_, delta) => {
    if (!activeMove || !definition || !rotatingGroup.current) return;
    const duration = 0.46 / speed;
    const direction = Math.sign(target) || 1;
    const nextAngle = angleRef.current + direction * Math.abs(target) * Math.min(delta / duration, 1);
    const done = direction > 0 ? nextAngle >= target : nextAngle <= target;
    const clamped = done ? target : nextAngle;
    angleRef.current = clamped;

    rotatingGroup.current.rotation.set(0, 0, 0);
    rotatingGroup.current.rotation[definition.axis] = clamped;

    if (done) {
      commitMove(activeMove, currentIndex + 1);
      setAnimating(false);
      angleRef.current = 0;
      rotatingGroup.current.rotation.set(0, 0, 0);
    }
  });

  const { activeCubelets, staticCubelets } = useMemo(() => {
    if (!activeMove) return { activeCubelets: [], staticCubelets: cubeState.cubelets };
    return {
      activeCubelets: cubeState.cubelets.filter((cubelet) => isInMoveLayer(cubelet.position, activeMove)),
      staticCubelets: cubeState.cubelets.filter((cubelet) => !isInMoveLayer(cubelet.position, activeMove))
    };
  }, [activeMove, cubeState.cubelets]);

  return (
    <group rotation={[-0.33, 0.56, 0.12]}>
      <group>
        {staticCubelets.map((cubelet) => (
          <Cubelet key={cubelet.id} cubelet={cubelet} />
        ))}
      </group>
      <group ref={rotatingGroup}>
        {activeCubelets.map((cubelet) => (
          <Cubelet key={cubelet.id} cubelet={cubelet} highlighted />
        ))}
      </group>
    </group>
  );
}

function PlaybackDriver() {
  const isPlaying = useCubeStore((state) => state.isPlaying);
  const isAnimating = useCubeStore((state) => state.isAnimating);
  const currentIndex = useCubeStore((state) => state.currentIndex);
  const moves = useCubeStore((state) => state.moves);
  const setActiveMove = useCubeStore((state) => state.setActiveMove);
  const setAnimating = useCubeStore((state) => state.setAnimating);
  const setPlaying = useCubeStore((state) => state.setPlaying);

  useEffect(() => {
    if (!isPlaying || isAnimating) return;
    if (currentIndex >= moves.length) {
      setPlaying(false);
      return;
    }
    setActiveMove(moves[currentIndex]);
    setAnimating(true);
  }, [currentIndex, isAnimating, isPlaying, moves, setActiveMove, setAnimating, setPlaying]);

  return null;
}

export function CubeScene() {
  const activeMove = useCubeStore((state) => state.activeMove);

  return (
    <div className="relative h-full min-h-[420px]">
      <Canvas
        gl={{ preserveDrawingBuffer: true, antialias: true }}
        camera={{ position: [4.5, 4.2, 5.6], fov: 42 }}
        shadows
      >
        <color attach="background" args={["transparent"]} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 7, 5]} intensity={1.8} castShadow />
        <CubeRig />
        <ContactShadows position={[0, -2.25, 0]} opacity={0.26} blur={2.8} scale={7} />
        <Environment preset="city" />
        <CameraResetter />
        <ExportBridge />
        <PlaybackDriver />
      </Canvas>
      <div className="pointer-events-none absolute left-4 top-4 rounded-md border border-black/10 bg-white/80 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-black/30">
        <div className="text-xs uppercase text-stone-500 dark:text-stone-400">Current Move</div>
        <div className="text-4xl font-semibold">{activeMove?.notation ?? "Ready"}</div>
      </div>
    </div>
  );
}
