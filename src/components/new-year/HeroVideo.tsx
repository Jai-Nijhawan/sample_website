"use client";

import { useEffect, useRef } from "react";

// Muted background film. Some browsers stall autoplay; nudge it on mount and
// on first touch, as the home hero does.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const tryPlay = () => ref.current?.play().catch(() => {});
    tryPlay();
    window.addEventListener("touchstart", tryPlay, { once: true });
    return () => window.removeEventListener("touchstart", tryPlay);
  }, []);

  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      poster="/media/gallery/1.jpg"
      className="absolute inset-0 h-full w-full object-cover"
    >
      <source src="/media/video/hero.mp4" type="video/mp4" />
    </video>
  );
}
