export interface LensSignal {
  x: number;
  y: number;
  progress: number;
}

export type LensQuality = "desktop" | "tablet";

export interface LensCanvasProps {
  signal: React.RefObject<LensSignal>;
  active: boolean;
  quality: LensQuality;
  onReady: () => void;
  onStarting: () => void;
  onFailure: () => void;
}

export interface LensStats {
  frames: number;
  progress: number;
  rotationX: number;
  rotationY: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  active: boolean;
  quality: LensQuality;
}