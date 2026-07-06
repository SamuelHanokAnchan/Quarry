"use client";

import { useEffect, useRef } from "react";
import Hls from "hls.js";

const STREAM_URL =
  "https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8";

export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = STREAM_URL;
    } else if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: false });
      hls.loadSource(STREAM_URL);
      hls.attachMedia(video);
    }

    return () => {
      hls?.destroy();
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-background">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="h-full w-full object-cover opacity-60"
      />

      {/* Left-to-right dark gradient for readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #070b0a 0%, rgba(7,11,10,0.6) 45%, transparent 80%)",
        }}
      />

      {/* Bottom-up gradient for readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(0deg, #070b0a 0%, transparent 40%)",
        }}
      />
    </div>
  );
}
