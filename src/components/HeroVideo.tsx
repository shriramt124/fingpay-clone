"use client";

import { useEffect, useRef, useState } from "react";

const VIDEO_SRC =
  "/wp-content/uploads/2025/12/WhatsApp-Video-2026-01-30-at-12.13.23-AM.mp4";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  // WCAG 2.2.2 / prefers-reduced-motion: do not autoplay for people who asked
  // their system to minimise motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
    }
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  }

  return (
    <div className="hero-video-wrap">
      <video
        ref={videoRef}
        className="hero-video"
        src={VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        aria-describedby="hero-video-desc"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <p id="hero-video-desc" className="sr-only">
        Silent product demonstration of the Fingpay mobile app. It shows an Aadhaar
        Pay transaction screen where the user enters an Aadhaar number, amount and
        bank, and chooses fingerprint, iris or face authentication, followed by an
        M-ATM cash withdrawal screen that connects the phone to a card device over
        Bluetooth.
      </p>
      <button type="button" className="media-control" onClick={toggle}>
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">
          {playing ? (
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
          ) : (
            <path d="M8 5v14l11-7z" fill="currentColor" />
          )}
        </svg>
        <span>{playing ? "Pause video" : "Play video"}</span>
      </button>
    </div>
  );
}
