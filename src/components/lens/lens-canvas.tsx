"use client";

import { useCallback, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ACESFilmicToneMapping } from "three";
import { CameraModel } from "./camera-model";
import type { LensCanvasProps, LensStats } from "./lens-types";

function Scene({ signal, active, quality, onReady, onFailure }: LensCanvasProps) {
  const { gl, invalidate, setFrameloop } = useThree();
  const ready = useRef(false);
  const callback = useRef<number | undefined>(undefined);
  const stats = useRef<LensStats>({
    frames: 0, progress: 0, rotationX: 0, rotationY: 0,
    drawCalls: 0, triangles: 0, geometries: 0, textures: 0, active: false, quality,
  });

  useEffect(() => {
    setFrameloop(active ? "demand" : "never");
    stats.current.active = active;
    stats.current.quality = quality;
    if (active) invalidate();
  }, [active, invalidate, setFrameloop, stats, quality]);

  useEffect(() => {
    const canvas = gl.domElement;
    // Local, non-reactive QA counters only. No telemetry, persistence or customer data.
    Object.defineProperty(canvas, "__lensStats", { value: stats.current, configurable: true });
    const lost = (event: Event) => { event.preventDefault(); onFailure(); };
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      if (callback.current !== undefined) cancelAnimationFrame(callback.current);
      delete (canvas as HTMLCanvasElement & { __lensStats?: unknown }).__lensStats;
    };
  }, [gl, onFailure, stats]);

  const recordMotion = useCallback((progress: number, rotationX: number, rotationY: number) => {
    stats.current.progress = progress;
    stats.current.rotationX = rotationX;
    stats.current.rotationY = rotationY;
  }, []);

  useFrame(() => {
    stats.current.frames++;
    stats.current.drawCalls = gl.info.render.calls;
    stats.current.triangles = gl.info.render.triangles;
    stats.current.geometries = gl.info.memory.geometries;
    stats.current.textures = gl.info.memory.textures;
    if (!ready.current) {
      ready.current = true;
      callback.current = requestAnimationFrame(onReady);
    }
  });

  return (
    <>
      <color attach="background" args={["#151614"]} />
      <ambientLight intensity={.7} color="#e6decb" />
      <hemisphereLight args={["#e8e0cd", "#282c22", 1.1]} />
      <directionalLight position={[-3, 4, 5]} intensity={3.4} color="#f4ead6"
        castShadow={quality === "desktop"} shadow-mapSize={[512, 512]}
        shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4}
        shadow-bias={-.001} />
      <directionalLight position={[3, 2, -3]} intensity={2.2} color="#d3bd93" />
      <directionalLight position={[1, -1, 4]} intensity={.6} color="#b8c0af" />
      <CameraModel signal={signal} quality={quality} active={active} onMotion={recordMotion} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.29, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <shadowMaterial transparent opacity={.22} />
      </mesh>
    </>
  );
}

export default function LensCanvas(props: LensCanvasProps) {
  const invalidateRef = useRef<(() => void) | undefined>(undefined);
  useEffect(() => {
    const wake = () => { if (props.active) invalidateRef.current?.(); };
    // A custom local event bridges input to demand rendering, without a global loop.
    const signal = props.signal.current;
    Object.defineProperty(signal, "wake", { value: wake, configurable: true });
    return () => { delete (signal as typeof signal & { wake?: unknown }).wake; };
  }, [props.active, props.signal]);

  return (
    <Canvas
      className="lens-webgl"
      aria-hidden="true"
      tabIndex={-1}
      camera={{ position: [0, .65, 8.3], fov: 35, near: .1, far: 100 }}
      dpr={props.quality === "desktop" ? [1, 1.5] : 1}
      frameloop={props.active ? "demand" : "never"}
      shadows={props.quality === "desktop" ? "soft" : false}
      gl={{ alpha: false, antialias: true, powerPreference: "low-power", toneMapping: ACESFilmicToneMapping }}
      onCreated={({ gl, invalidate }) => {
        props.onStarting();
        gl.setClearColor("#151614");
        invalidateRef.current = invalidate;
      }}
      fallback={null}
    >
      <Scene {...props} />
    </Canvas>
  );
}
