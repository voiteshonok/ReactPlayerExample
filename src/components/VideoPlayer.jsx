import React, { useEffect, useRef } from "react";
import Hls from "hls.js";

export default function VideoPlayer({ src }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    // Safari умеет HLS нативно
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      return;
    }

    // Остальные браузеры — через hls.js
    if (Hls.isSupported()) {
      const hls = new Hls({
        maxBufferLength: 30, // сколько секунд держать в буфере
        startLevel: -1,      // авто качество
        enableWorker: true
      });

      hls.loadSource(src);
      hls.attachMedia(video);

      return () => {
        hls.destroy();
      };
    }
  }, [src]);

  return (
    <video
      ref={videoRef}
      controls
      style={{
        width: "100%",
        maxWidth: "900px",
        borderRadius: "12px",
        backgroundColor: "black"
      }}
    />
  );
}
