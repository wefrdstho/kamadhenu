import Image from "next/image";
import { brand } from "@/data/brand";

export function BrandMark({ size = 48, decorative = false, variant }: { size?: number; decorative?: boolean; variant?: "full" | "small" }) {
  return <Image className="brand-mark" src={(variant ?? (size <= 64 ? "small" : "full")) === "small" ? brand.smallEmblem : brand.emblem} alt={decorative ? "" : brand.alt}
    width={size} height={size} unoptimized />;
}

export function BrandWordmark() {
  return <div className="brand-wordmark"><strong>{brand.name}</strong><small>{brand.descriptor}</small></div>;
}

export function BrandLockup({ footer = false }: { footer?: boolean }) {
  return <div className={`brand-lockup${footer ? " brand-lockup-footer" : ""}`}>
    <BrandMark size={footer ? 96 : 64} decorative />
    <BrandWordmark />
  </div>;
}
