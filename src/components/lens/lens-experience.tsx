"use client";

import Image from "next/image";
import Link from "next/link";
import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useLensPolicy, usePageVisible } from "./use-lens-policy";
import type { LensSignal } from "./lens-types";
import { EnquiryLink } from "@/components/ui/enquiry-link";

const LensCanvas = lazy(() => import("./lens-canvas"));
const chapters = ["The camera", "Find the focus", "The story"] as const;

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function LensExperience() {
  const policy = useLensPolicy();
  const pageVisible = usePageVisible();
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const region = useRef<HTMLElement>(null);
  const signal = useRef<LensSignal>({ x: 0, y: 0, progress: 0 });
  const eligible = policy === "desktop" || policy === "tablet";
  const enabled = requested && eligible && !failed;
  const active = enabled && visible && pageVisible;
  const chapter = progress < 33 ? 0 : progress < 75 ? 1 : 2;
  const reveal = Math.max(0, Math.min(1, (progress - 64) / 36));
  const fail = useCallback(() => { setFailed(true); setReady(false); }, []);
  const markReady = useCallback(() => setReady(true), []);
  const markStarting = useCallback(() => setReady(false), []);

  useEffect(() => {
    const element = region.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .08 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function wake() {
    (signal.current as LensSignal & { wake?: () => void }).wake?.();
  }
  function advance(value: number) {
    setProgress(value);
    signal.current.progress = value / 100;
    wake();
  }
  function pointer(x: number, y: number) {
    if (!active || policy !== "desktop") return;
    signal.current.x = Math.max(-1, Math.min(1, x));
    signal.current.y = Math.max(-1, Math.min(1, y));
    wake();
  }
  function toggle() {
    setRequested(!enabled);
    setReady(false);
    advance(0);
  }

  const mode = failed || policy === "unavailable" ? "unavailable" : enabled ? "interactive" : policy;
  return (
    <section ref={region} id="through-the-lens" className="through-lens shell"
      aria-labelledby="through-lens-title" data-lens-mode={mode} data-lens-active={active}
      data-lens-ready={ready && enabled} data-lens-progress={progress}>
      <div className="lens-heading-line"><span className="eyebrow">THE PERSPECTIVE / AN OPTICAL STUDY</span><span>LIGHT · DISTANCE · FEELING</span></div>
      <div className="through-lens-grid">
        <div className="lens-stage" onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          pointer((event.clientX - box.left) / box.width * 2 - 1, (event.clientY - box.top) / box.height * 2 - 1);
        }} onPointerLeave={() => pointer(0, 0)}>
          <div className="lens-still">
            <Image src="/images/couple.jpg" alt="A couple walking across sunlit hills — existing Unsplash stock pre-wedding mood reference, not studio work."
              fill sizes="(max-width: 759px) 100vw, 50vw" />
            <span className="lens-still-frame" aria-hidden="true" />
          </div>
          {enabled && (
            <div className="lens-runtime" aria-hidden="true" data-ready={ready}>
              <SceneBoundary onFailure={fail}>
                <Suspense fallback={null}>
                  <LensCanvas signal={signal} active={active} quality={policy === "tablet" ? "tablet" : "desktop"}
                    onReady={markReady} onStarting={markStarting} onFailure={fail} />
                </Suspense>
              </SceneBoundary>
            </div>
          )}
          <div className="lens-photo-reveal" aria-hidden="true"
            style={{ "--photo-reveal": enabled && ready ? reveal : 0 } as CSSProperties}>
            <Image src="/images/couple.jpg" alt="" fill sizes="(max-width: 759px) 100vw, 50vw" />
          </div>
          <div className="lens-stage-caption"><span>{enabled ? progress >= 75 ? "STOCK PRE-WEDDING / DEMO REFERENCE" : "ORIGINAL / UNBRANDED OPTICAL STUDY" : "STILL STUDY / THROUGH THE LENS"}</span><span>01—03</span></div>
          {eligible && !failed && (
            <button type="button" className="lens-toggle" onClick={toggle} aria-pressed={enabled}>
              {enabled ? "Use still image" : "Explore in 3D"}<span aria-hidden="true">{enabled ? "−" : "+"}</span>
            </button>
          )}
        </div>
        <div className="through-lens-copy">
          <p className="eyebrow">THROUGH THE LENS</p>
          <h2 id="through-lens-title">It begins with<br /><em>how we see.</em></h2>
          <p>Light. Distance. A fraction of a second. Move from the instrument to the feeling it holds.</p>
          <p className="lens-mode-note" role="status" aria-live="polite">
            {failed || policy === "unavailable" ? "The still study is available here. Continue to the collection below." :
              enabled ? ready ? "Choose a chapter, or move slowly through the study." : "Preparing the optical study. The photograph stays in view." :
              eligible ? "An optional optical study. Your story stays a click away." :
              policy === "reduced" ? "A quiet, still composition for your motion preference." : "A still composition, made for this screen."}
          </p>
          {enabled && (
            <div className="lens-controls">
              <div className="lens-chapters" role="group" aria-label="Optical study chapters">
                {chapters.map((label, index) => (
                  <button type="button" key={label} aria-pressed={chapter === index}
                    onClick={() => advance(index * 50)} aria-controls="lens-study-description">
                    <span>0{index + 1}</span>{label}
                  </button>
                ))}
              </div>
              <label htmlFor="lens-progress" className="sr-only">Progress through the optical study</label>
              <input id="lens-progress" type="range" min="0" max="100" step="1" value={progress}
                aria-valuetext={chapters[chapter] + ", " + progress + " percent"}
                onChange={(event) => advance(Number(event.target.value))} />
              <p id="lens-study-description">
                {chapter === 0 ? "An original camera-inspired form. Move your pointer gently to change the perspective." :
                  chapter === 1 ? "A small shift in focus. The aperture opens; the surrounding frame falls away." :
                  "The instrument gives way to the story. A pre-wedding mood reference, held in natural light."}
              </p>
            </div>
          )}
          <div className="lens-story-links">
            <Link className="text-link" href="/portfolio/where-we-begin/">Explore the pre-wedding study ↗</Link>
            <EnquiryLink>Plan your story</EnquiryLink>
          </div>
          <p className="lens-demo-note">Photograph: existing Unsplash demo reference, not Kamadhenu work. The original 3D form is a stylized optical study.</p>
        </div>
      </div>
    </section>
  );
}
