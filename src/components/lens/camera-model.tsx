"use client";

import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, InstancedMesh, MathUtils, Object3D, Shape } from "three";
import type { LensQuality, LensSignal } from "./lens-types";

function RoundedBody({ width, height, depth, position, color = "#242624" }: {
  width: number; height: number; depth: number; position: [number, number, number]; color?: string;
}) {
  const shape = useMemo(() => {
    const path = new Shape();
    const x = -width / 2, y = -height / 2, r = .12;
    path.moveTo(x + r, y);
    path.lineTo(x + width - r, y);
    path.quadraticCurveTo(x + width, y, x + width, y + r);
    path.lineTo(x + width, y + height - r);
    path.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    path.lineTo(x + r, y + height);
    path.quadraticCurveTo(x, y + height, x, y + height - r);
    path.lineTo(x, y + r);
    path.quadraticCurveTo(x, y, x + r, y);
    return path;
  }, [width, height]);
  return (
    <mesh position={position} castShadow receiveShadow>
      <extrudeGeometry args={[shape, { depth, bevelEnabled: true, bevelSize: .045, bevelThickness: .045, bevelSegments: 2, steps: 1, curveSegments: 4 }]} />
      <meshStandardMaterial color={color} metalness={.45} roughness={.38} />
    </mesh>
  );
}

function Machining({ count, radius, z, kind }: { count: number; radius: number; z: number; kind: "grip" | "index" }) {
  const mesh = useRef<InstancedMesh>(null);
  // Matrices are assigned once per mounted mesh, not every animation frame.
  const matrices = useMemo(() => Array.from({ length: count }, (_, index) => {
    const dummy = new Object3D();
    const angle = index / count * Math.PI * 2;
    dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, z);
    dummy.rotation.z = angle;
    dummy.updateMatrix();
    return dummy.matrix.clone();
  }), [count, radius, z]);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}
      onUpdate={(instance) => {
        matrices.forEach((matrix, index) => instance.setMatrixAt(index, matrix));
        instance.instanceMatrix.needsUpdate = true;
      }}>
      <boxGeometry args={kind === "grip" ? [.025, .025, .24] : [.065, .012, .008]} />
      <meshStandardMaterial color={kind === "grip" ? "#4b4d43" : "#bfae8b"} metalness={.65} roughness={.4} />
    </instancedMesh>
  );
}

function Ring({ radius, tube, z, color = "#767566", segments }: {
  radius: number; tube: number; z: number; color?: string; segments: number;
}) {
  return (
    <mesh position={[0, 0, z]} castShadow>
      <torusGeometry args={[radius, tube, 8, segments]} />
      <meshStandardMaterial color={color} roughness={.3} metalness={.8} />
    </mesh>
  );
}

export function CameraModel({ signal, quality, active, onMotion }: {
  signal: RefObject<LensSignal>; quality: LensQuality; active: boolean;
  onMotion: (progress: number, rotationX: number, rotationY: number) => void;
}) {
  const assembly = useRef<Group>(null);
  const aperture = useRef<Group>(null);
  const focusRing = useRef<Group>(null);
  const current = useRef(0);
  const segments = quality === "desktop" ? 64 : 40;
  const blade = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(.12, -.12);
    shape.lineTo(.68, -.27);
    shape.lineTo(.82, .3);
    shape.lineTo(.3, .5);
    shape.closePath();
    return shape;
  }, []);

  useFrame(({ invalidate }, delta) => {
    if (!active || !assembly.current) return;
    const dt = Math.min(delta, .05);
    const target = signal.current;
    current.current = MathUtils.damp(current.current, target.progress, 7, dt);
    const focus = MathUtils.smoothstep(current.current, 0, .64);
    const pointerScale = quality === "desktop" ? 1 : 0;
    const goalX = -.09 + target.y * .045 * pointerScale;
    const goalY = -.34 * (1 - focus) + target.x * .07 * pointerScale;
    const object = assembly.current;
    object.rotation.x = MathUtils.damp(object.rotation.x, goalX, 7, dt);
    object.rotation.y = MathUtils.damp(object.rotation.y, goalY, 7, dt);
    object.rotation.z = -.035 * (1 - focus);
    object.scale.setScalar(1 + focus * .24);
    if (focusRing.current) {
      focusRing.current.position.z = .08 * focus;
      focusRing.current.rotation.z = focus * .25;
    }
    if (aperture.current) {
      aperture.current.children.forEach((child, index) => {
        child.rotation.z = index / 7 * Math.PI * 2 + focus * .48;
        child.position.x = Math.cos(index / 7 * Math.PI * 2) * focus * .12;
        child.position.y = Math.sin(index / 7 * Math.PI * 2) * focus * .12;
      });
    }
    onMotion(current.current, object.rotation.x, object.rotation.y);
    if (Math.abs(current.current - target.progress) > .0005 ||
        Math.abs(object.rotation.x - goalX) > .0003 || Math.abs(object.rotation.y - goalY) > .0003) invalidate();
  });

  return (
    <group ref={assembly} rotation={[-.09, -.34, -.035]} position={[0, -.02, 0]}>
      <RoundedBody width={3.25} height={1.9} depth={.8} position={[0, 0, -1.05]} />
      <RoundedBody width={.62} height={2.03} depth={.98} position={[1.35, -.015, -1.14]} color="#191c18" />
      <RoundedBody width={.95} height={.38} depth={.62} position={[-.18, 1.05, -.99]} />
      <mesh position={[1.11, 1.07, -.63]} castShadow>
        <cylinderGeometry args={[.23, .23, .16, 24]} />
        <meshStandardMaterial color="#8a8775" metalness={.8} roughness={.33} />
      </mesh>
      <mesh position={[1.36, 1.13, -.28]}>
        <cylinderGeometry args={[.11, .12, .07, 20]} />
        <meshStandardMaterial color="#d3bd93" metalness={.7} roughness={.32} />
      </mesh>
      <mesh position={[-1.25, .57, -.16]}>
        <boxGeometry args={[.36, .13, .04]} />
        <meshStandardMaterial color="#121510" metalness={.2} roughness={.5} />
      </mesh>
      <mesh position={[0, 0, .25]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.04, 1.13, 1.05, segments]} />
        <meshStandardMaterial color="#252925" metalness={.62} roughness={.33} />
      </mesh>
      <Ring radius={1.11} tube={.045} z={-.22} segments={segments} color="#5e6153" />
      <Ring radius={1.04} tube={.032} z={.17} segments={segments} color="#a4987b" />
      <Machining count={quality === "desktop" ? 64 : 32} radius={1.045} z={.38} kind="grip" />
      <group ref={focusRing}>
        <mesh position={[0, 0, .85]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[1.015, 1.04, .4, segments]} />
          <meshStandardMaterial color="#30352f" metalness={.7} roughness={.29} />
        </mesh>
        <Ring radius={1.01} tube={.028} z={1.05} color="#9f947c" segments={segments} />
        <Ring radius={.9} tube={.065} z={1.085} color="#292d25" segments={segments} />
        <Machining count={quality === "desktop" ? 36 : 20} radius={.96} z={1.09} kind="index" />
      </group>
      <mesh position={[0, 0, 1.09]}>
        <circleGeometry args={[.84, segments]} />
        <meshStandardMaterial color="#080d09" roughness={.22} metalness={.35} />
      </mesh>
      <group ref={aperture} position={[0, 0, 1.12]}>
        {Array.from({ length: 7 }, (_, index) => (
          <mesh key={index} position={[0, 0, index * .002]} rotation={[0, 0, index / 7 * Math.PI * 2]}>
            <shapeGeometry args={[blade]} />
            <meshStandardMaterial color={index % 2 ? "#1c221e" : "#141a17"} metalness={.45} roughness={.48} />
          </mesh>
        ))}
      </group>
      <Ring radius={.8} tube={.018} z={1.16} color="#9d947a" segments={segments} />
      <Ring radius={.74} tube={.013} z={1.17} color="#333e30" segments={segments} />
      <mesh position={[0, 0, 1.18]}>
        <circleGeometry args={[.72, segments]} />
        <meshPhysicalMaterial color="#26322a" metalness={.3} roughness={.14} clearcoat={.8}
          transparent opacity={.35} depthWrite={false} />
      </mesh>
      <mesh position={[-.29, .31, 1.19]} rotation={[0, 0, -.45]}>
        <ringGeometry args={[.41, .43, 32, 1, .2, 1.65]} />
        <meshBasicMaterial color="#c5bda5" transparent opacity={.18} />
      </mesh>
    </group>
  );
}
