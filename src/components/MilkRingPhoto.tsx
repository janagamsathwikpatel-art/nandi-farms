"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const POSTER = "/images/nandi-swirling-milk-preview.jpg";
const VIDEO = "/videos/nandi-swirling-milk-branded-h264.mp4";
const IMPACT_POSTER = "/images/nandi-milk-impact-poster.jpg";
const IMPACT_VIDEO = "/videos/nandi-milk-impact-h264.mp4";
const TURN_FRAMES = 11;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (start: number, end: number, value: number) => {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
};

export default function MilkRingPhoto() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const impactRef = useRef<HTMLVideoElement>(null);
  const impactStartedRef = useRef(false);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [turnFrame, setTurnFrame] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const impact = impactRef.current;
    if (!track || !stage || !impact) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp(-rect.top / distance);
      const heroOpacity = 1 - smooth(0.24, 0.43, progress);
      const impactOpacity = smooth(0.32, 0.52, progress);
      const bottleOpacity = smooth(0.27, 0.39, progress) * (1 - smooth(0.56, 0.66, progress));
      const approach = smooth(0.29, 0.45, progress);
      const sink = smooth(0.45, 0.67, progress);
      setTurnFrame(Math.min(TURN_FRAMES - 1, Math.floor(smooth(0.28, 0.65, progress) * TURN_FRAMES)));

      stage.style.setProperty("--pd-hero-opacity", String(heroOpacity));
      stage.style.setProperty("--pd-impact-opacity", String(impactOpacity));
      stage.style.setProperty("--pd-bottle-opacity", String(bottleOpacity));
      stage.style.setProperty("--pd-bottle-drop", `${sink * 56}svh`);
      stage.style.setProperty("--pd-bottle-scale", String(1 - approach * 0.18));
      stage.style.setProperty("--pd-scroll-hint-opacity", String(1 - smooth(0.02, 0.15, progress)));

      if (progress >= 0.38 && !impactStartedRef.current && !pausedRef.current) {
        impactStartedRef.current = true;
        impact.currentTime = 0;
        void impact.play().catch(() => { impactStartedRef.current = false; });
      } else if (progress < 0.3 && impactStartedRef.current) {
        impact.pause();
        impact.currentTime = 0;
        impactStartedRef.current = false;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    impact.addEventListener("loadedmetadata", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      impact.removeEventListener("loadedmetadata", schedule);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      pausedRef.current = false;
      void video.play().then(() => setPaused(false)).catch(() => setPaused(true));
      if (impactStartedRef.current) void impactRef.current?.play().catch(() => {});
    } else {
      pausedRef.current = true;
      video.pause();
      impactRef.current?.pause();
      setPaused(true);
    }
  };

  return (
    <div className="pd-ring-photo-wrap" ref={trackRef}>
      <div className="pd-scroll-stage" ref={stageRef}>
        <div className="pd-ring-photo">
          <Image src={POSTER} alt="Nandi Farms bottle encircled by flowing milk" fill priority sizes="100vw" />
          <video
            ref={videoRef}
            className="pd-milk-flow-video"
            src={VIDEO}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={POSTER}
            aria-hidden="true"
          />
          <Image className="pd-static-bottle" src={POSTER} alt="" fill sizes="100vw" aria-hidden="true" />
          <video className="pd-milk-flow-video pd-front-milk-flow" src={VIDEO} autoPlay muted loop playsInline preload="metadata" poster={POSTER} aria-hidden="true" />
        </div>
        <div className="pd-impact-scene" aria-hidden="true">
          <Image src={IMPACT_POSTER} alt="" fill sizes="100vw" />
          <video
            ref={impactRef}
            className="pd-impact-video"
            src={IMPACT_VIDEO}
            muted
            playsInline
            preload="auto"
            poster={IMPACT_POSTER}
          />
        </div>
        <Image className="pd-falling-bottle" src={`/images/bottle-turnaround/${String(turnFrame).padStart(2, "0")}.png`} alt="Nandi Farms milk bottle turning as you scroll" width={720} height={1632} sizes="(max-width: 700px) 55vw, 30vw" unoptimized />
        <span className="pd-scroll-hint" aria-hidden="true">Scroll to see the milk splash ↓</span>
        <button className="pd-ring-pause" onClick={togglePlayback} aria-pressed={paused}>
          {paused ? "Play milk motion" : "Pause milk motion"}
        </button>
      </div>
    </div>
  );
}
