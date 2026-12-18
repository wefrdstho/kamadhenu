"use client";

import { useEffect, useRef } from "react";

// Content is visible before hydration and without IntersectionObserver.
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !motion.matches) {
        node.classList.add("reveal-enter");
        observer.unobserve(node);
      }
    }, { threshold: .12 });
    const sync = () => {
      observer.disconnect();
      node.classList.remove("reveal-enter");
      if (!motion.matches) observer.observe(node);
    };
    sync();
    motion.addEventListener("change", sync);
    return () => { observer.disconnect(); motion.removeEventListener("change", sync); };
  }, []);
  return <div ref={element} className={`reveal ${className}`}>{children}</div>;
}
