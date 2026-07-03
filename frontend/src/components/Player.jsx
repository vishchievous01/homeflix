import { useEffect, useRef } from 'react';
import Hls from 'hls.js';

export default function Player({ episode, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!episode?.hls_path) return;
    const src = `http://127.0.0.1:8000/media/${episode.hls_path}`;
    const video = videoRef.current;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else {
      video.src = src;
    }
  }, [episode]);

  if (!episode) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <button
        onClick={onClose}
        className="absolute top-4 right-6 text-white text-3xl z-10"
      >
        ✕
      </button>
      <video ref={videoRef} controls autoPlay className="w-full h-full" />
    </div>
  );
}